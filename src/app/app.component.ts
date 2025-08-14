import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { TopbarComponent } from './app/shared/topbar/topbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, TopbarComponent],
  template: `
    <!-- Backdrop mobile -->
    <div *ngIf="isSidebarOpen"
         class="fixed inset-0 z-40 bg-black/30 md:hidden"
         (click)="closeSidebar()"></div>

    <!-- Drawer overlay (aucune marge sur le contenu) -->
    <aside
        class="fixed inset-y-0 left-0 z-50 w-72 bg-white shadow-xl border-r transform transition-transform duration-200 -translate-x-full"
        [class.translate-x-0]="isSidebarOpen"
        role="dialog"
        aria-label="Menu latéral">
      <div class="h-full flex flex-col">
        <div class="flex items-center justify-between p-4 border-b">
          <div class="text-lg font-semibold">Menu</div>
          <button (click)="closeSidebar()" class="h-9 w-9 inline-flex items-center justify-center rounded-xl border hover:bg-gray-50" aria-label="Fermer">
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <!-- Liens exemple : remplace par tes routes -->
        <nav class="flex-1 overflow-y-auto p-4 space-y-1">
          <a routerLink="/dashboard" (click)="closeSidebar()" class="block px-3 py-2 rounded-lg hover:bg-gray-50">Tableau de bord</a>
          <a routerLink="/employees" (click)="closeSidebar()" class="block px-3 py-2 rounded-lg hover:bg-gray-50">Employés</a>
          <a routerLink="/institutions" (click)="closeSidebar()" class="block px-3 py-2 rounded-lg hover:bg-gray-50">Institutions</a>
          <a routerLink="/audit" (click)="closeSidebar()" class="block px-3 py-2 rounded-lg hover:bg-gray-50">Audit</a>
        </nav>
      </div>
    </aside>

    <!-- Contenu principal : aucune marge gauche -->
    <div class="min-h-screen bg-gray-50">
      <app-topbar (toggleSidebar)="toggleSidebar()"></app-topbar>
      <main class="mx-auto w-full max-w-screen-2xl p-4">
        <router-outlet></router-outlet>
      </main>
    </div>
  `
})
export class AppComponent {
  isSidebarOpen = false;

  toggleSidebar() { this.isSidebarOpen = !this.isSidebarOpen; }
  closeSidebar()  { this.isSidebarOpen = false; }

  @HostListener('window:keydown', ['$event'])
  onKey(ev: KeyboardEvent) {
    if (ev.key === 'Escape' && this.isSidebarOpen) this.closeSidebar();
  }
}
