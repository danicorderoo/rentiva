import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TypeSearchClient } from "~/api/property/types";
import { TypeUser } from "~/api/cotizacion/types";
import { AtButton, AtIcon, AtLoader } from "~/lib/atomic/atoms";
import { AtTypographic } from "~/lib/atomic";
import { validateWithRegex, EMAIL_REGEX } from "~/utils";
import { Color, EnumType } from "~/lib/@types";
import { useClientSearch } from "~/hooks";

interface OwnerEmailComboInputProps {
  fieldName: string;
  form: any;
  isInvalid?: boolean;
  typeClient: TypeUser;
  ownerIdFieldName?: string;
  showSearchFeedback?: boolean;
  /**
   * Rol del cliente buscado según el flujo (propietario, inquilino, fiador,
   * obligado solidario). Define los textos del input, del feedback y del botón
   * "Solicitar al {rol} que complete sus datos".
   */
  roleLabel?: string;
  onRequestAccess?: () => void;
  onCompleteWithData?: (client: any) => void;
  onRequestOwnerData?: () => void;
  onShare?: () => void;
  onClientSelected?: () => void;
  onClientDeselected?: () => void;
  onSearchComplete?: (hasResults: boolean, searchPerformed: boolean) => void;
  /**
   * Notifica el estado de la búsqueda cuando hay un correo completo capturado
   * (null mientras se escribe o si no aplica). Permite al flujo bloquear
   * "Continuar" cuando el correo pertenece a un usuario existente.
   */
  onSearchStatusChange?: (status: TypeSearchClient | null) => void;
}

const MIN_QUERY_LENGTH = 4;
const DEBOUNCE_MS = 500;

/**
 * Buscador de propietario por correo.
 *
 * Fuente única de verdad: el valor del campo del formulario (`fieldName`). El
 * input es controlado por `form.watch(fieldName)` y se actualiza con
 * `form.setValue`, así el flujo contenedor reacciona a lo que se escribe sin
 * estados locales duplicados.
 *
 * La consulta (físico vs moral) y el debounce los maneja `useClientSearch`.
 * Si hay coincidencias se muestra un selector; si el correo coincide EXACTO
 * con un cliente, se autoselecciona.
 */
