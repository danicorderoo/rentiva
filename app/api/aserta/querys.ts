import { gql } from "@apollo/client/index";

export const GET_ASERTA_TRANSACTION = gql`
  query Prospect($token: String!) {
    getAsertaTransaction(token: $token) {
      prospect {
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
              numberOfProperties
            }
            ... on LegalEntityByCollaborator {
              _id
              name
              email
              phone
              numberOfProperties
            }
          }
        }
        numberOfProperties
      }
      asertaCase {
        _id
        workSpace
        transaction
        obligadoSolidarioData {
          obligadoSolidario
          statusForm
          statusPermissions
          statusBiometry
        }
        prospectData {
          statusForm
          statusPermissions
          statusBiometry
          statusRating
        }
        owner
        prospectEmail
        bucket
        capacidadRenta
        buroScore
        rent
        clientTransactionId
        asertaTransactionId
        status
        processes {
          proceso
          perfil
          codigo
          mensaje
          completado
          completedAt
        }
        asertaCotizacion {
          primaNeta
          meses
          monto
          iva
          primaTotal
          sumaAsegurada
          tarifa
          coberturas
        }
      }
    }
  }
`;

export const GET_ASERTA_CASE_BY_ID = gql`
  query GetAsertaCaseById($id: ID!) {
    getAsertaCaseById(id: $id) {
      id
      bucket
      capacidadRenta
      buroScore
      rent
      clientTransactionId
      asertaTransactionId
      status
      prospect {
        name
        secondName
        lastName
        secondLastName
        rfc
        email
        birthDate
        curp
        occupation
        phone
        rent
        nationality
      }
      asertaCotizacion {
        primaNeta
        meses
        monto
        iva
        primaTotal
        sumaAsegurada
        tarifa
        coberturas
      }
    }
  }
`;
