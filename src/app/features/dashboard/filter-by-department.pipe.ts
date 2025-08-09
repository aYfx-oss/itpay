import { Pipe, PipeTransform } from "@angular/core";
import { Employee } from "./dashboard.component";

@Pipe({
  name: "filterByDepartment",
  standalone: true,
})
export class FilterByDepartmentPipe implements PipeTransform {
  transform(employees: Employee[], department: string): Employee[] {
    if (!department || department === "") {
      return employees;
    }
    return employees.filter((employee) => employee.department === department);
  }
}
