import { Routes } from "@angular/router";
import { LoginComponent } from "./features/login/login.component";
import { DashboardComponent } from "./features/dashboard/dashboard.component";
import { MainLayoutComponent } from "./shared/layouts/main-layout/main-layout.component";
import { InstitutionsComponent } from "./features/institutions/institutions.component";
import { CentersComponent } from "./features/centers/centers.component";
import { AddCenterComponent } from "./features/centers/add-center/add-center.component";
import { EditCenterComponent } from "./features/centers/edit-center/edit-center.component";
import { AddInstitutionComponent } from "./features/institutions/add-institution/add-institution.component";
import { EditInstitutionComponent } from "./features/institutions/edit-institution/edit-institution.component";

export const routes: Routes = [
  { path: "", redirectTo: "login", pathMatch: "full" },
  { path: "login", component: LoginComponent },
  {
    path: "",
    component: MainLayoutComponent,
    children: [
      { path: "dashboard", component: DashboardComponent },
      { path: "institutions", component: InstitutionsComponent },
      { path: "centers", component: CentersComponent },
      { path: "add-center", component: AddCenterComponent },
      { path: "edit-center/:id", component: EditCenterComponent },
      { path: "add-institution", component: AddInstitutionComponent },
      { path: "edit-institution/:id", component: EditInstitutionComponent },
    ],
  },
];
