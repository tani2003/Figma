


import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import MenuScreen from './src/screens/MenuScreen';
import IngredientScreen from './src/screens/IngredientScreen';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Menu">
        <Stack.Screen name="Menu" component={MenuScreen} options={{ title: 'Party Menu Selection' }} />
        <Stack.Screen name="Ingredients" component={IngredientScreen} options={{ title: 'Ingredient List' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
