go-live: 2026-12-25T09:48:39.883Z
2026-12-25 relevance: news watch scored 9 (iOS 7 + security 2), 4 outlets (The Hacker News, GBHackers, SQ Magazine, TokenPost) plus Calif research and Apple's release page; not covered. Breaking fast version.
2026-12-25 QA pass 1 (QA subagent, same model family): CHANGES NEEDED (13 fixes/nits: attribution of Apple advisory and iOS 18.7.13, "silently dropped", "no known attacks", missing precondition, Lockdown row in art). Writer fixed all.
2026-12-25 QA pass 2: SIGNOFF (all earlier items FIXED; facts 33 supported, 0 unsupported). Two nits applied. Cycles used: 2 of 2.
Humanizer: humanize-blog-posts skill method + built-in rules (humanizer, writing-enforcer, humanize-writing plugin skills not run separately)
2026-12-25 stage QA: qa.js front on stage URL PASS (phone and desktop, 5 images each); QA agent SIGNOFF FOR GO-LIVE.
go-live: pushed to main 2026-12-25 with publishAt now (no release step needed)
live: 2026-12-25 qa.js front (live URL) PASS, qa.js content PASS, live page title matches the signed-off post (checked by the news watch, no separate QA subagent pass)
