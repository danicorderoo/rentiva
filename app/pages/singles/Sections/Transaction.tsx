import { Icon } from "@iconify/react/dist/iconify.js";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { ButtonBack, ExpandableCard, RequestDataModal } from "~/components";
import ProspectStageActions from "~/components/ProspectStageActions";
import SignatureStage from "~/components/SignatureStage";
import { generateTransactionPDF } from "~/utils/pdf/generateTransactionPDF";
import { PersonType, TypeOfProspect } from "~/api/owner/types";
import { isPartyComplete } from "~/utils/prospectCompletion";
import { Color } from "~/lib/@types";
import { AtButton, AtIcon, AtLoader, AtTypographic } from "~/lib/atomic";
import { MlStepper } from "~/lib/atomic/molecules";
import { OrForm } from "~/lib/atomic/organisms";
import { PersonFilterEnum, PropertyTypeEnum } from "~/pages/clients/@types";
import useClientsForms from "~/pages/clients/useClientsForms";
import { useDashboardStore } from "~/store/dashboardStore";

import { CreateLegalEntityVariables } from "~/api/legalEntity/types";
import { useClient } from "~/hooks/useClient";
import useClientsPage from "~/pages/clients/useClientsPage";

import { Chip } from "@heroui/chip";
import {
  MaintenanceFeeIncludedType,
  PropertyUseType,
  Transaction,
} from "~/api/transactions/types";
import { useLegalEntity } from "~/hooks";
import { tagConfigMap } from "~/utils";
import {
  getInputsOperationsData,
  getPlanLabel,
} from "~/utils/forms/formsCreateClient";
import { NewClientModal } from "./AddRolModal";

import { useParams } from "@remix-run/react";
import { CreateClientVariables } from "~/api/client/types";
import { ProspectData } from "~/api/prospect/types";
import { useProspect } from "~/hooks/useProspect";
import { ProspectFlow } from "~/pages/operations/Sections/FlowProspect";
import { useProspectPage } from "~/pages/operations/Sections/FlowProspect/hooks";
import { useProspectStore } from "~/store/ProspectStore";
import { OperationsFlow } from "~/pages/operations/Sections/FlowNew";
import { useTransitionsPage } from "~/pages/singles/useTransitionsPage";
import TransactionAserta from "./TransactionAserta";
import { useTransaction } from "~/hooks";

interface NewClientProps {
  tags: string[];
  onBack: () => void;
  refetch: () => void;
  operation: Transaction;
  setIsCreate: (value: boolean) => void;
  setTypeCreate?: (value: PropertyTypeEnum) => void;
  setIsOpen?: (value: boolean) => void;
}

