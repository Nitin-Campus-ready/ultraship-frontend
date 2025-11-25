// app/_lib/queries.ts
import { gql } from "@apollo/client";

export const EMPLOYEES_QUERY = gql`
  query Employees(
    $page: Int
    $pageSize: Int
    $sortBy: EmployeeSortField
    $sortDirection: SortDirection
    $filter: EmployeeFilterInput
  ) {
    employees(
      page: $page
      pageSize: $pageSize
      sortBy: $sortBy
      sortDirection: $sortDirection
      filter: $filter
    ) {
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
      totalCount
      page
      pageSize
    }
  }
`;
