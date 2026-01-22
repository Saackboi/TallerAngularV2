// Modelo genérico para las respuestas del API .NET
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success?: boolean;
}
