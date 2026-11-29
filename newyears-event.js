(() => {
    "use strict";

    const PARTS = [
        { id: "wonGame", label: "Time machine part found after a win", chance: 0.15 },
        { id: "openedCrate", label: "Time machine part found in a crate", chance: 0.05 },
        { id: "code", label: "Time machine part from NewYear2027", chance: 0 }
    ];
    const LORE = [
        "Generations ago, a mysterious event took place on New Year's Day...",
        "Rumours told of something important, lost to time...",
        "Even a young shark had heard tales of a legendary treasure...",
        "The young shark's mother set out in search of this very treasure...",
        "Caught in her search, she disappeared without a trace...",
        "Her daughter spent years searching, until she discovered a clue left behind by her mother...",
        "Eventually the clue revealed the treasure's location, hidden deep beneath the ocean...",
        "No ordinary person could open it. Only someone who knew the name of the shark hidden within these very words..."
    ];
    const QUESTS = [
        { id: "infiniteSharks", title: "A generation ago", detail: "Win 30 Infinite Sharkdle games", goal: 30 },
        { id: "crates", title: "Lost to time", detail: "Open 10 crates", goal: 10 },
        { id: "dailyModes", title: "A legendary treasure", detail: "Win Daily Sharkdle, Raydle, and Mixed", goal: 3 },
        { id: "wheel", title: "Her search begins", detail: "Spin the wheel once", goal: 1 },
        { id: "pearls", title: "Without a trace", detail: "Spend 1,000 Pearls", goal: 1000 },
        { id: "infiniteRays", title: "A clue from her mother", detail: "Win 10 Infinite Raydle games", goal: 10 },
        { id: "infiniteMixed", title: "Beneath the ocean", detail: "Win 5 Infinite Mixed games", goal: 5 },
        { id: "species", title: "The name in the words", detail: "Correctly guess 25 shark species", goal: 25 }
    ];
    const state = { uid: null, data: null, busy: false, enabled: false, configLoaded: false };
    let updateQueue = Promise.resolve();
    const user = () => window.currentUser || (typeof firebase !== "undefined" && firebase.auth?.().currentUser) || null;
    const database = () => window.db || (typeof db !== "undefined" ? db : null);
    const initial = () => ({ part: 1, found: [], progress: {}, dailyModes: [], species: [], claimed: [] });
    const refFor = uid => database().collection("userStats").doc(uid);
    const configRef = () => database().collection("globalConfig").doc("newYearsEvent");
    const isAdmin = () => Boolean(user()?.uid && typeof window.isDeveloperUid === "function" && window.isDeveloperUid(user().uid));

    function render() {
        const event = state.data || initial();
        document.body?.classList.toggle("newyears-time-travel", state.enabled && event.part === 2);
        const heroButton = document.getElementById("newyear-hero-button");
        if (heroButton) heroButton.hidden = !state.enabled;
        const eventLink = document.getElementById("newyear-event-link");
        if (eventLink) eventLink.hidden = !state.enabled;
        const adminButton = document.getElementById("admin-newyears-visibility");
        if (adminButton) {
            adminButton.textContent = state.enabled ? "Hide from Everyone" : "Show for Everyone";
            adminButton.disabled = !isAdmin() || !state.configLoaded;
        }
        const adminStatus = document.getElementById("admin-newyears-status");
        if (adminStatus) adminStatus.textContent = state.enabled ? "Event is visible to everyone. Each player's story progress is saved separately." : "Event hidden from everyone.";
        if (!state.enabled) document.getElementById("newYearsEventModal")?.classList.add("hidden");
        const modal = document.getElementById("newYearsEventModal");
        if (!modal) return;
        modal.dataset.part = String(event.part || 1);
        modal.querySelectorAll("[data-newyear-panel]").forEach(panel => panel.hidden = panel.dataset.newyearPanel !== `part${event.part || 1}`);
        const found = new Set(event.found || []);
        modal.querySelectorAll("[data-newyear-part]").forEach(item => {
            const collected = found.has(item.dataset.newyearPart);
            item.classList.toggle("collected", collected);
            item.querySelector("small").textContent = collected ? "Found" : item.dataset.description;
        });
        modal.querySelectorAll("[data-newyear-quest]").forEach(row => {
            const quest = QUESTS.find(item => item.id === row.dataset.newyearQuest);
            if (!quest) return;
            const progress = Math.min(quest.goal, Number(event.progress?.[quest.id]) || 0);
            row.querySelector("small").textContent = `${progress.toLocaleString()} / ${quest.goal.toLocaleString()} · ${quest.detail}`;
            row.classList.toggle("completed", progress >= quest.goal);
            const lore = row.querySelector("em");
            if (lore) lore.textContent = progress >= quest.goal ? LORE[QUESTS.indexOf(quest)] : "Lore fragment locked";
        });
        const allLore = QUESTS.every(quest => (Number(event.progress?.[quest.id]) || 0) >= quest.goal);
        modal.querySelector("#newyear-answer-form")?.classList.toggle("hidden", !allLore);
        const codeInput = modal.querySelector("#newyear-code-input");
        if (codeInput) codeInput.disabled = (event.found || []).includes("code") || event.part !== 1;
        const status = modal.querySelector("#newyear-event-status");
        if (status) status.textContent = event.part === 1 ? "Find all three parts to start the time machine." : event.part === 2 ? (event.allLoreFound ? "The fragments are complete. Enter the hidden name to return to the future." : "The past is waiting. Complete each quest to uncover Gretel's story.") : "The treasure has been found. Thank you for helping Gretel.";
    }

    async function refresh() {
        const uid = user()?.uid;
        const dbRef = database();
        if (!uid || !dbRef) { state.uid = null; state.data = initial(); render(); return; }
        try {
            const snap = await refFor(uid).get();
            if (user()?.uid !== uid) return;
            state.uid = uid;
            state.data = { ...initial(), ...(snap.data()?.newYearsEvent || {}) };
        } catch (error) { console.warn("New Year's event progress could not load:", error); state.data ||= initial(); }
        render();
    }

    function open() {
        if (!state.enabled) return;
        document.getElementById("newYearsEventModal")?.classList.remove("hidden");
        refresh();
    }
    function close() { document.getElementById("newYearsEventModal")?.classList.add("hidden"); }

    function update(mutator, message = "") {
        const operation = updateQueue.catch(() => {}).then(() => updateNow(mutator, message));
        updateQueue = operation;
        return operation;
    }

    async function updateNow(mutator, message = "") {
        const uid = user()?.uid;
        if (!uid || !database()) { if (!uid) window.openLoginModal?.(); return false; }
        state.busy = true;
        try {
            const ref = refFor(uid);
            let result;
            let payload;
            await database().runTransaction(async tx => {
                const snap = await tx.get(ref);
                const profile = snap.data() || {};
                const oldProfile = JSON.parse(JSON.stringify(profile));
                const next = { ...initial(), ...(profile.newYearsEvent || {}) };
                result = await mutator(next, profile);
                if (next.found.length === PARTS.length && !next.part1RewardsGranted) {
                    grantPartReward(profile, 5, 300);
                    next.part1RewardsGranted = true;
                    next.part = 2;
                }
                payload = { newYearsEvent: next };
                for (const key of ["crateInventory", "crateInventoryUpdatedAt", "pearls", "pearlBalanceUpdatedAt", "totalXP", "dailySpinBonusSpins", "unlockedBadges", "earnedCosmetics"]) {
                    if (JSON.stringify(profile[key]) !== JSON.stringify(oldProfile[key])) payload[key] = profile[key];
                }
                if (typeof window.getSharkPassSyncPayload === "function") Object.assign(payload, window.getSharkPassSyncPayload(profile));
                tx.set(ref, payload, { merge: true });
            });
            if (user()?.uid !== uid) return false;
            state.uid = uid;
            const snap = await ref.get();
            state.data = { ...initial(), ...(snap.data()?.newYearsEvent || {}) };
            if (typeof window.getCurrentProfileData === "function" && typeof window.saveUserProfileLocally === "function") {
                const local = window.getCurrentProfileData();
                for (const key of Object.keys(payload || {})) if (key !== "newYearsEvent") local[key] = (snap.data() || {})[key];
                local.newYearsEvent = state.data;
                window.saveUserProfileLocally(local, { skipRemoteSync: true });
                window.renderCratesButton?.(); window.renderCratesModal?.(); window.updatePearlDisplay?.();
                window.updateSpinWheelUI?.(); window.updateProfileBadgeUI?.(); window.loadEarnedCosmetics?.();
            }
            render();
            if (message && result !== false) window.showNotification?.(message, "success", 4200);
            return result !== false;
        } catch (error) {
            console.warn("New Year's event progress could not save:", error);
            window.showNotification?.("New Year's event progress could not save. Please try again.", "error", 4000);
            return false;
        } finally { state.busy = false; }
    }

    async function findPart(id) {
        const part = PARTS.find(item => item.id === id);
        if (!part) return false;
        return update(event => {
            if (event.part !== 1 || event.found.includes(id)) return false;
            event.found.push(id);
            if (event.found.length === PARTS.length) {
                event.part = 2;
                event.part1RewardClaimed = true;
                return true;
            }
            return true;
        }, `You found a time machine part: ${part.label.replace("Time machine part ", "")}.`);
    }

    async function record(action, amount = 1, detail = "") {
        const userId = user()?.uid;
        if (!state.enabled || !userId || !database()) return;
        const n = Math.max(1, Math.floor(Number(amount) || 1));
        const candidate = action === "win" ? PARTS[0] : action === "crate" ? PARTS[1] : null;
        const partFound = Boolean(candidate && Math.random() < candidate.chance);
        let foundPart = false;
        let startedJourney = false;
        let completedLore = false;
        const saved = await update(async (event, profile) => {
            if (event.part === 1 && ["win", "crate"].includes(action)) {
                if (candidate && partFound && !event.found.includes(candidate.id)) { event.found.push(candidate.id); foundPart = true; }
                if (event.found.length === PARTS.length) {
                    event.part = 2; event.part1RewardClaimed = true;
                    startedJourney = true;
                }
            } else if (event.part === 2) {
                if (action === "infiniteWin" && detail === "sharks") event.progress.infiniteSharks = (Number(event.progress.infiniteSharks) || 0) + n;
                if (action === "infiniteWin" && detail === "rays") event.progress.infiniteRays = (Number(event.progress.infiniteRays) || 0) + n;
                if (action === "infiniteWin" && detail === "mixed") event.progress.infiniteMixed = (Number(event.progress.infiniteMixed) || 0) + n;
                if (action === "dailyWin" && !event.dailyModes.includes(detail)) event.dailyModes.push(detail);
                if (action === "dailyWin") event.progress.dailyModes = event.dailyModes.length;
                if (action === "crate") event.progress.crates = (Number(event.progress.crates) || 0) + n;
                if (action === "wheel") event.progress.wheel = 1;
                if (action === "pearls") event.progress.pearls = (Number(event.progress.pearls) || 0) + n;
                if (action === "species" && detail) {
                    event.species ||= [];
                    if (!event.species.includes(detail)) event.species.push(detail);
                    event.progress.species = event.species.length;
                }
                if (QUESTS.every(quest => (Number(event.progress?.[quest.id]) || 0) >= quest.goal)) {
                    event.allLoreFound = true;
                    if (!event.part2RewardsGranted) {
                        grantPartReward(profile, 5, 300);
                        event.part2RewardsGranted = true;
                        completedLore = true;
                    }
                }
            }
            if (event.part === 2) {
                for (const quest of QUESTS) event.progress[quest.id] = Math.min(quest.goal, Number(event.progress[quest.id]) || 0);
            }
            return true;
        });
        if (saved && foundPart) window.showNotification?.(startedJourney ? "Time machine complete! You received 5 New Year's Crates and 300 Pearls. Gretel needs your help in the past." : `You found a time machine part: ${candidate.label.replace("Time machine part ", "")}.`, "success", 5000);
        if (saved && completedLore) window.showNotification?.("All eight lore fragments found! You received 5 New Year's Crates and 300 Pearls.", "success", 5000);
    }

    function grantPartReward(profile, crates, pearls) {
        const inventory = typeof window.normalizeCrateInventory === "function" ? window.normalizeCrateInventory(profile.crateInventory || {}) : { ...(profile.crateInventory || {}) };
        inventory.newyears = (Number(inventory.newyears) || 0) + crates;
        profile.crateInventory = inventory;
        profile.crateInventoryUpdatedAt = Date.now();
        profile.pearls = (Number(profile.pearls ?? profile.tidePearls) || 0) + pearls;
        delete profile.tidePearls;
        profile.pearlBalanceUpdatedAt = Date.now();
    }

    async function redeemCode() {
        if (!state.enabled) return;
        const input = document.getElementById("newyear-code-input");
        if (input?.value.trim().toUpperCase() !== "NEWYEAR2027") {
            window.showNotification?.("That code doesn't work.", "error", 2600); return;
        }
        const ok = await findPart("code");
        if (ok && input) input.value = "";
    }

    async function solveAnswer(event) {
        event?.preventDefault();
        if (!state.enabled) return;
        const input = document.getElementById("newyear-answer-input");
        if (input?.value.trim().toUpperCase() !== "GRETCHEN") {
            window.showNotification?.("That name doesn't fit the clues. Keep the fragments safe and look again.", "info", 3600); return;
        }
        await update((data, profile) => {
            if (data.part !== 2 || !QUESTS.every(quest => (Number(data.progress?.[quest.id]) || 0) >= quest.goal)) return false;
            if (data.part3RewardsGranted) return false;
            data.part = 3; data.part3RewardsGranted = true;
            const inv = typeof window.normalizeCrateInventory === "function" ? window.normalizeCrateInventory(profile.crateInventory || {}) : { ...(profile.crateInventory || {}) };
            inv.newyears = (Number(inv.newyears) || 0) + 10;
            profile.crateInventory = inv; profile.crateInventoryUpdatedAt = Date.now();
            profile.pearls = (Number(profile.pearls ?? profile.tidePearls) || 0) + 400;
            delete profile.tidePearls;
            profile.pearlBalanceUpdatedAt = Date.now();
            profile.totalXP = (Number(profile.totalXP) || 0) + 10000;
            profile.dailySpinBonusSpins = (Number(profile.dailySpinBonusSpins) || 0) + 3;
            profile.unlockedBadges = [...new Set(["starter", ...(profile.unlockedBadges || []), "gretel"] )];
            if (typeof window.applySharkPassXpGain === "function") window.applySharkPassXpGain(profile, 10000);
            profile.earnedCosmetics = [...(profile.earnedCosmetics || [])];
            if (!profile.earnedCosmetics.some(item => item.imagePath === "images/codePfp/Shark18.png")) profile.earnedCosmetics.push({ name: "Greenland Shark", imagePath: "images/codePfp/Shark18.png", eventReward: true, rarity: "exclusive", source: "New Year 2027" });
            return true;
        }, "Gretel's secret is yours: 10 New Year's Crates, 400 Pearls, 10,000 XP, 3 wheel spins, an exclusive badge and profile picture.");
        if (input) input.value = "";
    }

    async function toggleVisibility() {
        if (!isAdmin() || !database()) return;
        const enabled = !state.enabled;
        const status = document.getElementById("admin-newyears-status");
        if (status) status.textContent = enabled ? "Publishing event for everyone…" : "Hiding event from everyone…";
        try {
            await configRef().set({ enabled, updatedBy: user().uid, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
            state.enabled = enabled;
            render();
        } catch (error) {
            console.warn("New Year event visibility could not be saved:", error);
            if (status) status.textContent = "Could not update event visibility. Try again.";
        }
    }

    window.openNewYearsEventModal = open;
    window.closeNewYearsEventModal = close;
    window.recordNewYearsEventActivity = record;
    window.redeemNewYearsEventCode = redeemCode;
    window.solveNewYearsEvent = solveAnswer;
    window.SharkdleNewYears = { toggleVisibility, isEnabled: () => state.enabled };
    window.addEventListener("sharkdle-profile-ready", refresh);
    window.addEventListener("sharkdle-home-data-ready", refresh);
    window.addEventListener("storage", refresh);
    if (typeof firebase !== "undefined" && typeof firebase.auth === "function") firebase.auth().onAuthStateChanged(() => { refresh(); render(); });
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => {
        const dbRef = database();
        if (!dbRef) return;
        configRef().onSnapshot(snapshot => {
            state.enabled = snapshot.data()?.enabled === true;
            state.configLoaded = true;
            render();
            if (state.enabled && window.location.hash === "#new-years-event") open();
        }, error => {
            state.enabled = false;
            state.configLoaded = true;
            console.warn("New Year event visibility could not load:", error);
            render();
        });
    }, { once: true });
    else if (database()) configRef().onSnapshot(snapshot => {
        state.enabled = snapshot.data()?.enabled === true;
        state.configLoaded = true;
        render();
        if (state.enabled && window.location.hash === "#new-years-event") open();
    }, error => { state.enabled = false; state.configLoaded = true; render(); });
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", refresh, { once: true });
        if (window.location.hash === "#new-years-event") document.addEventListener("DOMContentLoaded", open, { once: true });
    } else {
        refresh();
        if (window.location.hash === "#new-years-event") open();
    }
})();
