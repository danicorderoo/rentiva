import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Spinner } from "@heroui/spinner";

import { AtButton, AtTypographic } from "~/lib/atomic";
import { TypeSearchClient } from "~/api/property/types";
import { AtIcon } from "~/lib/atomic/atoms";

export interface ClientSearchStatusProps {
  /** Estado de la búsqueda */
  searchStatus: TypeSearchClient | null;

  /** Si está mostrando el loading */
  isLoading: boolean;

  /** Si la query está llena (para mostrar los estados) */
  isQueryFilled: boolean;

  /** Datos del cliente encontrado */
  clientData?: {
    name?: string;
    surename?: string;
    email?: string;
  } | null;

  /** Datos de la empresa encontrada */
  companyData?: {
    name?: string;
    email?: string;
  } | null;

  /** Si es una empresa (persona moral) */
  isCompany?: boolean;

  /** Callbacks para las acciones */
  onRequestPermission?: () => void;
  onCompleteWithData?: () => void;
  onRequestOwnerData?: () => void;
  onShareData?: () => void;

  /** Textos personalizables */
  texts?: {
    searching?: string;
    registeredElsewhere?: string;
    requestPermission?: string;
    clientFound?: string;
    completeWithData?: string;
    clientNotFound?: string;
    requestOwnerData?: string;
  };

  /** Clases CSS personalizables */
  className?: string;
}

const defaultTexts = {
  searching: "Buscando cliente…",
  registeredElsewhere:
    "Usuario registrado en otra inmobiliaria. Solicita acceso.",
  requestPermission: "Solicitar permiso de edición",
  clientFound: "Este usuario ya existe en su inmobiliaria.",
  completeWithData: "Completar con sus datos",
  clientNotFound: "Usuario no registrado. Agrega sus datos manualmente.",
  requestOwnerData: "Solicitar al propietario que complete sus datos",
};

export const ClientSearchStatus: React.FC<ClientSearchStatusProps> = ({
  searchStatus,
  isLoading,
  isQueryFilled,
  clientData,
  companyData,
  isCompany = false,
  onRequestPermission,
  onCompleteWithData,
  onRequestOwnerData,
  onShareData,
  texts = {},
  className = "",
}) => {
  const finalTexts = { ...defaultTexts, ...texts };

  const getClientDisplayText = () => {
    if (isCompany && companyData) {
      return `${companyData.name} - ${companyData.email}`;
    } else if (!isCompany && clientData) {
      return `${clientData.name} ${clientData.surename} - ${clientData.email}`;
    }
    return "";
  };

  return (
    <div className={`relative ${className} `}>
      <AnimatePresence mode="wait">
        {/* Loading State */}
        {isLoading && isQueryFilled && (
          <motion.div
            key="client-search-loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="flex items-center gap-2 text-light-neutral2 text-sm"
          >
            <Spinner size="sm" color="current" />
            {finalTexts.searching}
          </motion.div>
        )}

        {/* Registered Elsewhere State */}
        {isQueryFilled &&
          searchStatus === TypeSearchClient.REGISTERED_ELSEWHERE &&
          !isLoading && (
            <motion.div
              key="client-search-REGISTERED_ELSEWHERE"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="flex items-center gap-2 text-light-neutral2 text-sm"
            >
              <div className="flex items-center bg-light-fbYellow3 mx-1 mb-3 p-4 rounded-lg w-full">
                <AtIcon
                  library="iconify"
                  name="material-symbols:gpp-maybe-outline-rounded"
                  className="fill-light-fbYellow2 mr-4 w-5 h-5 text-light-fbYellow2"
                />
                <div className="flex flex-col flex-grow">
                  <AtTypographic level="p" color="neutral1">
                    {finalTexts.registeredElsewhere}
                  </AtTypographic>
                </div>
                {onRequestPermission && (
                  <AtButton
                    variant="flat"
                    className="ml-4 font-semibold text-light-blue1 text-sm"
                    onPress={onRequestPermission}
                  >
                    {finalTexts.requestPermission}
                  </AtButton>
                )}
              </div>
            </motion.div>
          )}

        {/* Client Found State */}
        {isQueryFilled &&
          searchStatus === TypeSearchClient.CLIENT_FOUND &&
          !isLoading && (
            <motion.div
              key="client-search-CLIENT_FOUND"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="flex items-center gap-2 text-light-neutral2 text-sm"
            >
              <div className="flex items-center bg-light-green4 mx-1 mb-3 p-4 rounded-lg w-full">
                <AtIcon
                  library="iconify"
                  name="material-symbols:check-circle-outline-rounded"
                  className="fill-light-green2 mr-4 w-5 h-5 text-light-green2"
                />
                <div className="flex flex-col flex-grow">
                  <AtTypographic level="p" color="neutral1">
                    {finalTexts.clientFound}
                  </AtTypographic>
                  <div className="flex justify-between items-center">
                    <AtTypographic level="p" color="neutral4">
                      {getClientDisplayText()}
                    </AtTypographic>
                  </div>
                </div>
                {onCompleteWithData && (
                  <AtButton
                    variant="flat"
                    className="ml-4 font-semibold text-light-blue1 text-sm"
                    onPress={onCompleteWithData}
                  >
                    {finalTexts.completeWithData}
                  </AtButton>
                )}
              </div>
            </motion.div>
          )}

        {/* Client Not Found State */}
        {isQueryFilled &&
          (searchStatus === TypeSearchClient.CLIENT_NOT_FOUND ||
            searchStatus === TypeSearchClient.CLIENTS_NOT_FOUND) &&
          !isLoading && (
            <motion.div
              key="client-search-CLIENT_NOT_FOUND"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="flex items-center gap-2 text-light-neutral2 text-sm"
            >
              <div className="flex items-center bg-light-fbRed4 mx-1 mb-3 p-4 rounded-lg w-full">
                <AtIcon
                  library="iconify"
                  name="material-symbols:gpp-maybe-outline-rounded"
                  className="fill-light-fbRed2 mr-4 w-5 h-5 text-light-fbRed2"
                />
                <div className="flex flex-col flex-grow">
                  <AtTypographic level="p" color="neutral1">
                    {finalTexts.clientNotFound}
                  </AtTypographic>
                </div>
                <div className="flex gap-2">
                  {onRequestOwnerData && (
                    <AtButton
                      variant="flat"
                      className="font-semibold text-light-blue1 text-sm"
                      onPress={onRequestOwnerData}
                    >
                      {finalTexts.requestOwnerData}
                    </AtButton>
                  )}
                  {onShareData && (
                    <AtButton
                      variant="flat"
                      className="p-2 font-semibold text-light-blue1 text-sm"
                      onPress={onShareData}
                    >
                      <AtIcon
                        library="iconify"
                        name="material-symbols:share-outline-sharp"
                        className="fill-light-blue2 w-5 h-5 text-light-blue2"
                      />
                    </AtButton>
                  )}
                </div>
              </div>
            </motion.div>
          )}
      </AnimatePresence>
    </div>
  );
};

export default ClientSearchStatus;
