// auto_reactor.js - Self-Building Nuclear Power Plant (Category: custom)

// 1. All-in-One Spawner: Place 1 pixel in "custom" to build the entire reactor & backup tank system
elements.auto_reactor = {
    color: ["#ffbe0b", "#fb5607"],
    category: "custom",
    state: "solid",
    tick: function(pixel) {
        const map = [
            "WWWWWWWWWWWWWWWWW",
            "W.......G.......W",
            "W......EEE......W",
            "W..TTTTTTTTTTT..W",
            "W..TLLLLLLLLLT..W",
            "W..TLRRRRRRRLT..W",
            "W..TLRFCRCRFRLT..W",
            "W..TLRFCRCRFRLT..W",
            "W..TLRRRRRRRLT..W",
            "W..TLLLLLLLLLT..W",
            "WWWWWWWWWWWWWWWWW"
        ];
        const key = {
            "W": "rad_shielding", "R": "neutron_reflector", "F": "reactor_fuel",
            "C": "control_rod",   "L": "heavy_coolant",     "T": "backup_fuel_tank",
            "G": "steam_turbine", "E": "wire",              ".": null
        };
        const ox = pixel.x - 8, oy = pixel.y - 6;
        for (let r = 0; r < map.length; r++) {
            for (let c = 0; c < map[r].length; c++) {
                let x = ox + c, y = oy + r;
                if (x > 1 && x < width - 1 && y > 1 && y < height - 1) {
                    if (!isEmpty(x, y)) deletePixel(x, y);
                    if (key[map[r][c]]) createPixel(key[map[r][c]], x, y);
                }
            }
        }
    }
};

// 2. Supporting Reactor Components (All stored in "custom" tab)
elements.reactor_fuel = {
    color: ["#38b000", "#70e000", "#ccff33"],
    behavior: ["XX|CR:neutron%3|XX", "CR:neutron%3|HT:10|CR:neutron%3", "XX|CR:neutron%3|XX"],
    category: "custom",
    state: "solid",
    density: 19100,
    temp: 300,
    tempHigh: 2800,
    stateHigh: "corium",
    conduct: 1,
    tick: function(pixel) {
        pixel.life = (pixel.life || 1800) - 1;
        if (pixel.life <= 0) changePixel(pixel, "depleted_fuel");
    },
    reactions: {
        "neutron": { temp1: 600, chance: 0.25 },
        "heavy_coolant": { temp1: -25, temp2: 30, chance: 0.9 }
    }
};

elements.depleted_fuel = {
    color: "#495057",
    behavior: behaviors.WALL,
    category: "custom",
    state: "solid",
    density: 19200
};

elements.backup_fuel_tank = {
    color: ["#0077b6", "#00b4d8"],
    behavior: behaviors.WALL,
    category: "custom",
    state: "solid",
    density: 9000,
    tick: function(pixel) {
        pixel.reserves = pixel.reserves ?? 8;
        if (pixel.reserves <= 0) { pixel.color = "#343a40"; return; }
        if (pixelTicks % 30 === 0) {
            for (let dx = -5; dx <= 5; dx++) {
                for (let dy = -4; dy <= 4; dy++) {
                    let target = getPixel(pixel.x + dx, pixel.y + dy);
                    if (target && target.element === "depleted_fuel") {
                        changePixel(target, "reactor_fuel");
                        pixel.reserves--;
                        return;
                    }
                }
            }
        }
    }
};

elements.control_rod = {
    color: "#2b2d42",
    behavior: behaviors.WALL,
    category: "custom",
    state: "solid",
    density: 8500,
    conduct: 1,
    tick: function(pixel) {
        if (pixel.temp > 900 || pixel.charge) {
            pixel.temp -= 40;
            for (let dx = -1; dx <= 1; dx++) {
                for (let dy = -1; dy <= 1; dy++) {
                    let p = getPixel(pixel.x + dx, pixel.y + dy);
                    if (p) p.temp -= 35;
                }
            }
        }
    },
    reactions: { "neutron": { elem2: null, chance: 0.95 } }
};

elements.heavy_coolant = {
    color: "#48cae4",
    behavior: behaviors.LIQUID,
    category: "custom",
    state: "liquid",
    density: 1107,
    temp: 25,
    tempHigh: 500,
    stateHigh: "steam",
    conduct: 1
};

elements.steam_turbine = {
    color: "#adb5bd",
    behavior: behaviors.WALL,
    category: "custom",
    state: "solid",
    conduct: 1,
    reactions: { "steam": { elem2: "water", charge: 1, temp1: -10, chance: 0.9 } }
};

elements.neutron_reflector = {
    color: "#3a3b3c",
    behavior: behaviors.WALL,
    category: "custom",
    state: "solid",
    reactions: { "neutron": { elem2: "neutron", temp1: 100, chance: 0.85 } }
};

elements.rad_shielding = {
    color: "#22223b",
    behavior: behaviors.WALL,
    category: "custom",
    state: "solid",
    hardness: 0.95,
    reactions: { "neutron": { elem2: null, chance: 1 }, "radiation": { elem2: null, chance: 1 } }
};

elements.corium = {
    color: ["#ff4d00", "#ff9e00"],
    behavior: ["XX|CR:radiation%5|XX", "M2|HT:25|M2", "M1|M1|M1"],
    category: "custom",
    state: "liquid",
    temp: 3000
};
