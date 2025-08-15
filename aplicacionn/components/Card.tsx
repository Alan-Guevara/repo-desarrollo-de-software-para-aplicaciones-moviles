import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

type Props = {
  nombre: string;
  descripcion: string;
  caracteristicas: string[];
};

export default function Card({ nombre, descripcion, caracteristicas }: Props) {
  return (
    <View style={styles.card}>
      <Image source={require('../assets/images.jpg')} style={styles.image} />
      <Text style={styles.nombre}>{nombre}</Text>
      <Text style={styles.descripcion}>{descripcion}</Text>
      <View style={styles.lista}>
        {caracteristicas.map((item, index) => (
          <Text key={index} style={styles.item}>• {item}</Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 250,
    borderRadius: 12,
    alignItems: 'center',
    marginVertical: 10,
    width: '90%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 12,
  },
  nombre: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  descripcion: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginVertical: 8,
  },
  lista: {
    marginTop: 8,
    alignItems: 'flex-start',
  },
  item: {
    fontSize: 14,
    color: '#444',
  },
});
