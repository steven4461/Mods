// auto_reactor.js - Smart Border-Scanning 51x27 Nuclear Power Plant (Category: custom)

elements.auto_reactor = {
    color: ["#ffbe0b", "#fb5607"],
    category: "custom",
    state: "solid",
    tick: function(pixel) {
        const rle = [
            "51W", "W49.W", "W12.5G15.5G12.W", "W10.9E11.9E10.W",
            "W14.E21.E14.W", "W14.E21.E14.W", "W4.43T4.W",
            "W4.T41LT4.W", "W4.T41LT4.W", "W4.T6L29R6LT4.W",
            "W4.T6LR27.R6LT4.W", "W4.T6LR3.21F3.R6LT4.W", "W4.T6LR3.21C3.R6LT4.W",
            "W4.T6LR3.21F3.R6LT4.W", "W4.T6LR3.21C3.R6LT4.W", "W4.T6LR3.21F3.R6LT4.W",
            "W4.T6LR3.21C3.R6LT4.W", "W4.T6LR3.21F3.R6LT4.W", "W4.T6LR27.R6LT4.W",
            "W4.T6L29R6LT4.W", "W4.T41LT4.W", "W4.T41LT4.W",
            "W4.T41LT4.W", "W4.T41LT4.W", "W4.43T4.W", "W49.W", "51W"
        ];
        const key = {
            "W": "rad_shielding", "R": "neutron_reflector", "F": "reactor_fuel",
            "C": "control_rod",   "L": "heavy_coolant",     "T": "backup_fuel_tank",
            "G": "steam_turbine", "E": "wire",              ".": null
        };
        const rows = rle.map(r => r.replace(/(\d+)([A-Z.])/g, (_, n, ch) => ch.repeat(+n)));
        const h = rows.length, w = rows[0].length, pad = 4;

        // Smart Border Scan: Clamp origin so all 4 walls stay at least `pad` pixels inside edges
        const ox = Math.max(pad, Math.min(width - w - pad, pixel.x - Math.floor(w / 2)));
        const oy = Math.max(pad, Math.min(height - h - pad, pixel.y - Math.floor(h / 2)));

        deletePixel(pixel.x, pixel.y); // Remove spawner if placed outside the clamped footprint
        for (let r = 0; r < h; r++) {
            for (let c = 0; c < w; c++) {
                let x = ox + c, y = oy + r;
                if (x > 0 && x < width - 1 && y > 0 && y < height - 1) {
                    if (!isEmpty(x, y)) deletePixel(x, y);
                    if (key[rows[r][c]]) createPixel(key[rows[r][c]], x, y);
                }
            }
        }
    }
};

elements.reactor_fuel = {
    color: ["#38b000", "#70e000", "#ccff33"],
    behavior: ["XX|CR:neutron%3|XX", "CR:neutron%3|HT:12|CR:neutron%3", "XX|CR:neutron%3|XX"],
    category: "custom",
    state: "solid",
    density: 19100,
    temp: 300,
    tempHigh: 2800,
    stateHigh: "corium",
    conduct: 1,
    tick: function(pixel) {
        pixel.life = (pixel.life || 2400) - 1;
        if (pixel.life <= 0) changePixel(pixel, "depleted_fuel");
    },
    reactions: {
        "neutron": { temp1: 650, chance: 0.25 },
        "heavy_coolant": { temp1: -30, temp2: 35, chance: 0.9 }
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
        pixel.reserves = pixel.reserves ?? 12;
        if (pixel.reserves <= 0) { pixel.color = "#343a40"; return; }
        if (pixelTicks % 20 === 0) {
            for (let dx = -16; dx <= 16; dx++) {
                for (let dy = -12; dy <= 12; dy++) {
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
        if (pixel.temp > 850 || pixel.charge) {
            pixel.temp -= 50;
            for (let dx = -2; dx <= 2; dx++) {
                for (let dy = -2; dy <= 2; dy++) {
                    let p = getPixel(pixel.x + dx, pixel.y + dy);
                    if (p) p.temp -= 40;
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
    reactions: { "steam": { elem2: "water", charge: 1, temp1: -15, chance: 0.9 } }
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
