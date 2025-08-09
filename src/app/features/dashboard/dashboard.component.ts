import { Component, OnInit, AfterViewInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { FilterByDepartmentPipe } from "./filter-by-department.pipe";
import Chart from "chart.js/auto";
import { Institution, InstitutionService } from "../../shared/services/institution.service";
import { BreadcrumbService } from "../../shared/services/breadcrumb.service";

export interface Employee {
  id: string;
  name: string;
  balance: number;
  department: string;
  lastRecharge: Date;
}

interface Transaction {
  date: Date;
  employee: string;
  amount: number;
  type: string;
}

@Component({
  selector: "app-dashboard",
  standalone: true,
  imports: [CommonModule, FormsModule, FilterByDepartmentPipe],
  templateUrl: "./dashboard.component.html",
  styleUrls: ["./dashboard.component.scss"],
})
export class DashboardComponent implements OnInit, AfterViewInit {
  employees: Employee[] = [
    {
      id: "EMP001",
      name: "Jean Dupont",
      balance: 250.5,
      department: "Commercial",
      lastRecharge: new Date("2025-01-15"),
    },
    {
      id: "EMP002",
      name: "Marie Martin",
      balance: 180.75,
      department: "Marketing",
      lastRecharge: new Date("2025-01-10"),
    },
    {
      id: "EMP003",
      name: "Pierre Durand",
      balance: 320.25,
      department: "IT",
      lastRecharge: new Date("2025-01-18"),
    },
    {
      id: "EMP004",
      name: "Sophie Leclerc",
      balance: 95.0,
      department: "RH",
      lastRecharge: new Date("2025-01-08"),
    },
    {
      id: "EMP005",
      name: "Paul Bernard",
      balance: 410.8,
      department: "Commercial",
      lastRecharge: new Date("2025-01-20"),
    },
    {
      id: "EMP006",
      name: "Lucie Moreau",
      balance: 75.3,
      department: "Finance",
      lastRecharge: new Date("2025-01-12"),
    },
  ];

  institutions: Institution[] = [];
  institutionSearchTerm: string = '';

  constructor(private institutionService: InstitutionService, private breadcrumbService: BreadcrumbService) { }

  get filteredInstitutions(): Institution[] {
    if (!this.institutionSearchTerm) {
      return this.institutions;
    }
    return this.institutions.filter(institution =>
      institution.name.toLowerCase().includes(this.institutionSearchTerm.toLowerCase()) ||
      institution.reference.toLowerCase().includes(this.institutionSearchTerm.toLowerCase()) ||
      institution.country.toLowerCase().includes(this.institutionSearchTerm.toLowerCase())
    );
  }

  exportInstitutions(): void {
    alert('Exporting institutions...');
    // Implement actual export logic here (e.g., to CSV or Excel)
  }

  viewInstitutionDetails(institution: Institution): void {
    alert(`View details for institution: ${institution.name}`);
    // Implement navigation to institution details page
  }

  editInstitution(institution: Institution): void {
    alert(`Edit institution: ${institution.name}`);
    // Implement navigation to institution edit page or open a modal
  }

  deleteInstitution(institution: Institution): void {
    if (confirm(`Are you sure you want to delete institution ${institution.name}?`)) {
      this.institutions = this.institutions.filter(i => i.id !== institution.id);
      alert(`Institution ${institution.name} deleted.`);
    }
  }

  recentTransactions: Transaction[] = [
    {
      date: new Date("2025-01-20T14:30:00"),
      employee: "Paul Bernard",
      amount: 100,
      type: "Recharge",
    },
    {
      date: new Date("2025-01-19T09:15:00"),
      employee: "Jean Dupont",
      amount: -45.5,
      type: "Carburant",
    },
    {
      date: new Date("2025-01-18T16:45:00"),
      employee: "Pierre Durand",
      amount: 150,
      type: "Recharge",
    },
    {
      date: new Date("2025-01-17T11:20:00"),
      employee: "Marie Martin",
      amount: -80.25,
      type: "Hôtel",
    },
    {
      date: new Date("2025-01-16T13:10:00"),
      employee: "Sophie Leclerc",
      amount: -35.9,
      type: "Restaurant",
    },
    {
      date: new Date("2025-01-15T08:30:00"),
      employee: "Lucie Moreau",
      amount: 75,
      type: "Recharge",
    },
  ];

  selectedEmployeeId: string = this.employees[0]?.id;
  rechargeAmount = 0;
  expenseType = "transport";
  filterDepartment = "";

  ngAfterViewInit(): void {
    this.initCharts();
  }

  ngOnInit(): void {
    this.breadcrumbService.setBreadcrumbs([]);
    this.institutionService.getInstitutions(0, 10).subscribe({
      next: (data) => {
        this.institutions = data.content;
      },
      error: (error) => {
        console.error('Error fetching institutions:', error);
      }
    });
  }

  getTotalBalance(): number {
    return this.employees.reduce((sum, emp) => sum + emp.balance, 0);
  }

  getMonthlyExpenses(): number {
    return this.recentTransactions
      .filter((t) => t.amount < 0)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);
  }

  getSavings(): number {
    return this.getTotalBalance() * 0.15; // Estimated savings
  }

  getDepartments(): string[] {
    return [...new Set(this.employees.map((emp) => emp.department))];
  }

  filterByDepartment(employee: Employee): boolean {
    return (
      !this.filterDepartment || employee.department === this.filterDepartment
    );
  }

  getDepartmentClass(department: string): string {
    const classes: Record<string, string> = {
      Commercial: "bg-blue-100 text-blue-800",
      Marketing: "bg-purple-100 text-purple-800",
      IT: "bg-green-100 text-green-800",
      RH: "bg-yellow-100 text-yellow-800",
      Finance: "bg-red-100 text-red-800",
    };
    return classes[department] || "bg-gray-100 text-gray-800";
  }

  getBalanceClass(balance: number): string {
    if (balance < 50) return "text-red-600";
    if (balance < 100) return "text-yellow-600";
    return "text-green-600";
  }

  getStatusClass(balance: number): string {
    if (balance < 50) return "bg-red-100 text-red-800";
    if (balance < 100) return "bg-yellow-100 text-yellow-800";
    return "bg-green-100 text-green-800";
  }

  getStatusIcon(balance: number): string {
    if (balance < 50) return "text-red-500";
    if (balance < 100) return "text-yellow-500";
    return "text-green-500";
  }

  getStatus(balance: number): string {
    if (balance < 50) return "Faible";
    if (balance < 100) return "Moyen";
    return "Élevé";
  }

  copyToClipboard(text: string): void {
    navigator.clipboard.writeText(text).then(() => {
      alert('Copié dans le presse-papiers: ' + text);
    }).catch(err => {
      console.error('Erreur lors de la copie: ', err);
    });
  }

  getInstitutionStatusIcon(status: string): string {
    switch (status) {
      case 'ACTIVE':
        return 'fas fa-check-circle text-green-500';
      case 'INACTIVE':
        return 'fas fa-times-circle text-red-500';
      default:
        return 'fas fa-question-circle text-gray-500';
    }
  }

  getTransactionIconClass(type: string): string {
    const classes: Record<string, string> = {
      Recharge: "bg-green-500",
      Carburant: "bg-blue-500",
      Hôtel: "bg-purple-500",
      Restaurant: "bg-orange-500",
    };
    return classes[type] || "bg-gray-500";
  }

  getTransactionIcon(type: string): string {
    const icons: Record<string, string> = {
      Recharge: "fas fa-plus",
      Carburant: "fas fa-gas-pump",
      Hôtel: "fas fa-bed",
      Restaurant: "fas fa-utensils",
    };
    return icons[type] || "fas fa-receipt";
  }

  rechargeCard(): void {
    const employee = this.employees.find(
      (emp) => emp.id === this.selectedEmployeeId,
    );
    if (employee && this.rechargeAmount > 0) {
      employee.balance += parseFloat(this.rechargeAmount.toString());
      employee.lastRecharge = new Date();

      this.recentTransactions.unshift({
        date: new Date(),
        employee: employee.name,
        amount: parseFloat(this.rechargeAmount.toString()),
        type: "Recharge",
      });

      alert(
        `Recharge réussie ! ${employee.name} a reçu ${this.rechargeAmount}€`,
      );
      this.rechargeAmount = 0;
      this.updateCharts();
    } else {
      alert("Veuillez sélectionner un employé et entrer un montant valide.");
    }
  }

  initCharts(): void {
    // Balance Distribution Chart
    const balanceCtx = (
      document.getElementById("balanceChart") as HTMLCanvasElement
    )?.getContext("2d");
    if (balanceCtx) {
      const departmentData: Record<string, number> = {};
      this.employees.forEach((emp) => {
        departmentData[emp.department] =
          (departmentData[emp.department] || 0) + emp.balance;
      });

      new Chart(balanceCtx, {
        type: "doughnut",
        data: {
          labels: Object.keys(departmentData),
          datasets: [
            {
              data: Object.values(departmentData),
              backgroundColor: [
                "#3B82F6",
                "#8B5CF6",
                "#10B981",
                "#F59E0B",
                "#EF4444",
              ],
              borderWidth: 2,
              borderColor: "#ffffff",
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: "bottom",
            },
          },
        },
      });
    }

    // Expense Categories Chart
    const expenseCtx = (
      document.getElementById("expenseChart") as HTMLCanvasElement
    )?.getContext("2d");
    if (expenseCtx) {
      const expenseData = {
        Carburant: 245.8,
        Hôtel: 380.25,
        Restaurant: 125.9,
        Autres: 89.45,
      };

      new Chart(expenseCtx, {
        type: "bar",
        data: {
          labels: Object.keys(expenseData),
          datasets: [
            {
              label: "Dépenses (€)",
              data: Object.values(expenseData),
              backgroundColor: ["#3B82F6", "#8B5CF6", "#F59E0B", "#EF4444"],
              borderRadius: 8,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false,
            },
          },
          scales: {
            y: {
              beginAtZero: true,
            },
          },
        },
      });
    }

    // Monthly Trend Chart
    const trendCtx = (
      document.getElementById("trendChart") as HTMLCanvasElement
    )?.getContext("2d");
    if (trendCtx) {
      new Chart(trendCtx, {
        type: "line",
        data: {
          labels: ["Oct", "Nov", "Déc", "Jan"],
          datasets: [
            {
              label: "Dépenses (€)",
              data: [850, 920, 780, 840],
              borderColor: "#8B5CF6",
              backgroundColor: "#8B5CF6",
              tension: 0.4,
              fill: false,
            },
            {
              label: "Recharges (€)",
              data: [1200, 1100, 950, 1150],
              borderColor: "#10B981",
              backgroundColor: "#10B981",
              tension: 0.4,
              fill: false,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: "top",
            },
          },
          scales: {
            y: {
              beginAtZero: true,
            },
          },
        },
      });
    }
  }

  updateCharts(): void {
    // Destroy existing charts before re-initializing to prevent duplicates
    Chart.getChart("balanceChart")?.destroy();
    Chart.getChart("expenseChart")?.destroy();
    Chart.getChart("trendChart")?.destroy();
    this.initCharts();
  }
}

