import { registerRootComponent } from 'expo';
import App from './App';

/**
 * Registra el componente raíz de Matripuntos.
 *
 * Propósito:
 * Este archivo es la entrada real del bundle (declarada en package.json como
 * "main"). Debe registrar el componente raíz para que Expo monte la
 * aplicación en todas las plataformas.
 *
 * Parámetros:
 * No recibe parámetros.
 *
 * Retorno:
 * No retorna un valor; deja registrado el componente raíz para el runtime.
 *
 * Comportamiento:
 * Importa el componente App y lo pasa a registerRootComponent, el mecanismo
 * oficial de Expo para arrancar aplicaciones que no usan Expo Router.
 */
registerRootComponent(App);