import { Component, inject } from '@angular/core';
import { rxResource} from '@angular/core/rxjs-interop';
import { ProductCarComponent } from '@products/components/product-car/product-car.component';
import { ProductsService } from '@products/services/products.service';
import { PaginationsComponent } from '@shared/componets/paginations/paginations.component';
import paginationsService from '@shared/componets/paginations/paginations.service';



@Component({
  selector: 'app-home-page',
  imports: [ProductCarComponent, PaginationsComponent],
  templateUrl: './home-page.component.html',
})
export class HomePageComponent {
  productsService = inject(ProductsService);
  paginationService = inject(paginationsService)

  productsResource = rxResource({
    request: () => ({page: this.paginationService.currentPage() - 1}),
    loader: ({ request }) => {
      return this.productsService.getProducts({
        offset: request.page * 9,
      });
    }
  })
}
