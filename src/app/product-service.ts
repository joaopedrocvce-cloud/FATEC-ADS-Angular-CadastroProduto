import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { Product } from './product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  apiUrl = "http://localhost:8080/products";
  
  constructor(private http: HttpClient) { }

  getAllProducts(): Observable<Product[]>{
    return this.http.get<Product[]>(this.apiUrl);
  }

  save(product: Product): Observable<Product>{
    return this.http.post<Product>(this.apiUrl, product);
  }

   // HTTP DELETE: http://localhost:3000/products/6
  delete(product: Product): Observable<void>{
    return this.http.delete<void>(`${this.apiUrl}/${product.id}`);
 }

   // HTTP PUT: http://localhost:3000/products/3
   // HTTP Request body: product
  update(product: Product): Observable<Product>{
    return this.http.put<Product>(`${this.apiUrl}/${product.id}`, product);
}
}