import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Institution, InstitutionService } from '../../../shared/services/institution.service';
import { Center, CenterService } from '../../../shared/services/center.service';
import { BreadcrumbService } from '../../../shared/services/breadcrumb.service';
import { NotificationService } from '../../../shared/services/notification.service';

@Component({
  selector: 'app-edit-institution',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './edit-institution.component.html',
  styleUrls: ['./edit-institution.component.scss']
})
export class EditInstitutionComponent implements OnInit {
  currentStep = 1;
  institutionForm!: FormGroup;
  centers: Center[] = [];
  institutionId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private institutionService: InstitutionService,
    private centerService: CenterService,
    private router: Router,
    private route: ActivatedRoute,
    private breadcrumbService: BreadcrumbService,
    private notificationService: NotificationService
  ) { }

  ngOnInit(): void {
    this.loadCenters();

    this.institutionForm = this.fb.group({
      name: ['', Validators.required],
      reference: ['', Validators.required],
      initial: ['', Validators.required],
      acquirerId: ['', Validators.required],
      country: ['', Validators.required],
      logo: [''],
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

    this.institutionId = this.route.snapshot.paramMap.get('id');
    if (this.institutionId) {
      this.breadcrumbService.setBreadcrumbs([
        { label: 'Institutions', url: '/institutions' },
        { label: 'Modifier', url: `/edit-institution/${this.institutionId}` }
      ]);
      this.institutionService.getInstitutionById(this.institutionId).subscribe({
        next: (institution) => {
          this.institutionForm.patchValue(institution);
        },
        error: (err) => {
          this.notificationService.error(`Erreur lors du chargement de l'institution: ${err.message}`);
          this.router.navigate(['/institutions']);
        }
      });
    } else {
      this.notificationService.error('ID de l\'institution manquant pour la modification.');
      this.router.navigate(['/institutions']);
    }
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
    if (this.institutionForm.valid && this.institutionId) {
      const institutionData: Partial<Institution> = {
        ...this.institutionForm.value,
        status: 'active'
      };
      this.institutionService.updateInstitution(this.institutionId, institutionData).subscribe({
        next: () => {
          this.currentStep = 3;
          this.notificationService.success('Institution mise à jour avec succès!');
        },
        error: (err) => {
          this.notificationService.error(`Erreur lors de la mise à jour de l'institution: ${err.message}`);
        }
      });
    }
  }
}