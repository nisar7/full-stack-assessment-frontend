import React from "react";
import {
  Pagination as RSPagination,
  PaginationItem,
  PaginationLink,
} from "reactstrap";

const Pagination = ({ page, totalPages, setPage }) => {
  if (totalPages <= 1) return null;

  return (
    <RSPagination className="justify-content-end mt-3">
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <PaginationItem key={p} active={p === page}>
          <PaginationLink onClick={() => setPage(p)}>{p}</PaginationLink>
        </PaginationItem>
      ))}
    </RSPagination>
  );
};

export default Pagination;
