import { StyleSheet, Text, View } from 'react-native';
import type { BackendHealthStatus } from '../../hooks/use-backend-health';

/**
 * Propiedades necesarias para presentar el estado de conectividad.
 */
interface BackendStatusCardProps {
  /** Estado del backend consultado por HTTP (Conectando/Online/Offline). */
  httpStatus: BackendHealthStatus;
  /** Indica si el canal Socket.IO está conectado. */
  isRealtimeConnected: boolean;
  /** Indica si el round-trip health:ping → health:pong se completó. */
  isRealtimeRoundTripOk: boolean;
}

/**
 * Etiquetas visibles para cada estado de conectividad HTTP.
 */
const HTTP_STATUS_LABEL: Record<BackendHealthStatus, string> = {
  connecting: 'Conectando...',
  online: 'Online',
  offline: 'Offline',
};

/**
 * Color asociado a cada estado de conectividad HTTP.
 */
const HTTP_STATUS_COLOR: Record<BackendHealthStatus, string> = {
  connecting: '#b26a00',
  online: '#1b873b',
  offline: '#c62828',
};

/**
 * Presenta el estado de conectividad del backend en pantalla.
 *
 * Propósito:
 * Mostrar de forma clara y accesible si el backend responde por HTTP y si el
 * canal de tiempo real está operativo, combinando ambos en una sola tarjeta.
 *
 * Parámetros:
 * - httpStatus: estado de la comprobación HTTP de /health.
 * - isRealtimeConnected: si existe conexión Socket.IO establecida.
 * - isRealtimeRoundTripOk: si el ping de tiempo real recibió respuesta pong.
 *
 * Retorno:
 * Vista con el estado del backend y el estado del canal de tiempo real.
 *
 * Comportamiento:
 * Traduce los estados tipados a etiquetas y colores. El estado de tiempo real
 * se muestra como Conectando... cuando hay conexión pero aún no hay round-trip
 * confirmado, Online cuando lo hay, y Offline cuando no hay conexión.
 */
export function BackendStatusCard({
  httpStatus,
  isRealtimeConnected,
  isRealtimeRoundTripOk,
}: BackendStatusCardProps) {
  const realtimeStatus: BackendHealthStatus = isRealtimeConnected
    ? isRealtimeRoundTripOk
      ? 'online'
      : 'connecting'
    : 'offline';

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Estado del backend</Text>

      <View style={styles.row}>
        <Text style={styles.rowLabel}>HTTP</Text>
        <Text style={[styles.rowValue, { color: HTTP_STATUS_COLOR[httpStatus] }]}>
          {HTTP_STATUS_LABEL[httpStatus]}
        </Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.rowLabel}>Tiempo real</Text>
        <Text style={[styles.rowValue, { color: HTTP_STATUS_COLOR[realtimeStatus] }]}>
          {HTTP_STATUS_LABEL[realtimeStatus]}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    marginTop: 32,
    padding: 20,
    borderRadius: 12,
    backgroundColor: '#f2f2f7',
    gap: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowLabel: {
    fontSize: 14,
    color: '#6b7280',
  },
  rowValue: {
    fontSize: 14,
    fontWeight: '700',
  },
});