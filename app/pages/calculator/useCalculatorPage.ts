import { useNavigate } from "@remix-run/react";
import * as cotizador from "@rgasesores/cotizador";
import { useDebounce } from "@uidotdev/usehooks";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import {
  ArchiveReasonFilter,
  Cotizacion,
  CreateCotizacionInput,
  Status,
  TypeUser,
} from "~/api/cotizacion/types";
import { PropertyType, TypeSearchClient } from "~/api/property/types";
import { getUpdatedTabs } from "~/pages/calculator/utils";
import { MEXICO_STATES, VALID_STATES } from "~/utils/constants/mexicoData";
import {
  createSelectValidation,
  REGEX_PATTERNS,
  VALIDATION_MESSAGES,
  moneyRules,
} from "~/utils/validation";
import { DEMO_MODE } from "~/mocks";
import { useCotizacion, useToast, useClientSearch } from "../../hooks";
import { useSettingsPage } from "../settings/useSettingsPage";
import { PlansEnum } from "./@types";
import { transformOrFiltersToCotizacionFilters } from "~/utils/cotizacionFilterTransform";
import { OwnerEmailComboInput } from "~/components";
const { cotizarRGP } = cotizador;

export const useCalculatorPage = (orFilters?: any, personFilter?: Status) => {
  const api = import.meta.env.VITE_API_RGP;

  const navigate = useNavigate();
  const {
    createCotizacion,
    getRgpProducts,
    getCotizacionesByWorkspaceId,
    archiveCotizacion,
    deleteCotizacion,
    sendReminder,
    sendCotization,
    changeStatusCotizacion,
  } = useCotizacion();
  const { showToast } = useToast();

  const [loadingCreateCotizations, setLoadingCreateCotizations] =
    useState(false);
  const [loadingCotizations, setLoadingCotizations] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [modeList, setModeList] = useState<"cards" | "table">("table");
  const [currentPage, setCurrentPage] = useState(1);
  const [modalRemember, setModalRemember] = useState(false);
  const [modalRememberConfirm, setModalRememberConfirm] = useState(false);
  const [modalSendConfirm, setModalSendConfirm] = useState(false);
  const [modalArchived, setModalArchived] = useState(false);
  const [modalDesarchived, setModalDesarchived] = useState(false);
  const [modalDeleted, setModalDeleted] = useState(false);
  const [modalSend, setModalSend] = useState(false);
  const [modalPlans, setModalPlans] = useState(false);
  const [modalSendCotization, setModalSendCotization] = useState(false);
  const [modalSaveIncomplete, setModalSaveIncomplete] = useState(false);
  const [email, setEmail] = useState("");
  const [selectedCard, setSelectedCard] = useState("");
  const [selectedCardAtlas, setSelectedCardAtlas] = useState("");
  const [loadingCalculate, setLoadingCalculate] = useState(false);
  const [loadingDeleteCotization, setLoadingDeleteCotization] = useState(false);
  const [loadingArchivedCotization, setLoadingArchivedCotization] =
    useState(false);
  const [idCotization, setIdCotization] = useState("");
  const [cotizationDataModal, setCotizacionDataModal] =
    useState<Cotizacion | null>(null);
  const [selectedReason, setSelectedReason] = useState<ArchiveReasonFilter>(
    ArchiveReasonFilter.CONVERTED,
  );
  const [cotizationData, setCotizacionData] = useState<{
    isLoading: boolean;
    error: string | null;
    plansData: cotizador.CotizacionRGP[] | null;
  }>({
    isLoading: true,
    error: null,
    plansData: [
      {
        plan: PlansEnum.BLUE,
        conIVA: 0,
        renta: 0,
        seguro: 0,
        sinIVA: 0,
      },
      {
        plan: PlansEnum.SILVER,
        conIVA: 0,
        renta: 0,
        seguro: 0,
        sinIVA: 0,
      },
      {
        plan: PlansEnum.BLACK,
        conIVA: 0,
        renta: 0,
        seguro: 0,
        sinIVA: 0,
      },
    ],
  });

  const [incp, setIncp] = useState("1");
  const [incpData, setIncpData] = useState<{
    current: number;
    previous: number;
    variation: number;
  } | null>(null);

  const fetchIncp = async () => {
    if (DEMO_MODE) {
      // Sin API de indicadores en demo: inflación anual ficticia razonable.
      setIncp("4.5");
      setIncpData({ current: 137.5, previous: 131.6, variation: 4.5 });
      return;
    }
    try {
      const response = await fetch(`${api}/api/indicadores/get-latest`);
      const data = await response.json();

      if (data?.indicador) {
        // Si el API devuelve un objeto con más información
        if (typeof data.indicador === "object") {
          setIncpData({
            current: data.indicador.current || 1,
            previous: data.indicador.previous || 1,
            variation: data.indicador.variation || 0,
          });
          setIncp(data.indicador.variation?.toString() || "0");
        } else {
          // Si solo devuelve un número (variación porcentual)
          setIncp(data.indicador.toString());
          setIncpData({
            current: 1,
            previous: 1,
            variation: parseFloat(data.indicador) || 0,
          });
        }
      }
    } catch (error) {
      console.error("Error fetching INCP:", error);
      // Valores por defecto en caso de error
      setIncp("0");
      setIncpData({
        current: 1,
        previous: 1,
        variation: 0,
      });
    }
  };

  useEffect(() => {
    fetchIncp();
  }, []);

  const form = useForm<any>({
    mode: "all",
    defaultValues: {
      name: "Sin propietario",
      ownerEmail: "",
      ownerId: "",
      isRenewal: false,
      hasGuarantor: true,
      hasCoSigner: true,
      state: MEXICO_STATES[0].value,
      INCP: incp,
      type: PropertyType.HOME,
      typeClient: TypeUser.USER,
      rentAmount: null,
    },
  });

  useEffect(() => {
    if (incp !== undefined && incp !== null) {
      form.setValue("INCP", incp);
    }
  }, [incp, form]);

  const rentAmount = form.watch("rentAmount");
  const isRenewal = form.watch("isRenewal");
  const hasGuarantor = form.watch("hasGuarantor");
  const typeProperty = form.watch("type");
  const nameCotization = form.watch("quoteName");
  const ownerEmail = form.watch("ownerEmail");
  const NewRentAmount = form.watch("NewRentAmount");
  const name = form.watch("name");
  const typeClient = form.watch("typeClient");

  // Implementar búsqueda de clientes
  const {
    currentResult,
    isLoading: isSearchingClient,
    searchStatus,
    clientData,
    companyData,
  } = useClientSearch({
    query: ownerEmail || "",
    isCompany: typeClient === TypeUser.COMPANY,
    debounceTime: 500,
    minQueryLength: 3,
  });

  // Actualizar nombre del propietario cuando se encuentra un cliente
  useEffect(() => {
    if (searchStatus === TypeSearchClient.CLIENT_FOUND) {
      const foundClient =
        typeClient === TypeUser.COMPANY ? companyData : clientData;
      if (foundClient?.name) {
        form.setValue("name", foundClient.name);
      }
    } else if (
      searchStatus === TypeSearchClient.CLIENT_NOT_FOUND ||
      searchStatus === TypeSearchClient.CLIENTS_NOT_FOUND
    ) {
      form.setValue("name", "");
    }
  }, [searchStatus, clientData, companyData, typeClient, form]);

  useEffect(() => {
    if (typeProperty !== PropertyType.HOME && selectedCard === "R_BLACK") {
      setSelectedCard("");
      showToast({
        type: "danger",
        title: "No permitido",
        description:
          "Plan integral con Fidenza solo aplica para casa habitacinal",
      });
    }
  }, [typeProperty, selectedCard]);

  useEffect(() => {
    if (rentAmount > 100000 && selectedCard === "R_BLACK") {
      setSelectedCard("");
      showToast({
        type: "danger",
        title: "No permitido",
        description:
          "Plan integral con Fidenza solo aplica para rentas menores a $100,000",
      });
    }
  }, [rentAmount, selectedCard, showToast]);

  const inputsCalculatorForm = useMemo(() => {
    return [
      {
        type: "text",
        name: "quoteName",
        variant: "bordered",
        placeholder: "Nombre de la cotización",
        value: "",
        labeled: {
          label: {
            title: "Nombre de la cotización",
            color: "neutral1",
          },
          required: true,
        },
        rules: {
          required: VALIDATION_MESSAGES.REQUIRED,
          minLength: {
            value: 2,
            message: VALIDATION_MESSAGES.MIN_LENGTH(2),
          },
        },
      },
      [
        {
          type: "select",
          name: "type",
          placeholder: "Tipo de inmueble",
          variant: "bordered",

          options: [
            { value: PropertyType.HOME, label: "Casa habitacional" },
            { value: PropertyType.COMMERCIAL, label: "Comercial" },
            { value: PropertyType.LOCAL, label: "Local" },
            { value: PropertyType.OFFICE, label: "Oficina" },
          ],
          labeled: {
            label: {
              title: "Tipo de propiedad",
            },
            required: true,
          },
          rules: {
            required: VALIDATION_MESSAGES.REQUIRED,
          },
        },
        {
          type: "select",
          name: "typeClient",
          placeholder: "Tipo de propietario",
          variant: "bordered",

          options: [
            { value: TypeUser.USER, label: "Persona física" },
            { value: TypeUser.COMPANY, label: "Persona moral" },
          ],
          labeled: {
            label: {
              title: "Tipo de propietario",
            },
            required: true,
          },
          rules: {
            required: VALIDATION_MESSAGES.REQUIRED,
          },
        },
      ],
      [
        {
          type: "component",
          name: "ownerEmail",
          component: OwnerEmailComboInput,
          value: "ownerEmail",
          componentProps: {
            searchStatus,
            clientData,
            companyData,
            typeClient,
            isSearchingClient,
            ownerIdFieldName: "ownerId",
          },
          labeled: {
            label: {
              title: "Correo del propietario",
              color: "neutral1",
            },
            required: true,
          },
          rules: {
            required: VALIDATION_MESSAGES.REQUIRED,
            pattern: {
              value: REGEX_PATTERNS.EMAIL,
              message: VALIDATION_MESSAGES.INVALID_EMAIL,
            },
          },
        },
        {
          type: "text",
          name: "name",
          isDisabled: true,
          variant: "bordered",
          placeholder: "Nombre del propietario",
          value: "",
          labeled: {
            label: {
              title: "Nombre del propietario",
              color: "neutral1",
            },
            required: true,
          },
          rules: {
            required: VALIDATION_MESSAGES.REQUIRED,
            minLength: {
              value: 2,
              message: VALIDATION_MESSAGES.MIN_LENGTH(2),
            },
            pattern: {
              value: REGEX_PATTERNS.NAME,
              message:
                "El nombre solo puede contener letras, espacios y acentos",
            },
          },
        },
      ],
      [
        {
          type: "radio",
          name: "isRenewal",
          orientation: "horizontal",
          labeled: {
            label: {
              title: "¿Es renovación?",
              color: "neutral1",
            },
          },
          options: [
            { value: true, label: "Si" },
            { value: false, label: "No" },
          ],
        },
        ...(isRenewal
          ? [
              {
                type: "text",
                isDisabled: true,
                name: "INCP",
                variant: "bordered",
                placeholder: "INPC del mes",
                value: "",
                labeled: {
                  tooltip: {
                    title:
                      "Índice Nacional de Precios al Consumidor del mes actual.",
                    variant: "info",
                  },
                  label: {
                    title: "INPC",
                    color: "neutral1",
                  },
                },
              },
            ]
          : []),
      ],
      [
        {
          type: "float",
          name: "rentAmount",
          variant: "bordered",
          placeholder: "Monto de la renta actual",
          labeled: {
            label: {
              title: "Monto de la renta actual",
              color: "neutral1",
            },
            required: true,
          },
          rules: moneyRules(),
        },
        ...(isRenewal
          ? [
              {
                type: "text",
                isDisabled: true,
                name: "NewRentAmount",
                variant: "bordered",
                placeholder: "Nueva renta",
                value: "",
                labeled: {
                  tooltip: {
                    title:
                      "Calculado automáticamente con base en el INPC del mes. Puedes ajustarlo si el acuerdo fue distinto.",
                    variant: "info",
                  },
                  label: {
                    title: "Nueva renta",
                    color: "neutral1",
                  },
                },
              },
            ]
          : []),
      ],
      {
        type: "divider",
        name: "divider",
      },
      [
        {
          type: "radio",
          name: "hasGuarantor",
          labeled: {
            label: {
              title: "¿Tiene fiador?",
              color: "neutral1",
            },
          },
          options: [
            { value: true, label: "Si" },
            { value: false, label: "No" },
          ],
        },
        ...(hasGuarantor
          ? [
              {
                type: "select",
                name: "state",
                variant: "bordered",
                labeled: {
                  label: {
                    title: "Selecciona el estado del fiador",
                    color: "neutral1",
                  },
                  required: true,
                },
                rules: createSelectValidation("un estado", VALID_STATES),
                options: MEXICO_STATES,
              },
            ]
          : []),
      ],
      {
        type: "radio",
        name: "hasCoSigner",
        labeled: {
          label: {
            title: "¿Tiene obligado solidario?",
            color: "neutral1",
          },
        },
        options: [
          { value: true, label: "Si" },
          { value: false, label: "No" },
        ],
      },
    ];
  }, [
    isRenewal,
    hasGuarantor,
    searchStatus,
    clientData,
    companyData,
    typeClient,
    isSearchingClient,
  ]);

  // Función para calcular la nueva renta con INCP
  const calculateNewRentWithINCP = useCallback(
    (currentRent: number, incpVariation: number) => {
      if (!currentRent || currentRent <= 0) return 0;

      // Fórmula correcta: Nueva Renta = Renta Actual × (1 + (Variación INCP / 100))
      const newRent = currentRent * (1 + incpVariation / 100);

      // Redondear a 2 decimales
      return Math.round(newRent * 100) / 100;
    },
    [],
  );

  useEffect(() => {
    if (isRenewal && rentAmount && incpData) {
      const newRentAmount = calculateNewRentWithINCP(
        rentAmount,
        incpData.variation,
      );
      form.setValue("NewRentAmount", newRentAmount);
    } else if (!isRenewal) {
      // Limpiar el campo si no es renovación
      form.setValue("NewRentAmount", 0);
    }
  }, [isRenewal, rentAmount, incpData, form, calculateNewRentWithINCP]);

  const debouncedRentAmount = useDebounce(rentAmount, 400);

  // Agregar estado para controlar cuando está en proceso de debounce
  const [isDebouncing, setIsDebouncing] = useState(false);

  // Detectar cuando el valor está cambiando (debouncing)
  useEffect(() => {
    if (rentAmount !== debouncedRentAmount) {
      setIsDebouncing(true);
    } else {
      setIsDebouncing(false);
    }
  }, [rentAmount, debouncedRentAmount]);

  const calculateAnnualPercentage = useCallback(
    (coverage: number) => {
      if (!debouncedRentAmount) return 0;
      if (coverage === 0 || !isFinite(coverage)) return 0;

      // Usar la renta correcta según si es renovación o no
      const rentForCalculation =
        isRenewal && incpData
          ? calculateNewRentWithINCP(debouncedRentAmount, incpData.variation)
          : debouncedRentAmount;

      const annualIncome = rentForCalculation * 12;
      if (annualIncome === 0 || !isFinite(annualIncome)) return 0;

      const result = (coverage / annualIncome) * 100;
      return Number.isFinite(result) ? Number(result.toFixed(2)) : 0;
    },
    [debouncedRentAmount, isRenewal, incpData, calculateNewRentWithINCP],
  );
  const {
    data: productsData,
    loading: productsLoading,
    refetch: refetchProducts,
  } = getRgpProducts;

  const { data: cotizacionesActive, refetch: refetchActive } =
    getCotizacionesByWorkspaceId;

  const totalItems =
    cotizacionesActive?.getCotizacionesByWorkspaceId?.total ?? 0;

  const totalPages = (totalItems && Math.ceil(totalItems / 9)) ?? 0;

  const onPageChange = (page: number) => setCurrentPage(page);

  const fetchProducts = useCallback(() => {
    refetchProducts();
  }, [getRgpProducts]);

  const fetchCotizaciones = useCallback(() => {
    if (!personFilter) return;

    setLoadingCotizations(true);
    const transformedFilters = orFilters
      ? transformOrFiltersToCotizacionFilters(orFilters)
      : null;

    const queryData: any = {
      limit: 9,
      page: currentPage,
      status: personFilter,
    };

    // Only add filters if they exist and are not null
    if (transformedFilters) {
      queryData.filters = transformedFilters;
    }

    // Add search query if it exists
    if (searchQuery && searchQuery.trim().length > 0) {
      queryData.query = searchQuery.trim();
    }

    // Add sort if it exists in orFilters
    if (orFilters?.sort) {
      queryData.sort = orFilters.sort;
    }

    Promise.all([
      refetchActive({
        data: queryData,
      }),
    ]).finally(() => setLoadingCotizations(false));
  }, [refetchActive, personFilter, currentPage, orFilters, searchQuery]);

  const simpleTabs1 = useMemo(
    () =>
      getUpdatedTabs(
        cotizacionesActive?.getCotizacionesByWorkspaceId?.total ?? 0,
      ),
    [cotizacionesActive],
  );

  const loadPlansData = useCallback(async () => {
    if (!debouncedRentAmount || debouncedRentAmount <= 0) {
      // Resetear a valores por defecto sin mostrar loading
      setCotizacionData({
        isLoading: false,
        error: null,
        plansData: [
          {
            plan: "R_BLUE",
            conIVA: 0,
            renta: 0,
            seguro: 0,
            sinIVA: 0,
          },
          {
            plan: "R_SILVER",
            conIVA: 0,
            renta: 0,
            seguro: 0,
            sinIVA: 0,
          },
          {
            plan: "R_BLACK",
            conIVA: 0,
            renta: 0,
            seguro: 0,
            sinIVA: 0,
          },
        ],
      });
      setLoadingCalculate(false);
      return;
    }

    setLoadingCalculate(true);
    try {
      // Calcular el monto de renta a usar para los cálculos
      const rentForCalculation =
        isRenewal && incpData
          ? calculateNewRentWithINCP(debouncedRentAmount, incpData.variation)
          : debouncedRentAmount;

      const plansData = await cotizarRGP(rentForCalculation, true);

      console.log(plansData, "plansData");

      setCotizacionData({
        isLoading: false,
        error: null,
        plansData: plansData,
      });
    } catch (error) {
      console.error("Error loading plans data:", error);
      setCotizacionData({
        isLoading: false,
        error: "Error al cargar los datos de los planes",
        plansData: null,
      });
    } finally {
      setLoadingCalculate(false);
    }
  }, [debouncedRentAmount, isRenewal, incpData, calculateNewRentWithINCP]);

  const handleCardSelect = useCallback(
    (cardId: string) => {
      if (typeProperty !== PropertyType.HOME) {
        setSelectedCard("");
      }
      setSelectedCard(cardId);
    },
    [typeProperty],
  );

  const handleCardSelectAtlas = useCallback((cardId: string) => {
    setSelectedCardAtlas((prev) => (prev === cardId ? "" : cardId));
  }, []);

  const handleCotizacion = () => navigate("/cotizaciones");

  const submitCotizacion = async (status: Status) => {
    // Solo validar el formulario si NO es IN_TRANSACTION
    if (status !== Status.IN_TRANSACTION) {
      const isValid = await validateCalculatorForm();
      if (!isValid) {
        return;
      }
    }

    const dataPlans = cotizationData.plansData?.filter(
      (el) => el.plan === selectedCard,
    );
    const idPlans = productsData?.getRgpProducts?.filter(
      (el) => el.cotizador === selectedCard,
    );
    const amount = dataPlans?.[0]?.conIVA;

    const values = form.getValues();

    // Solo validar plan y propietario si NO es IN_TRANSACTION
    if (status !== Status.IN_TRANSACTION) {
      if (!selectedCard) {
        return showToast({
          type: "warning",
          title: "Debes seleccionar un plan",
        });
      }

      // Validar que se haya seleccionado un propietario
      if (!values.ownerId) {
        return showToast({
          type: "warning",
          title: "Debes seleccionar un propietario válido",
          description: "Selecciona un propietario de la lista de sugerencias",
        });
      }
    }

    // Calcular el monto de renta correcto según si es renovación o no
    const finalRentalAmount = isRenewal
      ? Number(values.NewRentAmount) ||
        calculateNewRentWithINCP(
          Number(values.rentAmount || rentAmount),
          incpData?.variation || 0,
        )
      : Number(values.rentAmount || rentAmount);

    const input: CreateCotizacionInput = {
      data: {
        propietario: values.ownerId || null,
        name: values.quoteName || "",
        ownerEmail: values.ownerEmail || "",
        rentalAmount: finalRentalAmount || 0,
        propertyType: values.type,
        isRenewal,
        amount: Number(amount) || 0,
        coverage: idPlans?.[0]?.id || null,
        status,
        typeUser: values.typeClient,
      },
    };
    setLoadingCreateCotizations(true);
    await createCotizacion[0]({ variables: { data: input.data } });
    setLoadingCreateCotizations(false);
    navigate("/cotizaciones");
    form.reset();
  };

  const handleArchive = async () => {
    setLoadingArchivedCotization(true);
    try {
      await archiveCotizacion[0]({
        variables: {
          input: {
            id: idCotization,
            note: "",
            reason: selectedReason,
          },
        },
      });
      showToast({
        type: "success",
        title: "Cotización archivada",
        description: "La cotización se archivó correctamente",
      });
      setModalArchived(false);
      setSelectedReason(ArchiveReasonFilter.CONVERTED);
      setIdCotization("");
      setLoadingArchivedCotization(false);
    } catch (error) {
      showToast({
        type: "danger",
        title: "Error al archivar",
        description:
          error instanceof Error
            ? error.message
            : "No se pudo archivar la cotización",
      });
    }
    fetchCotizaciones();
  };
  const handleDesarchive = async () => {
    setLoadingArchivedCotization(true);
    try {
      await changeStatusCotizacion[0]({
        variables: {
          changeStatusCotizacionId: idCotization,
          status: Status.ACTIVE,
        },
      });
      showToast({
        type: "success",
        title: "Cotización desarchivada",
        description: "La cotización se desarchivó correctamente",
      });
      setModalDesarchived(false);
      setSelectedReason(ArchiveReasonFilter.CONVERTED);
      setIdCotization("");
      setLoadingArchivedCotization(false);
    } catch (error) {
      showToast({
        type: "danger",
        title: "Error al desarchivar",
        description:
          error instanceof Error
            ? error.message
            : "No se pudo desarchivar la cotización",
      });
    }
    fetchCotizaciones();
  };

  const handleDelete = async () => {
    setLoadingDeleteCotization(true);
    try {
      await deleteCotizacion[0]({
        variables: { deleteCotizacionId: idCotization },
      });
      showToast({
        type: "success",
        title: "Cotización eliminada",
        description: "La cotización se elimino correctamente",
      });
      setModalDeleted(false);
      setIdCotization("");
      setLoadingDeleteCotization(false);
    } catch (error) {
      showToast({
        type: "danger",
        title: "Error al eliminar",
        description:
          error instanceof Error
            ? error.message
            : "No se pudo eliminar la cotización",
      });
    }
    setModalDeleted(false);

    fetchCotizaciones();
  };

  const handleSendReminder = async (email: string) => {
    try {
      await sendReminder[0]({ variables: { email } });
      fetchCotizaciones();
      setModalRemember(false);
      setModalSend(false);
      setModalRememberConfirm(true);
    } catch (error) {
      showToast({
        type: "warning",
        title:
          error instanceof Error
            ? error.message
            : "Error al enviar recordatorio",
      });
    }
  };

  const handleSendCotization = async (email: string) => {
    if (!cotizationDataModal?._id) {
      showToast({
        type: "warning",
        title: "No se encontró la cotización",
      });
      return;
    }

    await sendCotization[0]({
      variables: { input: { email, cotizacionId: cotizationDataModal._id } },
    });
    fetchCotizaciones();
    setModalRemember(false);
    setModalSend(false);
    setModalSendConfirm(true);
  };

  const handleDropdownAction = (actionKey: string, id: string) => {
    if (actionKey === "archivar-cotizaciones") {
      setIdCotization(id);
      setModalArchived(true);
    }
    if (actionKey === "desarchivar-cotizaciones") {
      setIdCotization(id);
      setModalDesarchived(true);
    }
    if (actionKey === "adit-cotizaciones") console.log("editar cotizaciones");
    if (actionKey === "delete-cotizaciones") {
      setIdCotization(id);
      setModalDeleted(true);
    }
  };

  const handleClickNewCotizacion = () => {
    navigate("/calculator");
  };

  useEffect(() => {
    loadPlansData();
  }, [loadPlansData]);

  // Agregar validación del formulario
  const validateCalculatorForm = async (modal?: boolean) => {
    const fieldOrder = ["quoteName", "ownerEmail", "rentAmount", "state"];

    // Marcar todos los campos como "touched" preservando sus valores
    const currentValues = form.getValues();
    fieldOrder.forEach((field) => {
      const currentValue = currentValues[field];

      // Usar setValue con el valor actual para marcarlo como touched
      form.setValue(field as any, currentValue, {
        shouldValidate: true,
        shouldTouch: true,
        shouldDirty: false,
      });
    });

    // Hacer trigger de validación en todos los campos
    const validationResults = await Promise.all(
      fieldOrder.map((field) => form.trigger(field as any)),
    );

    // Verificar si todos los campos son válidos
    const isFormValid = validationResults.every((result: boolean) => result);

    if (!isFormValid) {
      // Encontrar el primer campo con error y hacer focus
      const errors = form.formState.errors;
      for (const fieldName of fieldOrder) {
        if (errors[fieldName]) {
          form.setFocus(fieldName as any);
          break;
        }
      }
      return false;
    }
    if (!selectedCard) {
      showToast({
        type: "warning",
        title: "Debes seleccionar un plan",
      });
      return false;
    }
    return modal ? setModalSendCotization((v) => !v) : true;
  };

  useEffect(() => {
    fetchCotizaciones();
    fetchProducts();
  }, [fetchCotizaciones, fetchProducts]);

  const filteredCotizations =
    cotizacionesActive?.getCotizacionesByWorkspaceId.cotizaciones || [];

  const handleTogleModalSend = (item: Cotizacion) => {
    setCotizacionDataModal(item);
    setModalSend((v) => !v);
  };
  const handleTogleModalRemember = (item: Cotizacion) => {
    setCotizacionDataModal(item);
    setModalRemember((v) => !v);
  };

  return {
    loadingCalculate: loadingCalculate || isDebouncing,
    loadingCreateCotizations,
    cotizationDataModal,
    cotizationData,
    rentAmount,
    selectedReason,
    setSelectedReason,
    calculateAnnualPercentage,
    calculateNewRentWithINCP,
    incpData,
    incp,
    form,
    validateCalculatorForm,
    handleCardSelect,
    handleCotizacion,
    handleSubmit: () => submitCotizacion(Status.ACTIVE),
    handleSaveCotizacion: () => setModalSaveIncomplete(true),
    handleConfirmSaveIncomplete: () => {
      setModalSaveIncomplete(false);
      submitCotizacion(Status.IN_TRANSACTION);
    },
    productsData,
    productsLoading,
    filteredCotizations,
    simpleTabs1,
    handleDropdownAction,
    handleArchive,
    handleDelete,
    handleClickNewCotizacion,
    handleSendReminder,
    handleCardSelectAtlas,
    selectedCardAtlas,
    handleTogleModalPlans: () => setModalPlans((v) => !v),
    handleTogleModalSendCotization: () => setModalSendCotization((v) => !v),
    handleTogleModalSaveIncomplete: () => setModalSaveIncomplete((v) => !v),
    handleTogleModalRemember,
    handleTogleModalSend,
    handleTogleModalConfirm: () => setModalRememberConfirm((v) => !v),
    handleTogleModalConfirmSend: () => setModalSendConfirm((v) => !v),
    handleTogleModalArchived: () => setModalArchived((v) => !v),
    handleTogleModalDesarchived: () => setModalDesarchived((v) => !v),
    modalDesarchived,
    handleDesarchive,
    handleTogleModalDeleted: () => setModalDeleted((v) => !v),
    modalArchived,
    modalDeleted,
    modalSendConfirm,
    modalPlans,
    modalSendCotization,
    modalSaveIncomplete,
    loadingDeleteCotization,
    loadingArchivedCotization,
    handleConfirm: handleSendReminder,
    handleSendCotization,
    modalRememberConfirm,
    modalRemember,
    setModalRemember,
    modalSend,
    setModalSend,
    email,
    setEmail,
    modeList,
    setModeList,
    selectedCard,
    inputsForm: inputsCalculatorForm,
    loadingCotizations,
    totalItems,
    totalPages,
    currentPage,
    onPageChange,
    typeProperty,
    nameCotization,
    ownerEmail,
    NewRentAmount,
    isRenewal,
    name,
    isSearchingClient,
    searchStatus,
    clientData,
    companyData,
    searchQuery,
    setSearchQuery,
  };
};
