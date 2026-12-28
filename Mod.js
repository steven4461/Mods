// Sandboxels Auto-Installer Modpack (Verified Official Mods Only)
const modList = [
    "logicgates.js",
    "betterSettings.js",
    "circuitcore.js",
    "nousersthings.js",
    "ExtraMachines.js",
    "fueled_generators.js",
    "industry.js",
    "chem.js",
    "coresbyp.js",
    "aChefsDream.js",
    "devsnacks.js",
    "liquid_mixing.js",
    "elementsManager.js",
    "morechemistry.js",
    "solubility.js",
    "jaydstuff.js"
    "morefoodsmod.js"
    "sbstuff.js"
];

(function installModpack() {
    // Target Sandboxels' live enabledMods array directly
    if (typeof enabledMods !== "undefined" && Array.isArray(enabledMods)) {
        let added = false;
        for (const mod of newMods) {
            if (!enabledMods.includes(mod)) {
                enabledMods.push(mod);
                added = true;
            }
        }
        if (added) {
            if (typeof saveSettings === "function") {
                saveSettings();
            } else {
                try {
                    localStorage.setItem("enabledMods", JSON.stringify(enabledMods));
                } catch (e) {}
            }
            location.reload();
        }
    }
})();
