import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
        <Text>Mi agenda</Text>
      <Text>Juan Figueroa</Text>
      <Button title="Clases"
        onPress={() => Alert.alert('Clases', 'Donde estan todas las clases de la semana')} />
      <Button title="Actividades"
        onPress={() => Alert.alert('Actividades', 'Mis actividades pendientes por realizar')} />
      <Button title="Recordatorios"
        onPress={() => Alert.alert('Recordatorio', 'Simples anotaciones para no olvidar de algunas cosas :3 ')} />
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
