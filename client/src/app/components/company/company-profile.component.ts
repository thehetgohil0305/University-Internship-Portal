import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfileService } from '../../services/profile.service';
import { CompanyProfileDto, UpdateCompanyProfileDto } from '../../models/models';

@Component({
  selector: 'app-company-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2 class="fw-bold mb-4"><i class="bi bi-building text-primary me-2"></i>Company Profile</h2>

    @if (profile) {
      <div class="card">
        <div class="card-body">
          @if (success) {
            <div class="alert alert-success">Profile updated successfully!</div>
          }
          <form (ngSubmit)="save()">
            <div class="row">
              <div class="col-md-6 mb-3">
                <label class="form-label fw-semibold">Company Name</label>
                <input type="text" class="form-control" [(ngModel)]="form.companyName" name="companyName" required>
              </div>
              <div class="col-md-6 mb-3">
                <label class="form-label fw-semibold">Industry</label>
                <input type="text" class="form-control" [(ngModel)]="form.industry" name="industry" required>
              </div>
              <div class="col-md-6 mb-3">
                <label class="form-label fw-semibold">Website</label>
                <input type="url" class="form-control" [(ngModel)]="form.website" name="website">
              </div>
              <div class="col-md-6 mb-3">
                <label class="form-label fw-semibold">Contact Phone</label>
                <input type="text" class="form-control" [(ngModel)]="form.contactPhone" name="contactPhone">
              </div>
              <div class="col-12 mb-3">
                <label class="form-label fw-semibold">Address</label>
                <input type="text" class="form-control" [(ngModel)]="form.address" name="address">
              </div>
              <div class="col-12 mb-3">
                <label class="form-label fw-semibold">Description</label>
                <textarea class="form-control" rows="4" [(ngModel)]="form.description" name="description"
                          placeholder="Tell students about your company..."></textarea>
              </div>
              <div class="col-md-6 mb-3">
                <label class="form-label fw-semibold">Logo URL</label>
                <input type="text" class="form-control" [(ngModel)]="form.logoUrl" name="logoUrl">
              </div>
            </div>
            <button type="submit" class="btn btn-primary" [disabled]="saving">
              @if (saving) { <span class="spinner-border spinner-border-sm me-2"></span> }
              Save Profile
            </button>
          </form>
        </div>
      </div>
    }
  `
})
export class CompanyProfileComponent implements OnInit {
  profile: CompanyProfileDto | null = null;
  form: UpdateCompanyProfileDto = {
    companyName: '', industry: '', website: '', description: '',
    address: '', contactPhone: '', logoUrl: ''
  };
  saving = false;
  success = false;

  constructor(private profileService: ProfileService) {}

  ngOnInit(): void {
    this.profileService.getCompanyProfile().subscribe(p => {
      this.profile = p;
      this.form = {
        companyName: p.companyName, industry: p.industry,
        website: p.website || '', description: p.description || '',
        address: p.address || '', contactPhone: p.contactPhone || '',
        logoUrl: p.logoUrl || ''
      };
    });
  }

  save(): void {
    this.saving = true;
    this.success = false;
    this.profileService.updateCompanyProfile(this.form).subscribe({
      next: (p) => {
        this.profile = p;
        this.saving = false;
        this.success = true;
      },
      error: () => this.saving = false
    });
  }
}
