/**
 * Cliente HTTP mínimo para centralizar la construcción de peticiones futuras.
 *
 * @returns Configuración del cliente mediante funciones reutilizables.
 */
export const apiClient = {
  /**
   * Realiza una petición GET y convierte la respuesta JSON al tipo solicitado.
   *
   * @param path Ruta relativa respecto al backend.
   * @returns Promesa con la respuesta tipada.
   */
  async get<TResponse>(path: string): Promise<TResponse> {
    const baseUrl = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000/api';
    const response = await fetch(`${baseUrl}${path}`);

    if (!response.ok) {
      throw new Error(`HTTP request failed with status ${response.status}`);
    }

    return (await response.json()) as TResponse;
  },
};
