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

const toQueryString = (params = {}) => {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") {
      return;
    }

    searchParams.set(key, String(value));
  });

  return searchParams.toString();
};

const buildEmployeesUrl = (skip, limit, search = "", department = "") => {
  const params = {
    skip,
    limit,
  };
  let path = EMPLOYEE_API_URL;

  if (search.trim()) {
    path = `${EMPLOYEE_API_URL}/search`;
    params.q = search.trim();
  } else if (department) {
    path = `${EMPLOYEE_API_URL}/filter`;
    params.key = "company.department";
    params.value = department;
  }

  return `${path}?${toQueryString(params)}`;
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
