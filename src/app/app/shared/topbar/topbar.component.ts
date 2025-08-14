// src/app/shared/topbar/topbar.component.ts
import { Component, ElementRef, EventEmitter, HostListener, Output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <header class="sticky top-0 z-40 w-full bg-white border-b">
      <div class="mx-auto flex h-16 max-w-screen-2xl items-center gap-4 px-4">

        <!-- 1) BRAND + HAMBURGER (à gauche) -->
        <div class="flex items-center gap-3">
          <!-- Hamburger -->
          <button type="button" (click)="toggleSidebar.emit()"
                  class="inline-flex h-9 w-9 items-center justify-center rounded-full border hover:bg-gray-50"
                  aria-label="Menu">
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-width="2" d="M4 7h16M4 12h16M4 17h10"/>
            </svg>
          </button>

          <!-- Logo + titres (le bloc de ta sidebar déplacé ici) -->
          <a href="/" class="flex items-center gap-3">
     
          </a>
        </div>

        <!-- 2) SEARCH (au centre, prend l’espace) -->
        <form (submit)="onSearch($event)" class="relative ml-1 flex-1 max-w-2xl">
      <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2">
        <svg class="h-4 w-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="11" cy="11" r="7" stroke-width="2"></circle>
          <path d="M21 21l-3.5-3.5" stroke-width="2"></path>
        </svg>
      </span>
          <input #searchBox [(ngModel)]="query" name="q" type="search" placeholder="Rechercher…"
                 class="h-10 w-full rounded-full border pl-9 pr-16 outline-none focus:ring-2 focus:ring-indigo-500"/>
          <kbd class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 hidden rounded border px-1 text-xs text-gray-500 md:block">
            {{ isMac ? '⌘' : 'Ctrl' }}+K
          </kbd>
        </form>

        <!-- 3) ACTIONS (à droite) -->
        <div class="ml-auto flex items-center gap-2">
          <!-- Lang -->
          <div class="relative">
            <button type="button" (click)="openLang = !openLang" aria-label="language"
                    class="inline-flex items-center gap-1 h-9 px-3 rounded-full border hover:bg-gray-50">
              <span class="text-sm font-medium">{{ currentLang.toUpperCase() }}</span>
              <svg class="h-4 w-4 opacity-70" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21L10 11.98l4.77-4.77"/></svg>
            </button>
            <ul *ngIf="openLang" class="absolute right-0 mt-1 w-28 rounded-xl border bg-white p-1 shadow-lg">
              <li *ngFor="let l of langs">
                <button (click)="changeLang(l)" class="w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-gray-50">
                  {{ l.toUpperCase() }}
                </button>
              </li>
            </ul>
          </div>

          <!-- Notifs -->
          <button class="inline-flex h-9 w-9 items-center justify-center rounded-full border hover:bg-gray-50">
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path stroke-width="2" d="M15 17h5l-1.4-1.4A2 2 0 0 1 18 14V11a6 6 0 1 0-12 0v3c0 .5-.2 1-.6 1.4L4 17h5"/>
              <path stroke-width="2" d="M9 17a3 3 0 0 0 6 0"/>
            </svg>
          </button>

          <!-- Avatar -->
          <button class="inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border">
            <img src="https://i.pravatar.cc/64?img=13" alt="User" class="h-full w-full object-cover">
          </button>
        </div>
      </div>
    </header>
  `,
})
export class TopbarComponent {
  @Output() toggleSidebar = new EventEmitter<void>();
  @ViewChild('searchBox') searchBox!: ElementRef<HTMLInputElement>;

  query = '';
  openLang = false;
  langs: Array<'fr'|'en'|'ar'> = ['fr', 'en', 'ar'];
  currentLang: 'fr'|'en'|'ar' = 'fr';

  get isMac() { return navigator.platform.toUpperCase().includes('MAC'); }
  onSearch(e: Event) { e.preventDefault(); console.log('search:', this.query); }
  changeLang(l: 'fr'|'en'|'ar') { this.currentLang = l; this.openLang = false; }

  @HostListener('window:keydown', ['$event'])
  handleShortcut(ev: KeyboardEvent) {
    const k = ev.key?.toLowerCase();
    if ((this.isMac ? ev.metaKey : ev.ctrlKey) && k === 'k') {
      ev.preventDefault();
      this.searchBox?.nativeElement.focus();
    }
    if (ev.key === 'Escape') this.openLang = false;
  }
}
