export class ShipSheet extends ActorSheet {
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      classes: ["racoonskypirates", "sheet", "actor", "ship"],
      template: "systems/racoonskypirates/templates/ship-sheet.html",
      width: 700,
      height: 900
    });
  }

  get title() {
    return `${this.actor.name} - Ship`;
  }

  async getData() {
    const context = await super.getData();
    const shipData = this.actor.system;

    context.shipData = shipData;
    context.floatMethods = CONFIG.RSP?.shipFloatMethods || [];
    context.wreckedCars = CONFIG.RSP?.wreckedCars || [];
    context.homeAppliances = CONFIG.RSP?.homeAppliances || [];
    context.carnivalRides = CONFIG.RSP?.carnivalRides || [];
    context.disasterTrack = CONFIG.RSP?.disasterTrack || [];

    // Find selected options to show descriptions
    if (shipData.floatMethod) {
      context.selectedFloatMethod = context.floatMethods.find(m => m.id === shipData.floatMethod);
    }
    if (shipData.wreckedCar) {
      context.selectedCar = context.wreckedCars.find(c => c.id === shipData.wreckedCar);
    }
    if (shipData.homeAppliance) {
      context.selectedAppliance = context.homeAppliances.find(a => a.id === shipData.homeAppliance);
    }
    if (shipData.carnivalRide) {
      context.selectedRide = context.carnivalRides.find(r => r.id === shipData.carnivalRide);
    }

    return context;
  }

  activateListeners(html) {
    super.activateListeners(html);

    // Handle ship customization selections
    html.find(".ship-select").on("change", async (event) => {
      const field = event.currentTarget.dataset.field;
      const value = event.currentTarget.value;

      await this.actor.update({
        [`system.${field}`]: value
      });

      this.render();
    });

    // Handle disaster track checkboxes
    html.find(".disaster-checkbox").on("change", async (event) => {
      const level = parseInt(event.currentTarget.dataset.level);
      const isChecked = event.currentTarget.checked;

      // If checking a level, set disasterTrack to that level
      // If unchecking, set it to level - 1
      const newLevel = isChecked ? level : level - 1;

      await this.actor.update({
        "system.disasterTrack": newLevel
      });

      this.render();
    });
  }
}
