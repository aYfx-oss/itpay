import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterOutlet } from "@angular/router";
import { SidebarComponent } from "../../sidebar/sidebar.component";
import { BreadcrumbComponent } from "../../components/breadcrumb/breadcrumb.component";
import { NotificationComponent } from "../../components/notification/notification.component";

@Component({
  selector: "app-main-layout",
  standalone: true,
  imports: [CommonModule, RouterOutlet, SidebarComponent, BreadcrumbComponent, NotificationComponent],
  template: `
    <div class="flex h-screen bg-gray-100">
      <app-sidebar></app-sidebar>

      <main
        class="flex-1 overflow-y-auto p-6 "
        style="background-image: url('assets/images/background.jpg');"
      >
        <app-breadcrumb></app-breadcrumb>
        <router-outlet />
      </main>
      <app-notification></app-notification>
    </div>
  `,
  styles: ``,
})
export class MainLayoutComponent {}