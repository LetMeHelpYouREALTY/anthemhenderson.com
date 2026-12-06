import { NextRequest, NextResponse } from "next/server";
import {
  ingestChatSignals,
  listChatSignals,
  summarizeChatIntents,
} from "@/lib/chat/signals";
import { buildScorecard } from "@/lib/improve/luxury-engagement-score";

const SITE = "https://www.anthemhenderson.com";

async function fetchText(
  path: string,
): Promise<{ ok: boolean; text: string; status: number }> {
  try {
    const res = await fetch(`${SITE}${path}`, {
      headers: {
        "user-agent":
          "AnthemHendersonImprovementLoop/1.0 (+https://www.anthemhenderson.com)",
      },
      cache: "no-store",
    });
    const text = await res.text();
    return { ok: res.ok, text, status: res.status };
  } catch {
    return { ok: false, text: "", status: 0 };
  }
}

function isAuthorized(request: NextRequest): boolean {
  const required = process.env.IMPROVE_LOOP_TOKEN;
  // Production must set a token — never expose chat previews publicly
  if (!required) {
    return process.env.NODE_ENV !== "production";
  }
  const auth = request.headers.get("authorization") || "";
  return auth === `Bearer ${required}`;
}

/**
 * Self-improvement loop endpoint.
 * GET: score live site + chat intents, return next recommended fix.
 * POST: ingest chat signal batches from other instances.
 * Auth: IMPROVE_LOOP_TOKEN via Authorization: Bearer … (required in production)
 */
export async function GET(request: NextRequest) {
  const authorized = isAuthorized(request);
  if (!authorized && process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [home, robots, llms] = await Promise.all([
    fetchText("/"),
    fetchText("/robots.txt"),
    fetchText("/llms.txt"),
  ]);

  const html = home.text;
  const mobilePerfParam = request.nextUrl.searchParams.get("mobilePerf");
  const mobilePerfScore =
    mobilePerfParam != null && mobilePerfParam !== ""
      ? Number(mobilePerfParam)
      : null;

  const scorecard = buildScorecard({
    hasChatWidgetMarkup:
      html.includes("data-luxury-chat") || html.includes("Open luxury chat"),
    hasAggregateRating: html.includes("aggregateRating"),
    hasBreadcrumbList: html.includes("BreadcrumbList"),
    hasWwwCanonical: html.includes(
      'rel="canonical" href="https://www.anthemhenderson.com',
    ),
    hasLlmsTxt: llms.ok && llms.text.includes("Anthem Henderson"),
    robotsAllowsAi:
      robots.ok &&
      /GPTBot/i.test(robots.text) &&
      /ClaudeBot/i.test(robots.text),
    mobilePerfScore:
      mobilePerfScore != null && Number.isFinite(mobilePerfScore)
        ? mobilePerfScore
        : null,
    chatIntentCounts: summarizeChatIntents(100),
  });

  return NextResponse.json({
    ok: true,
    scorecard,
    // Never leak prompt/reply previews without auth
    recentSignals: authorized
      ? listChatSignals(25)
      : listChatSignals(25).map(({ intent, at, path, latencyMs }) => ({
          intent,
          at,
          path,
          latencyMs,
        })),
    verify: {
      homeStatus: home.status,
      robotsStatus: robots.status,
      llmsStatus: llms.status,
    },
    loop: {
      goal: "High-engagement luxury realtor site for Anthem Henderson",
      doneWhen: "scorecard.passed === scorecard.total OR human escalates",
      next: scorecard.topRecommendation,
    },
  });
}

export async function POST(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const batch = Array.isArray(body?.signals) ? body.signals : [];
    const added = ingestChatSignals(batch);
    return NextResponse.json({
      ok: true,
      added,
      total: listChatSignals(200).length,
    });
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }
}
