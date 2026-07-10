// queries.ts
import { gql } from "@apollo/client/index";

export const GET_FISIC_CLIENTS = gql`
  query GetFisicClientsByWorkspaceId($input: GetClientsInput!) {
    getFisicClientsByWorkspaceId(input: $input) {
      numberOfPages
      numberOfClients
      clients {
        id
        name
        surename
        email
        phone
        localPhone
        birthday

        readerCredential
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
        proofAddress
        maritalStatus
        rfc
        note
        role
        clientStatus
        collaborators {
          _id
          name
          surename
          email
          phone
          adviser {
            _id
            name
            surename
            email
            phone
            photo
            status
            rol
          }
          photo
          status
          rol
          clients {
            ... on ClientByCollaborator {
              _id
              name
              surename
              email
              properties {
                id
                type
                street
                interiorNumber
                postalCode
                neighborhood
                district
                state
                area
                rooms
                bathrooms
                gasType
                independentServiceRoom
                serviceProofFile
                availability
                owner
                ownerType
                createdAt
                updatedAt
              }
              numberOfProperties
            }
            ... on LegalEntityByCollaborator {
              _id
              name
              email
              phone
              properties {
                id
                type
                street
                interiorNumber
                postalCode
                neighborhood
                district
                state
                area
                rooms
                bathrooms
                gasType
                independentServiceRoom
                serviceProofFile
                availability
                owner
                ownerType
                createdAt
                updatedAt
              }
              numberOfProperties
            }
          }
        }

        numberOfProperties
      }
    }
  }
`;

export const SEARCH_CLIENT = gql`
  query Client($query: String!, $resManyClients: Boolean) {
    searchClient(query: $query, resManyClients: $resManyClients) {
      client {
        id
        name
        surename
        email
        phone
        localPhone
        birthday
        nationality
        age
        readerCredential
        proofAddress
        maritalStatus
        rfc
        note
        role
        clientStatus
        numberOfProperties
      }
      id
      message
    }
  }
`;

export const GET_CLIENT_BY_ID = gql`
  query GetClientById($getClientByIdId: ID!) {
    getClientById(id: $getClientByIdId) {
      id
      name
      surename
      email
      phone
      localPhone
      birthday
      age
      readerCredential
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
      proofAddress
      maritalStatus
      rfc
      note
      role
      clientStatus

      collaborators {
        _id
        name
        surename
        email
        phone
        adviser {
          _id
          name
          surename
          email
          phone
          photo
          status
          rol
        }
        photo
        status
        rol
        clients {
          ... on ClientByCollaborator {
            _id
            name
            surename
            email
            properties {
              id
              type
              street
              interiorNumber
              postalCode
              neighborhood
              district
              state
              area
              rooms
              bathrooms
              gasType
              independentServiceRoom
              serviceProofFile
              availability
              owner
              ownerType
              createdAt
              updatedAt
            }
            numberOfProperties
          }
          ... on LegalEntityByCollaborator {
            _id
            name
            email
            phone
            properties {
              id
              type
              street
              interiorNumber
              postalCode
              neighborhood
              district
              state
              area
              rooms
              bathrooms
              gasType
              independentServiceRoom
              serviceProofFile
              availability
              owner
              ownerType
              createdAt
              updatedAt
            }
            numberOfProperties
          }
        }
      }
      numberOfProperties
    }
  }
`;

export const GET_CURRENT_USER = gql`
  query GetCurrentLoginUser {
    getCurrentLoginUser {
      _id
      email
      uid
      phone
      photo
      name
      surename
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
      isEmailVerified
      isPhoneVerified
      rol
    }
  }
`;
