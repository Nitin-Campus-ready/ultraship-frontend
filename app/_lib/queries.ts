"use client";

import { gql } from "@apollo/client";

export const EMPLOYEES_QUERY = gql`
  query Employees(
    $page: Int
    $pageSize: Int
    $sortBy: EmployeeSortField
    $sortDirection: SortDirection
  ) {
    employees(
      page: $page
      pageSize: $pageSize
      sortBy: $sortBy
      sortDirection: $sortDirection
    ) {
      totalCount
      page
      pageSize
      items {
        id
        name
        age
        class
        subjects
        attendance
        department
        roleTitle
        email
        phone
        location
        salary
      }
    }
  }
`;
