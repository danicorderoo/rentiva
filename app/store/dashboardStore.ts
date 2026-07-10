// ~/store/dashboardStore.ts
import { create } from "zustand";
import { SelectedPeriodEnum } from "~/utils/enums";

type SelectedPeriod = SelectedPeriodEnum;
type Breadcrumb = {
  label: string;
  href?: string;
  isCurrent?: boolean;
};

interface DashboardStore {
  selectedPeriod: SelectedPeriod;
  setSelectedPeriod: (period: SelectedPeriod) => void;
  breadcrumbs: Breadcrumb[];
  setBreadcrumbs: (breadcrumbs: Breadcrumb[]) => void;
  addBreadcrumb: (breadcrumb: Breadcrumb) => void;
  updateLastBreadcrumb: (breadcrumb: Breadcrumb) => void;
  removeBreadcrumb: (index: number) => void;
  resetBreadcrumbs: () => void;
}

export const useDashboardStore = create<DashboardStore>((set) => ({
  selectedPeriod: SelectedPeriodEnum.YEARLY,
  breadcrumbs: [{ label: "Dashboard", href: "/dashboard", isCurrent: false }],

  setSelectedPeriod: (selectedPeriod) => set({ selectedPeriod }),

  setBreadcrumbs: (breadcrumbs) =>
    set({
      breadcrumbs: breadcrumbs.map((crumb, index) => ({
        ...crumb,
        isCurrent: index === breadcrumbs.length - 1,
      })),
    }),

  addBreadcrumb: (breadcrumb) =>
    set((state) => {
      const updatedCrumbs = state.breadcrumbs.map((crumb) => ({
        ...crumb,
        isCurrent: false,
      }));
      return {
        breadcrumbs: [...updatedCrumbs, { ...breadcrumb, isCurrent: true }],
      };
    }),

  updateLastBreadcrumb: (breadcrumb) =>
    set((state) => {
      const crumbs = [...state.breadcrumbs];
      crumbs[crumbs.length - 1] = { ...breadcrumb, isCurrent: true };
      return { breadcrumbs: crumbs };
    }),

  removeBreadcrumb: (index) =>
    set((state) => {
      const newCrumbs = state.breadcrumbs.filter((_, i) => i !== index);
      if (newCrumbs.length > 0) {
        newCrumbs[newCrumbs.length - 1].isCurrent = true;
      }
      return { breadcrumbs: newCrumbs };
    }),

  resetBreadcrumbs: () =>
    set({
      breadcrumbs: [
        { label: "Dashboard", href: "/dashboard", isCurrent: true },
      ],
    }),
}));
