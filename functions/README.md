Account directory and moderation deployment
===========================================

Install the dependencies in this directory (`npm install`), then deploy the
Firebase functions and Firestore rules from the repository root:

    firebase deploy --only functions:fair-play,firestore:rules --project YOUR_PROJECT_ID

Publish the website changes at the same time. `adminListAccounts` runs in the
default us-central1 region and lists Firebase Authentication users, 100 at a time,
with saved usernames and pictures. It includes unverified users and users without
a Firestore profile. Deleted auth accounts and anonymous browser guests are not
registered accounts in this directory. The UI fetches all pages and searches the
loaded accounts; use Refresh accounts to pick up later signups.

Only the two verified developer UIDs used by the existing rules can call the
directory or change leaderboardRestrictions. No email addresses, password data,
or authentication tokens are returned. Unnamed accounts show their stable UID.

Restrictions use the stable auth UID. An active restriction filters both normal
and RNG rankings and rejects RNG leaderboard publication. Playing and private
progress saves remain available. Removing a restriction preserves existing scores.
An explicit inactive record overrides a legacy hardcoded blacklist entry; deleting
that override restores the legacy policy. Restriction reasons are public so players
can see their reason. Stats shown are saved totals and published RNG values, not
an independently verified anti-cheat assessment.

Run `node verification/admin-accounts-regression.cjs`,
`node verification/admin-accounts-ui.cjs`, and
`node verification/leaderboard-blacklist-regression.cjs` from the repository root.
The Firebase emulator rules suite additionally needs Java 21 or newer:
`node verification/firebase-emulator/run.cjs`.
