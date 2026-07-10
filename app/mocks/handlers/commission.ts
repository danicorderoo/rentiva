/* eslint-disable @typescript-eslint/no-explicit-any */
import { nowISO } from "../db";
import type { MockHandler } from "../registry";

export const commissionHandlers: Record<string, MockHandler> = {
  // El dashboard espera una LISTA de agregados mensuales (mapea y grafica
  // los últimos 6): se devuelven los 12 meses hasta el mes actual.
  GetMonthlyComissions: (_vars, { db }) => {
    const now = new Date();
    const months: { year: number; month: number; total: number }[] = [];
    for (let offset = 11; offset >= 0; offset--) {
      const date = new Date(now.getFullYear(), now.getMonth() - offset, 1);
      const year = date.getFullYear();
      const month = date.getMonth() + 1;
      const total = db.commissions
        .filter((commission: any) => {
          const fecha = new Date(commission.fecha);
          return (
            fecha.getFullYear() === year && fecha.getMonth() + 1 === month
          );
        })
        .reduce(
          (sum: number, commission: any) =>
            sum + (commission.amountCommission ?? 0),
          0,
        );
      months.push({ year, month, total });
    }
    return months;
  },

  Comissions: (vars, { db }) => {
    const input = vars.input ?? {};
    let commissions = db.commissions;
    if (input.status) {
      commissions = commissions.filter(
        (commission: any) => commission.status === input.status,
      );
    }
    const page = input.page ?? 1;
    const limit = input.limit ?? input.numberOfRows ?? 10;
    const start = (page - 1) * limit;

    const totalAvailableBalance = db.commissions
      .filter((commission: any) => commission.status === "AVAILABLE")
      .reduce(
        (sum: number, commission: any) =>
          sum + (commission.amountCommission ?? 0),
        0,
      );

    return {
      comissions: commissions.slice(start, start + limit),
      total: commissions.length,
      numberOfPages: Math.max(1, Math.ceil(commissions.length / limit)),
      totalAvailableBalance,
    };
  },

  ChargeComission: (vars, { db }) => {
    const ids: string[] = vars.idComissions ?? [];
    for (const commission of db.commissions) {
      if (ids.includes(commission._id)) {
        commission.status = "PAID";
        commission.comissionPayout = nowISO();
      }
    }
    return { success: true, message: "Comisiones cobradas (demo)" };
  },
};
