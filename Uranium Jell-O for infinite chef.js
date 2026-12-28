// 1. Unhide the built-in uranium so it appears in the ingredient list
editIngredient("uranium", {
    hidden: false
});

// 2. Create a physical Jell-O ingredient using R74n Shapes
addIngredient("jello", {
    color: "#ff3b3b",
    shape: "trapezoid_full",
    stackShape: "rectangle_round",
    adj: "jiggly",
    a: 0.85,
    keywords: "gelatin,jell-o,wiggle"
});

// 3. Add a physical Uranium Jell-O ingredient
addIngredient("uranium_jello", {
    type: "jello",
    color: "#39ff14",
    glow: "#00ff00",
    adj: "radioactive",
    keywords: "uranium jello,glowing jello"
});

// 4. Add recipes so combining ingredients or using the tool creates the dish
addRecipe("jello+uranium", "uranium jello");
addRecipe("gelatin+sugar+water+uranium", "uranium jello");

// 5. Create the Jell-O Multitool to convert placed ingredients on contact
addTool("jello_multitool", {
    shape: "atom",
    spin: true,
    func: function(placed) {
        if (placed.id === "uranium") {
            changeIngredient(placed, "uranium_jello");
        } else if (placed.id !== "uranium_jello") {
            changeIngredient(placed, "jello");
        }
    }
});
