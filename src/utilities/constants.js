export const DEPARTMENTS = [
  { value: "", label: "All Departments" },
  { value: "Customer Support", label: "Customer Support" },
  { value: "Data Science", label: "Data Science" },
  { value: "Design", label: "Design" },
  { value: "Engineering", label: "Engineering" },
  { value: "Finance", label: "Finance" },
  { value: "Human Resources", label: "Human Resources" },
  { value: "IT Support", label: "IT Support" },
  { value: "Legal", label: "Legal" },
  { value: "Marketing", label: "Marketing" },
  { value: "Operations", label: "Operations" },
  { value: "Product", label: "Product" },
  { value: "Quality Assurance", label: "Quality Assurance" },
  { value: "Research", label: "Research" },
  { value: "Sales", label: "Sales" },
];

export const EMPLOYEE_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [5, 10, 20, 50, 100, 200];

export const STATUSES = ["Active", "Inactive", "On Leave", "Probation"];

export const getRandomStatus = () =>
  STATUSES[Math.floor(Math.random() * STATUSES.length)];
