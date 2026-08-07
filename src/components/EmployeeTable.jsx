// import employees from "../data/employees-sample.json";
// import employees from "../data/employees.json";
import { useEffect, useState } from "react";
import {
  DEPARTMENTS,
  EMPLOYEE_PAGE_SIZE,
  STATUS,
} from "../utilities/constants";

const EmployeeTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [employees, setEMployees] = useState([]);
  const totalEmployees = employees?.length ?? 0;
  const totalPages = Math.max(
    1,
    Math.ceil(totalEmployees / EMPLOYEE_PAGE_SIZE),
  );
  const startIndex = (currentPage - 1) * EMPLOYEE_PAGE_SIZE;
  const endIndex = Math.min(startIndex + EMPLOYEE_PAGE_SIZE, totalEmployees);
  const visibleStart = totalEmployees === 0 ? 0 : startIndex + 1;

  const handleNextPage = () => {
    setCurrentPage((prevPage) => Math.min(prevPage + 1, totalPages));
  };
  const formatEmployees = (data) => {
    if (!data) {
      return;
    }
    const dt = data.users.map((user) => ({
      id: user.id,
      name: `${user.firstName} ${user.lastName}`,
      designation: user.company.title,
      department: user.company.department,
      city: user.address.city,
      experience: Math.floor(Math.random() * 10) + 1,
      status: STATUS,
    }));

    console.log(dt);
    setEMployees(dt);
  };
  const fetchEmployee = async () => {
    const employees = await fetch("https://dummyjson.com/users?limit=100");
    const data = await employees.json();
    console.log(data);
    formatEmployees(data);
  };

  useEffect(() => {
    fetchEmployee();
  }, []);
  const paginatedEmployees = employees.slice(startIndex, endIndex);
  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1,
  );

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handlePreviousPage = () => {
    setCurrentPage((prevPage) => Math.max(prevPage - 1, 1));
  };

  return (
    <>
      <div className="d-flex flex-column gap-3 mb-3">
        <div className="justify-content-center align-items-center gap-2 text-center">
          <h5 className="mb-0">Employees Directory</h5>
          <p className="text-muted mb-0">
            Manage your employees and their details here.
          </p>
        </div>
        <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3">
          <div className="d-flex flex-column flex-grow-1">
            <label
              htmlFor="employeeSearch"
              className="form-label text-muted mb-1 text-start small"
            >
              Search by Name, City, or Department
            </label>
            <div className="input-group">
              <span className="input-group-text" id="employeeSearchIcon">
                <i className="fa-solid fa-magnifying-glass"></i>
              </span>
              <input
                type="text"
                className="form-control"
                id="employeeSearch"
                placeholder="Search by name, city, or department"
                aria-describedby="employeeSearchIcon"
              />
            </div>
          </div>
          <div className="d-flex flex-column flex-shrink-0 ms-md-3">
            <label
              htmlFor="departmentFilter"
              className="form-label text-muted mb-1 text-start small"
            >
              Filter by Department
            </label>
            <select className="form-select" id="departmentFilter">
              {DEPARTMENTS.map((department) => (
                <option key={department.value} value={department.value}>
                  {department.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="d-flex justify-content-between align-items-center">
          <p className="text-muted mb-0">
            Showing {visibleStart} to {endIndex} of {totalEmployees} Employees
          </p>
          <button className="btn btn-primary">
            <i className="fa-solid fa-plus me-2"></i>
            Add Employee
          </button>
        </div>
      </div>
      <div className="card shadow-sm">
        <div className="card-body">
          <table className="table table-hover table-striped align-middle">
            <thead>
              <tr>
                <th>Name</th>
                <th>Designation</th>
                <th>Department </th>
                <th>City </th>
                <th>Experience (years) </th>
                <th>Status </th>
              </tr>
            </thead>
            <tbody>
              {paginatedEmployees.map((emp) => {
                return (
                  <tr key={emp.id}>
                    <td>{emp.name}</td>
                    <td>{emp.designation}</td>
                    <td>{emp.department}</td>
                    <td>{emp.city}</td>
                    <td>{emp.experience}</td>
                    <td className="text-start">
                      {emp.status === "Active" ? (
                        <span className="badge text-bg-success">Active</span>
                      ) : emp.status === "Inactive" ? (
                        <span className="badge text-bg-danger">Inactive</span>
                      ) : (
                        <span className="badge text-bg-warning">
                          {emp.status}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>{" "}
          <div className="d-flex justify-content-end">
            <nav aria-label="Employee table pagination">
              <ul className="pagination mb-0">
                <li
                  className={`page-item ${currentPage === 1 ? "disabled" : ""}`}
                >
                  <button
                    type="button"
                    className="page-link"
                    aria-label="Previous"
                    onClick={handlePreviousPage}
                    disabled={currentPage === 1}
                  >
                    <span aria-hidden="true">&laquo;</span>
                  </button>
                </li>

                {pageNumbers.map((pageNumber) => (
                  <li
                    key={pageNumber}
                    className={`page-item ${currentPage === pageNumber ? "active" : ""}`}
                  >
                    <button
                      type="button"
                      className="page-link"
                      onClick={() => handlePageChange(pageNumber)}
                      aria-current={
                        currentPage === pageNumber ? "page" : undefined
                      }
                    >
                      {pageNumber}
                    </button>
                  </li>
                ))}

                <li
                  className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}
                >
                  <button
                    type="button"
                    className="page-link"
                    aria-label="Next"
                    onClick={handleNextPage}
                    disabled={currentPage === totalPages}
                  >
                    <span aria-hidden="true">&raquo;</span>
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </>
  );
};

export default EmployeeTable;
