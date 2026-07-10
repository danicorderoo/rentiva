import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { OrForm } from "~/lib/atomic/organisms";
import { AtTypographic } from "~/lib/atomic";
import { useGuarantorStore } from "~/store/GuarantorStore";
import {
  inputsCreateFisicGuarantor,
  inputsCreateMoralGuarantor,
} from "~/utils/forms/formFiador";

const StepBodyGuarantorBasicData: React.FC<{
  onFileSelect?: (key: string, file: File) => Promise<string | void>;
  mode?: "create" | "update";
}> = ({ onFileSelect, mode = "create" }) => {
  const {
    data,
    setFisicBasicData,
    setFisicWorkData,
    setFisicSpouse,
    setFisicAddress,
    setFisicRelationshipToApplicant,
    setFisicMaritalStatus,
    setMoralBasicData,
    setMoralPrimaryContact,
    setMoralAddress,
  } = useGuarantorStore();

  const { guarantorType, fisicGuarantor, moralGuarantor } = data;
  const isFisic = guarantorType === "FISIC";
  const formReady = React.useRef(false);

  const getDefaultValues = () => {
    const storeData = useGuarantorStore.getState().data;
    if (isFisic) {
      return {
        name: storeData.fisicGuarantor.basicData?.name || "",
        surename: storeData.fisicGuarantor.basicData?.surename || "",
        email: storeData.fisicGuarantor.basicData?.email || "",
        nationality: storeData.fisicGuarantor.basicData?.nationality || "",
        localPhone: storeData.fisicGuarantor.basicData?.localPhone || "",
        phone: storeData.fisicGuarantor.basicData?.phone || "",
        rfc: storeData.fisicGuarantor.basicData?.rfc || "",
        typeOfId: storeData.fisicGuarantor.basicData?.typeOfId || "",
        relationshipToApplicant:
          storeData.fisicGuarantor.relationshipToApplicant || "",
        cellPhone: storeData.fisicGuarantor.basicData?.cellPhone || "",
        maritalStatus: storeData.fisicGuarantor.maritalStatus || "SINGLE",
        spouse: {
          name: storeData.fisicGuarantor.spouse?.name || "",
          surename: storeData.fisicGuarantor.spouse?.surename || "",
          email: storeData.fisicGuarantor.spouse?.email || "",
          rfc: storeData.fisicGuarantor.spouse?.rfc || "",
          workData: {
            occupancy:
              storeData.fisicGuarantor.spouse?.workData?.occupancy || "",
            companyPhone:
              storeData.fisicGuarantor.spouse?.workData?.companyPhone || "",
          },
        },
        address: {
          street: storeData.fisicGuarantor.address?.street || "",
          number: storeData.fisicGuarantor.address?.number || "",
          interior: storeData.fisicGuarantor.address?.interior || "",
          zip: storeData.fisicGuarantor.address?.zip || "",
          state: storeData.fisicGuarantor.address?.state || "",
          province: storeData.fisicGuarantor.address?.province || "",
          neighbor: storeData.fisicGuarantor.address?.neighbor || "",
        },
        workData: {
          companyName: storeData.fisicGuarantor.workData?.companyName || "",
          occupation: storeData.fisicGuarantor.workData?.occupation || "",
          department: storeData.fisicGuarantor.workData?.department || "",
          position: storeData.fisicGuarantor.workData?.position || "",
          companyPhone: storeData.fisicGuarantor.workData?.companyPhone || "",
          antiquity: storeData.fisicGuarantor.workData?.antiquity || "",
        },
      };
    }
    return {
      basicData: {
        name: storeData.moralGuarantor.basicData?.commercialName || "",
        legalName: storeData.moralGuarantor.basicData?.legalName || "",
        rfc: storeData.moralGuarantor.basicData?.rfc || "",
        businessActivity: storeData.moralGuarantor.basicData?.giro || "",
      },
      data: { email: storeData.moralGuarantor.primaryContact?.email || "" },
      primaryContact: {
        name: storeData.moralGuarantor.primaryContact?.name || "",
        surename: storeData.moralGuarantor.primaryContact?.surename || "",
        email: storeData.moralGuarantor.primaryContact?.email || "",
        phone: storeData.moralGuarantor.primaryContact?.phone || "",
      },
      address: {
        street: storeData.moralGuarantor.address?.street || "",
        number: storeData.moralGuarantor.address?.number || "",
        interior: storeData.moralGuarantor.address?.interior || "",
        zip: storeData.moralGuarantor.address?.zip || "",
        state: storeData.moralGuarantor.address?.state || "",
        province: storeData.moralGuarantor.address?.province || "",
        neighbor: storeData.moralGuarantor.address?.neighbor || "",
      },
    };
  };

  const mainForm = useForm<any>({
    defaultValues: getDefaultValues(),
    mode: "all",
  });

  useEffect(() => {
    const subscription = mainForm.watch((formData) => {
      console.log(
        "[StepBodyGuarantorBasicData watch] formReady:",
        formReady.current,
        "formData:",
        formData,
      );

      if (!formReady.current) return;

      if (isFisic) {
        setFisicBasicData({
          name: formData.name || undefined,
          surename: formData.surename || undefined,
          email: formData.email || undefined,
          nationality: formData.nationality || undefined,
          localPhone: formData.localPhone || undefined,
          phone: formData.phone || undefined,
          cellPhone: formData.cellPhone || undefined,
          rfc: formData.rfc || undefined,
          typeOfId: formData.typeOfId || undefined,
        });

        // Set maritalStatus separately with default value
        if (formData.maritalStatus !== undefined) {
          setFisicMaritalStatus(formData.maritalStatus || "SINGLE");
        }

        if (formData.workData) {
          setFisicWorkData({
            companyName: formData.workData.companyName || undefined,
            occupation: formData.workData.occupation || undefined,
            position: formData.workData.position || undefined,
            companyPhone: formData.workData.companyPhone || undefined,
            department: formData.workData.department || undefined,
            antiquity: formData.workData.antiquity || undefined,
          });
        }
        if (formData.spouse) {
          setFisicSpouse({
            name: formData.spouse.name || undefined,
            surename: formData.spouse.surename || undefined,
            email: formData.spouse.email || undefined,
            rfc: formData.spouse.rfc || undefined,
            workData: formData.spouse.workData
              ? {
                  occupancy: formData.spouse.workData.occupancy || undefined,
                  companyPhone:
                    formData.spouse.workData.companyPhone || undefined,
                }
              : undefined,
          });
        }
        if (formData.address) {
          setFisicAddress({
            street: formData.address.street || undefined,
            number: formData.address.number || undefined,
            interior: formData.address.interior || undefined,
            zip: formData.address.zip || undefined,
            state: formData.address.state || undefined,
            province: formData.address.province || undefined,
            neighbor: formData.address.neighbor || undefined,
          });
        }
        if (formData.relationshipToApplicant) {
          setFisicRelationshipToApplicant(formData.relationshipToApplicant);
        }
      } else {
        setMoralBasicData({
          legalName: formData.basicData?.legalName || undefined,
          commercialName: formData.basicData?.name || undefined,
          rfc: formData.basicData?.rfc || undefined,
          giro: formData.basicData?.businessActivity || undefined,
        });
        setMoralPrimaryContact({
          name: formData.primaryContact?.name || undefined,
          surename: formData.primaryContact?.surename || undefined,
          email:
            formData.primaryContact?.email || formData.data?.email || undefined,
          phone: formData.primaryContact?.phone || undefined,
        });
        if (formData.address) {
          setMoralAddress({
            street: formData.address.street || undefined,
            number: formData.address.number || undefined,
            interior: formData.address.interior || undefined,
            zip: formData.address.zip || undefined,
            state: formData.address.state || undefined,
            province: formData.address.province || undefined,
            neighbor: formData.address.neighbor || undefined,
          });
        }
      }
    });
    return () => subscription.unsubscribe();
  }, [
    mainForm,
    isFisic,
    setFisicBasicData,
    setFisicMaritalStatus,
    setFisicWorkData,
    setFisicSpouse,
    setFisicAddress,
    setFisicRelationshipToApplicant,
    setMoralBasicData,
    setMoralPrimaryContact,
    setMoralAddress,
  ]);

  useEffect(() => {
    console.log(
      "[StepBodyGuarantorBasicData] Resetting form on guarantorType change",
    );
    mainForm.reset(getDefaultValues());
    setTimeout(() => {
      formReady.current = true;
      console.log(
        "[StepBodyGuarantorBasicData] Form ready after guarantorType reset",
      );
    }, 100);
  }, [data.guarantorType]);

  useEffect(() => {
    console.log(
      "[StepBodyGuarantorBasicData] guarantorId changed, resetting form",
      {
        fisicId: data.fisicGuarantor.guarantorId,
        moralId: data.moralGuarantor.idGuarantor,
      },
    );
    if (data.fisicGuarantor.guarantorId || data.moralGuarantor.idGuarantor) {
      formReady.current = false;
      const newValues = getDefaultValues();
      console.log(
        "[StepBodyGuarantorBasicData] Resetting with values:",
        newValues,
      );
      mainForm.reset(newValues);

      setTimeout(() => {
        formReady.current = true;
        console.log(
          "[StepBodyGuarantorBasicData] Form ready after guarantorId reset",
        );
      }, 100);
    }
  }, [data.fisicGuarantor.guarantorId, data.moralGuarantor.idGuarantor]);

  // Reset form when basic data changes (e.g., when completing with client data)
  useEffect(() => {
    const currentValues = mainForm.getValues();
    const newValues = getDefaultValues();

    // Only reset if values actually changed to avoid infinite loops
    const hasChanged = isFisic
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
  }, [data.fisicGuarantor.basicData, data.moralGuarantor.basicData, isFisic]);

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
    <div className="h-[330px] overflow-y-auto custom-scrollbar">
      <div className="">
        <OrForm
          inputs={
            isFisic ? inputsCreateFisicGuarantor : inputsCreateMoralGuarantor
          }
          form={mainForm}
          onFileSelect={onFileSelect}
        />
      </div>
    </div>
  );
};

export default StepBodyGuarantorBasicData;
