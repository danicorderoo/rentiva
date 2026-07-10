import { gql } from "@apollo/client/index";

// Create Cotizacion Mutation
export const CHARGE_COMMISSION_MUTATION = gql`
  mutation ChargeComission($idComissions: [ID]!) {
    chargeComission(idComissions: $idComissions)
  }
`;
