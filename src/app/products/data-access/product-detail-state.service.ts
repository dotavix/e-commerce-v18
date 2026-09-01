import { inject, Injectable } from '@angular/core';
import { Product } from '../../shared/ui/header/interfaces/product.interface';
import { signalSlice } from 'ngxtension/signal-slice';
import { ProductService } from './product.service';
import { map, Observable, switchMap } from 'rxjs';

interface State {
  product: Product | null;
  status: 'loading' | 'success' | 'error';
  page: number;
}

@Injectable({
  providedIn: 'root',
})
export class ProductDetailStateService {
  private productService = inject(ProductService);

  private initialState: State = {
    product: null,
    status: 'loading' as const,
    page: 1,
  };


  state = signalSlice({
    initialState: this.initialState,
    actionSources: {
      getById: (_state ,$: Observable<string>) =>
        $.pipe(
          switchMap((id)=> this.productService.getProductById(id)),
          map((data) =>({product:data , status: 'success' as const}))
      ),
    },
  });
}
