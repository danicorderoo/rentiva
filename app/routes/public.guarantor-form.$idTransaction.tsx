import { useParams } from "@remix-run/react";
import { ApolloProvider } from "@apollo/client/react";
import { useEffect, useState } from "react";
import { Card, CardBody } from "@heroui/card";
import { addToast } from "@heroui/toast";
import { useLazyQuery } from "@apollo/client/index";
import { AtIcon, AtLoader, AtTypographic } from "~/lib/atomic/atoms";
import { usePublicApolloClient } from "~/hooks";
import { VALIDATE_PUBLIC_FORM_TOKEN } from "~/api/owner/queries";
import type {
  ValidatePublicFormTokenData,
  ValidatePublicFormTokenVariables,
} from "~/api/owner/types";
import { FisicGuarantorForm } from "~/pages/public/PublicFisicGuarantorForm";

// Ruta pública dedicada al fiador (garante) persona física. El backend genera el
// link hacia aquí; valida el token para obtener workspaceId, el clientId
// (prospecto al que se liga) y el email pre-llenado. La variante moral vive en
// `public.guarantor-moral.$idTransaction`.

function FisicGuarantorContent({ idTransaction }: { idTransaction: string }) {
  const [validatePublicFormToken] = useLazyQuery<
    ValidatePublicFormTokenData,
    ValidatePublicFormTokenVariables
  >(VALIDATE_PUBLIC_FORM_TOKEN);

  const [validatingToken, setValidatingToken] = useState(true);
  const [tokenInvalid, setTokenInvalid] = useState(false);
  // Datos del token: workspaceId (requerido por addPublicFisicGuarantor),
  // clientId (prospecto al que se liga el garante) y el email pre-llenado.
  const [tokenData, setTokenData] = useState<{
    workspaceId: string;
    clientId: string | null;
    email: string | null;
  } | null>(null);

  useEffect(() => {
    const handleInvalid = (message?: string) => {
      setTokenInvalid(true);
      addToast({
        title: "Enlace no válido",
        description:
          message || "El enlace del formulario es inválido o ha expirado.",
        color: "danger",
        timeout: 5000,
      });
    };

    if (!idTransaction) {
      setValidatingToken(false);
      handleInvalid();
      return;
    }

    validatePublicFormToken({ variables: { token: idTransaction } })
      .then((res) => {
        const data = res.data?.validatePublicFormToken;
        // El servidor devuelve null + error (UNAUTHORIZED) si el token es
        // inválido o expiró.
        if (res.error || !data?.workspaceId) {
          handleInvalid(res.error?.message);
          return;
        }
        setTokenData({
          workspaceId: data.workspaceId,
          clientId: data.clientId ?? null,
          email: data.email ?? null,
        });
      })
      .catch((err) => {
        console.error("Error validando el token del formulario:", err);
        handleInvalid(err?.graphQLErrors?.[0]?.message);
      })
      .finally(() => setValidatingToken(false));
  }, [idTransaction]);

  // Mientras se valida el token del link no mostramos el formulario.
  if (validatingToken) {
    return (
      <div className="flex justify-center items-center bg-light-blue8 min-h-screen">
        <AtLoader variant="plus-icon" size="3xl" color="blue4" />
      </div>
    );
  }

  // Token inválido o expirado: no se permite llenar el formulario.
  if (tokenInvalid || !tokenData) {
    return (
      <div className="relative bg-light-blue8 px-4 py-12 min-h-screen">
        <div className="mx-auto max-w-[911px]">
          <div className="flex items-center gap-4 mb-10">
            <img src="/images/logo-rentiva.svg" alt="Logo" className="w-auto h-9" />
            <div>
              <AtTypographic level="h1" color="neutral2">
                Formulario del fiador
              </AtTypographic>
              <AtTypographic level="p" className="text-gray-500">
                Completa tus datos para continuar con la operación.
              </AtTypographic>
            </div>
          </div>
          <Card className="shadow-none">
            <CardBody className="flex flex-col items-center gap-6 px-8 py-12">
              <AtIcon
                name="material-symbols:error-outline"
                color="fbRed1"
                className="text-6xl"
              />
              <AtTypographic level="h2" color="neutral2" className="text-center">
                Enlace inválido o expirado
              </AtTypographic>
              <AtTypographic
                level="p"
                className="max-w-md text-gray-600 text-center"
              >
                El enlace del formulario no es válido o ya expiró. Solicita al
                equipo de RG un nuevo enlace para completar tu información.
              </AtTypographic>
            </CardBody>
          </Card>
        </div>
        <img
          src="/images/public.svg"
          alt=""
          className="right-10 bottom-0 fixed opacity-20 w-80 pointer-events-none"
        />
      </div>
    );
  }

  return (
    <FisicGuarantorForm
      workspaceId={tokenData.workspaceId}
      clientId={tokenData.clientId}
      email={tokenData.email}
    />
  );
}

// ─── Route Export ─────────────────────────────────────────────────────────────

export default function PublicGuarantorForm() {
  const { idTransaction } = useParams<{ idTransaction: string }>();
  const client = usePublicApolloClient();

  if (!client || !idTransaction) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <AtLoader variant="plus-icon" size="3xl" color="blue4" />
      </div>
    );
  }

  return (
    <ApolloProvider client={client}>
      <FisicGuarantorContent idTransaction={idTransaction} />
    </ApolloProvider>
  );
}
