import { gql } from "@apollo/client/index";
import { Cotizacion } from "./types";

// Get Cotizaciones by Workspace
export const GET_COTIZACIONES_BY_WORKSPACE_QUERY = gql`
  query GetCotizacionesByWorkspace($data: data!) {
    getCotizacionesByWorkspaceId(data: $data) {
      _id
      name
      user {
        _id
        name
        email
        phone
      }
      rentalAmount
      amount
      coverage {
        _id
        # other product fields
      }
      status
      typeUser
    }
  }
`;

export const GET_PRODUCTS_QUERY = gql`
  query GetProducts {
    getProducts {
      id
      name
      cotizador
    }
  }
`;
export const GET_RGP_PRODUCTS_QUERY = gql`
  query GetRgpProducts {
    getRgpProducts {
      id
      name
      cotizador
    }
  }
`;

export const GET_COTIZACION_BY_ID_QUERY = gql`
  query GetCotizacionesByWorkspaceId($data: data!) {
    getCotizacionesByWorkspaceId(data: $data) {
      total
      cotizaciones {
        _id
        name
        propietario {
          ... on UserCotizacion {
            _id
            name
            email
            phone
            surename
          }
          ... on CompanyCotizacion {
            _id
            name
            email
            phone
          }
        }
        ownerEmail
        rentalAmount
        amount
        coverage {
          id
          name
          cotizador
        }
        status
        typeUser
        reason {
          archivedAt
          note
          reason
        }
        isRenewal
        propertyType
      }
    }
  }
`;
