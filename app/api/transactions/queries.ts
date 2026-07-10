import { gql } from "@apollo/client/index";

export const GET_TRANSATION_STATS_QUERY = gql`
  query GetTransactionStats($filters: TransactionFiltersInput) {
    getTransactionStats(filters: $filters) {
      total
      active
      vigent
      inSignature
      pendingPayments
      byType {
        LEGAL_POLICIES
      }
      byStatus {
        NEW
        DATA
        RESEARCH
        UNSIGNED
        SIGNED
        ACTIVE
        RENEWAL_PENDING
        EXPIRED
        LAWSUIT
        ARCHIVED
        CLAIM
      }
      closed
      legalPolicies
    }
  }
`;

export const GET_TRANSACTION_BY_ID = gql`
  query GetTransactionById($getTransactionByIdId: ID!) {
    getTransactionById(id: $getTransactionByIdId) {
      id
      internalId
      type
      payments {
        status
        typeOfPayment
        amount
        rol
      }
      owner {
        _id
        ownerType
        bankDetails {
          CLABE
          bankName
          beneficiary
          invoice
          name
          accountNumber
        }
        owner {
          ... on FisicOwner {
            name
            surename
            email
            nationality
            localPhone
            phone
            address {
              street
              interior
              zip
              neighbor
              province
              state
              territorialUnit
              externalNumber
            }
            territorialUnit
          }
          ... on MoralOwner {
            name
            legalName
            email
            localPhone
            phone
          }
        }
        coOwners {
          holder
          bank
          accountNumber
          CLABE
          accountHolder
        }
      }
      leaseDetails {
        startDate
        durationInMonths
        monthlyRent
        amount
        pendingFormStep
        securityDeposit {
          isRequired
          amount
          additional
        }
        propertyUse
        specificUse
        customClauses {
          lateFees
          monthlyPercentage
          maintenanceFeeIncluded
          maintenanceAmount
          useOfCommonAreas
          parking
          parkingSpaceNumber
          noParkingNumber
          petsAllowed
          attachInventory
          otherSpecifications
        }
      }
      transactionInvoice
      pendingPayment
      paymentStatusTransaction
      pagoIdTransaction
      pagoLinkTransaction
      contratoArrendamiento
      certificadoCobertura
      contratoFirmado
      enFirma
      interesMoratorio
      porcentajeInteres
      rentalProperty {
        id
        street
        interiorNumber
        postalCode
        neighborhood
        district
        state
        area
        rooms
        bathrooms
        independentServiceRoom
        serviceProofFile
        owner
        ownerType
        availability
        type
        gasType
        territorialDemarcation
        rol
      }
      stateWarranty
      stateSignature
      startDate
      contractLength
      addTax
      status
      workSpaceId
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
      createdAt
      updatedAt
      formStatus {
        incompleteStep
        index
        pendingFormStep
      }
      product {
        id
        name
        description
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
      payments {
        status
        typeOfPayment
        amount
        rol
      }
      hasReadContract
    }
  }
`;

export const GET_MANY_TRANSACTIONS_QUERY = gql`
  query GetManyTransactions(
    $searchTerm: String
    $filters: TransactionFiltersInput
    $pagination: PaginationInput
    $sortBy: String
    $sortOrder: SortOrder
  ) {
    getManyTransactions(
      searchTerm: $searchTerm
      filters: $filters
      pagination: $pagination
      sortBy: $sortBy
      sortOrder: $sortOrder
    ) {
      pageInfo {
        totalItems
        itemCount
        itemsPerPage
        totalPages
        currentPage
      }
      transactions {
        id
        internalId
        type
        owner {
          _id
          ownerType
          bankDetails {
            CLABE
            bankName
            beneficiary
            invoice
            name
            accountNumber
          }
          owner {
            ... on FisicOwner {
              name
              surename
              email
              nationality
              localPhone
              phone
              address {
                street
                interior
                zip
                neighbor
                province
                state
                territorialUnit
              }
              territorialUnit
            }
            ... on MoralOwner {
              name
              legalName
              email
              localPhone
              phone
              address {
                street
                interior
                zip
                neighbor
                province
                state
                territorialUnit
              }
            }
          }
        }
        leaseDetails {
          startDate
          durationInMonths
          monthlyRent
          amount
          pendingFormStep
          securityDeposit {
            isRequired
            amount
            additional
          }
          propertyUse
          specificUse
          customClauses {
            lateFees
            monthlyPercentage
            maintenanceFeeIncluded
            maintenanceAmount
            useOfCommonAreas
            parking
            parkingSpaceNumber
            noParkingNumber
            petsAllowed
            attachInventory
            otherSpecifications
          }
        }
        transactionInvoice
        pendingPayment
        paymentStatusTransaction
        pagoIdTransaction
        pagoLinkTransaction
        contratoArrendamiento
        certificadoCobertura
        contratoFirmado
        enFirma
        interesMoratorio
        porcentajeInteres
        rentalProperty {
          id
          area
          type
          territorialDemarcation
          street
          state
          serviceProofFile
          rooms
          rol
          postalCode
          ownerType
          owner
          neighborhood
          interiorNumber
          independentServiceRoom
          gasType
          district
          bathrooms
          availability
        }
        stateWarranty
        stateSignature
        startDate
        contractLength
        addTax
        status
        workSpaceId
        collaborators {
          _id
          name
          surename
          email
          phone

          photo
          status
          rol
        }
        createdAt
        updatedAt
        formStatus {
          incompleteStep
          index
          pendingFormStep
        }
        product {
          name
          id
        }
      }
    }
  }
`;
