import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>UETS</Text>
      <Text>Bienvenido a nuestra institucion</Text>
      <Button title="Oferta academica"
        onPress={() => Alert.alert('Oferta academica', 'Nuestra oferta academica en la UETS')} />
      <Button title="Horarios"
        onPress={() => Alert.alert('Horarios', 'Horarios de estudiantes,profesores y atencion al publico')} />
      <Button title="Contacto"
        onPress={() => Alert.alert('Contacto', 'Aquí estará tu perfil')} />
    </View>
  );
}