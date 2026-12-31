# Local admin dashboard guide

## Open the admin preview
1. Open the site and choose **Explore the demo**.
2. From the sidebar choose **Admin preview** (on mobile, open the menu first).
3. **Member view** returns to the demo customer screens.

## No-code controls
- **Admin overview**: check fictional campaign count, daily activity progress, local log count, and the configured daily maximum.
- **Campaigns**: select an existing fictional sample, edit its display title, headline, and sample description. Review the member preview and select **Save sample**. Use **Restore original** to undo that sample's edits.
- **Task settings**: choose a demo point value from 0–1,000 for login, quiz, or sample ad; save that category. The setting changes future fictional activity credit only. Restore demo defaults restores the original sample copy and values, without deleting earned demo points or history.
- **Activity log**: search by activity name and filter today's records or all recorded days.

## Default demo activities
- One daily login: 100 points.
- Ten quizzes: 20 points each.
- 32 fictional ads: 20 points each.
- 50-point bonus after all 43 activities, once per day. Default maximum: 990 points.

## Important boundaries
This is an open, local mock administration area, not a secured real administrator account. Changes are stored only in the current browser. No private user records, live ad links, real referral tracking, payment, or withdrawal management are connected. Firebase stores only the owner's limited profile. No points or roles are writable through the Firestore rules.

## Deployment and testing checklist
- Confirm Vercel connects to `semanirudh94-lang/dailyReward` (not `daily-reward`), production branch `main`.
- If the optional deploy hook returns HTTP 404, create a new hook from the correct Vercel project, update `VERCEL_DEPLOY_HOOK` in GitHub repository Actions secrets, and retry the failed deploy job. Never share the hook URL.
- Merge only after green checks. Verify the new commit is Ready in Vercel and the production domain is assigned to that deployment.
- On the deployed demo, verify Google login, profile save and Overview navigation; use the owner-only profile Firestore rules already committed to the repository. Do not replace them with public read/write rules.
- Test demo sample editing, refresh persistence, category value changes, reset defaults, and the activity log on desktop and mobile.
