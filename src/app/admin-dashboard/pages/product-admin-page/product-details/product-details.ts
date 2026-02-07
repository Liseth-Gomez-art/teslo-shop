import { Component, input, inject, OnInit, signal, computed } from '@angular/core';
import { RequiredValidator, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ProductCarrouselComponent } from '@products/components/product-carousel/product-carousel.component';
import { Product } from '@products/interfaces/product.interface';
import { FormErrorLabel } from '@shared/componets/form-error-label/form-error-label';
import { FormUtils } from '@utils/form-utils';
import { ProductsService } from '../../../../products/services/products.service';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'product-details',
  imports: [ProductCarrouselComponent, ReactiveFormsModule, FormErrorLabel],
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit {

  product = input.required<Product>();

  fb = inject(FormBuilder);
  router = inject(Router);

  ProductsService = inject(ProductsService);
  wasSaved = signal(false);

  imageFileList: FileList | undefined = undefined;
  tempImages = signal<string[]>([]);

  imagesToCarousel = computed(() =>{
   const currentProductImages = [...this.product().images, ...this.tempImages()]
    return currentProductImages;
  })

  productForm = this.fb.group({
    title: ['', Validators.required],
    description: ['', Validators.required],
    slug: ['', [Validators.required, Validators.pattern(FormUtils.slugPattern)]],
    price: [0, [Validators.required, Validators.min(0)]],
    stock: [0, [Validators.required, Validators.min(0)]],
    sizes: [['']],
    tags: [''],
    images: [[]],
    gender: ['men', [Validators.required, Validators.pattern(/men|women|kid|unisex/)]]

  })

  sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  ngOnInit(): void {
    this.setFormValue(this.product());
  }

  setFormValue(formLike: Partial<Product>) {

    this.productForm.patchValue(formLike as any),
      this.productForm.patchValue({ tags: formLike.tags?.join(',') })
    //  this.productForm.reset(this.product as any)

  }

  onSizesClicked(size: string) {
    const currentSizes = this.productForm.value.sizes ?? [];

    if (currentSizes.includes(size)) {
      currentSizes.splice(currentSizes.indexOf(size), 1);
    } else {
      currentSizes.push(size);
    }

    this.productForm.patchValue({ sizes: currentSizes });
  }

  async onSubmit() {

    const isValid = this.productForm.valid;
    this.productForm.markAllAsTouched();

    if (!isValid) return;

    const formValue = this.productForm.value;

    const productLike: Partial<Product> = {
      ...(formValue as any),
      tags: formValue.tags
        ?.toLowerCase()
        .split(',').map(tag => tag.trim()) ?? []
    }

    if (this.product().id === 'new') {

      const product = await firstValueFrom(
        this.ProductsService.createProduct(productLike, this.imageFileList)
      )
      this.router.navigate(['/admin/products', product.id])
    }
    else {
      const product = await firstValueFrom(
        this.ProductsService.upDateProduct(this.product().id, productLike , this.imageFileList)

      )
    }
  this.wasSaved.set(true);
    setTimeout (() => {
      this.wasSaved.set(false);
    },3000)


  }

  onFilesChanged(event: Event){
    const filesList = (event.target as HTMLInputElement).files
    this.imageFileList = filesList ?? undefined

    const imageUrl = Array.from(filesList ?? []).map(
      (file) =>
        URL.createObjectURL(file)
    )

    this.tempImages.set(imageUrl)
  }

}
