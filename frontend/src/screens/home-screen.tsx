import { SafeAreaView, StyleSheet, View } from 'react-native';
import { WelcomeCard } from '../components/molecules/welcome-card';
import { useAppStore } from '../store/app-store';

/**
 * Pantalla inicial de referencia para la futura navegación de Matripuntos.
 *
 * @returns Pantalla de inicio que consume el store global.
 */
export function HomeScreen() {
  const appName = useAppStore((state) => state.appName);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <WelcomeCard appName={appName} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, justifyContent: 'center', padding: 24 },
});
