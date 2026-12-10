(() => {
    const shortcut = document.querySelector(".sharchive-shortcut");
    if (!shortcut) return;

    const dialog = document.createElement("dialog");
    dialog.id = "sharchive-dialog";
    dialog.setAttribute("aria-labelledby", "sharchive-dialog-title");
    dialog.innerHTML = `
        <div class="sharchive-dialog-header">
            <div class="sharchive-dialog-heading">
                <h2 id="sharchive-dialog-title">Sharchive</h2>
                <span class="sharchive-count" role="status"></span>
                <button class="sharchive-close" type="button" aria-label="Close Sharchive">×</button>
            </div>
            <input type="search" aria-label="Search the Sharchive" placeholder="Search by species name or trait…" autocomplete="off" autofocus>
        </div>
        <div class="sharchive-table-scroll" role="region" aria-label="Species table" tabindex="0">
            <table>
                <thead><tr>
                    <th scope="col">Species</th><th scope="col">Order</th><th scope="col">Family</th>
                    <th scope="col">Genus</th><th scope="col">Size</th><th scope="col">Depth</th>
                    <th scope="col">Discovery year</th>
                </tr></thead>
                <tbody></tbody>
            </table>
        </div>`;
    document.body.append(dialog);

    const search = dialog.querySelector("input");
    const count = dialog.querySelector(".sharchive-count");
    const scroll = dialog.querySelector(".sharchive-table-scroll");
    const tableBody = dialog.querySelector("tbody");
    const species = new Map();
    for (const record of [...(window.sharks ?? []), ...(window.rays ?? [])]) {
        if (!species.has(record.name)) species.set(record.name, record);
    }
    const fields = ["name", "order", "family", "genus", "size", "depth", "yod"];
    const catalogue = [...species.values()].sort((a, b) => a.name.localeCompare(b.name)).map(record => {
        const cells = fields.map(field => record[field] ?? "—");
        const scientificName = getVisibleScientificName(record);
        return { cells, scientificName, searchable: [...cells, scientificName].join(" ").toLowerCase() };
    });

    function render() {
        const terms = search.value.trim().toLowerCase().split(/\s+/);
        const matches = catalogue.filter(record => terms.every(term => record.searchable.includes(term)));
        const rows = document.createDocumentFragment();
        for (const { cells, scientificName } of matches) {
            const row = rows.appendChild(document.createElement("tr"));
            const name = row.appendChild(document.createElement("th"));
            name.scope = "row";
            name.textContent = cells[0];
            if (scientificName) {
                const label = name.appendChild(document.createElement("small"));
                label.className = "species-scientific-name";
                label.textContent = scientificName;
            }
            for (const value of cells.slice(1)) row.insertCell().textContent = value;
        }
        if (!matches.length) {
            const cell = rows.appendChild(document.createElement("tr")).insertCell();
            cell.colSpan = fields.length;
            cell.textContent = "No species match your search.";
        }
        tableBody.replaceChildren(rows);
        count.textContent = `${matches.length.toLocaleString()} of ${catalogue.length.toLocaleString()} species`;
        scroll.scrollTop = 0;
    }

    function signalSharchiveOpened() {
        try {
            localStorage.setItem("sharkdleSharchiveOpened", `${Date.now()}:${Math.random()}`);
        } catch {
            // Browsing the catalogue still works when storage is unavailable.
        }
    }

    shortcut.addEventListener("click", () => {
        search.value = "";
        render();
        scroll.scrollLeft = 0;
        dialog.showModal();
        signalSharchiveOpened();
    });
    search.addEventListener("input", render);
    dialog.querySelector(".sharchive-close").addEventListener("click", () => dialog.close());
    window.addEventListener("storage", event => {
        if (dialog.open && event.key === "sharkdleNoMercyStarted" && event.newValue) signalSharchiveOpened();
    });
})();
