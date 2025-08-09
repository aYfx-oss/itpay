import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Institution, InstitutionService } from '../../../shared/services/institution.service';
import { Center, CenterService } from '../../../shared/services/center.service';
import { BreadcrumbService } from '../../../shared/services/breadcrumb.service';
import { NotificationService } from '../../../shared/services/notification.service';

@Component({
  selector: 'app-add-institution',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './add-institution.component.html',
  styleUrls: ['./add-institution.component.scss']
})
export class AddInstitutionComponent implements OnInit {
  currentStep = 1;
  institutionForm!: FormGroup;
  centers: Center[] = [];

  constructor(
    private fb: FormBuilder,
    private institutionService: InstitutionService,
    private centerService: CenterService,
    private router: Router,
    private breadcrumbService: BreadcrumbService,
    private notificationService: NotificationService
  ) { }

  ngOnInit(): void {
    this.breadcrumbService.setBreadcrumbs([
      { label: 'Institutions', url: '/institutions' },
      { label: 'Ajouter', url: '/add-institution' }
    ]);

    this.loadCenters();

    this.institutionForm = this.fb.group({
      name: ['', Validators.required],
      reference: ['', Validators.required],
      country: ['', Validators.required],
      logo: [''],
      acquirerId: ['', Validators.required],
      affiliationId: ['', Validators.required],
      centerId: ['', Validators.required],
      contact: this.fb.group({
        firstName: ['', Validators.required],
        lastName: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        firstPhoneNumber: ['', Validators.required],
        secondPhoneNumber: [''],
        fax: ['']
      })
    });
  }

  loadCenters(): void {
    this.centerService.getAllCenters().subscribe({
      next: (centers) => {
        this.centers = centers;
      },
      error: (err) => {
        this.notificationService.error(`Erreur lors du chargement des centres: ${err.message}`);
      }
    });
  }

  nextStep() {
    if (this.currentStep < 3) {
      this.currentStep++;
    }
  }

  previousStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  onSubmit() {
    if (this.institutionForm.valid) {
      const institutionData: Partial<Institution> = {
        ...this.institutionForm.value,
        status: 'active'
      };
      this.institutionService.addInstitution(institutionData).subscribe({
        next: () => {
          this.currentStep = 3;
          this.notificationService.success('Institution ajoutée avec succès!');
        },
        error: (err) => {
          this.notificationService.error(`Erreur lors de l'ajout de l'institution: ${err.message}`);
        }
      });
    } else {
      this.notificationService.warning('Veuillez remplir tous les champs requis.');
    }
  }
}