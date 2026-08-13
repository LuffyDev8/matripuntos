import { create } from 'zustand';

interface AppState {
  /** Nombre público mostrado por la aplicación. */
  appName: string;
  /** Actualiza el nombre visible de la aplicación durante configuración o branding. */
  setAppName: (appName: string) => void;
}

/**
 * Store global mínimo de Matripuntos usando Zustand.
 *
 * @returns Estado global y acciones para los datos compartidos de la aplicación.
 */
export const useAppStore = create<AppState>((set) => ({
  appName: 'Matripuntos',
  setAppName: (appName: string) => set({ appName }),
}));
