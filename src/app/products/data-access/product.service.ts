import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { BaseHTPPService } from './base-http.service';
import { Observable } from 'rxjs';
import { Product } from '../../shared/ui/header/interfaces/product.interface';

@Injectable(
    {
    providedIn : 'root'
  }
)
export class ProductService extends BaseHTPPService{

  getProducts(page: number) : Observable<Product[]> {
    return this.http.get<any>(`${this.apiUrl}/products`, {
      params : {
        limit : page * 5
      }
    });
  }

    getProductById(id: string) : Observable<Product> {
    return this.http.get<any>(`${this.apiUrl}/products/${id}`);
  }

}
