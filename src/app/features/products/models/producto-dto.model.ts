// DTO (Data Transfer Object) que representa la estructura de productos desde el API
export interface ProductoDto {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
  fechaCreacion: string;
}
