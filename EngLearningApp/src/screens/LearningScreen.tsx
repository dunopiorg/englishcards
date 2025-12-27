import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Dimensions, Button } from 'react-native';
import { Card, Deck } from '../types/data';
import { LearningScreenProps } from '../navigation/types';
import { getDecks } from '../utils/storage';

const { width } = Dimensions.get('window');

const LearningScreen = ({ route, navigation }: LearningScreenProps) => {
  const [deck, setDeck] = useState<Deck>(route.params.deck);

  useEffect(() => {
    const loadDeck = async () => {
      const decks = await getDecks();
      const currentDeck = decks.find(d => d.id === route.params.deck.id);
      if (currentDeck) {
        setDeck(currentDeck);
      }
    };

    const unsubscribe = navigation.addListener('focus', loadDeck);
    return unsubscribe;
  }, [navigation, route.params.deck.id]);


  const renderItem = ({ item }: { item: Card }) => (
    <View style={styles.cardContainer}>
      <Text style={styles.mainSentence}>{item.mainSentence}</Text>
      <Text style={styles.exampleSentence}>{item.exampleSentence}</Text>
    </View>
  );

  if (deck.cards.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>This deck has no cards.</Text>
        <Text style={styles.emptyText}>Add your first card!</Text>
        <Button
          title="Add Card"
          onPress={() => navigation.navigate('AddCard', { deckId: deck.id })}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={deck.cards}
        renderItem={renderItem}
        keyExtractor={(_, index) => index.toString()}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
      />
      <View style={styles.addButtonContainer}>
        <Button
          title="Add Card to This Deck"
          onPress={() => navigation.navigate('AddCard', { deckId: deck.id })}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 10,
  },
  cardContainer: {
    width: width - 40,
    height: '80%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    marginHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  mainSentence: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  exampleSentence: {
    fontSize: 18,
    textAlign: 'center',
    color: 'gray',
  },
});

export default LearningScreen;
