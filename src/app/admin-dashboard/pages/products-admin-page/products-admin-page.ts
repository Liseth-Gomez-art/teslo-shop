import { Component, inject, input, signal } from '@angular/core';
import { ProductTable } from '@products/components/product-table/product-table';
import { ProductsService } from '@products/services/products.service';
import paginationsService from '@shared/componets/paginations/paginations.service';
import { Product } from '@products/interfaces/product.interface';
import { rxResource } from '@angular/core/rxjs-interop';
import { PaginationsComponent } from '@shared/componets/paginations/paginations.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products-admin-page',
  imports: [ProductTable,PaginationsComponent, RouterLink],
  templateUrl: './products-admin-page.html',
})
export class ProductsAdminPage {
    productsService = inject(ProductsService);
  paginationsService = inject(paginationsService)
  products = input.required<Product[]>();

  productsPerPage = signal(10);

  productsResource = rxResource({
    request: () => ({page: this.paginationsService.currentPage() - 1,
     limit: this.productsPerPage() 
    }),
    loader: ({ request }) => {
      return this.productsService.getProducts({
        offset: request.page * 9,
        limit: request.limit
      });
    }
  })
}
 
