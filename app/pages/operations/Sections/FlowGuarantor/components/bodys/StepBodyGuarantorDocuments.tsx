import React, { useEffect } from "react";
import { OrForm } from "~/lib/atomic/organisms";
import { AtTypographic } from "~/lib/atomic";
import { useGuarantorStore } from "~/store/GuarantorStore";
import { useForm } from "react-hook-form";
import {
  inputsCreateTitleDocumentsGuarantor,
  inputsCreateFisicDocumentsGuarantor,
  inputsCreateMoralDocumentsGuarantor,
  inputsCreateMoralRepresentativeGuarantor,
} from "~/utils/forms/formFiador";
import { isMarried } from "~/utils/forms/spouseVisibility";
import { isForeign } from "~/utils/forms/nationalityVisibility";

const StepBodyGuarantorDocuments: React.FC = () => {
  const { data, setMoralDocuments, setMoralRepresentatives } =
    useGuarantorStore();
  const { guarantorType, moralGuarantor, fisicGuarantor } = data;
  const isFisicGuarantor = guarantorType === "FISIC";

  // El acta de matrimonio solo aplica si el fiador está casado y el documento
  // migratorio solo si es extranjero.
  const guarantorIsMarried = isMarried(fisicGuarantor.maritalStatus);
  const guarantorIsForeign = isForeign(fisicGuarantor.basicData?.nationality);
  const fisicDocumentsInputs = inputsCreateFisicDocumentsGuarantor.filter(
    (input) => {
      const name = (input as { name?: string }).name;
      if (name === "marriageCertificate" && !guarantorIsMarried) return false;
      if (name === "immigrationDocument" && !guarantorIsForeign) return false;
      return true;
    },
  );

  const getDefaultValues = () => {
    if (isFisicGuarantor) {
      return {
        // El fiador físico solo persiste/devuelve el acta de matrimonio
        // (vía spouse); los demás documentos no los regresa el backend, así
        // que quedan vacíos al editar.
        marriageCertificate: fisicGuarantor.spouse?.marriageCertificate || "",
      };
    } else {
      return {
        documents: [],
        representatives: {
          name: moralGuarantor.representatives?.[0]?.name || "",
          surename: moralGuarantor.representatives?.[0]?.surename || "",
          rfc: moralGuarantor.representatives?.[0]?.rfc || "",
          localPhone: moralGuarantor.representatives?.[0]?.phone || "",
          phone: moralGuarantor.representatives?.[0]?.phone || "",
        },
      };
    }
  };

  const mainForm = useForm<any>({
    defaultValues: getDefaultValues(),
    mode: "all",
  });

  useEffect(() => {
    const subscription = mainForm.watch((formData) => {
      if (!isFisicGuarantor) {
        // Actualizar representantes
        if (formData.representatives) {
          const representative = {
            name: formData.representatives.name || undefined,
            surename: formData.representatives.surename || undefined,
            rfc: formData.representatives.rfc || undefined,
            phone: formData.representatives.phone || undefined,
            email: undefined,
            position: undefined,
          };
          setMoralRepresentatives([representative]);
        }

        // Actualizar documentos
        if (formData.documents) {
          setMoralDocuments({
            representativeIdDocument:
              formData.documents.representativeId || undefined,
            articlesOfIncorporation:
              formData.documents.articlesOfIncorporation || undefined,
            powerOfAttorney: formData.documents.powerOfAttorney || undefined,
            rfcDocument: formData.documents.rfcDocument || undefined,
            proofAddress: formData.documents.proofAddress || undefined,
            propertyDeedDocument: formData.documents.propertyDeed || undefined,
            propertyTaxCertificate: formData.documents.propertyTax || undefined,
          });
        }
      }
    });

    return () => subscription.unsubscribe();
  }, [mainForm, isFisicGuarantor, setMoralDocuments, setMoralRepresentatives]);

  useEffect(() => {
    mainForm.reset(getDefaultValues());
    // Re-inicializar también cuando cambian los datos cargados en edición
    // (guarantorId / acta de matrimonio del store).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    guarantorType,
    fisicGuarantor.guarantorId,
    fisicGuarantor.spouse?.marriageCertificate,
  ]);

  if (!guarantorType) {
    return (
      <div className="p-6">
        <AtTypographic level="p" className="text-gray-500">
          Selecciona primero el tipo de garante para continuar.
        </AtTypographic>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="[&::-webkit-scrollbar-thumb:hover]:bg-light-blue6 [&::-webkit-scrollbar-thumb]:bg--light-blue2 [&::-webkit-scrollbar-track]:bg-light-neutral8 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar]:w-2.5 max-h-[310px] overflow-y-auto [scrollbar-color:theme(colors.sky.200)_theme(colors.gray.100)] [scrollbar-width:thin]">
        <div className="py-2">
          <OrForm
            inputs={[
              ...inputsCreateTitleDocumentsGuarantor,
              ...(isFisicGuarantor
                ? fisicDocumentsInputs
                : [
                    ...inputsCreateMoralRepresentativeGuarantor,
                    ...inputsCreateMoralDocumentsGuarantor,
                  ]),
            ]}
            form={mainForm}
          />
        </div>
      </div>
    </div>
  );
};

export default StepBodyGuarantorDocuments;
