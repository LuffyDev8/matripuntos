import { StyleSheet, Text, View } from 'react-native';
import { BrandTitle } from '../components/atoms/brand-title';
import { BackendStatusCard } from '../components/molecules/backend-status-card';
import { useBackendHealth } from '../hooks/use-backend-health';
import { useRealtime } from '../hooks/use-realtime';
import { useAppStore } from '../store/app-store';

/**
 * Pantalla inicial de Matripuntos.
 *
 * Propósito:
 * Presentar la primera prueba funcional del flujo Expo → HTTP → NestJS y la
 * preparación Expo → Socket.IO → NestJS Gateway, mostrando el estado real de
 * ambas conexiones sin introducir navegación ni lógica de negocio.
 *
 * Parámetros:
 * No recibe props.
 *
 * Retorno:
 * Vista con la marca, el subtítulo de estado y la tarjeta de conectividad.
 *
 * Comportamiento:
 * Consume useBackendHealth para el estado HTTP y useRealtime para el estado
 * del canal Socket.IO, y delega el render del estado en BackendStatusCard.
 * El nombre de marca proviene del store global de Zustand.
 */
export function HomeScreen() {
  const appName = useAppStore((state) => state.appName);
  const { status: httpStatus } = useBackendHealth();
  const { isConnected, isRoundTripOk } = useRealtime();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <BrandTitle>{appName.toUpperCase()}</BrandTitle>
        <Text style={styles.subtitle}>Aplicación en construcción</Text>
        <BackendStatusCard
          httpStatus={httpStatus}
          isRealtimeConnected={isConnected}
          isRealtimeRoundTripOk={isRoundTripOk}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  subtitle: {
    marginTop: 8,
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
});