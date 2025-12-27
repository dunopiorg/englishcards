import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Button, Alert } from 'react-native';
import { Deck } from '../types/data';
import { getDecks, deleteDeck } from '../utils/storage';
import { DeckListScreenProps } from '../navigation/types';

const DeckListScreen = ({ navigation }: DeckListScreenProps) => {
  const [decks, setDecks] = useState<Deck[]>([]);

  const loadDecks = async () => {
    const storedDecks = await getDecks();
    setDecks(storedDecks);
  };

  useEffect(() => {
    loadDecks(); // Load decks on initial render as well
    const unsubscribe = navigation.addListener('focus', loadDecks);
    return unsubscribe;
  }, [navigation]);

  const handleDeleteDeck = (deckId: string) => {
    Alert.alert(
      "Delete Deck",
      "Are you sure you want to delete this deck?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          onPress: async () => {
            await deleteDeck(deckId);
            loadDecks(); // Refresh the list
          },
          style: "destructive"
        },
      ]
    );
  };

  const renderItem = ({ item }: { item: Deck }) => (
    <View style={styles.deckItemContainer}>
      <TouchableOpacity
        style={styles.deckItemTouchable}
        onPress={() => navigation.navigate('Learning', { deck: item })}
      >
        <Text style={styles.deckTitle}>{item.title}</Text>
        <Text style={styles.cardCount}>{item.cards.length} cards</Text>
      </TouchableOpacity>
      <Button title="Delete" onPress={() => handleDeleteDeck(item.id)} color="red" />
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={decks}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />
      <Button
        title="Add New Deck"
        onPress={() => navigation.navigate('AddDeck')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  deckItemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    padding: 10,
    marginVertical: 8,
    borderRadius: 8,
  },
  deckItemTouchable: {
    flex: 1,
  },
  deckTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  cardCount: {
    fontSize: 14,
    color: 'gray',
    marginTop: 4,
  }
});

export default DeckListScreen;
