/* eslint-disable @typescript-eslint/no-explicit-any */
import { demoId, nowISO } from "../db";
import { DEMO_WORKSPACE_ID } from "../seeds";
import type { MockHandler } from "../registry";

const EMPTY_STATUS_COUNTS = {
  NEW: 0,
  DATA: 0,
  RESEARCH: 0,
  UNSIGNED: 0,
  SIGNED: 0,
  ACTIVE: 0,
  RENEWAL_PENDING: 0,
  EXPIRED: 0,
  LAWSUIT: 0,
  ARCHIVED: 0,
  CLAIM: 0,
};

function findTx(db: any, id: string | undefined) {
  return db.transactions.find((tx: any) => tx.id === id || tx._id === id);
}

function matchesFilters(tx: any, filters: any): boolean {
  if (!filters) return true;
  if (filters.status && tx.status !== filters.status) return false;
  if (filters.type && tx.type !== filters.type) return false;
  return true;
}

function matchesSearch(tx: any, term: string): boolean {
  if (!term) return true;
  const haystack = [
    tx.internalId,
    tx.owner?.owner?.name,
    tx.owner?.owner?.surename,
    tx.owner?.owner?.email,
    tx.rentalProperty?.street,
    tx.rentalProperty?.neighborhood,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  return haystack.includes(term.toLowerCase());
}

export const transactionHandlers: Record<string, MockHandler> = {
  GetTransactionStats: (_vars, { db }) => {
    const txs = db.transactions;
    const byStatus = { ...EMPTY_STATUS_COUNTS } as Record<string, number>;
    for (const tx of txs) {
      if (byStatus[tx.status] !== undefined) byStatus[tx.status] += 1;
    }
    return {
      total: txs.length,
      active: byStatus.ACTIVE,
      vigent: byStatus.ACTIVE + byStatus.SIGNED,
      inSignature: txs.filter((tx: any) => tx.enFirma).length,
      pendingPayments: txs.filter((tx: any) => tx.pendingPayment).length,
      byType: { LEGAL_POLICIES: txs.length },
      byStatus,
      closed: byStatus.EXPIRED + byStatus.ARCHIVED,
      legalPolicies: txs.length,
    };
  },

  GetManyTransactions: (vars, { db }) => {
    const { searchTerm = "", filters, pagination, sortBy, sortOrder } = vars;
    let txs = db.transactions.filter(
      (tx: any) => matchesFilters(tx, filters) && matchesSearch(tx, searchTerm),
    );

    if (sortBy) {
      const dir = sortOrder === "ASC" ? 1 : -1;
      txs = [...txs].sort((a: any, b: any) =>
        String(a[sortBy] ?? "").localeCompare(String(b[sortBy] ?? "")) * dir,
      );
    }

    const page = pagination?.page ?? 1;
    const limit = pagination?.limit ?? 10;
    const start = (page - 1) * limit;
    const slice = txs.slice(start, start + limit);

    return {
      pageInfo: {
        totalItems: txs.length,
        itemCount: slice.length,
        itemsPerPage: limit,
        totalPages: Math.max(1, Math.ceil(txs.length / limit)),
        currentPage: page,
      },
      transactions: slice,
    };
  },

  GetTransactionById: (vars, { db }) => {
    const tx = findTx(db, vars.getTransactionByIdId ?? vars.id);
    if (!tx) return null;
    // Adjuntar el caso de la aseguradora si la operación tiene uno.
    const insurerCase = db.insurerCases.find(
      (c: any) => c.transaction === tx.id,
    );
    return { ...tx, asertaCase: insurerCase ?? null };
  },

  CreateTransaction: (vars, { db }) => {
    const input = vars.input ?? {};
    const id = demoId("tx");
    const nextNumber = 1040 + db.transactions.length + 1;

    const property = input.rentalProperty
      ? db.properties.find((p: any) => p.id === input.rentalProperty)
      : null;
    const ownerClient = input.owner
      ? db.clients.find((c: any) => c.id === input.owner)
      : null;

    const tx = {
      id,
      _id: id,
      internalId: `OP-${nextNumber}`,
      type: input.type ?? "LEGAL_POLICIES",
      status: input.status ?? "NEW",
      workSpaceId: DEMO_WORKSPACE_ID,
      owner: ownerClient
        ? {
            _id: ownerClient.id,
            ownerType: "CLIENT",
            bankDetails: null,
            owner: {
              __typename: "FisicOwner",
              name: ownerClient.name,
              surename: ownerClient.surename,
              email: ownerClient.email,
              nationality: "Mexicana",
              localPhone: null,
              phone: ownerClient.phone,
              address: ownerClient.address ?? null,
              territorialUnit: null,
            },
            coOwners: [],
          }
        : null,
      leaseDetails: input.leaseDetails ?? null,
      payments: [],
      transactionInvoice: null,
      pendingPayment: true,
      paymentStatusTransaction: "PENDING",
      pagoIdTransaction: null,
      pagoLinkTransaction: null,
      contratoArrendamiento: null,
      certificadoCobertura: null,
      contratoFirmado: null,
      enFirma: false,
      interesMoratorio: false,
      porcentajeInteres: null,
      hasReadContract: false,
      stateWarranty: null,
      stateSignature: null,
      startDate: input.leaseDetails?.startDate ?? nowISO(),
      contractLength: input.leaseDetails?.durationInMonths ?? 12,
      addTax: true,
      rentalProperty: property ?? null,
      collaborators: [],
      formStatus: input.formStatus ?? {
        incompleteStep: null,
        index: 0,
        pendingFormStep: true,
      },
      product: {
        id: "demo-product-plus",
        name: "Protección Total",
        description: "Póliza jurídica con cobertura de rentas",
      },
      asertaCase: null,
      prospects: [],
      createdAt: nowISO(),
      updatedAt: nowISO(),
    };
    db.transactions.unshift(tx);
    return tx;
  },

  UpdateTransaction: (vars, { db }) => {
    const input = vars.input ?? {};
    const tx = findTx(db, input.id ?? input.transactionId);
    if (!tx) return null;
    const rest = { ...input };
    delete rest.id;
    delete rest.transactionId;
    // Merge superficial + leaseDetails anidado para no perder cláusulas.
    if (rest.leaseDetails) {
      tx.leaseDetails = { ...(tx.leaseDetails ?? {}), ...rest.leaseDetails };
      delete rest.leaseDetails;
    }
    Object.assign(tx, rest, { updatedAt: nowISO() });
    return tx;
  },

  UpdateTransactionStatus: (vars, { db }) => {
    const tx = findTx(db, vars.id ?? vars.transactionId);
    if (!tx) return null;
    tx.status = vars.status ?? tx.status;
    tx.updatedAt = nowISO();
    return tx;
  },

  DeleteTransaction: (vars, { db }) => {
    const id = vars.deleteTransactionId;
    const index = db.transactions.findIndex((tx: any) => tx.id === id);
    if (index >= 0) db.transactions.splice(index, 1);
    return { success: true, message: "Operación eliminada (demo)" };
  },

  AdvancePayment: (vars, { db }) => {
    const input = vars.input ?? {};
    const tx = findTx(db, input.transactionId ?? input.id);
    if (tx) {
      tx.payments = [
        ...(tx.payments ?? []),
        {
          status: "PAID",
          typeOfPayment: input.typeOfPayment ?? "POLICY",
          amount: input.amount ?? 0,
          rol: input.rol ?? "OWNER",
        },
      ];
      tx.pendingPayment = false;
      tx.paymentStatusTransaction = "PAID";
      tx.updatedAt = nowISO();
    }
    return { success: true, message: "Pago registrado (demo)" };
  },

  TransactionInvestigatioResponse: (vars, { db }) => {
    const tx = findTx(db, vars.transactionId ?? vars.input?.transactionId);
    if (tx) {
      const accepted =
        (vars.status ?? vars.input?.status) !== "REJECTED";
      tx.status = accepted ? "UNSIGNED" : "ARCHIVED";
      tx.updatedAt = nowISO();
    }
    return { success: true, message: "Investigación registrada (demo)" };
  },

  SetPolicyPaymentSplit: (vars, { db }) => {
    const tx = findTx(db, vars.input?.transactionId);
    if (tx) tx.updatedAt = nowISO();
    return { success: true, message: "Distribución guardada (demo)" };
  },

  MarkContractAsRead: (vars, { db }) => {
    const tx = findTx(db, vars.transactionId);
    if (tx) {
      tx.hasReadContract = true;
      tx.updatedAt = nowISO();
    }
    return { success: true, message: "Contrato marcado como leído (demo)" };
  },

  GenerateLeaseAgreement: (vars, { db }) => {
    const tx = findTx(db, vars.transactionId ?? vars.input?.transactionId);
    if (tx) {
      tx.contratoArrendamiento = "/images/demo-document.svg";
      tx.enFirma = true;
      tx.stateSignature = "EN_FIRMA";
      tx.updatedAt = nowISO();
    }
    return tx ?? { success: true };
  },

  AddColaboratorToTransaction: (vars, { db }) => {
    const tx = findTx(db, vars.transactionId ?? vars.id);
    const collaborator = db.collaborators.find(
      (c: any) => c._id === (vars.collaboratorId ?? vars.colaboratorId),
    );
    if (tx && collaborator) {
      tx.collaborators = [...(tx.collaborators ?? []), collaborator];
      tx.updatedAt = nowISO();
    }
    return tx ?? null;
  },

  UpdateCollaboratorToTransaction: (vars, { db }) => {
    const tx = findTx(db, vars.transactionId ?? vars.id);
    return tx ?? null;
  },

  DeleteCollaboratorToTransaction: (vars, { db }) => {
    const tx = findTx(db, vars.transactionId ?? vars.id);
    if (tx) {
      const collaboratorId = vars.collaboratorId ?? vars.colaboratorId;
      tx.collaborators = (tx.collaborators ?? []).filter(
        (c: any) => c._id !== collaboratorId,
      );
      tx.updatedAt = nowISO();
    }
    return tx ?? null;
  },
};
