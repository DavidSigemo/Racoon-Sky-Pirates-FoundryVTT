import { RacoonSheet } from "./js/sheets/racoon-sheet.js";
import { RacoonData, HouseData, RacoonItemData } from "./js/data/models.mjs";
import { RACOONS, APPROACHES } from "./js/config.mjs";
import { ComplicationCardManager } from "./js/cards/manager.mjs";

console.log("Racoon Sky Pirates | Loading system");

Hooks.once("init", () => {
  console.log("Racoon Sky Pirates | Initializing");

  // Register data models
  CONFIG.Actor.dataModels.racoon = RacoonData;
  CONFIG.Actor.dataModels.house = HouseData;
  CONFIG.Item.dataModels.item = RacoonItemData;

  CONFIG.Actor.typeLabels = {
    racoon: "Racoon",
    house: "House"
  };

  CONFIG.Item.typeLabels = {
    item: "Item"
  };

  Actors.unregisterSheet("core", ActorSheet);
  Actors.registerSheet("racoonskypirates", RacoonSheet, {
    types: ["racoon"],
    makeDefault: true
  });

  // Register game settings
  game.settings.register("racoonskypirates", "drawnCards", {
    name: "Drawn Complication Cards",
    scope: "world",
    config: false,
    type: Array,
    default: []
  });

  // Register racoons and approaches
  CONFIG.RSP = {
    racoons: RACOONS,
    approaches: APPROACHES
  };
  console.log("Racoon Sky Pirates | Registered", Object.keys(RACOONS).length, "racoons");

  // Register Handlebars helpers
  Handlebars.registerHelper("joinArray", function(array, separator = ", ") {
    if (!Array.isArray(array)) return "";
    return array.join(separator);
  });

  Handlebars.registerHelper("eq", function(a, b) {
    return a === b;
  });
});

Hooks.once("ready", () => {
  console.log("Racoon Sky Pirates | System Ready");
});
