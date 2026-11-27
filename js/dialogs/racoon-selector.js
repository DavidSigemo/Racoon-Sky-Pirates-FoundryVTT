export class RacoonSelector extends Dialog {
  constructor(actor, dialogData = {}, options = {}) {
    const template = game.system.template;
    const racoons = template?.racoons || {};

    const racoonOptions = Object.entries(racoons)
      .map(([key, data]) => `<option value="${key}">${data.name} - ${data.subtitle}</option>`)
      .join("");

    const content = `
      <div class="racoon-selector">
        <p>Select which racoon you want to play:</p>
        <select id="racoon-select" style="width: 100%; padding: 8px; margin: 10px 0; font-size: 14px;">
          <option value="">-- Choose a Racoon --</option>
          ${racoonOptions}
        </select>
      </div>
    `;

    const buttons = {
      select: {
        icon: '<i class="fas fa-check"></i>',
        label: "Select",
        callback: (html) => {
          const racoonKey = html.find("#racoon-select").val();
          if (racoonKey) {
            actor.setFlag("racoonskypirates", "racoonKey", racoonKey);
            actor.update({ name: racoons[racoonKey].name });
          }
        }
      },
      cancel: {
        icon: '<i class="fas fa-times"></i>',
        label: "Cancel"
      }
    };

    super(
      {
        title: "Select Your Racoon",
        content: content,
        buttons: buttons,
        default: "select"
      },
      { ...options, classes: ["racoonskypirates", "dialog", "racoon-selector"] }
    );

    this.actor = actor;
  }
}
