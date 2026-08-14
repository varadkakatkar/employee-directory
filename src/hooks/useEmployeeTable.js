import { useEffect, useState } from "react";
import { EMPLOYEE_PAGE_SIZE } from "../utilities/constants";
import {
  fetchEmployees,
  formatEmployees,
} from "../utilities/employeeService";

const getVisiblePages = (currentPage, totalPages) => {
  if (totalPages <= 7) {
    const pages = [];
    for (let page = 1; page <= totalPages; page++) {
      pages.push(page);
    }
    return pages;
  }

  const pages = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (start > 2) {
    pages.push("...");
  }

  for (let page = start; page <= end; page++) {
    pages.push(page);
  }

  if (end < totalPages - 1) {
    pages.push("...");
  }

  pages.push(totalPages);
  return pages;
};

const useEmployeeTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [employees, setEmployees] = useState([]);
  const [totalEmployees, setTotalEmployees] = useState(0);
  const [jumpPage, setJumpPage] = useState("1");
  const [pageSize, setPageSize] = useState(EMPLOYEE_PAGE_SIZE);
  const [searchTerm, setSearchTerm] = useState("");
  const [department, setDepartment] = useState("");

  const totalPages = Math.max(1, Math.ceil(totalEmployees / pageSize));
  const safeCurrentPage =
    currentPage > totalPages ? totalPages : currentPage;
  const skip = (safeCurrentPage - 1) * pageSize;
  const endIndex = Math.min(skip + employees.length, totalEmployees);
  const visibleStart = totalEmployees === 0 ? 0 : skip + 1;
  const visiblePages = getVisiblePages(safeCurrentPage, totalPages);
  const jumpPageValue =
    jumpPage === String(currentPage)
      ? String(safeCurrentPage)
      : jumpPage;

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    setJumpPage(String(pageNumber));
  };

  useEffect(() => {
    let isMounted = true;

    fetchEmployees(skip, pageSize, formatEmployees, searchTerm, department)
      .then((result) => {
        if (isMounted) {
          setEmployees(result.employees);
          setTotalEmployees(result.total);
        }
      })
      .catch((error) => {
        console.error("Failed to fetch employees:", error);
        if (isMounted) {
          setEmployees([]);
          setTotalEmployees(0);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [skip, pageSize, searchTerm, department]);

  const handleNextPage = () => {
    handlePageChange(Math.min(safeCurrentPage + 1, totalPages));
  };

  const handleFirstPage = () => {
    handlePageChange(1);
  };

  const handlePreviousPage = () => {
    handlePageChange(Math.max(safeCurrentPage - 1, 1));
  };

  const handleLastPage = () => {
    handlePageChange(totalPages);
  };

  const handleJumpToPage = () => {
    const pageNumber = Number(jumpPage);

    if (pageNumber >= 1 && pageNumber <= totalPages) {
      handlePageChange(pageNumber);
      return;
    }

    setJumpPage(String(safeCurrentPage));
  };

  const handlePageSizeChange = (event) => {
    setPageSize(Number(event.target.value));
    handlePageChange(1);
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
    handlePageChange(1);
  };

  const handleDepartmentChange = (event) => {
    setDepartment(event.target.value);
    handlePageChange(1);
  };

  return {
    employees,
    totalEmployees,
    currentPage: safeCurrentPage,
    pageSize,
    jumpPage: jumpPageValue,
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
  };
};

export default useEmployeeTable;