const TransactionSingle = ({
  tags,
  onBack,
  refetch,
  operation,
  setIsCreate,
  setTypeCreate,
  setIsOpen,
}: NewClientProps) => {
  const { operationId } = useParams();
  const [tagsClient, setTagsClient] = useState<string[]>(tags);
  const [mode, setMode] = useState<"edit" | "view">("view");
  const [stepControl, setStepControl] = useState<number>(0);
  const { setBreadcrumbs } = useDashboardStore();
  const { createClient, updateClient } = useClient();
  const { updateTransaction, getTransactionById } = useTransaction();
  const { getProspect } = useProspect();
  const { createLegalEntity, updateLegalEntity } = useLegalEntity();
  const { handleRefetch, setIsSingle, selectedCard, allProperties } =
    useClientsPage();

  const { setTypeForm, contact, representative } = useClientsForms();
  const {
    onOpenChangeCreateProspect,
    isOpenCreateProspect,
    onCloseCreateProspect,
  } = useProspectPage();

  const {
    showModal: isEditFlowOpen,
    setShowModal: setIsEditFlowOpen,
    takeTransaction,
  } = useTransitionsPage();

  // Estado para manejar la edición de prospectos
  const [isEditingProspect, setIsEditingProspect] = useState(false);
  const [hasOwnerComplete, setHasOwnerComplete] = useState(false);

  // Estado del pago del anticipo basado en datos reales del backend
  const [paymentStatus, setPaymentStatus] = useState<
    "pending" | "link_sent" | "paid"
  >("pending");

  // Estado del pago de la póliza basado en datos reales del backend
  const [policyPaymentStatus, setPolicyPaymentStatus] = useState<
    "pending" | "link_sent" | "paid"
  >("pending");

  const [hasReadContract, setHasReadContract] = useState(false);

  // Estado de la firma del contrato (paso "Firma"), leído de getTransactionById.
  const [signatureInfo, setSignatureInfo] = useState<{
    enFirma: boolean;
    contratoFirmado?: string | null;
    contratoArrendamiento?: string | null;
    stateSignature?: string | null;
  }>({ enFirma: false });

  // Modal para solicitar al cliente (propietario) que complete sus datos.
  const [isRequestDataOpen, setIsRequestDataOpen] = useState(false);

  // Obtener el estado del pago del anticipo desde getTransactionById
  useEffect(() => {
    if (operationId) {
      getTransactionById
        .refetch({ getTransactionByIdId: operationId })
        .then((result) => {
          const payments = result.data?.getTransactionById?.payments || [];

          const tx = result.data?.getTransactionById;
          const hasRead = tx?.hasReadContract ?? false;
          setHasReadContract(hasRead);

          // Datos de firma para el paso "Firma".
          setSignatureInfo({
            enFirma: tx?.enFirma ?? false,
            contratoFirmado: tx?.contratoFirmado ?? null,
            contratoArrendamiento: tx?.contratoArrendamiento ?? null,
            stateSignature: tx?.stateSignature ?? null,
          });

          // Pago del anticipo (payments[0])
          const anticipoPayment = payments.find(
            (p) =>
              p.typeOfPayment === "ADVANCE" &&
              (p.rol === "TENANT" || p.rol === "PROSPECT"),
          );

          if (anticipoPayment) {
            // Mapear el status del backend a nuestros estados locales
            switch (anticipoPayment.status) {
              case "PENDING":
                setPaymentStatus("link_sent"); // Si existe el payment, el link ya se envió
                break;
              case "LINK_SENT":
                setPaymentStatus("link_sent");
                break;
              case "PAID":
              case "COMPLETED":
                setPaymentStatus("paid");
                break;
              default:
                setPaymentStatus("pending");
            }
          } else {
            // Si no existe el payment, está pendiente
            setPaymentStatus("pending");
          }

          // Pago de la póliza (payments[1])
          const policyPayment = payments.find(
            (p) =>
              p.typeOfPayment === "PAYMENT_TRANSACTION" &&
              (p.rol === "TENANT" || p.rol === "PROSPECT"),
          );

          if (policyPayment) {
            // Mapear el status del backend a nuestros estados locales
            switch (policyPayment.status) {
              case "PENDING":
                setPolicyPaymentStatus("link_sent"); // Si existe el payment, el link ya se envió
                break;
              case "LINK_SENT":
                setPolicyPaymentStatus("link_sent");
                break;
              case "PAID":
              case "COMPLETED":
                setPolicyPaymentStatus("paid");
                break;
              default:
                setPolicyPaymentStatus("pending");
            }
          } else {
            // Si no existe el payment, está pendiente
            setPolicyPaymentStatus("pending");
          }
        })
        .catch((error) => {
          console.error("Error fetching transaction payments:", error);
        });
    }
  }, [operationId, getTransactionById]);

  const { loadFisicProspectForEdit, loadMoralProspectForEdit } =
    useProspectStore();

  const {
    data: dataProspect,
    refetch: refetchProspect,
    loading: loadingProspect,
  } = getProspect;

  const fetchProspect = useCallback(() => {
    refetchProspect({ transactionId: operationId });
  }, [operationId]);

  // Función para manejar la edición de un prospecto
  const handleEditProspect = (prospect: ProspectData) => {
    console.log("[Transaction] Editing prospect:", prospect);
    setIsEditingProspect(true);

    // Cargar los datos del prospecto en el store según su tipo
    if (prospect.prospectType === "Client") {
      loadFisicProspectForEdit(prospect);
    } else {
      loadMoralProspectForEdit(prospect);
    }

    // Abrir el modal de ProspectFlow
    onOpenChangeCreateProspect();
  };

  // Función para cerrar el modal y limpiar el estado de edición
  const handleCloseProspectFlow = () => {
    setIsEditingProspect(false);
    onCloseCreateProspect();
  };

  useEffect(() => {
    console.log("[Transaction] isEditingProspect changed:", isEditingProspect);
  }, [isEditingProspect]);

  useEffect(() => {
    // Verificar si hay datos del owner completos
    const hasOwnerData =
      operation?.owner &&
      (operation.owner.owner?.name ||
        operation.owner.owner?.email ||
        operation.owner.owner?.phone);

    setHasOwnerComplete(hasOwnerData || false);

    // Verificar si existe startDate en leaseDetails
    const hasStartDate = !!operation?.leaseDetails?.startDate;

    // Verificar si hay datos del inquilino (al menos un prospecto registrado)
    const prospects = dataProspect?.getProspects ?? [];
    const hasProspectData = prospects.length > 0;

    // Mínimo requerido para avanzar más allá de "Datos del inquilino": cada
    // inquilino debe tener su obligado solidario Y su fiador completos.
    const allRequiredComplete =
      hasProspectData &&
      prospects.every((p: any) => {
        const tenantOk = isPartyComplete(p);
        const obligadoOk =
          (p?.obligadosSolidarios?.length ?? 0) > 0 &&
          p.obligadosSolidarios.every((o: any) => isPartyComplete(o));
        const fiadorOk = isPartyComplete(p?.guarantor);
        return tenantOk && obligadoOk && fiadorOk;
      });

    // Verificar si ambos pagos están completados
    const bothPaymentsPaid =
      paymentStatus === "paid" && policyPaymentStatus === "paid";

    // Si el contrato fue revisado, avanzar al paso 6 (Firma)
    if (hasReadContract) {
      setStepControl(5); // índice 5 = paso 6 "Firma"
      return;
    }

    // Si ambos pagos están completados, avanzar al paso 5 (Revisión de contrato)
    if (bothPaymentsPaid) {
      setStepControl(4); // índice 4 = paso 5 "Revisión de contrato"
      return;
    }

    // No se puede avanzar más allá de "Datos del inquilino" (índice 1) si aún
    // no hay datos del inquilino, aunque ya existan datos de la renta/pago.
    if (!hasProspectData) {
      setStepControl(hasOwnerData ? 1 : 0);
      return;
    }

    // No avanzar más allá de "Datos del inquilino" (índice 1) hasta tener el
    // mínimo requerido: inquilino + obligado solidario + fiador completos.
    if (!allRequiredComplete) {
      setStepControl(1);
      return;
    }

    // Anticipo ya pagado → "Pago pendiente" (índice 3, en pago de la póliza).
    // Se usa el estado del pago como señal de que la investigación ya se aprobó,
    // en vez de `hasStartDate` (la fecha puede venir pre-fijada al crear la
    // operación sin que el prospecto esté aceptado todavía).
    if (paymentStatus === "paid") {
      setStepControl(3);
      return;
    }

    // Todas las partes completas pero aún sin pago → "Investigación" (índice 2):
    // se aprueba/rechaza al prospecto antes de cobrar el anticipo y la póliza.
    setStepControl(2);
  }, [
    operation.status,
    operation?.owner,
    operation?.leaseDetails?.startDate,
    dataProspect?.getProspects,
    paymentStatus,
    policyPaymentStatus,
    hasReadContract,
  ]);

  useEffect(() => {
    fetchProspect();
  }, [operationId]);

  const typeForm = tags[0];
  const form = useForm<CreateClientVariables | CreateLegalEntityVariables>({
    mode: "all",
  });

  useEffect(() => {
    setTagsClient(tags);
  }, [tags]);

  useEffect(() => {
    if (typeForm) {
      setTypeForm(typeForm);
    }
  }, [typeForm, setTypeForm]);

  useEffect(() => {
    if (!operation) return;

    const resetData =
      typeForm === PersonFilterEnum.LEGAL
        ? {
            data: {
              id: operation.id,
              owner: {
                // Persona moral: nombre comercial + razón social
                name: operation?.owner?.owner?.name || "",
                legalName: operation?.owner?.owner?.legalName || "",
                email: operation.owner?.owner?.email || "",
                phone: operation.owner?.owner?.phone || "",
                localPhone: operation.owner?.owner?.localPhone || "",
              },
              rentalProperty: {
                address: {
                  street: operation?.rentalProperty?.street || "",
                  interior: operation?.rentalProperty?.interiorNumber || "",
                  zip: operation?.rentalProperty?.postalCode || "",
                  neighbor: operation?.rentalProperty?.neighborhood || "",
                  state: operation?.rentalProperty?.state || "",
                  district: operation?.rentalProperty?.district || "",
                },
                area: operation?.rentalProperty?.area || "",
                rooms: operation?.rentalProperty?.rooms || "",
                bathrooms: operation?.rentalProperty?.bathrooms || "",
                gasType: operation?.rentalProperty?.gasType || "",
                independentServiceRoom: operation?.rentalProperty
                  ?.independentServiceRoom
                  ? true
                  : false,
                proofService: operation?.rentalProperty?.proofService || "",
              },
              leaseDetails: {
                amount: `$ ${operation?.leaseDetails?.amount}` || "",
                plan: getPlanLabel(operation?.product?.name),
                startDate:
                  operation?.leaseDetails?.startDate?.split("T")[0] || "",
                endDate: operation?.leaseDetails?.endDate?.split("T")[0] || "",
                monthlyRent: operation?.leaseDetails?.monthlyRent || "",
                durationInMonths:
                  operation?.leaseDetails?.durationInMonths || "",
                securityDeposit: operation?.leaseDetails?.securityDeposit
                  .isRequired
                  ? true
                  : false,
                securityDepositAmount:
                  operation?.leaseDetails?.securityDeposit.amount || "",
                securityDepositAdditional:
                  operation?.leaseDetails?.securityDeposit.additional || "",
                specificUse: operation?.leaseDetails?.specificUse || "",
                propertyUse: operation?.leaseDetails?.propertyUse || "",
                customClauses: {
                  lateFees: operation?.leaseDetails?.customClauses?.lateFees,

                  monthlyPercentage:
                    operation?.leaseDetails?.customClauses?.monthlyPercentage ||
                    "",
                  maintenanceFeeIncluded:
                    operation?.leaseDetails?.customClauses
                      ?.maintenanceFeeIncluded ===
                    MaintenanceFeeIncludedType.INCLUDED
                      ? "Incluida"
                      : "No incluida",

                  maintenanceAmount:
                    operation?.leaseDetails?.customClauses?.maintenanceAmount ||
                    "",
                  parking:
                    operation?.leaseDetails?.customClauses?.parking || "",
                  parkingSpaceNumber:
                    operation?.leaseDetails?.customClauses
                      ?.parkingSpaceNumber || "",
                  petsAllowed:
                    operation?.leaseDetails?.customClauses?.petsAllowed || "",
                  useOfCommonAreas:
                    operation?.leaseDetails?.customClauses?.useOfCommonAreas ||
                    "",
                  attachInventory:
                    operation?.leaseDetails?.customClauses?.attachInventory ||
                    "",
                  noParkingNumber:
                    operation?.leaseDetails?.customClauses?.noParkingNumber ||
                    "",
                  otherSpecifications:
                    operation?.leaseDetails?.customClauses
                      ?.otherSpecifications || "",
                },
              },
              role: operation.role || [],
            },
          }
        : {
            data: {
              id: operation.id,
              owner: {
                name:
                  `${operation?.owner?.owner?.name} ${operation.owner?.owner?.surename}` ||
                  "",
                email: operation.owner?.owner?.email || "",
                phone: operation.owner?.owner?.phone || "",
                localPhone: operation.owner?.owner?.localPhone || "",
              },
              rentalProperty: {
                address: {
                  street: operation?.rentalProperty?.street || "",
                  interior: operation?.rentalProperty?.interiorNumber || "",
                  zip: operation?.rentalProperty?.postalCode || "",
                  neighbor: operation?.rentalProperty?.neighborhood || "",
                  state: operation?.rentalProperty?.state || "",
                  district: operation?.rentalProperty?.district || "",
                },
                area: operation?.rentalProperty?.area || "",
                rooms: operation?.rentalProperty?.rooms || "",
                bathrooms: operation?.rentalProperty?.bathrooms || "",
                gasType: operation?.rentalProperty?.gasType || "",
                independentServiceRoom: operation?.rentalProperty
                  ?.independentServiceRoom
                  ? true
                  : false,
                proofService: operation?.rentalProperty?.proofService || "",
              },
              leaseDetails: {
                amount: `$ ${operation?.leaseDetails?.amount}` || "",
                plan: getPlanLabel(operation?.product?.name),
                startDate:
                  operation?.leaseDetails?.startDate?.split("T")[0] || "",
                endDate: operation?.leaseDetails?.endDate?.split("T")[0] || "",
                monthlyRent: operation?.leaseDetails?.monthlyRent || "",
                durationInMonths:
                  operation?.leaseDetails?.durationInMonths || "",
                securityDeposit: operation?.leaseDetails?.securityDeposit
                  .isRequired
                  ? true
                  : false,
                securityDepositAmount:
                  operation?.leaseDetails?.securityDeposit.amount || "",
                securityDepositAdditional:
                  operation?.leaseDetails?.securityDeposit.additional || "",
                specificUse: operation?.leaseDetails?.specificUse || "",
                propertyUse: operation?.leaseDetails?.propertyUse || "",
                customClauses: {
                  lateFees: operation?.leaseDetails?.customClauses?.lateFees,

                  monthlyPercentage:
                    operation?.leaseDetails?.customClauses?.monthlyPercentage ||
                    "",
                  maintenanceFeeIncluded:
                    operation?.leaseDetails?.customClauses
                      ?.maintenanceFeeIncluded ===
                    MaintenanceFeeIncludedType.INCLUDED
                      ? "Incluida"
                      : "No incluida",

                  maintenanceAmount:
                    operation?.leaseDetails?.customClauses?.maintenanceAmount ||
                    "",
                  parking:
                    operation?.leaseDetails?.customClauses?.parking || "",
                  parkingSpaceNumber:
                    operation?.leaseDetails?.customClauses
                      ?.parkingSpaceNumber || "",
                  petsAllowed:
                    operation?.leaseDetails?.customClauses?.petsAllowed || "",
                  useOfCommonAreas:
                    operation?.leaseDetails?.customClauses?.useOfCommonAreas ||
                    "",
                  attachInventory:
                    operation?.leaseDetails?.customClauses?.attachInventory ||
                    "",
                  noParkingNumber:
                    operation?.leaseDetails?.customClauses?.noParkingNumber ||
                    "",
                  otherSpecifications:
                    operation?.leaseDetails?.customClauses
                      ?.otherSpecifications || "",
                },
              },
              role: operation.role || [],
            },
          };
    setTimeout(() => {
      form.reset(resetData);
      form.setValue(
        "data.leaseDetails.propertyUse",
        operation?.leaseDetails?.propertyUse || "",
        { shouldDirty: true },
      );
    }, 0);
  }, [operation, typeForm]);

  const { internalId } = useMemo(() => {
    const internalId = operation.internalId;
    return { internalId };
  }, [operation]);

  const inputsOperationsData = useMemo(
    () =>
      getInputsOperationsData(
        operation?.product?.name,
        typeForm === PersonFilterEnum.LEGAL,
      ),
    [operation?.product?.name, typeForm],
  );

  useEffect(() => {
    setBreadcrumbs([
      { label: "Operaciones", href: "/transactions" },
      { label: internalId, href: "", isCurrent: true },
    ]);
  }, [setBreadcrumbs, internalId]);

  const toggleEditMode = () => {
    setMode((prev) => (prev === "view" ? "edit" : "view"));
  };

  const handleCreate = async (values: any) => {
    try {
      if (typeForm === PersonFilterEnum.LEGAL) {
        const roles = tags.slice(1);
        await createLegalEntity[0]({
          variables: {
            data: {
              name: values.name,
              email: values.email,
              phone: values.phone,
              contact: contact.selected2?.id,
              representative: representative.selected?.id,
              localPhone: values.localPhone || "5555555555",
              address: values.address,
              note: values.note,
              rfc: values.rfc,
              businessActivity: values.businessActivity,
              webPage: values.webPage,
              powerOfAttorney: values.powerOfAttorney || "",
              articlesOfIncorporation: values.articlesOfIncorporation || "",
              taxStatusCertificate: values.taxStatusCertificate || "",
              role: roles as ClientRole[],
            },
          },
        });
      } else {
        const birthday = values.birthday;
        const formattedBirthday = birthday
          ? new Date(birthday).toISOString().split("T")[0]
          : "";

        const roles = tags.slice(1);

        await createClient[0]({
          variables: {
            data: {
              name: values.name,
              surename: values.surename,
              email: values.email,
              phone: values.phone,
              localPhone: values.localPhone || "5555555555",
              readerCredential: values.readerCredential || "",
              address: {
                street: values.address.street,
                number: values.address.number,
                interior: values.address.interior,
                neighbor: values.address.neighbor,
                zip: values.address.zip,
                province: values.address.province,
                city: values.address.city,
                state: values.address.state,
                country: values.address.country,
              },
              proofAddress: values.proofAddress || "",
              nationality: "MEXICANA",
              note: values.note,
              bank: values.bank,
              birthday: formattedBirthday,
              role: roles,
              maritalStatus: values.maritalStatus,
              incorporationDeed: values.incorporationDeed || "",
              notarizedPowerOfAttorney: values.notarizedPowerOfAttorney || "",
              taxStatusCertificate: values.taxStatusCertificate || "",
            },
          },
        });
      }

      handleRefetch();
      onBack();
      setIsSingle(false);
    } catch (error) {
      // Error handling for creating operation
    }
  };

  const handleUpdate = async (values: any) => {
    try {
      if (typeForm === PersonFilterEnum.LEGAL) {
        await updateLegalEntity[0]({
          variables: {
            data: {
              id: operation?._id,
              name: values.name,
              email: values.email,
              phone: values.phone,
              address: {
                city: values.address.city || "",
                country: values.address.country || "",
                interior: values.address.interior || "",
                neighbor: values.address.neighbor || "",
                number: values.address.number || "",
                province: values.address.province || "",
                state: values.address.state || "",
                street: values.address.street || "",
                zip: values.address.zip || "",
              },
              note: values.note,
              articlesOfIncorporation: values.articleOfIncorporation,
              powerOfAttorney: values.powerOfAttorney,
              businessActivity: values.businessActivity,
              webPage: values.webPage,
              taxStatusCertificate: values.taxStatusCertificate,
              rfc: values.rfc,
              localPhone: values.localPhone,
              role: values.role as ClientRole[],
              contact: values.contact,
              representative: values.representative,
            },
          },
        });
      } else {
        const birthday = values.birthday;
        const formattedBirthday = birthday
          ? new Date(birthday).toISOString().split("T")[0]
          : "";

        await updateClient[0]({
          variables: {
            data: {
              id: values.id,
              ...values,
              birthday: formattedBirthday || operation?.birthday,
              role: values.role as ClientRole[],
            },
          },
        });
      }

      // Actualizar leaseDetails de la transacción (customClauses, etc.)
      if (operation?.id && values.leaseDetails) {
        const cc = values.leaseDetails.customClauses;
        await updateTransaction[0]({
          variables: {
            input: {
              transactionId: operation.id,
              data: {
                type: operation.type,
                leaseDetails: {
                  propertyUse:
                    values.leaseDetails.propertyUse ||
                    operation?.leaseDetails?.propertyUse,
                  specificUse: values.leaseDetails.specificUse || "",
                  customClauses: {
                    lateFees: cc?.lateFees,
                    monthlyPercentage: cc?.monthlyPercentage || "",
                    parking: cc?.parking,
                    parkingSpaceNumber: cc?.parkingSpaceNumber || "",
                    noParkingNumber: cc?.noParkingNumber,
                    maintenanceFeeIncluded:
                      cc?.maintenanceFeeIncluded === "Incluida"
                        ? MaintenanceFeeIncludedType.INCLUDED
                        : MaintenanceFeeIncludedType.NOT_INCLUDED,
                    maintenanceAmount: cc?.maintenanceAmount
                      ? Number(cc.maintenanceAmount)
                      : undefined,
                    useOfCommonAreas: cc?.useOfCommonAreas,
                    petsAllowed: cc?.petsAllowed,
                    attachInventory: cc?.attachInventory,
                    otherSpecifications: cc?.otherSpecifications || "",
                  },
                },
              },
            },
          },
        });
      }

      handleRefetch();
      onBack();
      setIsSingle(false);
    } catch (error) {
      // Error handling for updating operation
    }
  };

  const handleSave = async () => {
    const formValues = form.getValues();
    if (operation) {
      await handleUpdate(formValues.data);
    } else {
      await handleCreate(formValues.data);
    }
  };

  const stepsControlValues = [
    { id: 1, label: "Datos de la renta" },
    { id: 2, label: "Datos del inquilino" },
    { id: 3, label: "Investigación" },
    { id: 4, label: "Pago pendiente" },
    { id: 5, label: "Revisión de contrato" },
    { id: 6, label: "Firma" },
    { id: 7, label: "Vigente" },
  ];

  if (operation.asertaCase?._id) {
    return (
      <TransactionAserta
        tags={tags}
        onBack={onBack}
        refetch={refetch}
        operation={operation}
        setIsCreate={setIsCreate}
      />
    );
  }

  return (
    <div className="flex flex-col justify-start items-start gap-4 mt-4 ml-4 pr-8 w-full h-full">
      <ButtonBack onClick={onBack} />
      <MlStepper
        setStepControl={setStepControl}
        activeStep={stepControl}
        steps={stepsControlValues}
        className="mb-6"
      />
      <div className="flex gap-4 pb-4 w-full h-full overflow-hidden">
        {/* Panel de Datos básicos */}
        <div className="flex flex-col bg-light-neutral9 p-5 rounded-lg w-full max-w-5xl h-full min-h-0">
          <div
            className={`mb-4 flex shrink-0 items-center gap-2 px-4 ${
              mode === "edit" ? "justify-between" : "justify-start"
            }`}
          >
            {mode === "edit" && (
              <NewClientModal
                roles={tagsClient}
                onConfirm={(selected, roles) => {
                  const all = [tagsClient[0], ...roles].filter(Boolean);
                  const unique = Array.from(new Set(all));
                  setTagsClient(unique);
                }}
              />
            )}
          </div>

          <div className="flex flex-col flex-1 min-h-0">
            <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar">
              <div className="p-4">
                <div className="flex items-center gap-2">
                  <AtTypographic level="h1" color="neutral1">
                    Datos básicos
                  </AtTypographic>
                  {tagsClient.map((tag) => {
                    const tagConfig = tagConfigMap[
                      tag as keyof typeof tagConfigMap
                    ] || {
                      label: tag,
                      color: "gray" as Color,
                      tailwindClass: "",
                    };
                    return (
                      <Chip
                        key={tag}
                        variant="solid"
                        className={`${tagConfig.tailwindClass} flex items-center justify-center rounded-[4px] border-none text-xs font-semibold text-light-neutral9 shadow-none`}
                      >
                        {tagConfig.label}
                      </Chip>
                    );
                  })}
                </div>
                <OrForm
                  form={form}
                  inputs={inputsOperationsData}
                  readOnly={mode === "view"}
                />
              </div>
            </div>

            <div className="flex gap-2 bg-default-50 p-3 border-default-100 border-t shrink-0 font">
              {mode === "view" ? (
                <>
                  <AtButton
                    onClick={() => takeTransaction(operationId!)}
                    className="flex-1 bg-light-blue4 text-white"
                  >
                    Editar datos
                  </AtButton>
                  <AtButton
                    variant="flat"
                    className="flex-1 bg-light-blue1 text-white"
                    onClick={() => setIsRequestDataOpen(true)}
                  >
                    Solicitar al cliente sus datos
                  </AtButton>
                  <AtButton
                    isIconOnly
                    variant="flat"
                    className="bg-light-blue1 text-white"
                    onClick={() =>
                      generateTransactionPDF(
                        operation,
                        dataProspect?.getProspects,
                      )
                    }
                  >
                    <AtIcon
                      library="iconify"
                      name="lucide:download"
                      size={14}
                    />
                  </AtButton>
                </>
              ) : (
                <AtButton
                  onClick={handleSave}
                  className="flex-1 bg-light-blue4 text-white"
                  fullWidth
                >
                  Guardar datos
                </AtButton>
              )}
            </div>
          </div>
        </div>

        {/* Paneles de "Operaciones" y "Propiedades" */}
        <div className="flex flex-col bg-light-neutral9 mb-4 p-5 rounded-lg w-full max-w-5xl h-full min-h-0 overflow-hidden">
          {loadingProspect ? (
            <div className="flex justify-center items-center w-full h-full">
              <AtLoader variant="plus-icon" size="3xl" color="blue4" />
            </div>
          ) : dataProspect?.getProspects?.length > 0 ? (
            <div className="flex flex-col gap-2 w-full h-full min-h-0">
              <div className="flex justify-between items-center shrink-0">
                <AtTypographic level="span" color="neutral1">
                  Datos del inquilino
                </AtTypographic>
                <AtButton
                  size="md"
                  color="blue4"
                  variant="solid"
                  onClick={onOpenChangeCreateProspect}
                >
                  <AtIcon
                    name="material-symbols:add-circle-outline-rounded"
                    size={24}
                    color="neutral9"
                  />
                  Nuevo prospecto
                </AtButton>
              </div>
              <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar">
                <div className="flex flex-col gap-3">
                  {dataProspect?.getProspects?.map((item, index) => {
                    return (
                      <ExpandableCard
                        key={item._id}
                        prospect={item}
                        index={index + 1}
                        hasOwnerData={hasOwnerComplete}
                        paymentStatus={paymentStatus}
                        policyPaymentStatus={policyPaymentStatus}
                        hasStartDate={!!operation?.leaseDetails?.startDate}
                        totalPolicy={operation?.leaseDetails?.amount || 10000}
                        payments={operation?.payments || []}
                        onProspectDeleted={() => {
                          refetchProspect({ transactionId: operationId });
                        }}
                        onEditProspect={handleEditProspect}
                        onGuarantorCreated={() => {
                          refetchProspect({ transactionId: operationId });
                          refetch();
                        }}
                        onJointObligorCreated={() => {
                          refetchProspect({ transactionId: operationId });
                          refetch();
                        }}
                      />
                    );
                  })}
                </div>
              </div>
              {/* Acciones de etapa al fondo del panel (pago del anticipo →
                  investigación → link de pago de la póliza → revisión del
                  contrato); solo cuando inquilino, fiador y obligado(s) están
                  completos. Análogo al footer de TransactionAserta. */}
              <div className="flex flex-col gap-2 shrink-0 pt-2">
                {dataProspect?.getProspects?.map((item) => (
                  <ProspectStageActions
                    key={`stage-${item._id}`}
                    prospect={item}
                    hasOwnerData={hasOwnerComplete}
                    paymentStatus={paymentStatus}
                    policyPaymentStatus={policyPaymentStatus}
                    hasReadContract={hasReadContract}
                    ownerId={(operation?.owner as any)?._id}
                    totalPolicy={operation?.leaseDetails?.amount || 10000}
                    onPaymentStatusChange={() => {
                      getTransactionById.refetch({
                        getTransactionByIdId: operationId!,
                      });
                    }}
                    onProspectDeleted={() => {
                      refetchProspect({ transactionId: operationId });
                    }}
                  />
                ))}

                {/* Paso "Firma": una vez revisado el contrato, la firma es a
                    nivel de operación (no por prospecto), así que se renderiza
                    una sola vez al fondo del panel. */}
                {hasReadContract && (
                  <SignatureStage
                    enFirma={signatureInfo.enFirma}
                    contratoFirmado={signatureInfo.contratoFirmado}
                    contratoArrendamiento={signatureInfo.contratoArrendamiento}
                    stateSignature={signatureInfo.stateSignature}
                    onSignatureUpdated={() => {
                      getTransactionById.refetch({
                        getTransactionByIdId: operationId!,
                      });
                    }}
                  />
                )}
              </div>
            </div>
          ) : (
            <div className="flex justify-center items-center w-full h-full">
              <AtButton
                size="md"
                className="bg-light-blue4 rounded-lg text-light-neutral9 text-sm"
                onClick={onOpenChangeCreateProspect}
              >
                <Icon
                  icon="material-symbols:add-circle-outline-rounded"
                  width="24"
                  height="24"
                  className="text-light-neutral9"
                />
                Nuevo prospecto
              </AtButton>
            </div>
          )}
        </div>
      </div>
      <ProspectFlow
        open={isOpenCreateProspect}
        onClose={handleCloseProspectFlow}
        transactionId={operationId}
        onProspectCreated={() => {
          // Refrescar la lista de prospectos después de crear uno nuevo
          refetchProspect({ transactionId: operationId });
        }}
        mode={isEditingProspect ? "update" : "create"}
      />
      <OperationsFlow
        open={isEditFlowOpen}
        onClose={() => setIsEditFlowOpen(false)}
        transactionId={operationId}
      />
      <RequestDataModal
        open={isRequestDataOpen}
        onClose={() => setIsRequestDataOpen(false)}
        defaultEmail={(operation.owner as any)?.owner?.email}
        typeOfProspect={TypeOfProspect.OWNER}
        personType={
          typeForm === PersonFilterEnum.LEGAL
            ? PersonType.MORAL
            : PersonType.FISICA
        }
      />
    </div>
  );
};

export default TransactionSingle;
