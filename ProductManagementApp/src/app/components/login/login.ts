import { Component } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { AuthService } from "../../services/auth";

@Component({
  selector: "app-login",
  templateUrl: "./login.html",
  styleUrls: ["./login.css"],
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage = "";
  loading = false;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.formBuilder.group({
      username: ["", Validators.required],
      password: ["", Validators.required],
    });
  }

  get f() {
    return this.loginForm.controls;
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      return;
    }

    this.loading = true;
    this.errorMessage = "";

    this.authService.login(this.loginForm.value).subscribe({
      next: () => {
        this.router.navigate(["/products"]);
      },
      error: (error) => {
        this.errorMessage =
          error.error?.message ||
          "Login failed. Please check your credentials.";
        this.loading = false;
      },
    });
  }
}
