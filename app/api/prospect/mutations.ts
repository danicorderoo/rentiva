// mutations.ts
import { gql } from "@apollo/client/index";

export const CREATE_FISIC_PROSPECT = gql`
  mutation CreateFisicProspect($data: FisicProspectInput!) {
    createFisicProspect(data: $data) {
      message
      id
    }
  }
`;

// Variante pública (formulario compartido con inquilinos persona física).
// Requiere workspaceId (obtenido al validar el token del link).
export const CREATE_PUBLIC_FISIC_PROSPECT = gql`
  mutation CreatePublicFisicProspect(
    $data: FisicProspectInput!
    $workspaceId: ID!
  ) {
    createPublicFisicProspect(data: $data, workspaceId: $workspaceId) {
      message
      id
    }
  }
`;

export const CREATE_MORAL_PROSPECT = gql`
  mutation CreateMoralProspect($data: MoralProspectInput!) {
    createMoralProspect(data: $data) {
      id
      message
    }
  }
`;

// Variante pública (formulario compartido con inquilinos persona moral).
// Requiere workspaceId (obtenido al validar el token del link).
export const CREATE_PUBLIC_MORAL_PROSPECT = gql`
  mutation CreatePublicMoralProspect(
    $data: MoralProspectInput!
    $workspaceId: ID!
  ) {
    createPublicMoralProspect(data: $data, workspaceId: $workspaceId) {
      message
      id
    }
  }
`;
export const DELETE_PROSPECT = gql`
  mutation DeleteProspect($prospectId: ID!) {
    deleteProspect(prospectId: $prospectId)
  }
`;

export const GET_PROSPECT = gql`
  query GetProspects($transactionId: ID) {
    getProspects(transactionId: $transactionId) {
      transaction
      editable
      prospectType
      missingFields
      isCompletedInformation
      _id
      operationState
      guarantor {
        _id
        missingFields
        prospectGuarantorType
        isCompletedInformation
        prospectGuarantor {
          ... on FisicGuarantor {
            _id
            isSolidary
            name
            surename
            email
            nationality
            localPhone
            phone
            rfc
            typeOfId
            spouse {
              name
              surename
              email
              marriageCertificate
              workData {
                companyPhone
                occupancy
              }
              rfc
              cellPhone
            }
            maritalStatus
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
          }
          ... on MoralProspect {
            _id
            name
            email
            phone
            legalName
            rfc
            businessActivity
            webPage
            representativeIdDocument
            articlesOfIncorporation
            powerOfAttorney
            rfcDocument
            solvencyProofs
            references {
              name
              legalName
              timeOfRelation
              phone
            }
            representatives {
              name
              surename
              nationality
              rfc
              localPhone
              cellPhone
            }
          }
        }
        propiedad {
          id
          propertyId
          property {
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
            addressProofFile
            availability
            owner
            ownerType
            createdAt
            updatedAt
          }
          status
          hasRealFolio
          realFolioNumber
          propertyDeedFile
          propertyTaxFile
          marriageCertificateFile
          comments
          createdAt
          updatedAt
        }
      }
      obligadosSolidarios {
        _id
        missingFields
        obligadoSolidarioType
        isCompletedInformation
        obligadoSolidario {
          ... on FisicProspect {
            _id
            name
            surename
            email
            phone
            localPhone
            birthday
            age
            rfc
            typeOfId
            nationality
            readerCredential
            proofAddress
            maritalStatus
            numberOfOccupants
            numberOfAdults
            kinship
            workData {
              occupation
              position
              companyName
              companyPhone
              jobSeniority
              monthlyIncome
              antiquity
              incomeStatements {
                title
                url
              }
            }
            relationshipToApplicant
            spouse {
              name
              surename
              email
              marriageCertificate
              workData {
                companyPhone
                occupancy
              }
              rfc
              cellPhone
            }
            references {
              name
              yearsKnown
              phone
              relation
            }
            lastOwner {
              name
              phone
              timeOfRentInActualProperty
            }
          }
          ... on MoralProspect {
            _id
            name
            email
            phone
            legalName
            rfc
            businessActivity
            webPage
            representativeIdDocument
            articlesOfIncorporation
            powerOfAttorney
            rfcDocument
            solvencyProofs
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
            references {
              name
              legalName
              timeOfRelation
              phone
            }
            representatives {
              name
              surename
              nationality
              rfc
              localPhone
              cellPhone
            }
          }
        }
      }
      prospect {
        ... on FisicProspect {
          _id
          name
          surename
          email
          phone
          localPhone
          birthday
          age
          rfc
          typeOfId
          nationality
          readerCredential
          proofAddress
          maritalStatus
          numberOfOccupants
          numberOfAdults
          kinship
          workData {
            occupation
            position
            companyName
            companyPhone
            jobSeniority
            monthlyIncome
            antiquity
            incomeStatements {
              title
              url
            }
          }
          relationshipToApplicant
          spouse {
            name
            surename
            email
            marriageCertificate
            workData {
              companyPhone
              occupancy
            }
            rfc
            cellPhone
          }
          references {
            name
            yearsKnown
            phone
            relation
          }
          lastOwner {
            name
            phone
            timeOfRentInActualProperty
          }
        }
        ... on MoralProspect {
          _id
          name
          email
          phone
          legalName
          rfc
          businessActivity
          webPage
          representativeIdDocument
          articlesOfIncorporation
          powerOfAttorney
          rfcDocument
          solvencyProofs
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
          references {
            name
            legalName
            timeOfRelation
            phone
            relationship
          }
          representatives {
            name
            surename
            nationality
            rfc
            localPhone
            cellPhone
          }
        }
      }
    }
  }
`;

export const UPDATE_PROSPECT = gql`
  mutation UpdateProspect($data: UpdateProspectInput!) {
    updateProspect(data: $data) {
      message
      id
    }
  }
`;

export const UPDATE_MORAL_PROSPECT = gql`
  mutation UpdateMoralProspect($data: UpdateMoralProspectInput!) {
    updateMoralProspect(data: $data) {
      message
      id
    }
  }
`;
