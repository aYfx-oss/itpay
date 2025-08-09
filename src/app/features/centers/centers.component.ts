import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Center, CenterService } from '../../shared/services/center.service';
import { ConfirmationDialogComponent } from '../../shared/components/confirmation-dialog/confirmation-dialog.component';
import { RouterLink } from '@angular/router';
import { BreadcrumbService } from '../../shared/services/breadcrumb.service';
import { NotificationService } from '../../shared/services/notification.service';

@Component({
  selector: 'app-centers',
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule, ConfirmationDialogComponent, RouterLink],
  templateUrl: './centers.component.html',
  styleUrl: './centers.component.scss'
})
export class CentersComponent implements OnInit {
  centers: Center[] = [];
  filteredCenters: Center[] = [];
  centerSearchTerm: string = '';

  showConfirmDialog: boolean = false;
  confirmDialogMessage: string = '';
  centerToDeleteId: string | null = null;

  constructor(private centerService: CenterService, private breadcrumbService: BreadcrumbService, private notificationService: NotificationService) { }

  ngOnInit(): void {
    this.loadCenters();
    this.breadcrumbService.setBreadcrumbs([
      { label: 'Centres', url: '/centers' }
    ]);
  }

  loadCenters(): void {
    this.centerService.getAllCenters().subscribe(centers => {
      this.centers = centers;
      this.filteredCenters = centers;
    }, error => {
      this.notificationService.error('Error loading centers.');
    });
  }

  filterCenters(): void {
    this.filteredCenters = this.centers.filter(center =>
      center.name.toLowerCase().includes(this.centerSearchTerm.toLowerCase()) ||
      center.reference.toLowerCase().includes(this.centerSearchTerm.toLowerCase()) ||
      center.country.toLowerCase().includes(this.centerSearchTerm.toLowerCase())
    );
  }

  exportCenters(): void {
    this.notificationService.info('Exporting centers...');
  }

  viewCenterDetails(center: Center): void {
    this.notificationService.info(`Viewing details for: ${center.name}`);
  }

  editCenter(center: Center): void {
    this.notificationService.info(`Editing: ${center.name}`);
  }

  confirmDeleteCenter(id: string): void {
    this.centerToDeleteId = id;
    this.confirmDialogMessage = 'Êtes-vous sûr de vouloir supprimer ce centre ?';
    this.showConfirmDialog = true;
  }

  onConfirmDeleteCenter(confirmed: boolean): void {
    this.showConfirmDialog = false;
    if (confirmed && this.centerToDeleteId) {
      this.centerService.deleteCenter(this.centerToDeleteId).subscribe(() => {
        this.loadCenters();
      }, error => {
        this.notificationService.error('Error deleting center.');
      });
    }
    this.centerToDeleteId = null;
  }
}