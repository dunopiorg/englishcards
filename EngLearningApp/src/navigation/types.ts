import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Deck } from '../types/data';

export type RootStackParamList = {
  DeckList: undefined;
  Learning: { deck: Deck };
  AddDeck: undefined;
  AddCard: { deckId: string };
};

export type DeckListScreenProps = NativeStackScreenProps<RootStackParamList, 'DeckList'>;
export type LearningScreenProps = NativeStackScreenProps<RootStackParamList, 'Learning'>;
export type AddDeckScreenProps = NativeStackScreenProps<RootStackParamList, 'AddDeck'>;
export type AddCardScreenProps = NativeStackScreenProps<RootStackParamList, 'AddCard'>;
