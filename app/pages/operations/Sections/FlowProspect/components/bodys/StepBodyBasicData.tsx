import React, { useEffect } from "react";
import { OrForm } from "~/lib/atomic/organisms";
import { enumProspectType, useProspectStore } from "~/store/ProspectStore";
import { useForm } from "react-hook-form";
import {
  inputsCreateFisicProspects,
  inputsCreateMoralProspects,
} from "~/utils/forms/formsProspects";

const StepBodyBasicData: React.FC<{
  onFileSelect?: (key: string, file: File) => Promise<string | void>;
}> = ({ onFileSelect }) => {
  const {
    data,
    setFisicBasicData,
    setMoralBasicData,
    setMoralPrimaryContact,
    setMoralAddress,
    setFisicOccupants,
    setFisicKinship,
    setFisicSpouse,
    setFisicMaritalStatus,
  } = useProspectStore();

  const isFisicProspect = data.prospectType === enumProspectType.FISIC;
  const isEditMode = !!(
    data.fisicProspect.idProspect || data.moralProspect.idProspect
  );
  const formReady = React.useRef(false);

  const getDefaultValues = () => {
    const storeData = useProspectStore.getState().data;
    if (isFisicProspect) {
      const defaults = {
        name: storeData.fisicProspect.basicData?.name || "",
        surename: storeData.fisicProspect.basicData?.surename || "",
        email: storeData.fisicProspect.basicData?.email || "",
        rfc: storeData.fisicProspect.basicData?.rfc || "",
        localPhone: storeData.fisicProspect.basicData?.localPhone || "",
        cellPhone: storeData.fisicProspect.basicData?.phone || "",
        maritalStatus: storeData.fisicProspect.maritalStatus || "SINGLE",
        readerCredential:
          storeData.fisicProspect.basicData?.readerCredential || "",
        proofAddress: storeData.fisicProspect.basicData?.proofAddress || "",
        immigrationDocument:
          storeData.fisicProspect.basicData?.immigrationDocument || "",
        typeOfId: storeData.fisicProspect.basicData?.typeOfId || "",
        nationality: storeData.fisicProspect.basicData?.nationality || "",
        occupants: storeData.fisicProspect.numberOfOccupants || 0,
        adults: storeData.fisicProspect.numberOfAdults || 0,
        kinship: storeData.fisicProspect.kinship || "",

        data: {
          nationality: storeData.fisicProspect.basicData?.nationality || "",
          localPhone: storeData.fisicProspect.basicData?.localPhone || "",
          phone: storeData.fisicProspect.basicData?.phone || "",
        },
      };
      console.log("[StepBodyBasicData] getDefaultValues (fisic):", {
        readerCredential: defaults.readerCredential,
        proofAddress: defaults.proofAddress,
        immigrationDocument: defaults.immigrationDocument,
        storeReaderCredential:
          storeData.fisicProspect.basicData?.readerCredential,
        storeProofAddress: storeData.fisicProspect.basicData?.proofAddress,
      });
      return defaults;
    } else {
      return {
        basicData: {
          name: storeData.moralProspect.basicData?.name || "",
          legalName: storeData.moralProspect.basicData?.legalName || "",
          phone: storeData.moralProspect.basicData?.phone || "",
          rfc: storeData.moralProspect.basicData?.rfc || "",
          businessActivity:
            storeData.moralProspect.basicData?.businessActivity || "",
          webPage: storeData.moralProspect.basicData?.webPage || "",
        },
        data: {
          email: storeData.moralProspect.basicData?.email || "",
        },
        primaryContact: {
          name: storeData.moralProspect.primaryContact?.name || "",
          surename: storeData.moralProspect.primaryContact?.surename || "",
          email: storeData.moralProspect.primaryContact?.email || "",
          phone: storeData.moralProspect.primaryContact?.phone || "",
        },
        address: {
          street: storeData.moralProspect.address?.street || "",
          number: storeData.moralProspect.address?.number || "",
          interior: storeData.moralProspect.address?.interior || "",
          zip: storeData.moralProspect.address?.zip || "",
          state: storeData.moralProspect.address?.state || "",
          province: storeData.moralProspect.address?.city || "",
          neighbor: storeData.moralProspect.address?.neighbor || "",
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
      console.log(
        "[StepBodyBasicData watch] formReady:",
        formReady.current,
        "formData:",
        formData,
      );

      if (!formReady.current) return;

      if (isFisicProspect) {
        const basicDataToSave = {
          name: formData.name || null,
          surename: formData.surename || null,
          email: formData.email || null,
          nationality:
            formData.data?.nationality || formData.nationality || null,
          localPhone: formData.data?.localPhone || formData.localPhone || null,
          phone:
            formData.cellPhone ||
            formData.data?.phone ||
            formData.phone ||
            null,
          rfc: formData.rfc || null,
          typeOfId: formData.typeOfId || null,
          readerCredential: formData.readerCredential || null,
          immigrationDocument: formData.immigrationDocument || null,
          proofAddress: formData.proofAddress || null,
        };

        console.log("[StepBodyBasicData] Saving to store:", {
          phone: basicDataToSave.phone,
          localPhone: basicDataToSave.localPhone,
          cellPhone: formData.cellPhone,
          "formData.localPhone": formData.localPhone,
          "formData.name": formData.name,
          "formData.email": formData.email,
          "formData.maritalStatus": formData.maritalStatus,
        });

        setFisicBasicData(basicDataToSave);

        // Set maritalStatus separately with default value
        if (formData.maritalStatus !== undefined) {
          setFisicMaritalStatus(formData.maritalStatus || "SINGLE");
        }

        // Set occupants data
        if (formData.occupants !== undefined && formData.adults !== undefined) {
          setFisicOccupants(
            Number(formData.occupants) || 0,
            Number(formData.adults) || 0,
          );
        }

        // Set kinship
        if (formData.kinship !== undefined) {
          setFisicKinship(formData.kinship);
        }

        // Set spouse data
        if (formData.spouse) {
          setFisicSpouse({
            name: formData.spouse?.name || null,
            surename: formData.spouse?.surename || null,
            email: formData.spouse?.email || null,
            cellPhone: formData.spouse?.cellPhone || null,
            rfc: formData.spouse?.rfc || null,
            marriageCertificate: formData.spouse?.marriageCertificate || null,
            workData: formData.spouse?.workData
              ? {
                  occupancy: formData.spouse.workData.occupancy || undefined,
                  companyPhone:
                    formData.spouse.workData.companyPhone || undefined,
                }
              : undefined,
          });
        }
      } else {
        // Actualizar datos básicos morales
        setMoralBasicData({
          name: formData.basicData?.name || "",
          legalName: formData.basicData?.legalName || "",
          email: formData.data?.email || "",
          phone: formData.basicData?.phone || "",
          rfc: formData.basicData?.rfc || "",
          businessActivity: formData.basicData?.businessActivity || "",
          webPage: formData.basicData?.webPage || "",
        });

        // Actualizar contacto principal
        setMoralPrimaryContact({
          name: formData.primaryContact?.name || "",
          surename: formData.primaryContact?.surename || "",
          email: formData.primaryContact?.email || "",
          phone: formData.primaryContact?.phone || "",
        });

        // Actualizar dirección
        setMoralAddress({
          street: formData.address?.street || "",
          number: formData.address?.number || "",
          interior: formData.address?.interior || "",
          neighbor: formData.address?.neighbor || "",
          zip: formData.address?.zip || "",
          city: formData.address?.province || "",
          state: formData.address?.state || "",
          country: formData.address?.country || "México",
        });
      }
    });

    return () => subscription.unsubscribe();
  }, [
    mainForm,
    isFisicProspect,
    setFisicBasicData,
    setMoralBasicData,
    setMoralPrimaryContact,
    setMoralAddress,
    setFisicOccupants,
    setFisicKinship,
    setFisicSpouse,
    setFisicMaritalStatus,
  ]);

  useEffect(() => {
    console.log("[StepBodyBasicData] Resetting form on prospectType change");
    mainForm.reset(getDefaultValues());
    // Marcar el form como listo después del reset inicial
    setTimeout(() => {
      formReady.current = true;
      console.log("[StepBodyBasicData] Form ready after prospectType reset");
    }, 100); // Aumentar el timeout para dar tiempo a que los campos se rendericen
  }, [data.prospectType]);

  useEffect(() => {
    console.log("[StepBodyBasicData] idProspect changed, resetting form", {
      fisicId: data.fisicProspect.idProspect,
      moralId: data.moralProspect.idProspect,
    });
    if (data.fisicProspect.idProspect || data.moralProspect.idProspect) {
      formReady.current = false;
      const newValues = getDefaultValues();
      console.log("[StepBodyBasicData] Resetting with values:", newValues);
      mainForm.reset(newValues);

      // Forzar actualización de campos de archivo específicamente
      if (isFisicProspect) {
        const fileFields = [
          "readerCredential",
          "proofAddress",
          "immigrationDocument",
        ];
        fileFields.forEach((field) => {
          const value = (newValues as any)[field];
          if (value) {
            console.log(`[StepBodyBasicData] Setting ${field} to:`, value);
            mainForm.setValue(field, value, { shouldDirty: false });
          }
        });
      }

      setTimeout(() => {
        formReady.current = true;
        console.log("[StepBodyBasicData] Form ready after idProspect reset");
      }, 100); // Aumentar el timeout
    }
  }, [data.fisicProspect.idProspect, data.moralProspect.idProspect]);

  // Reset form when basic data changes (e.g., when completing with client data)
  useEffect(() => {
    const currentValues = mainForm.getValues();
    const newValues = getDefaultValues();

    // Only reset if values actually changed to avoid infinite loops
    const hasChanged = isFisicProspect
      ? (currentValues as any).name !== (newValues as any).name ||
        (currentValues as any).email !== (newValues as any).email ||
        (currentValues as any).surename !== (newValues as any).surename
      : (currentValues as any).basicData?.name !==
          (newValues as any).basicData?.name ||
        (currentValues as any).data?.email !== (newValues as any).data?.email;

    if (hasChanged && formReady.current) {
      formReady.current = false;
      mainForm.reset(newValues);
      setTimeout(() => {
        formReady.current = true;
      }, 0);
    }
  }, [
    data.fisicProspect.basicData,
    data.moralProspect.basicData,
    isFisicProspect,
  ]);

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="[&::-webkit-scrollbar-thumb:hover]:bg-light-blue6 [&::-webkit-scrollbar-thumb]:bg--light-blue2 [&::-webkit-scrollbar-track]:bg-light-neutral8 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar]:w-2.5 max-h-[310px] overflow-y-auto [scrollbar-color:theme(colors.sky.200)_theme(colors.gray.100)] [scrollbar-width:thin]">
        <div className="py-2">
          <OrForm
            inputs={
              isFisicProspect
                ? inputsCreateFisicProspects
                : inputsCreateMoralProspects
            }
            form={mainForm}
            onFileSelect={onFileSelect}
          />
        </div>
      </div>
    </div>
  );
};

export default StepBodyBasicData;
