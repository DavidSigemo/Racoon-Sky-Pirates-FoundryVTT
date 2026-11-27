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

export class RacoonItemData extends foundry.abstract.DataModel {
  static defineSchema() {
    const fields = foundry.data.fields;
    return {
      description: new fields.StringField({ required: false, initial: "" }),
      quantity: new fields.NumberField({ required: false, initial: 1 })
    };
  }
}
