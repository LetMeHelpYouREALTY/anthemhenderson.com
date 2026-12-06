# Anthem Henderson — Chat + Luxury Engagement Loop

Closed loop that turns visitor chat intent into the next website fix.

## Done looks like

1. Luxury chat is mounted sitewide (`AIChatWidget`).
2. `/api/chat` records intent signals.
3. `/api/improve/loop` scores live site + chat intents and returns **one** next action.
4. `npm run improve:loop` exits `0` when hard gates pass, `2` when a fail remains.

## Run

```bash
# Against production
npm run improve:loop

# With a Lighthouse mobile score from a local audit
node scripts/site-improvement-loop.mjs --mobile-perf 0.80

# Optional auth
IMPROVE_LOOP_TOKEN=… npm run improve:loop
```

## Loop steps (each pass)

1. Research / measure (Lighthouse, GSC exports, loop API).
2. Read `topRecommendation`.
3. Ship one reversible fix.
4. Verify with curl / loop script — not self-report.
5. Stop when gates pass or a human escalates.

## Permission model

- Autonomous: read scorecards, draft copy, UI/code edits, commits on feature branches.
- Confirm first: live FUB writes, emails, env/secret changes, force-push.
