import { ComplicationCardDialog } from "../dialogs/complication-card.js";
import { ComplicationCardManager } from "../cards/manager.mjs";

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
    const racoonKey = this.actor.getFlag("racoonskypirates", "racoonKey");

    // Pass all racoons to template for dropdown
    context.racoons = CONFIG.RSP?.racoons || {};
    context.selectedRacoon = racoonKey;

    if (racoonKey && CONFIG.RSP?.racoons?.[racoonKey]) {
      context.racoon = CONFIG.RSP.racoons[racoonKey];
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
  }

  activateListeners(html) {
    super.activateListeners(html);

    // Handle racoon selection dropdown
    html.find("#racoon-select").on("change", async (event) => {
      const racoonKey = event.currentTarget.value;
      if (racoonKey && CONFIG.RSP?.racoons?.[racoonKey]) {
        await this.actor.setFlag("racoonskypirates", "racoonKey", racoonKey);
        await this.actor.update({ name: CONFIG.RSP.racoons[racoonKey].name });
        this.render();
      }
    });

    // Handle approach buttons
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
    const racoonKey = this.actor.getFlag("racoonskypirates", "racoonKey");
    const racoonData = CONFIG.RSP?.racoons?.[racoonKey];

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

    let contentHtml = `
      <div class="racoon-roll">
        <h3>${this.actor.name} rolls with <strong>${approach}</strong></h3>
        <div class="roll-result">
          <p><strong>Rolled:</strong> ${actionNumber}</p>
          <p><strong>Action:</strong> ${action.name}</p>
          <p><strong>Action Approaches:</strong> ${action.approaches.length > 0 ? action.approaches.join(", ") : "—"}</p>
          <p class="result ${isHelpful ? "helpful" : "unhelpful"}"><strong>${result}</strong></p>
        </div>
    `;

    // Add complication card button for unhelpful results
    if (!isHelpful) {
      contentHtml += `
        <div class="complication-button-container">
          <button type="button" class="draw-complication-button" data-actor-id="${this.actor.id}">
            <i class="fas fa-cards"></i> Draw Complication Card
          </button>
        </div>
      `;
    }

    contentHtml += `
      </div>
    `;

    const chatData = {
      user: game.user.id,
      speaker: ChatMessage.getSpeaker({ actor: this.actor }),
      content: contentHtml
    };

    const message = await ChatMessage.create(chatData);

    // Add click handler for complication button
    if (!isHelpful) {
      Hooks.once("renderChatMessage", (msg, html) => {
        if (msg.id === message.id) {
          html.find(".draw-complication-button").on("click", async (event) => {
            event.preventDefault();
            const cardNumber = ComplicationCardManager.drawCard();
            const remaining = ComplicationCardManager.getRemainingCards();
            const cardPath = `systems/racoonskypirates/cards/${cardNumber}.jpg`;

            const complicationContent = `
              <div class="complication-card-drawn">
                <h3>Complication Card #${cardNumber}</h3>
                <img src="${cardPath}" alt="Complication Card ${cardNumber}" />
                <p class="remaining-cards">${remaining} cards remaining in deck</p>
              </div>
            `;

            const complicationData = {
              user: game.user.id,
              speaker: ChatMessage.getSpeaker({ actor: this.actor }),
              content: complicationContent
            };

            await ChatMessage.create(complicationData);
          });
        }
      });
    }
  }
}
