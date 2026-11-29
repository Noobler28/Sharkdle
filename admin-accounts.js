(function () {
    'use strict';
    const byId = id => document.getElementById(id);
    let accounts = [], page = 0, session = 0, unsubscribe = null;
    const pageSize = 25;
    const allowed = () => currentUser?.emailVerified && isDeveloperUid(currentUser.uid);
    const status = text => { if (byId('admin-accounts-status')) byId('admin-accounts-status').textContent = text; };
    function node(tag, text, className) {
        const el = document.createElement(tag);
        if (text != null) el.textContent = text;
        if (className) el.className = className;
        return el;
    }
    function button(text, action) {
        const el = node('button', text, 'admin-abuse-btn'); el.type = 'button';
        el.addEventListener('click', async () => {
            if (!allowed()) return;
            el.disabled = true;
            try { await action(); }
            catch (error) { console.warn('Account action failed:', error); status('Could not complete that action. Please try again.'); }
            finally { el.disabled = false; }
        });
        return el;
    }
    async function showStats(account, container) {
        const epoch = session;
        container.textContent = 'Loading saved stats…';
        const [profileDoc, rngDoc] = await Promise.all([
            db.collection('userStats').doc(account.uid).get(),
            db.collection('rngLeaderboard').doc(account.uid).get()
        ]);
        if (epoch !== session || !allowed()) return;
        container.replaceChildren();
        if (!profileDoc.exists) container.append(node('p', 'This account has no saved profile stats yet.'));
        const p = profileDoc.data() || {}, rng = rngDoc.data() || {};
        const metrics = [
            ['Games played', p.gamesPlayed ?? p.games], ['Wins', p.wins], ['Losses', p.losses],
            ['Total guesses', p.totalGuesses], ['Average guesses', p.averageGuesses],
            ['Best game', p.bestGame], ['Current streak', p.currentStreak], ['Highest streak', p.highestStreak],
            ['Total XP', p.totalXP], ['Shark Pass XP', p.sharkPassXP],
            ['RNG rolls', rng.rolls ?? p.rngRolls], ['RNG best odds (1 in)', rng.bestOneIn],
            ['RNG prestige', rng.prestigeLevel]
        ];
        const list = node('dl', null, 'admin-account-stats');
        for (const [label, value] of metrics) {
            list.append(node('dt', label), node('dd', value == null ? 'Not recorded' : String(value)));
        }
        container.append(node('p', 'Saved account totals and published RNG stats. These values are for review, not proof of cheating.'), list);
    }
    function render() {
        const list = byId('admin-accounts-list');
        if (!list || !allowed()) return;
        const query = byId('admin-accounts-search').value.trim().toLowerCase();
        const filter = byId('admin-accounts-filter').value;
        const matches = accounts.filter(a => (a.username.toLowerCase().includes(query) || a.uid.toLowerCase().includes(query))
            && (filter !== 'blacklisted' || SharkdleLeaderboardBlacklist.isBlacklisted(a.uid)));
        page = Math.min(page, Math.max(0, Math.ceil(matches.length / pageSize) - 1));
        list.replaceChildren();
        for (const account of matches.slice(page * pageSize, (page + 1) * pageSize)) {
            const card = node('article', null, 'admin-abuse-card admin-account-card');
            const heading = node('div', null, 'admin-account-heading');
            const pic = node('img'); pic.alt = ''; pic.loading = 'lazy';
            const path = String(account.profilePicture || '');
            pic.src = /^(?:images\/|https:\/\/)/i.test(path) ? path : 'images/pfp/shark1.png';
            pic.addEventListener('error', () => { pic.src = 'images/pfp/shark1.png'; }, {once: true});
            const identity = node('div');
            identity.append(node('strong', account.username), node('code', account.uid),
                node('small', `${account.verified ? 'Verified' : 'Unverified'} · Joined ${account.createdAt ? new Date(account.createdAt).toLocaleDateString() : 'unknown'}`));
            heading.append(pic, identity); card.append(heading);
            const reason = SharkdleLeaderboardBlacklist.getReason(account.uid);
            if (reason !== null) card.append(node('p', `Blacklisted: ${reason}`));
            const actions = node('div', null, 'admin-abuse-row');
            const details = node('div'); details.hidden = true;
            actions.append(button('View stats', async () => {
                details.hidden = !details.hidden;
                if (!details.hidden) await showStats(account, details);
            }));
            if (account.uid !== currentUser.uid) actions.append(button('Add friend', async () => {
                const epoch = session;
                const message = await sendFriendRequest(account.uid);
                if (epoch === session && allowed()) status(message);
            }));
            const moderation = node('div', null, 'admin-abuse-row');
            moderation.hidden = true;
            const input = node('input', null, 'admin-abuse-input'); input.type = 'text'; input.maxLength = 300;
            input.placeholder = 'Reason shown to the player'; input.setAttribute('aria-label', `Blacklist reason for ${account.username}`);
            moderation.append(input, button('Apply blacklist', async () => {
                const value = input.value.trim();
                if (!value) { input.focus(); status('Enter a blacklist reason first.'); return; }
                await moderate(account.uid, true, value);
            }));
            actions.append(reason === null ? button('Blacklist', () => { moderation.hidden = !moderation.hidden; })
                : button('Remove blacklist', () => moderate(account.uid, false, 'Restriction removed by admin')));
            card.append(actions, moderation, details); list.append(card);
        }
        if (!matches.length) list.textContent = 'No accounts match your search.';
        byId('admin-accounts-page').textContent = `${matches.length} matching · Page ${page + 1} of ${Math.max(1, Math.ceil(matches.length / pageSize))}`;
        byId('admin-accounts-prev').disabled = page === 0;
        byId('admin-accounts-next').disabled = (page + 1) * pageSize >= matches.length;
    }
    async function moderate(uid, active, reason) {
        if (!allowed()) return;
        const epoch = session;
        await db.collection('leaderboardRestrictions').doc(uid).set({
            active, reason, updatedBy: currentUser.uid, updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        if (epoch === session && allowed()) status(active ? 'Account blacklisted from all leaderboards. Progress is preserved.' : 'Blacklist removed.');
    }
    function stop() {
        session++; accounts = []; page = 0;
        unsubscribe?.(); unsubscribe = null;
        byId('admin-accounts-list')?.replaceChildren();
        status('Open the panel to load all registered accounts.');
    }
    async function start() {
        stop();
        if (!allowed()) return;
        const epoch = session, uid = currentUser.uid;
        unsubscribe = auth.onAuthStateChanged(user => { if (user?.uid !== uid || !allowed()) stop(); });
        status('Loading registered accounts…');
        try {
            await SharkdleLeaderboardBlacklist.connect(db);
            const listAccounts = firebase.functions().httpsCallable('adminListAccounts');
            let pageToken = null;
            do {
                const result = await listAccounts({pageToken});
                if (epoch !== session || !allowed()) return;
                accounts.push(...result.data.accounts);
                pageToken = result.data.nextPageToken;
                render(); status(`${accounts.length} accounts loaded${pageToken ? ' — loading more…' : ' — all registered accounts loaded.'}`);
            } while (pageToken);
        } catch (error) {
            if (epoch !== session || !allowed()) return;
            console.warn('Account directory unavailable:', error);
            status(`Account directory could not finish loading (${accounts.length} loaded). Deploy the account directory function and Firestore rules, then refresh.`);
        }
    }
    window.SharkdleAdminAccounts = {start, stop, search: () => { page = 0; render(); }, move: delta => { page += delta; render(); }};
    window.addEventListener('sharkdle-blacklist-changed', render);
})();
