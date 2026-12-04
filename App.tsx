import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
        <Text>Unidad Educativa Tecnico Salesiano</Text>
      <Text>Bienvenidos a este espacio de prueva</Text>
      <Button title="Oferta Academica"
        onPress={() => Alert.alert('Oferta', 'Ofertas de aprendisaje')} />
      <Button title="Horarios"
        onPress={() => Alert.alert('Horarios', 'Horarios de clases de cada nivel')} />
      <Button title="Contacto"
        onPress={() => Alert.alert('Contacto', 'Contacto numerico de la isntitucion')} />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
