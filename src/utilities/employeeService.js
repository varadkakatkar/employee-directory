import { EMPLOYEE_PAGE_SIZE, getRandomStatus } from "./constants";

const EMPLOYEE_API_URL = "https://dummyjson.com/users";

export const mapApiUserToEmployee = (user) => ({
  id: user.id,
  name: `${user.firstName} ${user.lastName}`,
  designation: user.company.title,
  department: user.company.department,
  city: user.address.city,
  experience: Math.floor(Math.random() * 10) + 1,
  status: getRandomStatus(),
});

export const formatEmployees = (users = []) => users.map(mapApiUserToEmployee);

const buildEmployeesUrl = (skip, limit, search = "", department = "") => {
  const params = `skip=${skip}&limit=${limit}`;

  if (search.trim()) {
    return `${EMPLOYEE_API_URL}/search?q=${encodeURIComponent(search.trim())}&${params}`;
  }

  if (department) {
    return `${EMPLOYEE_API_URL}/filter?key=company.department&value=${encodeURIComponent(department)}&${params}`;
  }

  return `${EMPLOYEE_API_URL}?${params}`;
};

export const fetchEmployees = async (
  skip = 0,
  limit = EMPLOYEE_PAGE_SIZE,
  formattedEmployees = formatEmployees,
  search = "",
  department = "",
) => {
  const response = await fetch(
    buildEmployeesUrl(skip, limit, search, department),
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch employees: ${response.status}`);
  }

  const data = await response.json();
  return {
    employees: formattedEmployees(data?.users ?? []),
    total: data?.total ?? 0,
  };
};
