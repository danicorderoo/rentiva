import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { OrForm } from "~/lib/atomic/organisms";
import { AtTypographic } from "~/lib/atomic";
import {
  enumJointObligorType,
  useJointObligorStore,
} from "~/store/JointObligorStore";
import {
  inputsCreateFisicReferenceJointObligor,
  inputsCreateMoralReferenceJointObligor,
} from "~/utils/forms/formJointObligor";

const StepBodyReferences: React.FC = () => {
  const { data, setFisicReferences, setMoralReferences } =
    useJointObligorStore();

  const isFisicJointObligor =
    data.jointObligorType === enumJointObligorType.FISIC;

  const getDefaultValues = () => {
    if (isFisicJointObligor) {
      const firstItem = data.fisicJointObligor.obligadoSolidarioData?.[0];
      const references = firstItem?.references || [];

      return {
        references: {
          name_1: references[0]?.name || "",
          yearsKnown_1: references[0]?.yearsKnown || 0,
          phone_1: references[0]?.phone || "",
          relation_1: references[0]?.relation || "",
          name_2: references[1]?.name || "",
          yearsKnown_2: references[1]?.yearsKnown || 0,
          phone_2: references[1]?.phone || "",
          relation_2: references[1]?.relation || "",
          name_3: references[2]?.name || "",
          yearsKnown_3: references[2]?.yearsKnown || 0,
          phone_3: references[2]?.phone || "",
          relation_3: references[2]?.relation || "",
        },
        lastOwner: {
          name: firstItem?.lastOwner?.name || "",
          phone: firstItem?.lastOwner?.phone || "",
          timeOfRentInActualProperty:
            firstItem?.lastOwner?.timeOfRentInActualProperty || "",
        },
      };
    } else {
      const firstItem = data.moralJointObligor.obligadoSolidarioData?.[0];
      const references = firstItem?.references || [];

      return {
        references: {
          name_1: references[0]?.contactName || "",
          companyName_1: references[0]?.companyName || "",
          phone_1: references[0]?.phone || "",
          email_1: references[0]?.email || "",
          name_2: references[1]?.contactName || "",
          companyName_2: references[1]?.companyName || "",
          phone_2: references[1]?.phone || "",
          email_2: references[1]?.email || "",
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
      if (formData.references) {
        if (isFisicJointObligor) {
          // Construir array de referencias físicas
          const references = [];

          if (formData.references.name_1 && formData.references.phone_1) {
            references.push({
              name: formData.references.name_1,
              yearsKnown: Number(formData.references.yearsKnown_1) || 0,
              phone: formData.references.phone_1,
              relation: formData.references.relation_1 || "",
            });
          }

          if (formData.references.name_2 && formData.references.phone_2) {
            references.push({
              name: formData.references.name_2,
              yearsKnown: Number(formData.references.yearsKnown_2) || 0,
              phone: formData.references.phone_2,
              relation: formData.references.relation_2 || "",
            });
          }

          if (formData.references.name_3 && formData.references.phone_3) {
            references.push({
              name: formData.references.name_3,
              yearsKnown: Number(formData.references.yearsKnown_3) || 0,
              phone: formData.references.phone_3,
              relation: formData.references.relation_3 || "",
            });
          }

          setFisicReferences(references);
        } else {
          // Construir array de referencias morales
          const references = [];

          if (formData.references.name_1) {
            references.push({
              contactName: formData.references.name_1,
              companyName: formData.references.companyName_1 || "",
              phone: formData.references.phone_1 || "",
              email: formData.references.email_1 || "",
              relationship: "Comercial",
            });
          }

          if (formData.references.name_2) {
            references.push({
              contactName: formData.references.name_2,
              companyName: formData.references.companyName_2 || "",
              phone: formData.references.phone_2 || "",
              email: formData.references.email_2 || "",
              relationship: "Comercial",
            });
          }

          setMoralReferences(references);
        }
      }
    });

    return () => subscription.unsubscribe();
  }, [mainForm, isFisicJointObligor, setFisicReferences, setMoralReferences]);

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
          Referencias del obligado solidario
        </AtTypographic>
        <AtTypographic level="span" color="neutral4">
          {isFisicJointObligor
            ? "Proporciona las referencias personales del obligado solidario"
            : "Proporciona las referencias comerciales de la empresa"}
        </AtTypographic>
      </div>

      <div className="[&::-webkit-scrollbar-thumb:hover]:bg-light-blue6 [&::-webkit-scrollbar-thumb]:bg--light-blue2 [&::-webkit-scrollbar-track]:bg-light-neutral8 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar]:w-2.5 max-h-[310px] overflow-y-auto [scrollbar-color:theme(colors.sky.200)_theme(colors.gray.100)] [scrollbar-width:thin]">
        <div className="py-2">
          <OrForm
            inputs={
              isFisicJointObligor
                ? inputsCreateFisicReferenceJointObligor
                : inputsCreateMoralReferenceJointObligor
            }
            form={mainForm}
          />
        </div>
      </div>
    </div>
  );
};

export default StepBodyReferences;
