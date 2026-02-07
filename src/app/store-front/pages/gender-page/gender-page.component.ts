import { Component, inject, input } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { Product } from '@products/interfaces/product.interface';
import { ProductsService } from '@products/services/products.service';
import { map } from 'rxjs';
import { ProductCarComponent } from "@products/components/product-car/product-car.component";
import { PaginationsComponent } from '@shared/componets/paginations/paginations.component';
import paginationsService from '@shared/componets/paginations/paginations.service';

@Component({
  selector: 'app-gender-page',
  imports: [ProductCarComponent, PaginationsComponent],
  templateUrl: './gender-page.component.html',
})
export class GenderPageComponent {

  route = inject(ActivatedRoute);
  product = input.required<Product>()
  productsService = inject(ProductsService)
  paginationsService = inject(paginationsService)

  gender = toSignal(
    this.route.params.pipe(
      map (({gender}) => gender )
    )
  );

  productResource = rxResource({
    request: ()=> ({gender: this.gender(), page: this.paginationsService.currentPage() - 1 }),
    loader: ({request}) => {
      return this.productsService.getProducts({
        gender: request.gender,
        offset: request.page * 9,
      })
    }
  });

  }


