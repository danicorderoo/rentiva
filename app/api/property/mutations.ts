// mutations.ts
import { gql } from "@apollo/client/index";

export const CREATE_PROPERTY = gql`
  mutation CreateProperty($data: PropertyInput!) {
    createProperty(data: $data) {
      message
      propertyId
    }
  }
`;

export const CREATE_GUARANTEED_PROPERTY = gql`
  mutation CreateGuaranteedProperty($data: GuaranteedPropertyInput!) {
    createGuaranteedProperty(data: $data) {
      propertyId
      guaranteedPropertyId
      message
    }
  }
`;

export const CREATE_BASIC_PROPERTY = gql`
  mutation CreateBasicProperty($data: BasicProperty) {
    createBasicProperty(data: $data) {
      propertyId
      message
    }
  }
`;

export const UPDATE_PROPERTY = gql`
  mutation UpdateProperty($data: UpdatePropertyInput!) {
    updateProperty(data: $data)
  }
`;

export const DELETE_PROPERTY = gql`
  mutation DeletePropertyById($propertyId: ID!, $ownerId: ID!) {
    deletePropertyById(propertyId: $propertyId, ownerId: $ownerId)
  }
`;

export const CREATE_RENTAL_PROPERTY = gql`
  mutation CreateRentalProperty($data: RentalPropertyInput!) {
    createRentalProperty(data: $data) {
      message
      rentalPropertyId
      propertyId
    }
  }
`;
