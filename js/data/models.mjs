export class RacoonData extends foundry.abstract.DataModel {
  static defineSchema() {
    const fields = foundry.data.fields;
    return {
      character: new fields.StringField({ required: true, initial: "" }),
      approaches: new fields.ArrayField(new fields.StringField(), { initial: [] })
    };
  }
}

export class HouseData extends foundry.abstract.DataModel {
  static defineSchema() {
    const fields = foundry.data.fields;
    return {
      description: new fields.StringField({ required: false, initial: "" })
    };
  }
}

export class ShipData extends foundry.abstract.DataModel {
  static defineSchema() {
    const fields = foundry.data.fields;
    return {
      floatMethod: new fields.StringField({ required: false, initial: "" }),
      wreckedCar: new fields.StringField({ required: false, initial: "" }),
      homeAppliance: new fields.StringField({ required: false, initial: "" }),
      carnivalRide: new fields.StringField({ required: false, initial: "" }),
      disasterTrack: new fields.NumberField({ required: false, initial: 0, min: 0, max: 6 })
    };
  }
}

export class RacoonItemData extends foundry.abstract.DataModel {
  static defineSchema() {
    const fields = foundry.data.fields;
    return {
      description: new fields.StringField({ required: false, initial: "" }),
      quantity: new fields.NumberField({ required: false, initial: 1 })
    };
  }
}
