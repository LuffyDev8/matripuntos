import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { useAppStore } from './src/store/app-store';

/**
 * Componente raíz de Matripuntos que presenta el estado inicial de la aplicación.
 *
 * @returns Interfaz raíz preparada para conectar pantallas y navegación posteriormente.
 */
export default function App() {
  const appName = useAppStore((state) => state.appName);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <View style={styles.content}>
        <Text style={styles.title}>{appName}</Text>
        <Text style={styles.subtitle}>Base inicial lista para construir el producto.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 32, fontWeight: '700' },
  subtitle: { marginTop: 8, textAlign: 'center', fontSize: 16 },
});
