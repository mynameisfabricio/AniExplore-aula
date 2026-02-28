import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import Home from '../screens/Home';
import Details from '../screens/Details';

const Stack = createStackNavigator();

export default function Routes() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: {
                    backgroundColor: '#e74c3c',
                },
                headerTintColor: '#fff',
                headerTitleStyle: {
                    fontWeight: 'bold',
                },
            }}
        >
            <Stack.Screen
                name="Home"
                component={Home}
                options={{ title: 'AniExplore - Populares' }}
            />
            <Stack.Screen
                name="Details"
                component={Details}
                options={{ title: 'Detalhes do Anime' }}
            />
        </Stack.Navigator>
    );
}
