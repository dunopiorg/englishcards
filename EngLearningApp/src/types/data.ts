export interface Card {
  mainSentence: string;
  exampleSentence: string;
}

export interface Deck {
  id: string;
  title: string;
  cards: Card[];
}
