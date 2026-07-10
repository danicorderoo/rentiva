import React, { useEffect, useMemo } from "react";
import { OrForm } from "~/lib/atomic/organisms";
import { enumProspectType, useProspectStore } from "~/store/ProspectStore";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { NATIONALITIES } from "~/utils/constants/mexicoData";
import {
  inputsCreateFisicProspectsWorkData,
  inputsCreateFisicProspectsOnlyDocuments,
  inputsCreateMoralProspectsDocuments,
  inputsCreateMoralProspectsRepresentative,
} from "~/utils/forms/formsProspects";
import { AtButton } from "~/lib/atomic";
import { Icon } from "@iconify/react/dist/iconify.js";
import {
  isValidPhoneMX,
  isValidRFC,
  REGEX_PATTERNS,
  VALIDATION_MESSAGES,
} from "~/utils/validation";
import useUploadFile from "~/hooks/useUploadFile";

const StepBodyBasicDocuments: React.FC<{
  onFileSelect?: (key: string, file: File) => Promise<string | void>;
}> = ({ onFileSelect }) => {
  const {
    data,
    setMoralRepresentatives,
    setFisicWorkData,
    setFisicBasicData,
    setMoralDocuments,
  } = useProspectStore();

  const isFisicProspect = data.prospectType === enumProspectType.FISIC;
  const formReady = React.useRef(false);

  const { upload } = useUploadFile();

  // El orden DEBE coincidir con los inputs de archivo en
  // `inputsCreateMoralProspectsDocuments` (formsProspects.ts): identificación,
  // acta, poder, RFC, comprobante de domicilio y los 3 comprobantes de
  // solvencia económica (array, igual que los comprobantes de ingresos del
  // prospecto físico).
  const moralDocKeys = [
    "representativeIdDocument",
    "articlesOfIncorporation",
    "powerOfAttorney",
    "rfcDocument",
    "proofAddress",
    "solvencyProofs.0",
    "solvencyProofs.1",
    "solvencyProofs.2",
  ] as const;

  const handleMoralFileSelect = React.useCallback(
    async (key: string, file: File): Promise<string> => {
      const results = await upload({ [key]: [file] });
      const url = results?.[0]?.url ?? "";
      // Los comprobantes de solvencia se guardan en posiciones fijas del array
      // (solvencyProofs.0/1/2) para no perder el orden ni pisarse entre sí.
      if (key.startsWith("solvencyProofs")) {
        const index = Number(key.split(".")[1] ?? 0);
        const current = [
          ...((useProspectStore.getState().data.moralProspect.documents as any)
            ?.solvencyProofs ?? []),
        ];
        current[index] = url;
        setMoralDocuments({ solvencyProofs: current } as any);
      } else {
        setMoralDocuments({ [key]: url } as any);
      }
      return url;
    },
    [upload, setMoralDocuments],
  );

  const fisicDocInputs = useMemo(
    () => inputsCreateFisicProspectsOnlyDocuments,
    [],
  );

  // Asigna a cada input de archivo su clave real (name/uploadKey) según el
  // orden definido en moralDocKeys. El `onFileSelect` se conecta a nivel del
  // <OrForm> (igual que en el prospecto físico): OrForm es quien invoca
  // onFileSelect y, con la URL devuelta, actualiza el valor del campo.
  const moralDocInputs = useMemo(() => {
    let keyIndex = 0;
    return (inputsCreateMoralProspectsDocuments as any[]).map((input) => {
      if (input.type === "file") {
        const key = moralDocKeys[keyIndex++] ?? "documents";
        return {
          ...input,
          name: key,
          uploadKey: key,
        };
      }
      return input;
    });
  }, []);

  const getDefaultValues = () => {
    const storeData = useProspectStore.getState().data;
    if (isFisicProspect) {
      const incomeStatements =
        storeData.fisicProspect.workData?.incomeStatements || [];
      return {
        workData: {
          occupation: storeData.fisicProspect.workData?.occupation || "",
          position: storeData.fisicProspect.workData?.position || "",
          companyName: storeData.fisicProspect.workData?.companyName || "",
          companyPhone: storeData.fisicProspect.workData?.companyPhone || "",
          jobSeniority: storeData.fisicProspect.workData?.jobSeniority || "",
          antiquity: storeData.fisicProspect.workData?.antiquity || "",
          monthlyIncome: storeData.fisicProspect.workData?.monthlyIncome || "",
          incomeStatements: {
            0: incomeStatements[0]?.url || "",
            1: incomeStatements[1]?.url || "",
            2: incomeStatements[2]?.url || "",
          },
        },
      };
    } else {
      const representatives = storeData.moralProspect.representatives || [];
      const documents = storeData.moralProspect.documents || {};
      return {
        representatives: {
          name: representatives[0]?.name || "",
          surename: representatives[0]?.surename || "",
          nationality: representatives[0]?.nationality || "",
          rfc: representatives[0]?.rfc || "",
          localPhone: representatives[0]?.localPhone || "",
          cellPhone: representatives[0]?.cellPhone || "",
        },
        coRepresentatives: representatives.slice(1).map((rep) => ({
          name: rep.name || "",
          surename: rep.surename || "",
          nationality: rep.nationality || "",
          rfc: rep.rfc || "",
          localPhone: rep.localPhone || "",
          cellPhone: rep.cellPhone || "",
        })),
        // Documentos (la query los devuelve planos; ver loadMoralProspectForEdit)
        representativeIdDocument:
          (documents as any).representativeIdDocument || "",
        articlesOfIncorporation:
          (documents as any).articlesOfIncorporation || "",
        powerOfAttorney: (documents as any).powerOfAttorney || "",
        rfcDocument: (documents as any).rfcDocument || "",
        proofAddress: (documents as any).proofAddress || "",
        solvencyProofs: (documents as any).solvencyProofs || [],
      };
    }
  };

  const mainForm = useForm<any>({
    defaultValues: getDefaultValues(),
    mode: "all",
  });

  const { fields, append, remove } = useFieldArray({
    control: mainForm.control,
    name: "coRepresentatives",
  });

  useEffect(() => {
    const subscription = mainForm.watch((formData) => {
      console.log(
        "[StepBodyBasicDocuments watch] formReady:",
        formReady.current,
        "formData:",
        formData,
      );

      if (!formReady.current) return;

      if (isFisicProspect) {
        // Construir array de incomeStatements desde los 3 campos
        let incomeStatements = undefined;
        const incomeStatementsData = formData.workData?.incomeStatements;

        if (incomeStatementsData) {
          const statements = [];

          // Agregar cada archivo con su título correspondiente
          if (incomeStatementsData[0]) {
            statements.push({ title: "1", url: incomeStatementsData[0] });
          }
          if (incomeStatementsData[1]) {
            statements.push({ title: "2", url: incomeStatementsData[1] });
          }
          if (incomeStatementsData[2]) {
            statements.push({ title: "3", url: incomeStatementsData[2] });
          }

          if (statements.length > 0) {
            incomeStatements = statements;
          }
        }

        setFisicWorkData({
          occupation: formData.workData?.occupation || undefined,
          position: formData.workData?.jobSeniority || undefined,
          companyName: formData.workData?.companyName || undefined,
          companyPhone: formData.workData?.companyPhone || undefined,
          jobSeniority: formData.workData?.jobSeniority || undefined,
          antiquity: formData.workData?.antiquity || undefined,
          monthlyIncome: Number(formData.workData?.monthlyIncome) || undefined,
          incomeStatements,
        });

        // Guardar documentos en basicData (solo los que están en este formulario)
        const documentsToSave: any = {};

        if (formData.readerCredential !== undefined) {
          documentsToSave.readerCredential =
            formData.readerCredential || undefined;
        }

        if (formData.proofAddress !== undefined) {
          documentsToSave.proofAddress = formData.proofAddress || undefined;
        }

        // Solo guardar immigrationDocument si existe en el formulario
        // (no sobrescribir el valor del paso anterior)
        if (formData.immigrationDocument !== undefined) {
          documentsToSave.immigrationDocument =
            formData.immigrationDocument || undefined;
        }

        if (Object.keys(documentsToSave).length > 0) {
          setFisicBasicData(documentsToSave);
        }
      } else {
        const representatives: any[] = [];

        if (formData.representatives?.name) {
          representatives.push({
            name: formData.representatives.name || "",
            surename: formData.representatives.surename || "",
            nationality: formData.representatives.nationality || "",
            rfc: formData.representatives.rfc || "",
            localPhone: formData.representatives.localPhone || "",
            cellPhone: formData.representatives.cellPhone || "",
          });
        }

        if (
          formData.coRepresentatives &&
          Array.isArray(formData.coRepresentatives)
        ) {
          formData.coRepresentatives.forEach((coRep: any) => {
            if (coRep?.name) {
              representatives.push({
                name: coRep.name || "",
                surename: coRep.surename || "",
                nationality: coRep.nationality || "",
                rfc: coRep.rfc || "",
                localPhone: coRep.localPhone || "",
                cellPhone: coRep.cellPhone || "",
              });
            }
          });
        }

        setMoralRepresentatives(representatives);
      }
    });

    return () => subscription.unsubscribe();
  }, [
    mainForm,
    isFisicProspect,
    setMoralRepresentatives,
    setFisicWorkData,
    setFisicBasicData,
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
                ? inputsCreateFisicProspectsWorkData
                : inputsCreateMoralProspectsRepresentative
            }
            form={mainForm}
          />
          {isFisicProspect && (
            <OrForm
              inputs={fisicDocInputs}
              form={mainForm}
              onFileSelect={onFileSelect}
            />
          )}
          {!isFisicProspect && (
            <>
              <FormProvider {...mainForm}>
                <form onSubmit={mainForm.handleSubmit(() => {})}>
                  {fields.map((field, index) => (
                    <div key={field.id} className="mb-4">
                      <OrForm
                        form={mainForm}
                        inputs={[
                          {
                            type: "label",
                            name: "",
                            info: {
                              title: `Representante ${index + 2}`,
                              color: "neutral1",
                              className:
                                "text-sm font-semibold text-light-neutral1",
                            },
                          },
                          [
                            {
                              type: "text",
                              name: `coRepresentatives.${index}.name`,
                              variant: "bordered",
                              placeholder:
                                "Ingresa el nombre del representante",
                              labeled: {
                                label: {
                                  title: "Nombre del representante",
                                  color: "wings",
                                },
                                required: true,
                              },
                              rules: { required: VALIDATION_MESSAGES.REQUIRED },
                            },
                            {
                              type: "text",
                              name: `coRepresentatives.${index}.surename`,
                              variant: "bordered",
                              placeholder:
                                "Ingresa el apellido del representante",
                              labeled: {
                                label: {
                                  title: "Apellido del representante",
                                  color: "wings",
                                },
                                required: true,
                              },
                              rules: { required: VALIDATION_MESSAGES.REQUIRED },
                            },
                          ],
                          [
                            {
                              type: "select",
                              name: `coRepresentatives.${index}.nationality`,
                              variant: "bordered",
                              placeholder: "Elige tu país de origen",
                              labeled: {
                                label: {
                                  title: "Nacionalidad",
                                  color: "wings",
                                },
                                required: true,
                              },
                              options: NATIONALITIES,
                              rules: { required: VALIDATION_MESSAGES.REQUIRED },
                            },
                            {
                              type: "text",
                              name: `coRepresentatives.${index}.rfc`,
                              variant: "bordered",
                              placeholder: "Ingresa el RFC del representante",
                              labeled: {
                                label: { title: "RFC", color: "wings" },
                                required: false,
                              },
                              rules: {
                                validate: {
                                  validRFC: (value: any) =>
                                    !value ||
                                    value.trim() === "" ||
                                    isValidRFC(value) ||
                                    VALIDATION_MESSAGES.INVALID_RFC,
                                },
                              },
                            },
                          ],
                          [
                            {
                              type: "number",
                              name: `coRepresentatives.${index}.localPhone`,
                              variant: "bordered",
                              placeholder:
                                "Ingresa el teléfono del representante",
                              labeled: {
                                label: {
                                  title: "Teléfono local",
                                  color: "wings",
                                },
                                required: false,
                              },
                              rules: {
                                pattern: {
                                  value: REGEX_PATTERNS.PHONE_MX,
                                  message: VALIDATION_MESSAGES.INVALID_PHONE,
                                },
                                validate: {
                                  validPhone: (value: any) =>
                                    isValidPhoneMX(value) ||
                                    VALIDATION_MESSAGES.INVALID_PHONE,
                                },
                              },
                            },
                            {
                              type: "text",
                              name: `coRepresentatives.${index}.cellPhone`,
                              variant: "bordered",
                              placeholder:
                                "Ingresa el celular del representante",
                              labeled: {
                                label: { title: "Celular", color: "wings" },
                                required: true,
                              },
                              rules: {
                                pattern: {
                                  value: REGEX_PATTERNS.PHONE_MX,
                                  message: VALIDATION_MESSAGES.INVALID_PHONE,
                                },
                                validate: {
                                  validPhone: (value: any) =>
                                    isValidPhoneMX(value) ||
                                    VALIDATION_MESSAGES.INVALID_PHONE,
                                },
                              },
                            },
                          ],
                        ]}
                      />
                      <AtButton
                        type="button"
                        size="md"
                        variant="light"
                        onClick={() => remove(index)}
                        className="bg-transparent hover:bg-light-fbRed4 mt-2 rounded-lg text-light-fbRed2 text-sm"
                      >
                        Eliminar representante
                      </AtButton>
                    </div>
                  ))}
                </form>
              </FormProvider>
              <AtButton
                type="button"
                size="md"
                variant="light"
                className="mb-4 rounded-lg text-light-blue4 text-sm"
                onClick={() =>
                  append({
                    name: "",
                    surename: "",
                    rfc: "",
                    localPhone: "",
                    phone: "",
                  })
                }
              >
                <Icon
                  icon="material-symbols:add-circle-outline-rounded"
                  width="24"
                  height="24"
                  className="text-light-blue4"
                />
                Agregar representante legal
              </AtButton>
              <OrForm
                inputs={moralDocInputs}
                form={mainForm}
                onFileSelect={handleMoralFileSelect}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default StepBodyBasicDocuments;
