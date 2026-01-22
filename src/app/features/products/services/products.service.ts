import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import type { Product } from '../models/product.model';
import type { ApiResponse } from '../../../core/models/api-response.model';
import type { ProductoDto } from '../models/producto-dto.model';

// Servicio responsable de interactuar con la API de Productos.
// Mantiene una única responsabilidad: obtener datos del backend y mapearlos a nuestro modelo.
// Nota: La base URL debería venir de configuración (environment/injection token) en producción.
@Injectable({ providedIn: 'root' })
export class ProductsService {
  // TODO: Ajustar a la URL/puerto real de la API o inyectar mediante un token.
  private readonly baseUrl = 'https://localhost:7130';

  constructor(private http: HttpClient) {}

  // Realiza GET a /api/Productos y retorna la lista de productos mapeada al modelo interno.
  getProductos(): Observable<Product[]> {
    const url = `${this.baseUrl}/api/Productos`;
    return this.http
      .get<ApiResponse<ProductoDto[]>>(url)
      .pipe(map((res) => (res?.data ?? []).map(this.mapDtoToProduct)));
  }

  // Función pura para mapear DTO (camelCase) al modelo interno (camelCase).
  private mapDtoToProduct(dto: ProductoDto): Product {
    return {
      id: dto.id,
      nombre: dto.nombre,
      precio: dto.precio,
      stock: dto.stock,
      fechaCreacion: dto.fechaCreacion,
    };
  }
}
