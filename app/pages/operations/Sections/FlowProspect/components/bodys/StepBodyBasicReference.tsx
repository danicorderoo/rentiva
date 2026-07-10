import React, { useEffect } from "react";
import { OrForm } from "~/lib/atomic/organisms";
import { enumProspectType, useProspectStore } from "~/store/ProspectStore";
import { useForm } from "react-hook-form";
import {
  inputsCreateFisicProspectsReference,
  inputsCreateMoralProspectsReference,
} from "~/utils/forms/formsProspects";

const StepBodyBasicReference: React.FC = () => {
  const { data, setFisicReferences, setFisicLastOwner, setMoralReferences } =
    useProspectStore();

  const isFisicProspect = data.prospectType === enumProspectType.FISIC;
  const formReady = React.useRef(false);

  const getDefaultValues = () => {
    const storeData = useProspectStore.getState().data;
    if (isFisicProspect) {
      const references = storeData.fisicProspect.references || [];
      return {
        references: {
          name_1: references[0]?.name || "",
          phone_1: references[0]?.yearsKnown?.toString() || "",
          yearsKnown_1: references[0]?.phone || "",
          relation_1: references[0]?.relation || "",

          name_2: references[1]?.name || "",
          phone_2: references[1]?.yearsKnown?.toString() || "",
          yearsKnown_2: references[1]?.phone || "",
          relation_2: references[1]?.relation || "",

          name_3: references[2]?.name || "",
          phone_3: references[2]?.yearsKnown?.toString() || "",
          yearsKnown_3: references[2]?.phone || "",
          relation_3: references[2]?.relation || "",
        },
        lastOwner: {
          name: storeData.fisicProspect.lastOwner?.name || "",
          phone: storeData.fisicProspect.lastOwner?.phone || "",
          yearsKnown_3:
            storeData.fisicProspect.lastOwner?.timeOfRentInActualProperty || "",
        },
      };
    } else {
      const references = (storeData.moralProspect.references || []) as any[];
      return {
        references: {
          name_1: references[0]?.name || "",
          legalName_1: references[0]?.legalName || "",
          timeOfRelation_1: references[0]?.timeOfRelation || "",
          phone_1: references[0]?.phone || "",
          relation_1: references[0]?.relationship || "",

          name_2: references[1]?.name || "",
          legalName_2: references[1]?.legalName || "",
          timeOfRelation_2: references[1]?.timeOfRelation || "",
          phone_2: references[1]?.phone || "",
          relation_2: references[1]?.relationship || "",

          name_3: references[2]?.name || "",
          legalName_3: references[2]?.legalName || "",
          timeOfRelation_3: references[2]?.timeOfRelation || "",
          phone_3: references[2]?.phone || "",
          relation_3: references[2]?.relationship || "",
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
      if (!formReady.current) return;
      if (isFisicProspect) {
        // Construir array de referencias físicas
        const references = [];

        // Referencia 1
        if (formData.references?.name_1) {
          references.push({
            name: formData.references.name_1,
            yearsKnown: parseInt(formData.references.phone_1) || 0,
            phone: formData.references.yearsKnown_1 || "",
            relation: formData.references.relation_1 || "",
          });
        }

        // Referencia 2
        if (formData.references?.name_2) {
          references.push({
            name: formData.references.name_2,
            yearsKnown: parseInt(formData.references.phone_2) || 0,
            phone: formData.references.yearsKnown_2 || "",
            relation: formData.references.relation_2 || "",
          });
        }

        // Referencia 3
        if (formData.references?.name_3) {
          references.push({
            name: formData.references.name_3,
            yearsKnown: parseInt(formData.references.phone_3) || 0,
            phone: formData.references.yearsKnown_3 || "",
            relation: formData.references.relation_3 || "",
          });
        }

        setFisicReferences(references);

        // Actualizar último dueño
        if (formData.lastOwner) {
          setFisicLastOwner({
            name: formData.lastOwner.name || null,
            phone: formData.lastOwner.phone || null,
            timeOfRentInActualProperty: formData.lastOwner.yearsKnown_3 || null,
          });
        }
      } else {
        // Construir array de referencias comerciales morales
        const references = [];

        // Referencia 1
        if (formData.references?.name_1) {
          references.push({
            name: formData.references.name_1, // Nombre comercial
            legalName: formData.references.legalName_1 || "", // Razón social
            timeOfRelation: formData.references.timeOfRelation_1 || "",
            phone: formData.references.phone_1 || "",
            relationship: formData.references.relation_1 || "",
          });
        }

        // Referencia 2
        if (formData.references?.name_2) {
          references.push({
            name: formData.references.name_2,
            legalName: formData.references.legalName_2 || "",
            timeOfRelation: formData.references.timeOfRelation_2 || "",
            phone: formData.references.phone_2 || "",
            relationship: formData.references.relation_2 || "",
          });
        }

        // Referencia 3
        if (formData.references?.name_3) {
          references.push({
            name: formData.references.name_3,
            legalName: formData.references.legalName_3 || "",
            timeOfRelation: formData.references.timeOfRelation_3 || "",
            phone: formData.references.phone_3 || "",
            relationship: formData.references.relation_3 || "",
          });
        }

        setMoralReferences(references);
      }
    });

    return () => subscription.unsubscribe();
  }, [
    mainForm,
    isFisicProspect,
    setFisicReferences,
    setFisicLastOwner,
    setMoralReferences,
  ]);

  useEffect(() => {
    mainForm.reset(getDefaultValues());
    setTimeout(() => {
      formReady.current = true;
    }, 0);
  }, [data.prospectType]);

  useEffect(() => {
    if (data.fisicProspect.idProspect || data.moralProspect.idProspect) {
      formReady.current = false;
      mainForm.reset(getDefaultValues());
      setTimeout(() => {
        formReady.current = true;
      }, 0);
    }
  }, [data.fisicProspect.idProspect, data.moralProspect.idProspect]);

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="[&::-webkit-scrollbar-thumb:hover]:bg-light-blue6 [&::-webkit-scrollbar-thumb]:bg--light-blue2 [&::-webkit-scrollbar-track]:bg-light-neutral8 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar]:w-2.5 max-h-[310px] overflow-y-auto [scrollbar-color:theme(colors.sky.200)_theme(colors.gray.100)] [scrollbar-width:thin]">
        <div className="py-2">
          <OrForm
            inputs={
              isFisicProspect
                ? inputsCreateFisicProspectsReference
                : inputsCreateMoralProspectsReference
            }
            form={mainForm}
          />
        </div>
      </div>
    </div>
  );
};

export default StepBodyBasicReference;
