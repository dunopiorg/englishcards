import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { addDeck } from '../utils/storage';
import { AddDeckScreenProps } from '../navigation/types';

const AddDeckScreen = ({ navigation }: AddDeckScreenProps) => {
  const [title, setTitle] = useState('');

  const handleAddDeck = async () => {
    if (title.trim() === '') {
      Alert.alert('Error', 'Deck title cannot be empty.');
      return;
    }

    const newDeck = {
      id: Date.now().toString(),
      title: title,
      cards: [],
    };

    await addDeck(newDeck);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Enter Deck Title"
        value={title}
        onChangeText={setTitle}
      />
      <Button
        title="Create Deck"
        onPress={handleAddDeck}
      />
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

export default AddDeckScreen;
