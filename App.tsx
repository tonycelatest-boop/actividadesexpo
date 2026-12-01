import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Mi agenda</Text>
      <Text>Tony Cela</Text>
      <Button title="Clases"
        onPress={() => Alert.alert('Clases', 'Lunes - Viernes')} />
      <Button title="Actividades "
        onPress={() => Alert.alert('Actividades ', 'Extracurriculares, club, participacion estudiantil')} />
      <Button title="Recordatorios"
        onPress={() => Alert.alert('Recordatorios', 'Mejora de las sumativas')} />
    </View>
  );
}