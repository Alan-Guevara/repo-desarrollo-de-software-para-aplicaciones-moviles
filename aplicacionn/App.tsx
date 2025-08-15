import { ScrollView, View } from 'react-native';

import Card from './components/Card';

export default function App() {
  return (
    <ScrollView contentContainerStyle={{ alignItems: 'center', paddingVertical: 20 }}>
 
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
  
    </ScrollView>
  );
}
