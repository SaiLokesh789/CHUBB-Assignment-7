import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable, map } from "rxjs";
import { Product } from "../models/product";

@Injectable({
  providedIn: "root",
})
export class ProductService {
  private apiUrl = "http://localhost:5000/api/products";

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this.http
      .get<any[]>(this.apiUrl)
      .pipe(map((items) => items.map((p) => this.normalize(p))));
  }

  getProduct(id: number): Observable<Product> {
    return this.http
      .get<any>(`${this.apiUrl}/${id}`)
      .pipe(map((p) => this.normalize(p)));
  }

  createProduct(product: Product): Observable<Product> {
    return this.http
      .post<Product>(this.apiUrl, product)
      .pipe(map((p: any) => this.normalize(p)));
  }

  updateProduct(id: number, product: Product): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, product);
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  private normalize(p: any): Product {
    return {
      id: p.id ?? p.Id ?? 0,
      name: p.name ?? p.Name ?? "",
      description: p.description ?? p.Description ?? "",
      price: p.price ?? p.Price ?? 0,
      quantity: p.quantity ?? p.Quantity ?? 0,
      category: p.category ?? p.Category ?? "",
      isActive: p.isActive ?? p.IsActive ?? false,
      createdDate: p.createdDate ?? p.CreatedDate ?? new Date(),
    } as Product;
  }
}
