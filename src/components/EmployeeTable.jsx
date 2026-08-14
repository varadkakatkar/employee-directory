import { DEPARTMENTS, PAGE_SIZE_OPTIONS } from "../utilities/constants";
import useEmployeeTable from "../hooks/useEmployeeTable";

const EmployeeTable = () => {
  const {
    employees,
    totalEmployees,
    currentPage,
    pageSize,
    jumpPage,
    searchTerm,
    department,
    totalPages,
    visibleStart,
    endIndex,
    visiblePages,
    setJumpPage,
    handlePageChange,
    handleNextPage,
    handlePreviousPage,
    handleFirstPage,
    handleLastPage,
    handleJumpToPage,
    handlePageSizeChange,
    handleSearchChange,
    handleDepartmentChange,
  } = useEmployeeTable();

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
                value={searchTerm}
                onChange={handleSearchChange}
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
            <select
              className="form-select"
              id="departmentFilter"
              value={department}
              onChange={handleDepartmentChange}
            >
              {DEPARTMENTS.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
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
              {employees.map((emp) => {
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
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
            <div className="d-flex flex-wrap align-items-center gap-2">
              <label
                htmlFor="jumpToPage"
                className="form-label text-muted mb-0 small"
              >
                Go to page
              </label>
              <input
                type="number"
                min="1"
                max={totalPages}
                className="form-control w-auto"
                id="jumpToPage"
                value={jumpPage}
                onChange={(event) => setJumpPage(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    handleJumpToPage();
                  }
                }}
              />
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={handleJumpToPage}
              >
                Go
              </button>
              <label
                htmlFor="pageSizeSelect"
                className="form-label text-muted mb-0 small"
              >
                Rows per page
              </label>
              <select
                className="form-select w-auto"
                id="pageSizeSelect"
                value={pageSize}
                onChange={handlePageSizeChange}
              >
                {PAGE_SIZE_OPTIONS.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>
            <nav aria-label="Employee table pagination">
              <ul className="pagination mb-0">
                <li
                  className={`page-item ${currentPage === 1 ? "disabled" : ""}`}
                >
                  <button
                    type="button"
                    className="page-link"
                    aria-label="First"
                    onClick={handleFirstPage}
                    disabled={currentPage === 1}
                  >
                    <span aria-hidden="true">&laquo;&laquo;</span>
                  </button>
                </li>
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

                {visiblePages.map((pageItem, index) => {
                  if (pageItem === "...") {
                    return (
                      <li
                        key={`ellipsis-${index}`}
                        className="page-item disabled"
                      >
                        <span className="page-link">...</span>
                      </li>
                    );
                  }

                  return (
                    <li
                      key={pageItem}
                      className={`page-item ${currentPage === pageItem ? "active" : ""}`}
                    >
                      <button
                        type="button"
                        className="page-link"
                        onClick={() => handlePageChange(pageItem)}
                        aria-current={
                          currentPage === pageItem ? "page" : undefined
                        }
                      >
                        {pageItem}
                      </button>
                    </li>
                  );
                })}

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
                <li
                  className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}
                >
                  <button
                    type="button"
                    className="page-link"
                    aria-label="Last"
                    onClick={handleLastPage}
                    disabled={currentPage === totalPages}
                  >
                    <span aria-hidden="true">&raquo;&raquo;</span>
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
