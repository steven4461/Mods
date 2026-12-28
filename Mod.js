window.addEventListener("load", function () {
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
    ];

    let current = [];
    try {
        current = JSON.parse(localStorage.getItem("enabledMods")) || [];
    } catch (e) {
        if (typeof enabledMods !== "undefined") current = [...enabledMods];
    }

    let changed = false;
    for (const mod of newMods) {
        if (!current.includes(mod)) {
            current.push(mod);
            changed = true;
        }
    }

    if (changed) {
        localStorage.setItem("enabledMods", JSON.stringify(current));
        if (typeof enabledMods !== "undefined") {
            enabledMods = current;
        }
        if (typeof saveSettings === "function") {
            saveSettings();
        }
        setTimeout(() => location.reload(), 300);
    }
});
