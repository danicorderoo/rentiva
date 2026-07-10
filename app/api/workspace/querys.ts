// queries.ts
import { gql } from "@apollo/client/index";

export const FIND_WORKSPACE = gql`
  query FindWorkspace($query: String!) {
    findWorkspace(query: $query) {
      _id
      name
      email
      phone
      workspaceRol
    }
  }
`;

export const GET_WORKSPACE = gql`
  query GetWorkspace {
    getWorkspace {
      _id
      name
      email
      phone
      logo
      workspaceRol
      address {
        street
        number
        interior
        neighbor
        zip
        province
        city
        state
        country
      }
      bank {
        CLABE
        bankName
        beneficiary
        invoice
        name
        accountNumber
      }
    }
  }
`;
