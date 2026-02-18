import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Lista from './pagescomponents/lista.js';  // Tela inicial
import Home from './pagescomponents/evento.js';    // Tela CRUD

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Lista">
        
        {/* Tela inicial */}
        <Stack.Screen 
          name="Lista" 
          component={Lista} 
          options={{ title: 'Bem-vindo' }} 
        />

        {/* Tela CRUD */}
        <Stack.Screen 
          name="Home" 
          component={Home} 
          options={{ title: 'Lista de Afazeres' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
