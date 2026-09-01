import { CartStateService } from './../../data-access/cart-state.service';
import { CurrencyPipe } from '@angular/common';
import { ProductDetailStateService } from './../../data-access/product-detail-state.service';
import { Component, effect, inject, input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './product-detail.component.html',
  styles: ``,
})
export default class ProductDetailComponent {
  productDetailState = inject(ProductDetailStateService).state;
  cartStateService = inject(CartStateService).state;
  id = input.required<string>();

  constructor() {
    effect(() => {
      this.productDetailState.getById(this.id());
    });
  }

  addToCart() {
    this.cartStateService.add({
      product: this.productDetailState.product()!,
      quantity: 1,
    });
  }
}
