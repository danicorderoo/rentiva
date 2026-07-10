import { GetFisicClientsByWorkspaceIdVariables } from "~/api/client/types";
import { FilterState } from "~/hooks/useOrFilter";

/**
 * Transforms OrFilter state to GetFisicClientsByWorkspaceIdVariables filters format
 */
export const transformOrFiltersToClientFilters = (
  orFilters: FilterState,
): GetFisicClientsByWorkspaceIdVariables["filters"] => {
  const filters: GetFisicClientsByWorkspaceIdVariables["filters"] = {};

  // Transform roles filter
  if (Array.isArray(orFilters.roles) && orFilters.roles.length > 0) {
    filters.roles = orFilters.roles as (
      | "OWNER"
      | "TENANT"
      | "GUARANTOR"
      | "JOINT_OBLIGOR"
      | "NO_ROLE"
    )[];
  }

  // Transform nationality filter
  if (orFilters.nationality && orFilters.nationality !== "all") {
    filters.nationality = orFilters.nationality as "MEXICAN" | "FOREIGN";
  }

  // Transform verification filters
  const hasVerification =
    orFilters.emailVerified !== null || orFilters.phoneVerified !== null;
  if (hasVerification) {
    filters.verification = {};

    if (orFilters.emailVerified !== null) {
      filters.verification.emailVerified = Boolean(orFilters.emailVerified);
    }

    if (orFilters.phoneVerified !== null) {
      filters.verification.phoneVerified = Boolean(orFilters.phoneVerified);
    }
  }

  // Transform responsible account filter
  if (
    Array.isArray(orFilters.responsibleAccount) &&
    orFilters.responsibleAccount.length > 0
  ) {
    filters.responsibleAccount = orFilters.responsibleAccount as (
      | "REAL_ESTATE_AGENCY"
      | "INDEPENDENT_ADVISER"
      | "OWNER"
    )[];
  }

  // Transform collaborators filter
  if (
    Array.isArray(orFilters.collaborators) &&
    orFilters.collaborators.length > 0
  ) {
    filters.collaborators = orFilters.collaborators as string[];
  }

  // Transform form status filter
  if (Array.isArray(orFilters.formStatus) && orFilters.formStatus.length > 0) {
    filters.formStatus = orFilters.formStatus as (
      | "NOT_SENT"
      | "SENT"
      | "COMPLETED"
      | "EXPIRED"
    )[];
  }

  // Transform completion percentage filter
  if (
    Array.isArray(orFilters.completionPercentage) &&
    orFilters.completionPercentage.length > 0
  ) {
    filters.completionPercentage = orFilters.completionPercentage as (
      | "RANGE_0_25"
      | "RANGE_26_50"
      | "RANGE_51_75"
      | "RANGE_76_100"
    )[];
  }

  // Transform operation status filter
  if (
    Array.isArray(orFilters.operationStatus) &&
    orFilters.operationStatus.length > 0
  ) {
    filters.operationStatus = orFilters.operationStatus as (
      | "CURRENT"
      | "INVESTIGATION"
      | "TO_RENEW"
    )[];
  }

  // Transform location filter
  if (orFilters.location && typeof orFilters.location === "object") {
    const locationObj = orFilters.location as Record<string, string>;
    const hasAnyLocationValue = Object.values(locationObj).some(
      (val) => val && val.trim() !== "",
    );

    if (hasAnyLocationValue) {
      filters.location = {};

      if (locationObj.state && locationObj.state.trim() !== "") {
        filters.location.state = locationObj.state;
      }
      if (locationObj.district && locationObj.district.trim() !== "") {
        filters.location.district = locationObj.district;
      }
      if (locationObj.neighborhood && locationObj.neighborhood.trim() !== "") {
        filters.location.neighborhood = locationObj.neighborhood;
      }
      if (locationObj.postalCode && locationObj.postalCode.trim() !== "") {
        filters.location.postalCode = locationObj.postalCode;
      }
    }
  }

  // Transform date range filter
  if (orFilters.start || orFilters.end) {
    filters.creationDateRange = {};

    if (orFilters.start) {
      filters.creationDateRange.start = orFilters.start.toString();
    }

    if (orFilters.end) {
      filters.creationDateRange.end = orFilters.end.toString();
    }
  }

  return Object.keys(filters).length > 0 ? filters : undefined;
};

/**
 * Checks if any filters are active
 */
export const hasActiveFilters = (orFilters: FilterState): boolean => {
  return Object.values(orFilters).some((value) => {
    if (Array.isArray(value)) return value.length > 0;
    if (value === null || value === undefined) return false;
    if (typeof value === "string")
      return value !== "" && value !== "all" && value !== "mexicano";
    return true;
  });
};
