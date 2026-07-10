import React, { useEffect } from "react";
import { OrForm } from "~/lib/atomic/organisms";
import { AtTypographic } from "~/lib/atomic";
import { useGuarantorStore } from "~/store/GuarantorStore";
import { useForm } from "react-hook-form";
import { useProperty } from "~/hooks";
import {
  inputsCreatePropertyGuarantor,
  inputsCreateTitleDocumentsGuarantor,
  inputsCreateFisicDocumentsGuarantor,
  inputsCreateMoralDocumentsGuarantor,
  inputsCreateMoralRepresentativeGuarantor,
} from "~/utils/forms/formFiador";

const StepBodyGuarantorProperty: React.FC<{
  onFileSelect?: (key: string, file: File) => Promise<string | void>;
  mode?: "create" | "update";
}> = ({ onFileSelect, mode = "create" }) => {
  const {
    data,
    setFisicGuaranteeProperty,
    setMoralGuaranteeProperty,
    setMoralDocuments,
    setMoralRepresentatives,
  } = useGuarantorStore();
  const { guarantorType, fisicGuarantor, moralGuarantor, selectedClientId } =
    data;
  const isFisicGuarantor = guarantorType === "FISIC";

  const { getOwnerGuaranteedProperties } = useProperty();
  const { data: propertiesData, refetch: propertiesRefetch } =
    getOwnerGuaranteedProperties;

  const allProperties =
    propertiesData?.getOwnerGuaranteedProperties?.properties?.map(
      (item: any) => {
        const address = [
          item.street,
          item.interiorNumber && `Int. ${item.interiorNumber}`,
          item.neighborhood,
          `C.P. ${item.postalCode}`,
          item.district,
          item.state,
        ]
          .filter(Boolean)
          .join(", ");
        return { value: item.id, label: address };
      },
    ) ?? [];

  useEffect(() => {
    if (selectedClientId) {
      propertiesRefetch({ ownerId: selectedClientId });
    }
  }, [selectedClientId]);

  const propertySelectForm = useForm<any>({
    mode: "onChange",
    defaultValues: {
      propertyId:
        (isFisicGuarantor
          ? fisicGuarantor.guaranteeProperty?.propertyId
          : moralGuarantor.guaranteeProperty?.propertyId) || "",
    },
  });

  const selectedPropertyId = propertySelectForm.watch("propertyId");

  useEffect(() => {
    if (selectedPropertyId) {
      if (isFisicGuarantor) {
        setFisicGuaranteeProperty({ propertyId: selectedPropertyId });
      } else {
        setMoralGuaranteeProperty({ propertyId: selectedPropertyId });
      }
    }
  }, [selectedPropertyId, isFisicGuarantor]);

  const getDefaultValues = () => {
    if (isFisicGuarantor) {
      return {
        guaranteeProperty: {
          propertyGuaranteeStatus:
            fisicGuarantor.guaranteeProperty?.propertyGuaranteeStatus || "",
          address: {
            street: fisicGuarantor.guaranteeProperty?.address?.street || "",
            number: fisicGuarantor.guaranteeProperty?.address?.number || "",
            interior: fisicGuarantor.guaranteeProperty?.address?.interior || "",
            zip: fisicGuarantor.guaranteeProperty?.address?.zip || "",
            state: fisicGuarantor.guaranteeProperty?.address?.state || "",
            province: fisicGuarantor.guaranteeProperty?.address?.province || "",
            neighbor: fisicGuarantor.guaranteeProperty?.address?.neighbor || "",
          },
        },
        documents: [],
      };
    }
    return {
      guaranteeProperty: {
        propertyGuaranteeStatus:
          moralGuarantor.guaranteeProperty?.propertyGuaranteeStatus || "",
        address: {
          street: moralGuarantor.guaranteeProperty?.address?.street || "",
          number: moralGuarantor.guaranteeProperty?.address?.number || "",
          interior: moralGuarantor.guaranteeProperty?.address?.interior || "",
          zip: moralGuarantor.guaranteeProperty?.address?.zip || "",
          state: moralGuarantor.guaranteeProperty?.address?.state || "",
          province: moralGuarantor.guaranteeProperty?.address?.province || "",
          neighbor: moralGuarantor.guaranteeProperty?.address?.neighbor || "",
        },
      },
      documents: [],
      representatives: {
        name: moralGuarantor.representatives?.[0]?.name || "",
        surename: moralGuarantor.representatives?.[0]?.surename || "",
        rfc: moralGuarantor.representatives?.[0]?.rfc || "",
        phone: moralGuarantor.representatives?.[0]?.phone || "",
      },
    };
  };

  const mainForm = useForm<any>({
    defaultValues: getDefaultValues(),
    mode: "all",
  });

  useEffect(() => {
    const subscription = mainForm.watch((formData) => {
      if (isFisicGuarantor) {
        if (formData.guaranteeProperty) {
          setFisicGuaranteeProperty({
            propertyGuaranteeStatus:
              formData.guaranteeProperty.propertyGuaranteeStatus || undefined,
            address: formData.guaranteeProperty.address
              ? {
                  street:
                    formData.guaranteeProperty.address.street || undefined,
                  number:
                    formData.guaranteeProperty.address.number || undefined,
                  interior:
                    formData.guaranteeProperty.address.interior || undefined,
                  zip: formData.guaranteeProperty.address.zip || undefined,
                  state: formData.guaranteeProperty.address.state || undefined,
                  province:
                    formData.guaranteeProperty.address.province || undefined,
                  neighbor:
                    formData.guaranteeProperty.address.neighbor || undefined,
                }
              : undefined,
            propertyType: undefined,
            // Escrituras y copia del predial: los file inputs suben al
            // seleccionarse y guardan su URL en el form; se mapean al inmueble
            // en garantía para enviarlos en el payload y poder validarlos.
            propertyDeed: (formData as any).propertyDeedDocument || undefined,
            predialReceipt:
              (formData as any).propertyTaxCertificate || undefined,
          });
        }
      } else {
        if (formData.guaranteeProperty) {
          setMoralGuaranteeProperty({
            propertyGuaranteeStatus:
              formData.guaranteeProperty.propertyGuaranteeStatus || undefined,
            address: formData.guaranteeProperty.address
              ? {
                  street:
                    formData.guaranteeProperty.address.street || undefined,
                  number:
                    formData.guaranteeProperty.address.number || undefined,
                  interior:
                    formData.guaranteeProperty.address.interior || undefined,
                  zip: formData.guaranteeProperty.address.zip || undefined,
                  state: formData.guaranteeProperty.address.state || undefined,
                  province:
                    formData.guaranteeProperty.address.province || undefined,
                  neighbor:
                    formData.guaranteeProperty.address.neighbor || undefined,
                }
              : undefined,
          });
        }
        if (formData.representatives) {
          setMoralRepresentatives([
            {
              name: formData.representatives.name || undefined,
              surename: formData.representatives.surename || undefined,
              rfc: formData.representatives.rfc || undefined,
              phone: formData.representatives.phone || undefined,
              email: undefined,
              position: undefined,
            },
          ]);
        }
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
  }, [
    mainForm,
    isFisicGuarantor,
    setFisicGuaranteeProperty,
    setMoralGuaranteeProperty,
    setMoralDocuments,
    setMoralRepresentatives,
  ]);

  useEffect(() => {
    mainForm.reset(getDefaultValues());
  }, [guarantorType]);

  if (!guarantorType) {
    return (
      <div className="p-6">
        <AtTypographic level="p" className="text-gray-500">
          Selecciona primero el tipo de garante para continuar.
        </AtTypographic>
      </div>
    );
  }

  const propertyInputs = inputsCreatePropertyGuarantor;
  const documentInputs = [
    ...inputsCreateTitleDocumentsGuarantor,
    ...(isFisicGuarantor
      ? inputsCreateFisicDocumentsGuarantor
      : [
          ...inputsCreateMoralRepresentativeGuarantor,
          ...inputsCreateMoralDocumentsGuarantor,
        ]),
  ];

  return (
    <div className="flex flex-col gap-4 w-full">
      {(
        <div className="flex flex-col gap-2">
          <AtTypographic level="p" color="neutral1">
            Propiedad en garantía
          </AtTypographic>
          {allProperties.length > 0 ? (
            <OrForm
              form={propertySelectForm}
              inputs={[
                {
                  type: "select",
                  name: "propertyId",
                  variant: "bordered",
                  placeholder: "Selecciona una propiedad",
                  options: allProperties,
                },
              ]}
            />
          ) : (
            <AtTypographic level="p" color="neutral4">
              {selectedClientId
                ? "No se encontraron propiedades vinculadas al garante"
                : "Selecciona un garante para ver sus propiedades"}
            </AtTypographic>
          )}
        </div>
      )}

      <div className="[&::-webkit-scrollbar-thumb:hover]:bg-light-blue6 [&::-webkit-scrollbar-thumb]:bg--light-blue2 [&::-webkit-scrollbar-track]:bg-light-neutral8 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar]:w-2.5 max-h-[260px] overflow-y-auto [scrollbar-color:theme(colors.sky.200)_theme(colors.gray.100)] [scrollbar-width:thin]">
        <div className="py-2">
          <OrForm
            inputs={[...propertyInputs, ...documentInputs]}
            form={mainForm}
            onFileSelect={onFileSelect}
          />
        </div>
      </div>
    </div>
  );
};

export default StepBodyGuarantorProperty;
