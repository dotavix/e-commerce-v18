import { Component, inject } from '@angular/core';
import { ProductService } from '../../data-access/product.service';
import { ProductsStateService } from '../../data-access/products-state.service';
import { ProductCardComponent } from '../../ui/product-card/product-card.component';
import { NgClass } from "../../../../../node_modules/@angular/common/index";

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [ProductCardComponent],
  templateUrl: './product-list.component.html',
  styles: ``,
  providers: [ProductService]
})
export default class ProductListComponent {

  productState = inject(ProductsStateService);

  changePage    = () => {
    const currentPage = this.productState.state().page;
    this.productState.changePage.next(currentPage + 1);
  }
}
