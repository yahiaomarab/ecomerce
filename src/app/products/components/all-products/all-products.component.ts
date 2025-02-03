import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../../services/products.service.ts.service';
import {
  trigger,
  state,
  style,
  transition,
  animate,
} from '@angular/animations';

@Component({
  selector: 'app-all-products',
  templateUrl: './all-products.component.html',
  styleUrls: ['./all-products.component.scss'],
  animations: [
    trigger('fadeInOut', [
      state('in', style({ opacity: 1 })),
      transition('void => *', [style({ opacity: 0 }), animate(300)]),
      transition('* => void', [animate(300, style({ opacity: 0 }))]),
    ]),
  ],
})
export class AllProductsComponent {
  products: any[] = [];
  categories: any[] = [];
  cartProducts: any[] = [];
  errorResponse: any; // variable to capture error response
  isError: boolean = false;
  isLoading: boolean = false;
  selectedCategory: string = 'All';
  
  constructor(private service: ProductsService) {}

  ngOnInit(): void {
    this.getCategories();
    this.getProducts();
  }
  getProducts() {
    this.isLoading = true;
    this.service.getAllProducts().subscribe(
      (res: any) => {
        this.products = res;
        this.isLoading = false;
      },
      (error) => {
        this.errorResponse = {
          status: error.status,
          errorType: error.name,
          error: error,
        };
        this.isLoading = false;
        this.isError = true;
      }
    );
  }

  closeError() {
    this.isError = false;
  }

  getCategories() {
    this.service.getAllCategories().subscribe((res: any) => {
      this.categories = res;
    });
  }
  filterCategory(event: any) {
    let value = event.target.value;
    if (value == 'All') {
      this.getProducts();
    } else {
      this.getProductsByCategory(value);
    }
  }

  getProductsByCategory(keyword: String) {
    this.isLoading = true;
    this.service.getProductsByCategory(keyword).subscribe((res: any) => {
      this.products = res;
      this.isLoading = false;
    });
  }
  addToCart(event: any) {
    if ('cart' in localStorage) {
      this.cartProducts = JSON.parse(localStorage.getItem('cart')!);
       let isDublicate = this.cartProducts.find((item) => item.id == event.item.id);
      if (isDublicate) {
        alert('this item is added before do you want to remove it ?');
      } else {
        this.cartProducts.push(event);
      }
      localStorage.setItem('cart', JSON.stringify(this.cartProducts));
    } else {
      this.cartProducts.push(event);
      localStorage.setItem('cart', JSON.stringify(this.cartProducts));
    }
  }
}
