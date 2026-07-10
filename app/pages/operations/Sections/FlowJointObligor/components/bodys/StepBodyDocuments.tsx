import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { OrForm } from "~/lib/atomic/organisms";
import { AtTypographic } from "~/lib/atomic";
import {
  enumJointObligorType,
  useJointObligorStore,
} from "~/store/JointObligorStore";
import {
  inputsCreateFisicDocumentsJointObligor,
  inputsCreateMoralDocumentsJointObligor,
} from "~/utils/forms/formJointObligor";
import { isForeign } from "~/utils/forms/nationalityVisibility";

const StepBodyDocuments: React.FC<{
  onFileSelect?: (key: string, file: File) => Promise<string | void>;
}> = ({ onFileSelect }) => {
  const { data, setMoralDocuments, setFisicBasicData, setFisicWorkData } =
    useJointObligorStore();

  const isFisicJointObligor =
    data.jointObligorType === enumJointObligorType.FISIC;

  // El documento migratorio solo aplica si el obligado solidario es extranjero.
  const obligorIsForeign = isForeign(
    data.fisicJointObligor.obligadoSolidarioData?.[0]?.basicData?.nationality,
  );
  const fisicDocumentsInputs = obligorIsForeign
    ? inputsCreateFisicDocumentsJointObligor
    : inputsCreateFisicDocumentsJointObligor.filter(
        (input) => (input as { name?: string }).name !== "immigrationDocument",
      );

  const getDefaultValues = () => {
    if (isFisicJointObligor) {
      const firstItem = data.fisicJointObligor.obligadoSolidarioData?.[0];
      const incomeStatements = firstItem?.workData?.incomeStatements || [];

      return {
        readerCredential: firstItem?.basicData?.readerCredential || "",
        proofAddress: firstItem?.basicData?.proofAddress || "",
        immigrationDocument: firstItem?.basicData?.immigrationDocument || "",
        workData: {
          incomeStatements: {
            0: incomeStatements[0]?.url || "",
            1: incomeStatements[1]?.url || "",
            2: incomeStatements[2]?.url || "",
          },
        },
      };
    } else {
      const firstItem = data.moralJointObligor.obligadoSolidarioData?.[0];
      return {
        documents: {
          representativeIdDocument:
            firstItem?.documents?.representativeIdDocument || "",
          articlesOfIncorporation:
            firstItem?.documents?.articlesOfIncorporation || "",
          powerOfAttorney: firstItem?.documents?.powerOfAttorney || "",
          rfcDocument: firstItem?.documents?.rfcDocument || "",
          solvencyProofs: firstItem?.documents?.solvencyProofs || [],
          proofAddress: firstItem?.documents?.proofAddress || "",
          propertyDeedDocument:
            firstItem?.documents?.propertyDeedDocument || "",
          propertyTaxCertificate:
            firstItem?.documents?.propertyTaxCertificate || "",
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
        // Actualizar documentos básicos para físico
        setFisicBasicData({
          readerCredential: formData.readerCredential || "",
          proofAddress: formData.proofAddress || "",
          immigrationDocument: formData.immigrationDocument || "",
        });

        // Actualizar comprobantes de ingresos - construir array desde los campos individuales
        const incomeStatements = [];
        if (formData.workData?.incomeStatements?.[0]) {
          incomeStatements.push({
            title: "Comprobante 1",
            url: formData.workData.incomeStatements[0],
          });
        }
        if (formData.workData?.incomeStatements?.[1]) {
          incomeStatements.push({
            title: "Comprobante 2",
            url: formData.workData.incomeStatements[1],
          });
        }
        if (formData.workData?.incomeStatements?.[2]) {
          incomeStatements.push({
            title: "Comprobante 3",
            url: formData.workData.incomeStatements[2],
          });
        }

        setFisicWorkData({
          incomeStatements: incomeStatements.length > 0 ? incomeStatements : [],
        });
      } else if (formData.documents) {
        setMoralDocuments({
          representativeIdDocument:
            formData.documents.representativeIdDocument || "",
          articlesOfIncorporation:
            formData.documents.articlesOfIncorporation || "",
          powerOfAttorney: formData.documents.powerOfAttorney || "",
          rfcDocument: formData.documents.rfcDocument || "",
          solvencyProofs: formData.documents.solvencyProofs || [],
          proofAddress: formData.documents.proofAddress || "",
          propertyDeedDocument: formData.documents.propertyDeedDocument || "",
          propertyTaxCertificate:
            formData.documents.propertyTaxCertificate || "",
        });
      }
    });

    return () => subscription.unsubscribe();
  }, [
    mainForm,
    isFisicJointObligor,
    setMoralDocuments,
    setFisicBasicData,
    setFisicWorkData,
  ]);

  useEffect(() => {
    mainForm.reset(getDefaultValues());
  }, [data.jointObligorType]);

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
      <div>
        <AtTypographic level="p" color="neutral1">
          Documentos del obligado solidario
        </AtTypographic>
        <AtTypographic level="span" color="neutral4">
          {isFisicJointObligor
            ? "Sube los documentos requeridos para el obligado solidario"
            : "Sube los documentos corporativos requeridos"}
        </AtTypographic>
      </div>

      <div className="[&::-webkit-scrollbar-thumb:hover]:bg-light-blue6 [&::-webkit-scrollbar-thumb]:bg--light-blue2 [&::-webkit-scrollbar-track]:bg-light-neutral8 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar]:w-2.5 max-h-[310px] overflow-y-auto [scrollbar-color:theme(colors.sky.200)_theme(colors.gray.100)] [scrollbar-width:thin]">
        <div className="py-2">
          <OrForm
            inputs={
              isFisicJointObligor
                ? fisicDocumentsInputs
                : inputsCreateMoralDocumentsJointObligor
            }
            form={mainForm}
            onFileSelect={onFileSelect}
          />
        </div>
      </div>
    </div>
  );
};

export default StepBodyDocuments;
