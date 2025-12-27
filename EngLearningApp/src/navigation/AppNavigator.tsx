import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DeckListScreen from '../screens/DeckListScreen';
import LearningScreen from '../screens/LearningScreen';
import AddDeckScreen from '../screens/AddDeckScreen';
import AddCardScreen from '../screens/AddCardScreen';
import { RootStackParamList, LearningScreenProps } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="DeckList">
        <Stack.Screen name="DeckList" component={DeckListScreen} options={{ title: 'Decks' }} />
        <Stack.Screen
          name="Learning"
          component={LearningScreen}
          options={({ route }: { route: LearningScreenProps['route'] }) => ({
            title: route.params.deck.title
          })}
        />
        <Stack.Screen name="AddDeck" component={AddDeckScreen} options={{ title: 'Add New Deck' }} />
        <Stack.Screen name="AddCard" component={AddCardScreen} options={{ title: 'Add New Card' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
