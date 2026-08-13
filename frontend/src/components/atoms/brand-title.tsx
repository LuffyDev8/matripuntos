import { Text, type TextProps } from 'react-native';

interface BrandTitleProps extends TextProps {
  /** Texto de marca que se mostrará en pantalla. */
  children: string;
}

/**
 * Componente atómico para mostrar el nombre de marca con una presentación consistente.
 *
 * @param props Propiedades nativas de Text más el contenido textual de la marca.
 * @returns Componente Text reutilizable para encabezados de marca.
 */
export function BrandTitle({ children, style, ...props }: BrandTitleProps) {
  return (
    <Text {...props} style={[{ fontSize: 28, fontWeight: '700' }, style]}>
      {children}
    </Text>
  );
}
