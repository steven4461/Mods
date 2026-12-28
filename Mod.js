(function () {
    const newMods = [
        "mods/logicgates.js",
        "mods/betterSettings.js",
        "mods/circuitcore.js",
        "mods/nousersthings.js",
        "mods/ExtraMachines.js",
        "mods/fueled_generators.js",
        "mods/industry.js",
        "mods/chem.js",
        "mods/coresbyp.js",
        "mods/aChefsDream.js",
        "mods/devsnacks.js",
        "mods/liquid_mixing.js",
        "mods/elementsManager.js",
        "mods/morechemistry.js",
        "mods/solubility.js",
        "mods/jaydstuff.js"
    ];

    function install() {
        let list = [];
        try {
            const raw = localStorage.getItem("enabledMods");
            if (raw) {
                list = JSON.parse(raw);
            } else if (typeof enabledMods !== "undefined") {
                list = Array.from(enabledMods);
            }
        } catch (e) {
            if (typeof enabledMods !== "undefined") {
                list = Array.from(enabledMods);
            }
        }

        let changed = false;
        for (const mod of newMods) {
            if (!list.includes(mod)) {
                list.push(mod);
                changed = true;
            }
        }

        if (changed) {
            localStorage.setItem("enabledMods", JSON.stringify(list));
            if (typeof enabledMods !== "undefined") {
                if (enabledMods instanceof Set) {
                    list.forEach(m => enabledMods.add(m));
                } else if (Array.isArray(enabledMods)) {
                    enabledMods.length = 0;
                    enabledMods.push(...list);
                }
            }
            if (typeof saveSettings === "function") {
                saveSettings();
            }
            location.reload();
        }
    }

    if (typeof runAfterLoad === "function") {
        runAfterLoad(install);
    } else {
        setTimeout(install, 800);
    }
})();
