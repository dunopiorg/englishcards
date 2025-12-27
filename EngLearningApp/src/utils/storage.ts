import AsyncStorage from '@react-native-async-storage/async-storage';
import { Deck } from '../types/data';

const DECKS_STORAGE_KEY = 'decks';

export const getDecks = async (): Promise<Deck[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(DECKS_STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error("Failed to fetch decks from storage", e);
    return [];
  }
};

export const saveDecks = async (decks: Deck[]): Promise<void> => {
  try {
    const jsonValue = JSON.stringify(decks);
    await AsyncStorage.setItem(DECKS_STORAGE_KEY, jsonValue);
  } catch (e) {
    console.error("Failed to save decks to storage", e);
  }
};

export const addDeck = async (deck: Deck): Promise<void> => {
    try {
        const currentDecks = await getDecks();
        const updatedDecks = [...currentDecks, deck];
        await saveDecks(updatedDecks);
    } catch (e) {
        console.error("Failed to add deck to storage", e);
    }
};

import { Card } from '../types/data';

export const deleteDeck = async (deckId: string): Promise<void> => {
    try {
        const currentDecks = await getDecks();
        const updatedDecks = currentDecks.filter(deck => deck.id !== deckId);
        await saveDecks(updatedDecks);
    } catch (e) {
        console.error("Failed to delete deck from storage", e);
    }
};

export const addCardToDeck = async (deckId: string, card: Card): Promise<void> => {
    try {
        const currentDecks = await getDecks();
        const updatedDecks = currentDecks.map(deck => {
            if (deck.id === deckId) {
                return {
                    ...deck,
                    cards: [...deck.cards, card],
                };
            }
            return deck;
        });
        await saveDecks(updatedDecks);
    } catch (e) {
        console.error("Failed to add card to deck", e);
    }
};
