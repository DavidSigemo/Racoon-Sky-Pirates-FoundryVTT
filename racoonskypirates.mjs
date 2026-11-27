import { RacoonSheet } from "./js/sheets/racoon-sheet.js";

Hooks.once("init", () => {
  console.log("Racoon Sky Pirates | Initializing System");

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

  // Register racoons and approaches from template
  const template = game.system.template;
  if (template?.racoons) {
    CONFIG.RSP = {
      racoons: template.racoons,
      approaches: template.approaches
    };
    console.log("Racoon Sky Pirates | Registered", Object.keys(template.racoons).length, "racoons");
  }

  // Register Handlebars helpers
  Handlebars.registerHelper("joinArray", function(array, separator = ", ") {
    if (!Array.isArray(array)) return "";
    return array.join(separator);
  });
});

Hooks.once("ready", () => {
  console.log("Racoon Sky Pirates | System Ready");
});
