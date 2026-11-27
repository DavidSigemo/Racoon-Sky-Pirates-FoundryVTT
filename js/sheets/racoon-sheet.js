import { RacoonSelector } from "../dialogs/racoon-selector.js";

export class RacoonSheet extends ActorSheet {
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      classes: ["racoonskypirates", "sheet", "actor", "racoon"],
      template: "systems/racoonskypirates/templates/racoon-sheet.html",
      width: 700,
      height: 800,
      tabs: [{ navSelector: ".sheet-tabs", contentSelector: ".sheet-body", initial: "details" }]
    });
  }

  get title() {
    return `${this.actor.name} - Racoon Sky Pirates`;
  }

  async getData() {
    const context = await super.getData();
    const template = game.system.template;
    const racoonKey = this.actor.getFlag("racoonskypirates", "racoonKey");

    if (racoonKey && template?.racoons?.[racoonKey]) {
      context.racoon = template.racoons[racoonKey];
    } else {
      context.racoon = {
        subtitle: "",
        approaches: ["Approach 1", "Approach 2", "Approach 3"],
        actions: Array.from({ length: 12 }, (_, i) => ({
          number: i + 1,
          name: "",
          approaches: []
        }))
      };
    }

    return context;
  }

  async _onRender(context, options) {
    await super._onRender(context, options);

    const racoonKey = this.actor.getFlag("racoonskypirates", "racoonKey");
    if (!racoonKey) {
      new RacoonSelector(this.actor).render(true);
    }
  }

  activateListeners(html) {
    super.activateListeners(html);

    html.find(".approach-button").on("click", (event) => {
      event.preventDefault();
      const approach = event.currentTarget.dataset.approach;
      this.rollApproach(approach);
    });
  }

  async rollApproach(approach) {
    const roll = new Roll("1d12");
    await roll.evaluate();

    const actionNumber = roll.total;
    const template = game.system.template;
    const racoonKey = this.actor.getFlag("racoonskypirates", "racoonKey");
    const racoonData = template?.racoons?.[racoonKey];

    if (!racoonData) {
      ui.notifications.error("Racoon data not found");
      return;
    }

    const action = racoonData.actions.find(a => a.number === actionNumber);
    if (!action) {
      ui.notifications.error("Action not found");
      return;
    }

    const isHelpful = action.approaches.includes(approach);
    const result = isHelpful ? "Helpful ✓" : "Unhelpful ✗";

    const chatData = {
      user: game.user.id,
      speaker: ChatMessage.getSpeaker({ actor: this.actor }),
      content: `
        <div class="racoon-roll">
          <h3>${this.actor.name} rolls with <strong>${approach}</strong></h3>
          <div class="roll-result">
            <p><strong>Rolled:</strong> ${actionNumber}</p>
            <p><strong>Action:</strong> ${action.name}</p>
            <p><strong>Action Approaches:</strong> ${action.approaches.length > 0 ? action.approaches.join(", ") : "—"}</p>
            <p class="result ${isHelpful ? "helpful" : "unhelpful"}"><strong>${result}</strong></p>
          </div>
        </div>
      `
    };

    await ChatMessage.create(chatData);
  }
}
