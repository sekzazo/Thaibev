import { CommonModule } from '@angular/common';
import { Component, inject, TemplateRef, viewChild } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { products } from '../../type/product';

@Component({
  selector: 'app-product-add',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './product-add.component.html',
  styleUrl: './product-add.component.css'
})
export class ProductAddComponent {
  // createProductModal = viewChild('productAddForm', { read: TemplateRef });

  // private modalService = inject(NgbModal);

  // productform = new FormGroup<products>({
  //   productName: new FormControl<string>('', { nonNullable: true }),
  //   productCode: new FormControl<string>('', { nonNullable: true }),
  // });

  // onSubmit() {
  //   console.log('Product added:', this.productform.value);

  // }

  // openCreateProductModal() {
  //   this.modalService.open(this.createProductModal);
  // }
}
