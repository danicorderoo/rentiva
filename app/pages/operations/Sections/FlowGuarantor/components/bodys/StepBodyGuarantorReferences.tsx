import React, { useEffect } from "react";
import { OrForm } from "~/lib/atomic/organisms";
import { AtTypographic } from "~/lib/atomic";
import { useGuarantorStore } from "~/store/GuarantorStore";
import { useForm } from "react-hook-form";
import {
  inputsCreateFisicReferenceGuarantor,
  inputsCreateMoralReferenceGuarantor,
} from "~/utils/forms/formFiador";
import {
  FisicReferencesInput,
  MoralReferencesInput,
} from "~/api/guarantor/types";

const StepBodyGuarantorReferences: React.FC = () => {
  const { data, setFisicReferences, setMoralReferences } = useGuarantorStore();
  const { guarantorType, fisicGuarantor, moralGuarantor } = data;
  const isFisicGuarantor = guarantorType === "FISIC";

  const getDefaultValues = () => {
    if (isFisicGuarantor) {
      const refs = fisicGuarantor.references || [];
      return {
        references: {
          name_1: refs[0]?.name || "",
          phone_1: refs[0]?.phone || "",
          yearsKnown_1: refs[0]?.yearsKnown?.toString() || "",
          relation_1: refs[0]?.relation || "",
          name_2: refs[1]?.name || "",
          phone_2: refs[1]?.phone || "",
          yearsKnown_2: refs[1]?.yearsKnown?.toString() || "",
          relation_2: refs[1]?.relation || "",
          name_3: refs[2]?.name || "",
          phone_3: refs[2]?.phone || "",
          yearsKnown_3: refs[2]?.yearsKnown?.toString() || "",
          relation_3: refs[2]?.relation || "",
        },
      };
    } else {
      const refs = moralGuarantor.references || [];
      return {
        references: {
          name_1: refs[0]?.name || "",
          legalName_1: refs[0]?.legalName || "",
          phone_1: refs[0]?.phone || "",
          yearsKnown_1: refs[0]?.timeOfRelation || "",
          relation_1: refs[0]?.relationshipToApplicant || "",
          name_2: refs[1]?.name || "",
          legalName_2: refs[1]?.legalName || "",
          phone_2: refs[1]?.phone || "",
          yearsKnown_2: refs[1]?.timeOfRelation || "",
          relation_2: refs[1]?.relationshipToApplicant || "",
          name_3: refs[2]?.name || "",
          legalName_3: refs[2]?.legalName || "",
          phone_3: refs[2]?.phone || "",
          yearsKnown_3: refs[2]?.timeOfRelation || "",
          relation_3: refs[2]?.relationshipToApplicant || "",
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
      if (isFisicGuarantor && formData.references) {
        const references: FisicReferencesInput[] = [];

        // Procesar hasta 3 referencias
        for (let i = 1; i <= 3; i++) {
          const name = formData.references[`name_${i}`];
          const phone = formData.references[`phone_${i}`];

          if (name && phone) {
            references.push({
              name,
              phone,
              yearsKnown: formData.references[`yearsKnown_${i}`]
                ? parseInt(formData.references[`yearsKnown_${i}`])
                : 0,
              relation: formData.references[`relation_${i}`] || undefined,
            });
          }
        }

        if (references.length > 0) {
          setFisicReferences(references);
        }
      } else if (!isFisicGuarantor && formData.references) {
        const references: MoralReferencesInput[] = [];

        // Procesar hasta 3 referencias
        for (let i = 1; i <= 3; i++) {
          const name = formData.references[`name_${i}`];
          const phone = formData.references[`phone_${i}`];

          if (name && phone) {
            references.push({
              name,
              legalName: formData.references[`legalName_${i}`] || undefined,
              phone: phone || undefined,
              timeOfRelation:
                formData.references[`yearsKnown_${i}`] || undefined,
              relationshipToApplicant:
                formData.references[`relation_${i}`] || undefined,
            });
          }
        }

        if (references.length > 0) {
          setMoralReferences(references);
        }
      }
    });

    return () => subscription.unsubscribe();
  }, [mainForm, isFisicGuarantor, setFisicReferences, setMoralReferences]);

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

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="[&::-webkit-scrollbar-thumb:hover]:bg-light-blue6 [&::-webkit-scrollbar-thumb]:bg--light-blue2 [&::-webkit-scrollbar-track]:bg-light-neutral8 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar]:w-2.5 max-h-[310px] overflow-y-auto [scrollbar-color:theme(colors.sky.200)_theme(colors.gray.100)] [scrollbar-width:thin]">
        <div className="py-2">
          <OrForm
            inputs={
              isFisicGuarantor
                ? inputsCreateFisicReferenceGuarantor
                : inputsCreateMoralReferenceGuarantor
            }
            form={mainForm}
          />
        </div>
      </div>
    </div>
  );
};

export default StepBodyGuarantorReferences;