const OwnerEmailComboInput = ({
  fieldName,
  form,
  isInvalid = false,
  typeClient,
  ownerIdFieldName = "ownerId",
  showSearchFeedback = false,
  roleLabel = "propietario",
  onRequestAccess,
  onCompleteWithData,
  onRequestOwnerData,
  onShare,
  onClientSelected,
  onClientDeselected,
  onSearchComplete,
  onSearchStatusChange,
}: OwnerEmailComboInputProps) => {
  const isCompany = typeClient === TypeUser.COMPANY;

  // Fuente única de verdad
  const query = ((form.watch(fieldName) as string) ?? "").toString();
  const ownerIdValue = form.watch(ownerIdFieldName);
  const fieldError = form.formState.errors[fieldName];
  const isError = isInvalid || !!fieldError;

  const trimmed = query.trim();
  const isMail = validateWithRegex(trimmed, EMAIL_REGEX);
  const isQueryFilled = trimmed.length >= MIN_QUERY_LENGTH;

  const [isOpen, setIsOpen] = useState(false);
  const [hasSelected, setHasSelected] = useState(!!ownerIdValue);
  const containerRef = useRef<HTMLDivElement>(null);

  // Solo se consulta cuando el texto es un correo válido; un texto parcial no
  // dispara la búsqueda.
  const { searchStatus, clientData, companyData, isLoading } = useClientSearch({
    query: isMail ? trimmed : "",
    isCompany,
    debounceTime: DEBOUNCE_MS,
    minQueryLength: MIN_QUERY_LENGTH,
  });

  // Resultados normalizados a array
  const results = useMemo<any[]>(() => {
    const raw = isCompany ? companyData : clientData;
    if (!raw) return [];
    return Array.isArray(raw) ? raw : [raw];
  }, [isCompany, companyData, clientData]);
  const isClientFound =
    searchStatus === TypeSearchClient.CLIENT_FOUND ||
    searchStatus === TypeSearchClient.CLIENTS_FOUND;
  const isClientNotFound =
    searchStatus === TypeSearchClient.CLIENT_NOT_FOUND ||
    searchStatus === TypeSearchClient.CLIENTS_NOT_FOUND;

  // Coincidencia exacta del correo escrito con un cliente encontrado. Evita
  // tratar como duplicado un correo nuevo que solo coincide parcialmente
  // (ej. "juan@x.com" vs "juan@x.com.mx").
  const exactMatch = useMemo<any | null>(
    () =>
      results.find(
        (c) => (c.email || "").toLowerCase() === trimmed.toLowerCase(),
      ) ?? null,
    [results, trimmed],
  );

  const getFullName = (c: any) =>
    isCompany ? c.name : c.surename ? `${c.name} ${c.surename}` : c.name;

  const selectClient = (client: any) => {
    const clientId = client._id || client.id;
    const email = client.email || "";
    form.setValue(fieldName, email, { shouldValidate: true });
    form.setValue(ownerIdFieldName, clientId);
    form.setValue("name", getFullName(client));
    form.clearErrors(fieldName);
    setHasSelected(true);
    setIsOpen(false);
    onClientSelected?.();
  };

  const handleChange = (value: string) => {
    form.setValue(fieldName, value, {
      shouldValidate: false,
      shouldDirty: true,
    });
    setIsOpen(true);
    // Si había un cliente elegido y el usuario edita, se deselecciona.
    if (hasSelected) {
      setHasSelected(false);
      form.setValue(ownerIdFieldName, "", { shouldValidate: false });
      onClientDeselected?.();
    }
  };

  const handleClear = () => {
    const hadSelection = hasSelected;
    form.setValue(fieldName, "", { shouldValidate: false });
    form.setValue(ownerIdFieldName, "", { shouldValidate: false });
    form.setValue("name", "");
    setHasSelected(false);
    setIsOpen(false);
    if (hadSelection) onClientDeselected?.();
  };

  // Autoseleccionar cuando el correo coincide exactamente con un cliente.
  useEffect(() => {
    if (exactMatch && isMail && !isLoading && !hasSelected) {
      selectClient(exactMatch);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exactMatch, isMail, isLoading, hasSelected]);

  // Notificar el estado de la búsqueda, solo con un correo completo capturado.
  useEffect(() => {
    if (!onSearchStatusChange) return;
    if (!isMail || isLoading) {
      onSearchStatusChange(null);
      return;
    }
    // Coincidencias parciales (sin match exacto) no bloquean el flujo.
    if (isClientFound && !exactMatch) {
      onSearchStatusChange(null);
      return;
    }
    onSearchStatusChange(searchStatus ?? null);
  }, [
    onSearchStatusChange,
    isMail,
    isLoading,
    isClientFound,
    exactMatch,
    searchStatus,
  ]);

  // Notificar cuando se completó una búsqueda.
  useEffect(() => {
    if (onSearchComplete && isQueryFilled && !isLoading) {
      onSearchComplete(results.length > 0, true);
    }
  }, [onSearchComplete, isQueryFilled, isLoading, results.length]);

  // Cerrar el selector al hacer click fuera.
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const showDropdown =
    isOpen && isQueryFilled && !isLoading && !hasSelected && results.length > 0;

  const matchedClient = exactMatch ?? results[0];

  // ¿Hay algún cartel de feedback visible? Cuando lo hay, el correo capturado
  // es válido (no hay error de validación que mostrar), así que absorbemos el
  // espacio que MlLabeled reserva debajo (min-h-[20px]) con un margen negativo
  // para que no quede un hueco bajo el cartel.
  const feedbackVisible =
    showSearchFeedback &&
    isQueryFilled &&
    (isLoading ||
      !isMail ||
      searchStatus === TypeSearchClient.REGISTERED_ELSEWHERE ||
      (isClientFound && (hasSelected || !!exactMatch)) ||
      (isClientNotFound && isMail));

  return (
    <div ref={containerRef} className="relative flex flex-col w-full">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => handleChange(e.target.value)}
          onFocus={() => results.length > 0 && !hasSelected && setIsOpen(true)}
          placeholder={`Escribe el correo del ${roleLabel}`}
          className={`bg-light-neutral9 py-1.5 pr-8 pl-3 border ${
            isError ? "border-light-fbRed1" : "border-light-neutral7"
          } ${
            showDropdown ? "rounded-t-xl rounded-b-none" : "rounded-xl"
          } w-full text-light-neutral1 text-sm/6 placeholder:text-light-neutral5 focus:outline-none`}
        />
        {query && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Limpiar"
            className="group right-0 z-10 absolute inset-y-0 flex justify-center items-center hover:bg-light-neutral8 px-2.5 rounded-r-xl transition-colors"
          >
            <AtIcon
              library="iconify"
              name="material-symbols:close-rounded"
              className="fill-light-neutral1/60 group-hover:fill-light-fbRed2 size-4"
            />
          </button>
        )}

        {showDropdown && (
          <ul className="z-[9999] absolute inset-x-0 top-full -mt-px bg-light-neutral9 shadow-lg p-1 border border-light-neutral7 border-t-0 rounded-b-xl max-h-60 overflow-y-auto">
            {results.map((client) => (
              <li key={client._id || client.id}>
                <button
                  type="button"
                  onClick={() => selectClient(client)}
                  className="flex flex-col items-start hover:bg-light-neutral8 px-3 py-1.5 rounded-lg w-full text-left transition-colors"
                >
                  <span className="text-light-neutral1 text-sm/6">
                    {client.email}
                  </span>
                  <span className="text-light-neutral4 text-xs">
                    {getFullName(client)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {showSearchFeedback && (
        <div className={`relative mt-2 ${feedbackVisible ? "-mb-5" : ""}`}>
          <AnimatePresence mode="wait">
            {isLoading && isQueryFilled && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="flex items-center gap-2 p-3 text-light-neutral2 text-sm"
              >
                <AtLoader variant="spinner" size="sm" color="neutral1" />
                Buscando cliente…
              </motion.div>
            )}

            {isQueryFilled && !isLoading && !isMail && (
              <FeedbackBox
                color="blue4"
                background="blue8"
                icon="material-symbols:info-outline-rounded"
                text={`Ingresa un correo electrónico válido para buscar al ${roleLabel}.`}
              />
            )}

            {isQueryFilled &&
              searchStatus === TypeSearchClient.REGISTERED_ELSEWHERE &&
              !isLoading && (
                <FeedbackBox
                  color="fbYellow2"
                  background="fbYellow3"
                  icon="material-symbols:gpp-maybe-outline-rounded"
                  text="Usuario registrado en otra inmobiliaria. Solicita acceso."
                  action={
                    onRequestAccess && (
                      <AtButton
                        variant="light"
                        color="blue4"
                        onClick={onRequestAccess}
                      >
                        Solicitar permiso de edición
                      </AtButton>
                    )
                  }
                />
              )}

            {isQueryFilled &&
              isClientFound &&
              (hasSelected || !!exactMatch) &&
              !isLoading && (
                <FeedbackBox
                  color="green2"
                  background="green4"
                  icon="material-symbols:check-circle-outline-rounded"
                  text="Este usuario ya existe en su inmobiliaria."
                  subtitle={
                    matchedClient
                      ? isCompany
                        ? `${matchedClient.name} - ${matchedClient.email}`
                        : `${matchedClient.name} ${
                            matchedClient.surename || ""
                          } - ${matchedClient.email}`
                      : undefined
                  }
                  action={
                    onCompleteWithData &&
                    matchedClient && (
                      <AtButton
                        variant="light"
                        color="blue4"
                        onClick={() => onCompleteWithData(matchedClient)}
                      >
                        Completar con sus datos
                      </AtButton>
                    )
                  }
                />
              )}

            {isQueryFilled &&
              !isLoading &&
              isMail &&
              isClientNotFound &&
              results.length === 0 && (
              <FeedbackBox
                color="fbRed2"
                background="fbRed4"
                icon="material-symbols:gpp-maybe-outline-rounded"
                text="Usuario no registrado. Agrega sus datos manualmente."
                action={
                  <div className="flex justify-center items-center gap-2">
                    {onRequestOwnerData && (
                      <AtButton
                        variant="light"
                        color="blue4"
                        onClick={onRequestOwnerData}
                      >
                        Solicitar al {roleLabel} que complete sus datos
                      </AtButton>
                    )}
                    {onShare && (
                      <AtButton
                        variant="solid"
                        color="neutral9"
                        onClick={onShare}
                        isIconOnly
                        icon={{
                          name: "material-symbols:share-outline-sharp",
                          library: "iconify",
                          color: "blue1",
                          colorSource: "text-color",
                        }}
                      />
                    )}
                  </div>
                }
              />
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default OwnerEmailComboInput;

/* ------------------ UI Helper ------------------ */

const FeedbackBox = ({
  color,
  background,
  icon,
  text,
  subtitle,
  action,
}: {
  color: EnumType<Color>;
  background: EnumType<Color>;
  icon: string;
  text: string;
  subtitle?: string;
  action?: React.ReactNode;
}) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.25 }}
    className={`flex items-center bg-light-${background} p-4 rounded-lg w-full`}
  >
    <AtIcon name={icon} size={20} className="mr-4" color={color} />
    <div className="flex flex-col flex-grow">
      <AtTypographic level="p">{text}</AtTypographic>
      {subtitle && (
        <AtTypographic level="p" className="mt-1" color="neutral2">
          {subtitle}
        </AtTypographic>
      )}
    </div>
    {action && <div className="ml-4">{action}</div>}
  </motion.div>
);
