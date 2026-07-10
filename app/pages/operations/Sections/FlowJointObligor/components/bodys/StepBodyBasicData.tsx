import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { OrForm } from "~/lib/atomic/organisms";
import { AtTypographic } from "~/lib/atomic";
import {
  enumJointObligorType,
  useJointObligorStore,
} from "~/store/JointObligorStore";
import {
  inputsCreateFisicJointObligor,
  inputsCreateMoralJointObligor,
} from "~/utils/forms/formJointObligor";

interface StepBodyBasicDataProps {
  onClose: () => void;
  onFileSelect?: (key: string, file: File) => Promise<string | void>;
}

const StepBodyBasicData: React.FC<StepBodyBasicDataProps> = ({
  onClose,
  onFileSelect,
}) => {
  const {
    data,
    setFisicBasicData,
    setFisicWorkData,
    setFisicSpouse,
    setFisicOccupants,
    setFisicMaritalStatus,
    setMoralBasicData,
    setMoralPrimaryContact,
    setMoralAddress,
  } = useJointObligorStore();

  const isFisicJointObligor =
    data.jointObligorType === enumJointObligorType.FISIC;

  const getDefaultValues = () => {
    if (isFisicJointObligor) {
      const firstItem = data.fisicJointObligor.obligadoSolidarioData?.[0];
      return {
        basicData: {
          name: firstItem?.basicData?.name || "",
          surename: firstItem?.basicData?.surename || "",
          email: firstItem?.basicData?.email || "",
          nationality: firstItem?.basicData?.nationality || "",
          localPhone: firstItem?.basicData?.localPhone || "",
          phone: firstItem?.basicData?.phone || "",
          rfc: firstItem?.basicData?.rfc || "",
          typeOfId: firstItem?.basicData?.typeOfId || "",
        },
        maritalStatus: firstItem?.maritalStatus || "SINGLE",
        spouse: {
          name: firstItem?.spouse?.name || "",
          surename: firstItem?.spouse?.surename || "",
          email: firstItem?.spouse?.email || "",
          cellPhone: firstItem?.spouse?.cellPhone || "",
          rfc: firstItem?.spouse?.rfc || "",
          workData: {
            occupancy: firstItem?.spouse?.workData?.occupancy || "",
            companyPhone: firstItem?.spouse?.workData?.companyPhone || "",
          },
        },
        workData: {
          companyName: firstItem?.workData?.companyName || "",
          occupation: firstItem?.workData?.occupation || "",
          position: firstItem?.workData?.position || "",
          companyPhone: firstItem?.workData?.companyPhone || "",
          jobSeniority: firstItem?.workData?.jobSeniority || "",
          monthlyIncome: firstItem?.workData?.monthlyIncome || 0,
          antiquity: firstItem?.workData?.antiquity || "",
        },
        numberOfOccupants: firstItem?.numberOfOccupants || 0,
        numberOfAdults: firstItem?.numberOfAdults || 0,
      };
    } else {
      const firstItem = data.moralJointObligor.obligadoSolidarioData?.[0];
      return {
        basicData: {
          commercialName: firstItem?.basicData?.commercialName || "",
          legalName: firstItem?.basicData?.legalName || "",
          rfc: firstItem?.basicData?.rfc || "",
          giro: firstItem?.basicData?.giro || "",
        },
        primaryContact: {
          name: firstItem?.primaryContact?.name || "",
          surename: firstItem?.primaryContact?.surename || "",
          email: firstItem?.primaryContact?.email || "",
          phone: firstItem?.primaryContact?.phone || "",
        },
        address: {
          street: firstItem?.address?.street || "",
          number: firstItem?.address?.number || "",
          interior: firstItem?.address?.interior || "",
          zip: firstItem?.address?.zip || "",
          state: firstItem?.address?.state || "",
          province: firstItem?.address?.province || "",
          neighbor: firstItem?.address?.neighbor || "",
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
      if (isFisicJointObligor) {
        // Actualizar datos básicos físicos
        if (formData.basicData) {
          setFisicBasicData({
            name: formData.basicData.name || "",
            surename: formData.basicData.surename || "",
            email: formData.basicData.email || "",
            nationality: formData.basicData.nationality || "",
            localPhone: formData.basicData.localPhone || "",
            phone: formData.basicData.phone || "",
            rfc: formData.basicData.rfc || "",
            typeOfId: formData.basicData.typeOfId || "",
          });
        }

        // Actualizar estado civil
        if (formData.maritalStatus) {
          setFisicMaritalStatus(formData.maritalStatus);
        }

        // Actualizar datos laborales
        if (formData.workData) {
          setFisicWorkData({
            companyName: formData.workData.companyName || "",
            occupation: formData.workData.occupation || "",
            position: formData.workData.position || "",
            companyPhone: formData.workData.companyPhone || "",
            antiquity: formData.workData.antiquity || "",
            jobSeniority: formData.workData.jobSeniority || "",
            monthlyIncome: Number(formData.workData.monthlyIncome) || 0,
            incomeStatements: formData.workData.incomeStatements || [],
          });
        }

        // Actualizar datos del cónyuge
        if (formData.spouse) {
          setFisicSpouse({
            name: formData.spouse.name || "",
            surename: formData.spouse.surename || "",
            email: formData.spouse.email || "",
            cellPhone: formData.spouse.cellPhone || "",
            rfc: formData.spouse.rfc || "",
            marriageCertificate: formData.spouse.marriageCertificate || "",
            workData: formData.spouse.workData
              ? {
                  occupancy: formData.spouse.workData.occupancy || "",
                  companyPhone: formData.spouse.workData.companyPhone || "",
                }
              : undefined,
          });
        }

        // Actualizar ocupantes
        if (
          formData.numberOfOccupants !== undefined &&
          formData.numberOfAdults !== undefined
        ) {
          setFisicOccupants(
            Number(formData.numberOfOccupants) || 0,
            Number(formData.numberOfAdults) || 0,
          );
        }
      } else {
        // Actualizar datos básicos morales
        if (formData.basicData) {
          setMoralBasicData({
            commercialName: formData.basicData.commercialName || "",
            legalName: formData.basicData.legalName || "",
            rfc: formData.basicData.rfc || "",
            giro: formData.basicData.giro || "",
            constitutionDate: formData.basicData.constitutionDate || "",
          });
        }

        // Actualizar contacto principal
        if (formData.primaryContact) {
          setMoralPrimaryContact({
            name: formData.primaryContact.name || "",
            surename: formData.primaryContact.surename || "",
            email: formData.primaryContact.email || "",
            phone: formData.primaryContact.phone || "",
            position: formData.primaryContact.position || "",
          });
        }

        // Actualizar dirección
        if (formData.address) {
          setMoralAddress({
            street: formData.address.street || "",
            number: formData.address.number || "",
            interior: formData.address.interior || "",
            neighbor: formData.address.neighbor || "",
            zip: formData.address.zip || "",
            city: formData.address.city || "",
            state: formData.address.state || "",
            province: formData.address.province || "",
            territorialDivision: formData.address.territorialDivision || "",
            country: formData.address.country || "México",
          });
        }
      }
    });

    return () => subscription.unsubscribe();
  }, [
    mainForm,
    isFisicJointObligor,
    setFisicBasicData,
    setFisicWorkData,
    setFisicSpouse,
    setFisicOccupants,
    setFisicMaritalStatus,
    setMoralBasicData,
    setMoralPrimaryContact,
    setMoralAddress,
  ]);

  useEffect(() => {
    mainForm.reset(getDefaultValues());
  }, [data.jointObligorType]);

  // Reset form when client data is autocompleted
  useEffect(() => {
    const firstItem = isFisicJointObligor
      ? data.fisicJointObligor.obligadoSolidarioData?.[0]
      : data.moralJointObligor.obligadoSolidarioData?.[0];

    if (firstItem?.clientId) {
      mainForm.reset(getDefaultValues());
    }
  }, [
    isFisicJointObligor
      ? data.fisicJointObligor.obligadoSolidarioData?.[0]?.clientId
      : data.moralJointObligor.obligadoSolidarioData?.[0]?.clientId,
  ]);

  if (!data.jointObligorType) {
    return (
      <div className="py-8 text-center">
        <AtTypographic level="p" className="text-gray-500">
          Selecciona primero el tipo de obligado solidario
        </AtTypographic>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="h-[330px] overflow-y-auto custom-scrollbar">
        <div className="">
          <OrForm
            inputs={
              isFisicJointObligor
                ? inputsCreateFisicJointObligor
                : inputsCreateMoralJointObligor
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
