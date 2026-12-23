// Universal Freeze-Dry Generator for Sandboxels
runAfterLoad(function() {
  // Lighten/desaturate colors to give freeze-dried items a chalky look
  function chalkifyColor(colorInput) {
    const colors = Array.isArray(colorInput) ? colorInput : [colorInput || "#cccccc"];
    return colors.map(hex => {
      if (typeof hex !== "string" || !hex.startsWith("#")) return "#e6e6e6";
      let clean = hex.replace("#", "");
      if (clean.length === 3) clean = clean.split("").map(c => c + c).join("");
      let r = parseInt(clean.substring(0, 2), 16) || 200;
      let g = parseInt(clean.substring(2, 4), 16) || 200;
      let b = parseInt(clean.substring(4, 6), 16) || 200;
      r = Math.min(255, Math.round(r + (255 - r) * 0.45));
      g = Math.min(255, Math.round(g + (255 - g) * 0.45));
      b = Math.min(255, Math.round(b + (255 - b) * 0.45));
      return "#" + [r, g, b].map(v => v.toString(16).padStart(2, "0")).join("");
    });
  }

  // Snapshot all currently loaded elements so we don't freeze-dry a freeze-dried item
  const originalElements = Object.keys(elements);

  originalElements.forEach(name => {
    const el = elements[name];
    // Skip tools, hidden UI items, or elements that already have a freeze-dried version
    if (!el || el.tool || el.category === "tools" || name.startsWith("freeze_dried_")) return;

    const fdName = "freeze_dried_" + name;
    if (elements[fdName]) return;

    // Create the new freeze-dried element as a crumbly powder/solid
    elements[fdName] = {
      name: "Freeze-Dried " + (el.name || name.replace(/_/g, " ")),
      color: chalkifyColor(el.color),
      behavior: behaviors.POWDER,
      category: "Freeze-Dried",
      state: "solid",
      density: Math.max(50, (el.density || 500) * 0.25),
      temp: -20,
      tempHigh: el.tempHigh || 200,
      stateHigh: el.stateHigh || "ash",
      burn: el.burn || 30,
      burnTime: el.burnTime || 60,
      // Rehydrate back into the original item when touching water
      reactions: {
        "water": { elem1: name, elem2: null, chance: 0.25 }
      }
    };
  });

  // Add a universal "Freeze Dry" tool to the Tools/Special tab
  elements.universal_freeze_dry = {
    name: "Freeze Dry All",
    color: ["#a8f0ff", "#e0faff", "#ffffff"],
    tool: function(pixel) {
      const target = "freeze_dried_" + pixel.element;
      if (elements[target]) {
        changePixel(pixel, target);
        pixel.temp = -40;
      }
    },
    category: "tools"
  };
});
