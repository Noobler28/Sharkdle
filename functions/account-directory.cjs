"use strict";

// Return only the fields needed for account review, never emails or auth secrets.
async function listAccounts(auth, store, pageToken) {
    const page = await auth.listUsers(100, pageToken || undefined);
    const profiles = page.users.length
        ? await store.getAll(...page.users.map(user => store.doc(`userStats/${user.uid}`))) : [];
    return {
        accounts: page.users.map((user, index) => {
            const profile = profiles[index]?.data() || {};
            return {
                uid: user.uid, username: profile.username || user.displayName || 'Unnamed account',
                profilePicture: profile.profilePicture || profile.profilePic || user.photoURL || '',
                createdAt: user.metadata.creationTime || null, verified: user.emailVerified,
                hasProfile: Boolean(profiles[index]?.exists)
            };
        }),
        nextPageToken: page.pageToken || null
    };
}
module.exports = {listAccounts};
