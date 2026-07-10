// queries.ts
import { gql } from "@apollo/client/index";

export const GET_LEGAL_ENTITIES = gql`
  query GetLegalEntities($input: GetLegalEntitiesInput!) {
    getLegalEntities(input: $input) {
      numberOfLegalEntities
      numberOfPages
      legalEntities {
        _id
        name
        email
        phone
        localPhone
        representatives {
          name
          surename
          nationality
          rfc
          localPhone
          phone
        }
        contact {
          email
          name
          phone
          surename
        }
        status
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
        note
        rfc
        businessActivity
        webPage
        powerOfAttorney
        articlesOfIncorporation
        taxStatusCertificate
        role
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
        clientStatus
      }
    }
  }
`;

export const GET_LEGAL_ENTITY = gql`
  query GetLegalEntity($getLegalEntityId: ID!) {
    getLegalEntity(id: $getLegalEntityId) {
      _id
      name
      email
      phone
      localPhone
      legalName
      representatives {
        name
        surename
        nationality
        rfc
        localPhone
        phone
      }
      contact {
        email
        name
        phone
        surename
      }
      status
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
      note
      rfc
      businessActivity
      webPage
      powerOfAttorney
      articlesOfIncorporation
      taxStatusCertificate
      role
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
      }
      clientStatus
    }
  }
`;

export const SEARCH_LEGAL_ENTITY = gql`
  query SearchLegalEntity($query: String!, $resManyLegalEntities: Boolean) {
    searchLegalEntity(
      query: $query
      resManyLegalEntities: $resManyLegalEntities
    ) {
      message
      legalEntity {
        _id
        name
        email
        phone
        localPhone
        status
        note
        rfc
        businessActivity
        webPage
        powerOfAttorney
        articlesOfIncorporation
        taxStatusCertificate
        role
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
        }
        clientStatus
        legalName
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
        contact {
          email
          name
          phone
          surename
        }
        representatives {
          name
          surename
          nationality
          rfc
          localPhone
        }
      }
      id
    }
  }
`;
