import { Component, OnInit } from '@angular/core';
import { IProduct } from '../quickKart-interfaces/product';
import { ICategory } from '../quickKart-interfaces/category';
import { ProductService } from '../quickKart-services/product-service/product.service';
import { UserService } from '../quickKart-services/user-service/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-view-products',
  templateUrl: './view-products.component.html',
  styleUrls: ['./view-products.component.css']
})
export class ViewProductsComponent implements OnInit {

  products: IProduct[];
  categories: ICategory[];
  filteredProducts: IProduct[];
  imageSrc: string;
  showMsgDiv: boolean = false;
  errorMsg: string = "";

  userRole: string;
  userEmail: string;
  customerLayout: boolean = false;
  commonLayout: boolean = false;

  constructor(private _productService: ProductService, private _userService: UserService, private router: Router) {
    this.userRole = sessionStorage.getItem('userRole');
    this.userEmail = sessionStorage.getItem('userEmail');

    if (this.userRole == "Customer") {
      this.customerLayout = true;
    }
    else {
      this.commonLayout = true;
    }
 }

  ngOnInit() {

    this.getProducts();
    this.getProductCategories();

    if (this.products == null) {
      this.showMsgDiv = true;
      this.errorMsg = "No products available";
    }

    this.filteredProducts = this.products;
    this.imageSrc = "../../assets/quickKart-images/add-item.jpg";
  
  }

  getProducts() {
    this._productService.getProducts().subscribe(
      responseProductData => {
        this.products = responseProductData;
        this.filteredProducts = responseProductData;
        this.showMsgDiv = false;
      },
      responseError => {
        this.products = null;
        this.errorMsg = responseError;
        console.log(this.errorMsg);
        this.showMsgDiv = true;
      },
      () => { console.log("Finished reading all the product details"); }
    );
  }

  getProductCategories() {
    this._productService.getProductCategories().subscribe(
      responseCategoriesData => {
        this.categories = responseCategoriesData;
      },
      responseError => {
        this.categories = null;
        this.errorMsg = responseError;
        console.log(this.errorMsg);
      },
      () => { console.log("Finished reading all the category details"); }
    );
  }

  searchProductByCategory(categoryId: string) {
    this.filteredProducts = this.products;
    if (categoryId == "0") {
      this.filteredProducts = this.products;
    }
    else {
      this.filteredProducts = this.filteredProducts.filter(prod => prod.categoryId.toString() == categoryId);
    }
  }

  searchProductByName(productName: string, catId: string) {
    this.searchProductByCategory(catId);
    if (productName != "") {
      this.filteredProducts = this.filteredProducts
        .filter(prod => prod.productName.includes(productName));
    }
  }

  addToCart(prod: IProduct) {
    if (this.userRole == null) {
      this.router.navigate(['/login']);
    }
    else {
      this._userService.addProductToCart(prod.productId, this.userEmail)
        .subscribe(
          responseProductData => {
            //this.message = responseProductData;
            if (responseProductData) {
              alert("Product added sucessfully.")
            }
          },
          responseProductError => {
            this.errorMsg = responseProductError,
              console.log(this.errorMsg),
              alert("Sorry, something went wrong. Please try again after sometime.")
          },
          () => console.log("AddToCart method executed successfully")
        );
    }
  }
}
