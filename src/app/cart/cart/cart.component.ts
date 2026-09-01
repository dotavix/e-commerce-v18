import { CartStateService } from './../../products/data-access/cart-state.service';
import { Component, inject } from '@angular/core';
import CartItemComponent from '../ui/cart-item/cart-item.component';
import { ProductItemCart } from '../../shared/ui/header/interfaces/product.interface';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CartItemComponent, CurrencyPipe],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss',
})
export default class CartComponent {
  cartStateService = inject(CartStateService).state;

  onRemoveItem(id: number) {
    this.cartStateService.remove(id);
  }

  onIncrease(product: ProductItemCart) {
    this.cartStateService.update({
      product: product.product,
      quantity: product.quantity + 1,
    });
  }

  onDecrease(product: ProductItemCart) {
    if (product.quantity > 0) {
      this.cartStateService.update({
        product: product.product,
        quantity: product.quantity - 1,
      });
    }
  }
}
