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

function installModpack() {
    if (typeof enabledMods === "undefined" || !Array.isArray(enabledMods)) return;

    let changed = false;
    for (const mod of newMods) {
        if (!enabledMods.includes(mod)) {
            enabledMods.push(mod);
            changed = true;
        }
    }

    if (changed) {
        localStorage.setItem("enabledMods", JSON.stringify(enabledMods));
        if (typeof saveSettings === "function") {
            saveSettings();
        }
        location.reload();
    }
}

if (typeof runAfterLoad === "function") {
    runAfterLoad(installModpack);
} else {
    setTimeout(installModpack, 500);
}
