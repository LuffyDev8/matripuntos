import { Text, View } from 'react-native';
import { BrandTitle } from '../atoms/brand-title';

interface WelcomeCardProps {
  /** Nombre de la aplicación que debe presentarse al usuario. */
  appName: string;
}

/**
 * Presenta una pequeña composición visual para validar la jerarquía de componentes.
 *
 * @param props Propiedades necesarias para construir la tarjeta.
 * @returns Una vista de bienvenida reutilizable.
 */
export function WelcomeCard({ appName }: WelcomeCardProps) {
  return (
    <View style={{ gap: 8 }}>
      <BrandTitle>{appName}</BrandTitle>
      <Text>Arquitectura inicial Expo + React Native + Zustand.</Text>
    </View>
  );
}
