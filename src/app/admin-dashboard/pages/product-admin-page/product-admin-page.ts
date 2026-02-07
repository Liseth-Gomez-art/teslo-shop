import { Component, effect, inject } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductsService } from '@products/services/products.service';
import { map } from 'rxjs';
import { ProductDetails } from './product-details/product-details';

@Component({
  selector: 'app-product-admin-page',
  imports: [ProductDetails],
  templateUrl: './product-admin-page.html',
})
export class ProductAdminPage {

  activatedRouter = inject(ActivatedRoute)
  router = inject(Router)
  productsService = inject(ProductsService)

  productId = toSignal(
    this.activatedRouter.params.pipe(
      map(params => params['id'])
    )
  );

  productResource = rxResource ({
    request: () => ({id: this.productId()}),
    loader: ({request}) => {
      return this.productsService.getProductById(request.id);
    }
  });

  redirectEffect = effect(() =>{
    if(this.productResource.error ()){
      this.router.navigate(['/admin/products'])
    }
  })


 }
