import { Component, OnInit } from '@angular/core';
import { CartServiceTsService } from '../../services/cart.service.ts.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss'],
})
export class CartComponent implements OnInit {
  constructor(private service:CartServiceTsService) {}
  cartProducts: any[] = [];
  total: number = 0;
  loading:boolean = false;
  success:boolean = false;

  ngOnInit(): void {
    this.getCartProducts();
  }
  getCartProducts() {
    if ('cart' in localStorage) {
      this.cartProducts = JSON.parse(localStorage.getItem('cart')!);
    }
    this.getTotalPriceOfCart();
  }
  getTotalPriceOfCart() {
    this.total = 0;
    for (let product in this.cartProducts) {
      this.total +=
        this.cartProducts[product].item.price *
        this.cartProducts[product].quantity;
    }
  }
  incrementQuantity(item: any) {
    item.quantity++;
    this.updateLocalStorage();
    this.getTotalPriceOfCart();
  }

  decrementQuantity(item: any) {
    if (item.quantity > 1) {
      item.quantity--;
      this.updateLocalStorage();
      this.getTotalPriceOfCart();
    }
  }

  updateLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(this.cartProducts));
  }
  deleteItem(item: any) {
    const index = this.cartProducts.indexOf(item);
    if (index !== -1) {
      this.cartProducts.splice(index, 1);
      this.updateLocalStorage();
      this.getTotalPriceOfCart();
    }
  }
  deleteAllItems() {
    this.cartProducts = [];
    this.updateLocalStorage();
    this.getTotalPriceOfCart();
  }

  addProductsToCart() {
    this.loading = true;
    let products = this.cartProducts.map((item) => {
      return { productId: item.item.id, quantity: item.quantity };
    });
    let Model = {
      userId: 5,
      date:new Date(),
      products: products,
    };
    this.service.createNewCart(Model).subscribe((res:any)=>{
    this.success=true;
   });
    this.deleteAllItems();
    this.loading = false;
  }
}
