import React from 'react';
import { View, Text } from 'react-native';

export default function Bienvenida() {
  return (
    <View className="flex-1 items-center justify-center bg-blue-500 p-4">
      <Text className="text-white text-2xl font-bold">
        ¡Hola, React Native con Tailwind!
      </Text>
      <Text className="mt-4 text-white text-lg text-center">
        Esto es un ejemplo de estilos con Tailwind.
      </Text>
    </View>
  );
}
