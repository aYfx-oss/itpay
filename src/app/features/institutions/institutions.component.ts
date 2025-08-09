import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Institution, InstitutionService } from '../../shared/services/institution.service';
import { ConfirmationDialogComponent } from '../../shared/components/confirmation-dialog/confirmation-dialog.component';
import { BreadcrumbService } from '../../shared/services/breadcrumb.service';
import { NotificationService } from '../../shared/services/notification.service';

@Component({
  selector: 'app-institutions',
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule, ConfirmationDialogComponent, RouterLink],
  templateUrl: './institutions.component.html',
  styleUrl: './institutions.component.scss'
})
export class InstitutionsComponent implements OnInit {
  institutions: Institution[] = [];
  filteredInstitutions: Institution[] = [];
  institutionSearchTerm: string = '';
  currentPage: number = 0;
  pageSize: number = 10;
  totalPages: number = 0;
  totalElements: number = 0;

  showConfirmDialog: boolean = false;
  confirmDialogMessage: string = '';
  institutionToDeleteId: string | null = null;

  constructor(private institutionService: InstitutionService, private breadcrumbService: BreadcrumbService, private notificationService: NotificationService) { }

  ngOnInit(): void {
    this.loadInstitutions();
    this.breadcrumbService.setBreadcrumbs([
      { label: 'Institutions', url: '/institutions' }
    ]);
  }

  loadInstitutions(): void {
    this.institutionService.getInstitutions(this.currentPage, this.pageSize).subscribe(page => {
      this.institutions = page?.content ?? [];
      this.filteredInstitutions = page?.content ?? [];
      this.totalPages = page?.totalPages ?? 0;
      this.totalElements = page?.totalElements ?? 0;
      this.currentPage = page?.number ?? 0;
    }, error => {
      this.notificationService.error('Error loading institutions.');
    });
  }

  filterInstitutions(): void {
    this.filteredInstitutions = this.institutions.filter(institution =>
      institution.name.toLowerCase().includes(this.institutionSearchTerm.toLowerCase()) ||
      institution.reference.toLowerCase().includes(this.institutionSearchTerm.toLowerCase()) ||
      institution.country.toLowerCase().includes(this.institutionSearchTerm.toLowerCase())
    );
  }

  goToPage(page: number): void {
    this.currentPage = page;
    this.loadInstitutions();
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages - 1) {
      this.currentPage++;
      this.loadInstitutions();
    }
  }

  previousPage(): void {
    if (this.currentPage > 0) {
      this.currentPage--;
      this.loadInstitutions();
    }
  }

  get pages(): number[] {
    return Array(this.totalPages).fill(0).map((x, i) => i);
  }

  exportInstitutions(): void {
    this.notificationService.info('Exporting institutions...');
  }

  viewInstitutionDetails(institution: Institution): void {
    this.notificationService.info(`Viewing details for: ${institution.name}`);
  }

  editInstitution(institution: Institution): void {
    this.notificationService.info(`Editing: ${institution.name}`);
  }

  confirmDeleteInstitution(id: string): void {
    this.institutionToDeleteId = id;
    this.confirmDialogMessage = 'Êtes-vous sûr de vouloir supprimer cette institution ?';
    this.showConfirmDialog = true;
  }

  onConfirmDeleteInstitution(confirmed: boolean): void {
    this.showConfirmDialog = false;
    if (confirmed && this.institutionToDeleteId) {
      this.institutionService.deleteInstitution(this.institutionToDeleteId).subscribe(() => {
        this.loadInstitutions();
      }, error => {
        this.notificationService.error('Error deleting institution.');
      });
    }
    this.institutionToDeleteId = null;
  }
}