import {
  GET_MONTHLY_COMMISSIONS_QUERY,
  GET_COMISSONS_QUERY,
} from "~/api/commission/querys";
import { useMutation, useQuery } from "@apollo/client/index";
import {
  ChargeComissionResponse,
  ChargeComissionVariables,
  GetComissionsResponse,
  GetComissionsVariables,
  GetMonthlyCommissionsResponse,
  MonthlyCommissionInput,
  MutationComission,
} from "~/api/commission/types";
import { CHARGE_COMMISSION_MUTATION } from "~/api/commission/mutations";

export const useCommission = () => {
  const getCommissions = useQuery<
    GetComissionsResponse,
    GetComissionsVariables
  >(GET_COMISSONS_QUERY);

  const getMonthlyCommissions = useQuery<
    GetMonthlyCommissionsResponse,
    MonthlyCommissionInput
  >(GET_MONTHLY_COMMISSIONS_QUERY);

  const chargeComission = useMutation<
    ChargeComissionResponse,
    ChargeComissionVariables
  >(CHARGE_COMMISSION_MUTATION);

  return {
    getMonthlyCommissions,
    getCommissions,
    chargeComission,
  };
};
