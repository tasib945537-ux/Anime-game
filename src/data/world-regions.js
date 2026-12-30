// Data-only world scale and region registry for the planned connected five-country world.
// Region content is a design registry; only Aurelia / Greenfield is currently present in the playable scene.
export const WORLD_SCALE = Object.freeze({
  units: "Three.js world units; 1 unit is treated as approximately 1 metre for planning",
  countrySpan: 900,
  chunkSize: 120,
  activeChunkRadius: 1,
  playerWalkSpeed: 5,
  playerRunSpeed: 9,
  streaming: "planned; not implemented in the current prototype"
});

export const WORLD_REGIONS = Object.freeze([
  { id: "aurelia", name: "Aurelia", title: "The Central Crown", center: [0, 0], palette: ["#b9a27b", "#789a70"], climate: "temperate", status: "playable_slice", settlements: ["Greenfield", "Bellwood", "Rivermead"], dungeons: ["Old Royal Catacombs", "Sunken Archive", "Forgotten Watchtower"] },
  { id: "eldergreen", name: "Eldergreen", title: "The Living Wilds", center: [-900, -120], palette: ["#356f4d", "#8dbb72"], climate: "humid_forest", status: "planned", settlements: ["Fernhollow", "Mossbridge", "Willowrest"], dungeons: ["Rootheart Hollow", "Verdant Shrine", "Hollowbark Labyrinth"] },
  { id: "frostveil", name: "Frostveil", title: "The Northern Realm", center: [-420, -900], palette: ["#9fc7df", "#dceaf0"], climate: "snow", status: "planned", settlements: ["Snowhaven", "Pinewatch", "Crystalford"], dungeons: ["Glacial Vault", "Whitefang Caverns", "Frozen Observatory"] },
  { id: "emberfall", name: "Emberfall", title: "The Volcanic Frontier", center: [900, -220], palette: ["#5d4140", "#c66a3e"], climate: "volcanic", status: "planned", settlements: ["Cinderbrook", "Ashenrest", "Forgepoint"], dungeons: ["Emberdeep Mine", "Magmaheart Temple", "Obsidian Labyrinth"] },
  { id: "azurea", name: "Azurea", title: "The Eastern Seas", center: [420, 850], palette: ["#367f9e", "#d2c59b"], climate: "coastal", status: "planned", settlements: ["Tideglass", "Coralbay", "Windharbor"], dungeons: ["Drowned Palace", "Pearl Trench Ruins", "Stormspire Lighthouse"] }
]);

export function getRegionById(id) {
  return WORLD_REGIONS.find(region => region.id === id) ?? null;
}
