export class ComplicationCardManager {
  static getDrawnCards() {
    return game.settings.get("racoonskypirates", "drawnCards") || [];
  }

  static setDrawnCards(cards) {
    game.settings.set("racoonskypirates", "drawnCards", cards);
  }

  static drawCard() {
    let drawnCards = this.getDrawnCards();

    // If all 60 cards have been drawn, reset the list
    if (drawnCards.length >= 60) {
      drawnCards = [];
    }

    // Find a card that hasn't been drawn yet
    let cardNumber;
    let attempts = 0;
    do {
      cardNumber = Math.floor(Math.random() * 60) + 1;
      attempts++;
    } while (drawnCards.includes(cardNumber) && attempts < 100);

    // Add to drawn cards list
    drawnCards.push(cardNumber);
    this.setDrawnCards(drawnCards);

    return cardNumber;
  }

  static getRemainingCards() {
    const drawnCards = this.getDrawnCards();
    return 60 - drawnCards.length;
  }
}
