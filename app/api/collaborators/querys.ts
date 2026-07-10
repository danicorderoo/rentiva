// queries.ts
import { gql } from "@apollo/client/index";

export const GET_COLLABORATORS = gql`
  query GetCollaborators($input: CollaboratorPageInput) {
    getCollaborators(input: $input) {
      collaborators {
        name
        surename
        status
        rol
        photo
        phone
        email
        clients {
          ... on ClientByCollaborator {
            _id
            name
            surename
            email
            properties {
              area
            }
            numberOfProperties
          }
          ... on LegalEntityByCollaborator {
            _id
            name
            email
            phone
            properties {
              area
            }
            numberOfProperties
          }
        }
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
        _id
      }
      totalPages
      gerentesCount
      asesoresCount
    }
  }
`;
