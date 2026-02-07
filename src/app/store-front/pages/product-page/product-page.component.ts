import { Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '@products/services/products.service';
import { environment } from 'src/environments/environment';
import { ProductCarComponent } from "@products/components/product-car/product-car.component";
import { ProductCarrouselComponent } from '@products/components/product-carousel/product-carousel.component';

const baseUrl = environment.baseUrl;

@Component({
  selector: 'app-product-page',
  imports: [ ProductCarrouselComponent ],
  templateUrl: './product-page.component.html',
})
export class ProductPageComponent {

  activatedRoute = inject(ActivatedRoute);
  productService = inject(ProductsService)

  productIdSlug = this.activatedRoute.snapshot.params['idSlug'];

productResourse = rxResource ({
  request : ()=> ({idSlud: this.productIdSlug}),
  loader: ({request}) => this.productService.getProductByIdSlug(request.idSlud),
})


  }

