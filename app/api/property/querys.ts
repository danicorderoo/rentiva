// queries.ts
import { gql } from "@apollo/client/index";

// --- QUERIES ---

export const GET_OWNER_PROPERTIES_QUERY = gql`
  query GetOwnerRentalProperties($ownerId: ID!) {
    getOwnerRentalProperties(ownerId: $ownerId) {
      id
      type
      street
      interiorNumber
      postalCode
      neighborhood
      district
      state
      area
      rol
      isInTransaction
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
  }
`;

// Propiedad en renta por ID. Reemplaza al antiguo getPropertyById, que no
// existe en el servidor. Los campos siguen el mismo set que
// getOwnerRentalProperties.
export const GET_RENTAL_PROPERTY_BY_ID_QUERY = gql`
  query GetRentalPropertyById($propertyId: ID!) {
    getRentalPropertyById(propertyId: $propertyId) {
      id
      type
      street
      interiorNumber
      postalCode
      neighborhood
      district
      state
      area
      rol
      isInTransaction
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
  }
`;

// Propiedad en garantía por ID. Los campos siguen el mismo set que
// getOwnerGuaranteedProperties.
export const GET_GUARANTEED_PROPERTY_BY_ID_QUERY = gql`
  query GetGuaranteedPropertyById($propertyId: ID!) {
    getGuaranteedPropertyById(propertyId: $propertyId) {
      id
      type
      street
      interiorNumber
      externalNumber
      postalCode
      neighborhood
      district
      state
      territorialDemarcation
      area
      rooms
      bathrooms
      gasType
      independentServiceRoom
      serviceProofFile
      availability
      owner
      ownerType
      status
      hasRealFolio
      realFolioNumber
      ownerName
      propertyDeedFile
      propertyTaxFile
      marriageCertificateFile
      comments
      guarantorId
      createdAt
      updatedAt
    }
  }
`;

export const GET_OWNER_GUARANTEED_PROPERTIES_QUERY = gql`
  query GetOwnerGuaranteedProperties(
    $ownerId: ID!
    $searchTerm: String
    $filters: GuaranteedPropertyFiltersInput
    $pagination: PaginationInput
    $sortBy: String
    $sortOrder: SortOrder
  ) {
    getOwnerGuaranteedProperties(
      ownerId: $ownerId
      searchTerm: $searchTerm
      filters: $filters
      pagination: $pagination
      sortBy: $sortBy
      sortOrder: $sortOrder
    ) {
      properties {
        id
        type
        street
        interiorNumber
        externalNumber
        postalCode
        neighborhood
        district
        state
        territorialDemarcation
        area
        rooms
        bathrooms
        gasType
        independentServiceRoom
        serviceProofFile
        availability
        owner
        ownerType
        status
        hasRealFolio
        realFolioNumber
        ownerName
        propertyDeedFile
        propertyTaxFile
        marriageCertificateFile
        comments
        guarantorId
        createdAt
        updatedAt
      }
      totalCount
      page
      limit
      totalPages
    }
  }
`;
