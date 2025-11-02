import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Events from '../screens/Events';
import EventDetails from '../screens/EventDetails';

const Stack = createStackNavigator();

export default function EventsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="EventsList" component={Events} options={{ title: 'Upcoming Events' }} />
      <Stack.Screen
        name="EventDetails"
        component={EventDetails}
        options={{
          headerStyle: { backgroundColor: '#2196F3' },
          headerTintColor: '#fff',
          animation: 'slide_from_right',
        }}
      />
    </Stack.Navigator>
  );
}
