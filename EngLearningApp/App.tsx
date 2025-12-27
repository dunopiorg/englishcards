/**
 * @format
 */
import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { getDecks, saveDecks } from './src/utils/storage';
import { Deck } from './src/types/data';

const INITIAL_DECK: Deck[] = [
    {
        id: '1',
        title: 'Basic English Sentences',
        cards: [
            { mainSentence: 'Hello, how are you?', exampleSentence: 'A common greeting.' },
            { mainSentence: 'What is your name?', exampleSentence: 'Used to ask for someone\'s name.' },
            { mainSentence: 'I am learning English.', exampleSentence: 'A useful phrase for beginners.' },
        ],
    },
];

function App() {
  useEffect(() => {
    const initializeData = async () => {
      const decks = await getDecks();
      if (decks.length === 0) {
        await saveDecks(INITIAL_DECK);
        console.log('Initial deck saved.');
      } else {
        console.log('Decks already exist.');
      }
    };

    initializeData();
  }, []);

  return (
    <SafeAreaProvider>
      <AppNavigator />
    </SafeAreaProvider>
  );
}

export default App;
