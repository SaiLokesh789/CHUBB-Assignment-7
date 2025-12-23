import { Component } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { finalize } from "rxjs";
import { AuthService } from "../../services/auth";

@Component({
  selector: "app-register",
  templateUrl: "./register.html",
  styleUrls: ["./register.css"],
})
export class RegisterComponent {
  registerForm: FormGroup;
  errorMessage = "";
  loading = false;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.formBuilder.group({
      username: ["", [Validators.required, Validators.minLength(3)]],
      email: ["", [Validators.required, Validators.email]],
      password: ["", [Validators.required, Validators.minLength(6)]],
    });
  }

  get f() {
    return this.registerForm.controls;
  }

  onSubmit(): void {
    if (this.registerForm.invalid || this.loading) {
      return;
    }

    this.loading = true;
    this.errorMessage = "";

    this.authService
      .register(this.registerForm.value)
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: () => {
          this.router.navigate(["/login"]);
        },
        error: (error) => {
          console.error("Registration error:", error);
          if (error.status === 409) {
            this.errorMessage = "Username or email already exists.";
          } else if (error.status === 400) {
            this.errorMessage = "Invalid registration data.";
          } else {
            this.errorMessage = "Something went wrong. Please try again.";
          }
        },
      });
  }
}
