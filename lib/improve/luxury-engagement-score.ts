/**
 * Luxury engagement rubric for Anthem Henderson self-improvement loop.
 * Each criterion is machine-checkable via curl / HTML / JSON-LD / Lighthouse.
 */

export type CriterionStatus = "pass" | "fail" | "unknown";

export type LuxuryCriterion = {
  id: string;
  label: string;
  status: CriterionStatus;
  evidence: string;
  nextAction?: string;
};

export type LuxuryScorecard = {
  scoredAt: string;
  site: string;
  passed: number;
  total: number;
  criteria: LuxuryCriterion[];
  chatIntentCounts: Record<string, number>;
  topRecommendation: string;
};

export function buildScorecard(input: {
  hasChatWidgetMarkup: boolean;
  hasAggregateRating: boolean;
  hasBreadcrumbList: boolean;
  hasWwwCanonical: boolean;
  hasLlmsTxt: boolean;
  robotsAllowsAi: boolean;
  mobilePerfScore: number | null;
  chatIntentCounts: Record<string, number>;
}): LuxuryScorecard {
  const criteria: LuxuryCriterion[] = [
    {
      id: "luxury-chat",
      label: "Luxury AI chat mounted sitewide",
      status: input.hasChatWidgetMarkup ? "pass" : "fail",
      evidence: input.hasChatWidgetMarkup
        ? "Chat launcher markup present in HTML"
        : "AIChatWidget not found in rendered HTML",
      nextAction: input.hasChatWidgetMarkup
        ? undefined
        : "Mount AIChatWidget in app/layout.tsx",
    },
    {
      id: "review-schema",
      label: "AggregateRating + Review JSON-LD",
      status: input.hasAggregateRating ? "pass" : "fail",
      evidence: input.hasAggregateRating
        ? "aggregateRating present in JSON-LD"
        : "Missing aggregateRating in RealEstateAgent schema",
      nextAction: input.hasAggregateRating
        ? undefined
        : "Add aggregateRating + review[] to generateRealEstateAgentSchema",
    },
    {
      id: "breadcrumbs",
      label: "BreadcrumbList on routes",
      status: input.hasBreadcrumbList ? "pass" : "fail",
      evidence: input.hasBreadcrumbList
        ? "BreadcrumbList present"
        : "BreadcrumbList missing",
    },
    {
      id: "www-canonical",
      label: "www canonical host consistency",
      status: input.hasWwwCanonical ? "pass" : "fail",
      evidence: input.hasWwwCanonical
        ? "Canonical uses www.anthemhenderson.com"
        : "Canonical/non-www mismatch still publishing apex URLs",
      nextAction: input.hasWwwCanonical
        ? undefined
        : "Replace remaining apex URLs with siteConfig.url",
    },
    {
      id: "llms-txt",
      label: "llms.txt live",
      status: input.hasLlmsTxt ? "pass" : "fail",
      evidence: input.hasLlmsTxt ? "/llms.txt reachable" : "/llms.txt missing",
    },
    {
      id: "ai-robots",
      label: "AI crawler allow signal in robots",
      status: input.robotsAllowsAi ? "pass" : "fail",
      evidence: input.robotsAllowsAi
        ? "GPTBot/ClaudeBot allow listed"
        : "Expand robots.ts AI allowlist",
    },
    {
      id: "mobile-perf",
      label: "Mobile Lighthouse performance ≥ 0.90",
      status:
        input.mobilePerfScore == null
          ? "unknown"
          : input.mobilePerfScore >= 0.9
            ? "pass"
            : "fail",
      evidence:
        input.mobilePerfScore == null
          ? "No Lighthouse score supplied this pass"
          : `Mobile performance score ${input.mobilePerfScore}`,
      nextAction:
        input.mobilePerfScore != null && input.mobilePerfScore < 0.9
          ? "Defer third-party JS; keep RealScout lazy; reduce above-fold weight"
          : undefined,
    },
    {
      id: "chat-loop-feedback",
      label: "Chat signals feeding improvement loop",
      status:
        Object.values(input.chatIntentCounts).some((n) => n > 0) ? "pass" : "unknown",
      evidence: `Intent counts: ${JSON.stringify(input.chatIntentCounts)}`,
      nextAction:
        Object.values(input.chatIntentCounts).some((n) => n > 0)
          ? prioritizeIntentAction(input.chatIntentCounts)
          : "Drive traffic into chat; confirm /api/chat records signals",
    },
  ];

  const passed = criteria.filter((c) => c.status === "pass").length;
  const failed = criteria.filter((c) => c.status === "fail");
  const topRecommendation =
    failed[0]?.nextAction ||
    prioritizeIntentAction(input.chatIntentCounts) ||
    "All hard gates green — raise luxury proof (specific listing CTA + private tour).";

  return {
    scoredAt: new Date().toISOString(),
    site: "https://www.anthemhenderson.com",
    passed,
    total: criteria.length,
    criteria,
    chatIntentCounts: input.chatIntentCounts,
    topRecommendation,
  };
}

function prioritizeIntentAction(counts: Record<string, number>): string {
  const ranked = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const [top, n] = ranked[0] || ["general", 0];
  if (!n) return "Collect chat intents, then ship the highest-demand CTA path";
  switch (top) {
    case "luxury":
      return "Promote Anthem Country Club / luxury path above the fold + chat quick prompt";
    case "55plus":
      return "Surface Sun City Anthem vs Solera comparison CTA near hero/chat";
    case "valuation":
    case "sell":
      return "Add stronger home-valuation CTA and chat handoff for sellers";
    case "tour":
      return "Emphasize private showing booking + click-to-call in chat footer";
    case "relocate":
      return "Link California relocator guide from chat quick prompts";
    case "buy":
      return "Deep-link chat replies to #listings and Anthem sub-community pages";
    default:
      return "Tighten chat openers around buy / tour / valuation intents";
  }
}
