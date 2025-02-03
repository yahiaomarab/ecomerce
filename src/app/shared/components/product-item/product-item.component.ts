import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-product-item',
  templateUrl: './product-item.component.html',
  styleUrls: ['./product-item.component.scss'],
})
export class ProductItemComponent implements OnInit {
  @Input() textButton: String = '';
  @Input() data: any = {};
  @Output() item = new EventEmitter();

  addButton: boolean = false;
  addedButton: boolean = false;
  amount: number = 0;

  ngOnInit() {
    this.checkIfProductIsAdded();
  }

  checkIfProductIsAdded() {
    const cartItems = JSON.parse(localStorage.getItem('cart') || '[]');
    const isProductAdded = cartItems.some(
      (item: { id: any }) => item.id === this.data.id
    );
    this.addedButton = isProductAdded;
  }

  clickButton() {
    this.item.emit({ item: this.data, quantity: this.amount });
    this.addedButton = true;
  }
}
