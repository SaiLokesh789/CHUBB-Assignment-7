import { Component, OnInit } from "@angular/core";
import { ProductService } from "../../services/product";
import { AuthService } from "../../services/auth";
import { Product } from "../../models/product";

@Component({
  selector: "app-products",
  templateUrl: "./products.html",
  styleUrls: ["./products.css"],
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  loading = false;
  errorMessage = "";
  showModal = false;
  isEditMode = false;
  currentProduct: Product = this.getEmptyProduct();

  constructor(
    private productService: ProductService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = "Failed to load products";
        this.loading = false;
        console.error("Error loading products:", error);
      },
    });
  }

  openCreateModal(): void {
    this.isEditMode = false;
    this.currentProduct = this.getEmptyProduct();
    this.showModal = true;
  }

  openEditModal(product: Product): void {
    this.isEditMode = true;
    this.currentProduct = { ...product };
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.currentProduct = this.getEmptyProduct();
    this.errorMessage = "";
  }

  saveProduct(): void {
    if (this.isEditMode) {
      this.productService
        .updateProduct(this.currentProduct.id, this.currentProduct)
        .subscribe({
          next: () => {
            this.loadProducts();
            this.closeModal();
          },
          error: (error) => {
            this.errorMessage = "Failed to update product";
            console.error("Error updating product:", error);
          },
        });
    } else {
      this.productService.createProduct(this.currentProduct).subscribe({
        next: () => {
          this.loadProducts();
          this.closeModal();
        },
        error: (error) => {
          this.errorMessage = "Failed to create product";
          console.error("Error creating product:", error);
        },
      });
    }
  }

  deleteProduct(id: number): void {
    if (confirm("Are you sure you want to delete this product?")) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          this.loadProducts();
        },
        error: (error) => {
          this.errorMessage = "Failed to delete product";
          console.error("Error deleting product:", error);
        },
      });
    }
  }

  getEmptyProduct(): Product {
    return {
      id: 0,
      name: "",
      description: "",
      price: 0,
      quantity: 0,
      category: "",
      isActive: true,
      createdDate: new Date(),
    };
  }

  logout(): void {
    this.authService.logout();
  }
}
