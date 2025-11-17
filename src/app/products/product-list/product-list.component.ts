import { ProductsService } from './../../services/products.service';
import { CommonModule } from '@angular/common';
import { Component, HostListener, inject } from '@angular/core';
import { FormGroup, FormControl, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ProductAddComponent } from '../product-add/product-add.component';
import { Barcode39Directive } from '../../shared/barcode39.directive';
import Swal from 'sweetalert2'
import { AuthenService } from '../../services/authen.service';
import { Router } from '@angular/router';

const PRODUCT_CODE_REGEX = /^([A-Z0-9]{4}-){3}[A-Z0-9]{4}$/;

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ProductAddComponent,
    ReactiveFormsModule,
    Barcode39Directive
  ],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {
  productsService = inject(ProductsService);
  AuthenService = inject(AuthenService);
  router = inject(Router);


  searchText: any;
  productList: any;
  sortColumn: any;
  sortDirection: any;
  filteredProducts: any;
  activeDropdown: { itemIndex: number } | null = null;
  user = this.AuthenService.getUserName();

  productform = new FormGroup({
    productName: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    productCode: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(PRODUCT_CODE_REGEX)],
    }),
  });

  constructor() {

    const user = this.AuthenService.getUserName();
    if (!user) {
      this.router.navigate(['/login']);
    }
    this.getProducts();
  }

  get f() {
    return this.productform.controls;
  }

  onSearch() {
    const searchValue = this.searchText.trim().toLowerCase();
    this.filteredProducts = !searchValue ? [...this.productList] : this.productList.filter((item: { productName: string; }) => item.productName.toLowerCase().includes(searchValue));
    this.sortData(this.sortColumn);
  }

  sortData(column: any | 'createdAt') {
    if (this.sortColumn === column) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = column;
      this.sortDirection = 'asc';
    }
    this.filteredProducts.sort((a: any, b: any) => {
      let comparison = 0;
      switch (column) {
        case 'productName':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'createdAt':
          comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
          break;
        default:
          if (a[column] !== undefined && b[column] !== undefined) {
            comparison = String(a[column]).localeCompare(String(b[column]));
          }
      }
      return this.sortDirection === 'asc' ? comparison : -comparison;
    });
  }
  toggleDropdown(itemIndex: number, event: Event) {
    event.stopPropagation();
    if (this.activeDropdown?.itemIndex === itemIndex) {
      this.activeDropdown = null;
    } else {
      this.activeDropdown = { itemIndex };
    }
  }
  @HostListener('document:click')
  closeDropdown() {
    this.activeDropdown = null;
  }
  addProduct() {
    // console.log(this.productform.value);
    Swal.fire({
      title: `Do you want to Add the changes for ${this.productform.get('productName')?.value}?`,
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: "Add",
      denyButtonText: `Don't add`
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        this.productsService.addProduct(this.productform.value).subscribe(() => {
          this.getProducts();
          Swal.fire("Added!", `${this.productform.get('productName')?.value}`, "success");
        });
      } else if (result.isDenied) {
        Swal.fire("Changes are not Added", "", "info");
      }
    });
  }
  editProduct(productId: number) {
  }
  deleteProduct(productId: number, productName: string) {
    Swal.fire({
      title: "Are you sure?",
      text: `You won't be able to revert ${productName}!`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
        this.productsService.deleteProduct(productId).subscribe(() => {
          this.getProducts();
        });
        Swal.fire({
          title: "Deleted!",
          text: `${productName} has been deleted.`,
          icon: "success"
        });
      }
    });


  }

  formatProductCode(event: Event) {
    const input = event.target as HTMLInputElement;
    const raw = input.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 16);
    const groups = raw.match(/.{1,4}/g) || [];
    const formatted = groups.join('-');
    if (formatted !== this.productform.get('productCode')?.value) {
      this.productform.get('productCode')?.setValue(formatted, { emitEvent: false });
    }
  }

  getProducts() {
    this.productsService.getProducts().subscribe(products => {
      this.productList = products;
      this.filteredProducts = [...this.productList];
      this.sortData(this.sortColumn);
    });
  }

  logout() {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to Log out!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, log out!"
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem('username');
        Swal.fire({
          title: "Logged Out!",
          text: "You have been successfully logged out.",
          icon: "success"
        });
        this.router.navigate(['/login']);
      }
    });

  }
}
