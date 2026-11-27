export class ComplicationCardDialog extends Dialog {
  constructor(cardNumber) {
    const cardPath = `systems/racoonskypirates/cards/${cardNumber}.jpg`;

    const content = `
      <div class="complication-card-display">
        <img src="${cardPath}" alt="Complication Card ${cardNumber}" />
      </div>
    `;

    super(
      {
        title: `Complication Card #${cardNumber}`,
        content: content,
        buttons: {
          close: {
            icon: '<i class="fas fa-times"></i>',
            label: "Close"
          }
        },
        default: "close"
      },
      {
        classes: ["racoonskypirates", "dialog", "complication-card"],
        width: 600,
        height: 800
      }
    );
  }
}
