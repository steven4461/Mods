// Sandboxels Modpack Loader (18 Mods - Joke Category Removed)
(function() {
  const modsToLoad = [
    "mods/logicgates.js",
    "mods/betterSettings.js",
    "mods/ExtraMachines.js",
    "mods/fueled_generators.js",
    "mods/industry.js",
    "mods/circuitcore.js",
    "mods/chem.js",
    "mods/combustion.js",
    "mods/wifi.js",
    "mods/coresbyp.js",
    "mods/Seed.js",
    "mods/Add-on-AI.js",
    "mods/Reactor.js",
    "mods/aChefsDream.js",
    "mods/devsnacks.js",
    "mods/liquid_mixing.js",
    "mods/elementsManager.js",
    "mods/morefoodsmod.js"
  ];

  let enabledMods = JSON.parse(localStorage.getItem("enabledMods") || "[]");
  let changed = false;

  // Remove sbstuff.js if it is currently enabled
  if (enabledMods.includes("mods/sbstuff.js")) {
    enabledMods = enabledMods.filter(mod => mod !== "mods/sbstuff.js");
    changed = true;
  }

  // Add the remaining 18 mods if not already enabled
  modsToLoad.forEach(mod => {
    if (!enabledMods.includes(mod)) {
      enabledMods.push(mod);
      changed = true;
    }
  });

  if (changed) {
    localStorage.setItem("enabledMods", JSON.stringify(enabledMods));
    location.reload();
  }
})();
