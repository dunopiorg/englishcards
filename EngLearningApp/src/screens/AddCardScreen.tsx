import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { addCardToDeck } from '../utils/storage';
import { AddCardScreenProps } from '../navigation/types';

const AddCardScreen = ({ route, navigation }: AddCardScreenProps) => {
  const { deckId } = route.params;
  const [mainSentence, setMainSentence] = useState('');
  const [exampleSentence, setExampleSentence] = useState('');

  const handleAddCard = async () => {
    if (mainSentence.trim() === '' || exampleSentence.trim() === '') {
      Alert.alert('Error', 'Both sentences are required.');
      return;
    }

    const newCard = {
      mainSentence,
      exampleSentence,
    };

    await addCardToDeck(deckId, newCard);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Main Sentence"
        value={mainSentence}
        onChangeText={setMainSentence}
      />
      <TextInput
        style={styles.input}
        placeholder="Example Sentence"
        value={exampleSentence}
        onChangeText={setExampleSentence}
      />
      <Button title="Add Card" onPress={handleAddCard} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 20,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
});

export default AddCardScreen;
