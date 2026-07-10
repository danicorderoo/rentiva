import { gql } from "@apollo/client/index";

export const GET_MONTHLY_COMMISSIONS_QUERY = gql`
  query GetMonthlyComissions($year: Int!, $month: Int!) {
    getMonthlyComissions(year: $year, month: $month) {
      year
      month
      total
    }
  }
`;

export const GET_COMISSONS_QUERY = gql`
  query Comissions($input: GetComissionsInput!) {
    getComissions(input: $input) {
      comissions {
        _id
        origin
        action
        amountCommission
        status
        transaction {
          id
          internalId
          rental {
            _id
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
            name
          }
          landlord {
            ... on LandlordFisic {
              _id
              name
              surename
            }
            ... on LandlordCompany {
              _id
              name
            }
          }
        }
        fecha
        comissionPayout
      }
      total
      numberOfPages
      totalAvailableBalance
    }
  }
`;
