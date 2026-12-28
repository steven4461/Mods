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
    let savedMods = [];
    try {
        savedMods = JSON.parse(localStorage.getItem("enabledMods")) || [];
    } catch (e) {
        savedMods = Array.isArray(window.enabledMods) ? [...window.enabledMods] : [];
    }

    let addedAny = false;

    for (const mod of modList) {
        const modPath = `mods/${mod}`;
        if (!savedMods.includes(modPath)) {
            savedMods.push(modPath);
            addedAny = true;
        }
    }

    if (addedAny) {
        localStorage.setItem("enabledMods", JSON.stringify(savedMods));
        if (Array.isArray(window.enabledMods)) {
            window.enabledMods = savedMods;
        }
        location.reload();
    }
})();
Giant stuff
