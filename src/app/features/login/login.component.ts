import { Component, inject } from "@angular/core";
import { Router } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-login",
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: "./login.component.html",
  styleUrls: ["./login.component.scss"],
})
export class LoginComponent {
  loginForm = {
    email: "",
    password: "",
    rememberMe: false,
  };

  isLoading = false;
  showPassword = false;

  private router = inject(Router);

  onSubmit(): void {
    if (this.loginForm.email && this.loginForm.password) {
      this.isLoading = true;

      // Simulation d'une connexion
      setTimeout(() => {
        this.isLoading = false;
        // Redirection vers le dashboard
        this.router.navigate(["/dashboard"]);
      }, 1500);
    }
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

}
