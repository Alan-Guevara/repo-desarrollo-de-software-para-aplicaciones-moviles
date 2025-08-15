import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet, ScrollView } from 'react-native';
import Card from './components/Card';

export default function Index() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Card
          nombre="Alan"
          descripcion="Desarrollador apasionado por crear apps interactivas y visuales."
          caracteristicas={[
            'Experto en React Native',
            'Fan de las animaciones CSS',
            'Paciente y curioso',
            'Buen manejo de errores',
          ]}
        />
        <Card
          nombre="Usuario Genérico"
          descripcion="Este es un ejemplo de tarjeta con datos ficticios."
          caracteristicas={[
            'Aprende rápido',
            'Le gusta experimentar',
            'Colabora en equipo',
          ]}
        />
      </ScrollView>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scroll: {
    alignItems: 'center',
    paddingVertical: 20,
  },
});
