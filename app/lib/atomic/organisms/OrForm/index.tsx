import { Divider } from "@heroui/divider";
import { Textarea } from "@heroui/input";
import { parseDate } from "@internationalized/date";
import { useCallback } from "react";
import {
  Controller,
  FieldValues,
  UseFormReturn,
  get,
  useFieldArray,
} from "react-hook-form";
import {
  AtButton,
  AtChip,
  AtDatePicker,
  AtInput,
  AtNumberInput,
  AtSelect,
  AtTypographic,
} from "../../atoms";
import {
  MlCombo,
  MlFilePicker,
  MlLabeled,
  MlLabeledProps,
  MlValidationInput,
} from "../../molecules";
import MlCheckboxGroup from "../../molecules/MlCheckBoxGroup";
import MlRadioGroup from "../../molecules/MlRadioGroup";
import { buildFieldPath, evaluateDefaultValues } from "./utils";
import {
  FieldArrayInput,
  InfoType,
  InputType,
  OrFormInput,
  OrFormProps,
} from "./types";
export * from "./types";

const isInputType = (type: string): type is InputType =>
  Object.values(InputType).includes(type as InputType);

const isInfoType = (type: string): type is InfoType =>
  Object.values(InfoType).includes(type as InfoType);

const isArrayOfInputs = <T extends FieldValues>(
  item: unknown,
): item is OrFormInput<T>[] => {
  return Array.isArray(item);
};

const isFieldArrayInput = <T extends FieldValues>(
  input: OrFormInput<T>,
): input is FieldArrayInput<T> => {
  return input.type === "fieldArray";
};

const OrForm = <T extends FieldValues>(
  props: OrFormProps<T> & { readOnly?: boolean },
) => {
  const renderFieldArray = useCallback(
    (config: FieldArrayInput<T>, form: UseFormReturn<T>) => {
      const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: config.name as any,
      });

      // Validar configuración
      if (
        config.minItems !== undefined &&
        config.maxItems !== undefined &&
        config.minItems > config.maxItems
      ) {
        throw new Error(
          `minItems (${config.minItems}) cannot be greater than maxItems (${config.maxItems})`,
        );
      }

      const canAdd =
        config.maxItems === undefined || fields.length < config.maxItems;
      const canRemove =
        config.minItems === undefined || fields.length > config.minItems;

      const handleAdd = () => {
        if (canAdd && config.defaultValues) {
          const values = evaluateDefaultValues(config.defaultValues);
          append(values as any);
        }
      };

      const handleRemove = (index: number) => {
        if (canRemove) {
          remove(index);
        }
      };

      const renderAddButton = (position: "top" | "bottom") => {
        if (!config.addButton || config.addButton.position !== position) {
          return null;
        }

        return (
          <AtButton
            {...config.addButton}
            onClick={handleAdd}
            isDisabled={!canAdd || config.addButton.isDisabled}
            aria-label={
              config.addButton.text || `Agregar elemento a ${config.name}`
            }
          >
            {config.addButton.text || "Agregar"}
          </AtButton>
        );
      };

      const renderItemTitle = (item: any, index: number) => {
        if (!config.itemTitle) return null;

        const title =
          typeof config.itemTitle === "function"
            ? config.itemTitle(item, index)
            : config.itemTitle;

        return (
          <AtTypographic level="h3" className="mb-2">
            {title}
          </AtTypographic>
        );
      };

      return (
        <div
          className={config.className}
          role="group"
          aria-label={`Lista de ${config.name}`}
        >
          {renderAddButton("top")}

          {fields.map((item, index) => (
            <div
              key={item.id}
              className={config.itemClassName}
              role="article"
              aria-label={`Elemento ${index + 1} de ${fields.length}`}
            >
              {renderItemTitle(item, index)}

              <div className="flex flex-col gap-1">
                {config.fieldTemplate.map((templateInput, templateIndex) => {
                  // Si es un array de inputs (row layout)
                  if (isArrayOfInputs<T>(templateInput as any)) {
                    const inputArray = templateInput as any as OrFormInput<T>[];
                    const emptyLabeled: MlLabeledProps | undefined =
                      inputArray.find((el) => (el as any).labeled !== undefined)
                        ? {
                            label: { title: "\u00A0" },
                            required: false,
                            tooltip: undefined,
                            errorLabel: undefined,
                            error: false,
                          }
                        : undefined;

                    return (
                      <div
                        key={`row-${index}-${templateIndex}`}
                        className="flex flex-row gap-2"
                      >
                        {inputArray.map((input, i) => {
                          const fieldPath = buildFieldPath(
                            config.name,
                            index,
                            input.name as string,
                          );

                          return (
                            <Controller
                              key={`${item.id}-${input.name}-${i}`}
                              name={fieldPath as any}
                              control={form.control}
                              rules={
                                props.readOnly
                                  ? undefined
                                  : (input as any).rules
                              }
                              render={({ field, formState }) => {
                                const error = get(formState.errors, fieldPath);
                                const touched = get(
                                  formState.touchedFields,
                                  fieldPath,
                                );
                                const hasError = !!error && !!touched;

                                return (
                                  <div className="flex-1">
                                    {isInputType(input.type) ? (
                                      <MlLabeled
                                        {...((input as any).labeled ??
                                          emptyLabeled)}
                                        errorLabel={{
                                          title: error?.message ?? "",
                                        }}
                                        error={hasError}
                                        readOnly={props.readOnly}
                                      >
                                        {renderInput(
                                          {
                                            ...input,
                                            readOnly: props.readOnly,
                                            onFileSelect: props.onFileSelect,
                                          },
                                          field,
                                          hasError,
                                          form,
                                        )}
                                      </MlLabeled>
                                    ) : isInfoType(input.type) ? (
                                      renderInfo(input)
                                    ) : null}
                                  </div>
                                );
                              }}
                            />
                          );
                        })}
                      </div>
                    );
                  }

                  // Input individual
                  const input = templateInput as OrFormInput<T>;
                  const fieldPath = buildFieldPath(
                    config.name,
                    index,
                    input.name as string,
                  );

                  return (
                    <Controller
                      key={`${item.id}-${input.name}`}
                      name={fieldPath as any}
                      control={form.control}
                      rules={props.readOnly ? undefined : (input as any).rules}
                      render={({ field, formState }) => {
                        const error = get(formState.errors, fieldPath);
                        const touched = get(formState.touchedFields, fieldPath);
                        const hasError = !!error && !!touched;

                        return (
                          <div className="flex-1">
                            {isInputType(input.type) ? (
                              <MlLabeled
                                {...(input as any).labeled}
                                errorLabel={{
                                  title: error?.message ?? "",
                                }}
                                error={hasError}
                                readOnly={props.readOnly}
                              >
                                {renderInput(
                                  {
                                    ...input,
                                    readOnly: props.readOnly,
                                    onFileSelect: props.onFileSelect,
                                  },
                                  field,
                                  hasError,
                                  form,
                                )}
                              </MlLabeled>
                            ) : isInfoType(input.type) ? (
                              renderInfo(input)
                            ) : null}
                          </div>
                        );
                      }}
                    />
                  );
                })}
              </div>

              {config.removeButton && (
                <AtButton
                  {...config.removeButton}
                  onClick={() => handleRemove(index)}
                  color="fbRed1"
                  variant="light"
                  isDisabled={!canRemove || config.removeButton.isDisabled}
                  className={`mb-4 ${config.removeButton.className || ""}`}
                  aria-label={
                    config.removeButton.text || `Eliminar elemento ${index + 1}`
                  }
                >
                  {config.removeButton.text || "Eliminar"}
                </AtButton>
              )}
            </div>
          ))}

          {renderAddButton("bottom")}
        </div>
      );
    },
    [props.readOnly, props.onFileSelect],
  );
  const renderInput = useCallback(
    (input: any, field: any, hasError?: boolean, form?: UseFormReturn<any>) => {
      const props = { ...input, ...input?.input, form };

      // Si está en modo solo lectura, mostramos el valor en lugar del input
      if (props.readOnly) {
        const value = field.value;
        let displayValue = value;

        // Formateo especial para ciertos tipos
        switch (input.type) {
          case "date":
            displayValue = new Date(value).toLocaleDateString();
            break;
          case "checkbox":
            displayValue = value ? "Sí" : "No";
            break;
          case "radio":
            displayValue = displayValue = value ? "Sí" : "No";
            break;
          case "select":
            displayValue =
              (input as any).options?.find((opt: any) => opt.value === value)
                ?.label || value;
            break;
          case "chip":
            displayValue = (
              <AtChip
                className={
                  props.className ||
                  "bg-light-purple2 rounded-lg font-semibold text-light-neutral9"
                }
              >
                {value || "-"}
              </AtChip>
            );
            break;
          case "divider":
            displayValue = (
              <Divider
                {...props}
                {...field}
                className={props?.info?.className ?? "my-4"}
              />
            );
            break;
          case "file":
            displayValue = (
              <div className="flex flex-col gap-2">
                {props?.info?.title && (
                  <AtTypographic
                    {...props?.info?.title}
                    className="text-light-blue7"
                  />
                )}
                {/* //TODO: acomodar el File */}
                <MlFilePicker
                  {...props}
                  {...field}
                  readonly
                  fileType={props.fileType || "both"}
                  uploadKey={props.uploadKey}
                  onFileSelect={props.onFileSelect}
                />
              </div>
            );
            break;
        }

        return (
          <div className="read-only-value text-light-neutral2 text-xs">
            {displayValue || "-"}
          </div>
        );
      }

      // Renderizado normal si no es readOnly
      switch (input.type) {
        case "text":
          return <AtInput {...props} {...field} isInvalid={hasError} />;
        case "password":
          return (
            <AtInput
              {...props}
              {...field}
              isInvalid={hasError}
              type="password"
            />
          );
        case "textarea":
          return <Textarea {...props} {...field} isInvalid={hasError} />;
        case "select":
          return (
            <AtSelect
              {...props}
              {...field}
              value={field.value}
              isInvalid={hasError}
            />
          );
        case "date":
          return (
            <AtDatePicker
              {...props}
              isInvalid={hasError}
              value={
                field.value && typeof field.value === "string"
                  ? (() => {
                      try {
                        return parseDate(field.value.split("T")[0]);
                      } catch {
                        return null;
                      }
                    })()
                  : field.value ?? null
              }
              onChange={(calendarDate: any) => {
                field.onChange(calendarDate ? calendarDate.toString() : null);
              }}
            />
          );
        case "checkbox":
          return (
            <MlCheckboxGroup orientation="horizontal" {...props} {...field} />
          );
        case "radio":
          return (
            <MlRadioGroup orientation="horizontal" {...props} {...field} />
          );
        case "file":
          return (
            <div className="flex flex-col gap-2">
              {props?.info?.title && (
                <AtTypographic
                  {...props?.info?.title}
                  className="text-light-blue7"
                />
              )}
              {props?.labeled?.subtitle && (
                <AtTypographic
                  level="p"
                  color={props.color}
                  colorSource="text-color"
                  className="font-normal text-light-neutral2 text-xs truncate"
                >
                  {props?.labeled?.subtitle.title}
                </AtTypographic>
              )}
              <MlFilePicker
                {...props}
                {...field}
                fileType={props.fileType || "both"}
                uploadKey={props.uploadKey ?? props.name}
                onFileSelect={async (key: string, file: File) => {
                  const result = await props.onFileSelect?.(key, file);
                  if (result && typeof result === "string") {
                    field.onChange(result);
                  }
                }}
              />
              {field.value && typeof field.value === "string" && (
                <a
                  href={field.value}
                  target="_blank"
                  rel="noreferrer"
                  className="text-light-blue4 text-xs"
                >
                  Ver archivo actual
                </a>
              )}
            </div>
          );
        case "divider":
          return (
            <Divider
              {...props}
              {...field}
              className={props?.info?.className ?? "my-4"}
            />
          );
        case "label":
          return (
            <div className="flex flex-col gap-0 bg-black">
              {props.info.title && (
                <AtTypographic
                  {...props.info.title}
                  className="text-light-blue7"
                />
              )}
              {props.subtitle && (
                <AtTypographic
                  {...props.subtitle.title}
                  className="text-light-blue7"
                />
              )}
            </div>
          );
        case "combo":
          return <MlCombo {...props} {...field} />;
        case "blank":
          return <div className="flex-1" />;
        case "number":
          return (
            <AtNumberInput
              {...props}
              {...field}
              value={
                field.value === 0 || field.value === undefined
                  ? ""
                  : field.value
              }
              onChange={(e) => {
                const value =
                  e.target.value === "" ? undefined : e.target.value;
                field.onChange(value);
              }}
              radius="md"
              variant="bordered"
              labelPlacement="outside"
              color="neutral6"
              hideStepper
              numberType="int"
              isInvalid={hasError}
            />
          );
        case "float":
          return (
            <AtNumberInput
              {...props}
              {...field}
              value={
                field.value === 0 || field.value === undefined
                  ? ""
                  : field.value
              }
              onChange={(e) => {
                const value =
                  e.target.value === "" ? undefined : e.target.value;
                field.onChange(value);
              }}
              radius="md"
              variant="bordered"
              labelPlacement="outside"
              color="neutral6"
              hideStepper
              numberType="float"
              isInvalid={hasError}
            />
          );
        case "chip":
          return (
            <AtChip {...props} {...field} isInvalid={hasError}>
              {field.value || "Sin valor"}
            </AtChip>
          );
        case "validationInput":
          return <MlValidationInput {...props} {...field} />;
        case "component":
          const Component = props.component;

          if (props.readOnly) {
            const value = field.value;
            return (
              <div className="read-only-value text-light-neutral2 text-xs">
                {value || "-"}
              </div>
            );
          }

          return (
            <Component
              {...props.componentProps}
              fieldName={field.name}
              form={form}
              isInvalid={hasError}
            />
          );
      }
    },
    [],
  );

  const renderInfo = useCallback((input: OrFormInput<T>) => {
    switch (input.type) {
      case "label":
        return (
          <AtTypographic {...(input as any).info}>
            {(input as any).children}{" "}
          </AtTypographic>
        );
      // Add more info types as needed
    }
    return null;
  }, []);

  // Sólo nos suscribimos a los cambios del formulario cuando algún campo
  // declara `hidden`, para no re-renderizar formularios que no lo usan.
  const hasConditionalFields = props.inputs.some((inputOrArray) =>
    isArrayOfInputs<T>(inputOrArray)
      ? inputOrArray.some((input) => (input as any).hidden !== undefined)
      : (inputOrArray as any).hidden !== undefined,
  );
  const watchedValues = hasConditionalFields ? props.form.watch() : undefined;

  const isHidden = (input: unknown): boolean => {
    const condition = (input as any)?.hidden;
    if (typeof condition === "function") return !!condition(watchedValues);
    return !!condition;
  };

  return (
    <div>
      <form
        onSubmit={props.form.handleSubmit((data) => props.onSubmit?.(data))}
        className={`${props.className} flex flex-col gap-2 p-1`}
      >
        {props.title && (
          <h2 className="font-bold text-2xl text-center">{props.title}</h2>
        )}

        {props.inputs.map((inputOrArray, index) => {
          if (isArrayOfInputs<T>(inputOrArray)) {
            const visibleInputs = inputOrArray.filter(
              (input) => !isHidden(input),
            );
            if (visibleInputs.length === 0) return null;

            const emptyLabeled: MlLabeledProps | undefined = visibleInputs.find(
              (el) => (el as any).labeled !== undefined,
            )
              ? {
                  label: { title: "\u00A0" },
                  required: false,
                  tooltip: undefined,
                  errorLabel: undefined,
                  error: false,
                }
              : undefined;
            return (
              <div key={`row-${index}`} className="flex flex-row gap-2">
                {visibleInputs.map((input, i) => (
                  <Controller
                    key={input.key ?? `input-${index}-${i}`}
                    name={input.name}
                    control={props.form.control}
                    rules={props.readOnly ? undefined : (input as any).rules}
                    render={({ field, formState }) => {
                      const error = get(formState.errors, input.name);
                      const touched = get(formState.touchedFields, input.name);
                      const hasError = !!error && !!touched;

                      return (
                        <div className="flex-1">
                          {isInputType(input.type) ? (
                            <MlLabeled
                              {...((input as any).labeled ?? emptyLabeled)}
                              errorLabel={{
                                title: error?.message ?? "",
                              }}
                              error={hasError}
                              readOnly={props.readOnly}
                            >
                              {renderInput(
                                {
                                  ...input,
                                  readOnly: props.readOnly,
                                  onFileSelect: props.onFileSelect,
                                },
                                field,
                                hasError,
                                props.form,
                              )}
                            </MlLabeled>
                          ) : isInfoType(input.type) ? (
                            renderInfo(input)
                          ) : null}
                        </div>
                      );
                    }}
                  />
                ))}
              </div>
            );
          }

          const input = inputOrArray as OrFormInput<T>;

          if (isHidden(input)) return null;

          // Manejar field arrays
          if (isFieldArrayInput<T>(input)) {
            return (
              <div key={input.key ?? `fieldArray-${index}`}>
                {renderFieldArray(input, props.form)}
              </div>
            );
          }

          return (
            <Controller
              key={input.key ?? `input-${index}`}
              name={input.name}
              control={props.form.control}
              rules={props.readOnly ? undefined : (input as any).rules} // No validar en modo lectura
              render={({ field, formState }) => {
                const error = (formState.errors as any)[(input as any).name];
                const touched = (formState.touchedFields as any)[
                  (input as any).name
                ];
                const hasError = !props.readOnly && !!error && !!touched;

                return (
                  <div className="flex-1">
                    {isInputType(input.type) ? (
                      <MlLabeled
                        {...(input as any).labeled}
                        errorLabel={{
                          title: error?.message ?? "",
                        }}
                        error={hasError}
                        readOnly={props.readOnly}
                      >
                        {renderInput(
                          {
                            ...input,
                            readOnly: props.readOnly,
                            onFileSelect: props.onFileSelect,
                          },
                          field,
                          hasError,
                          props.form,
                        )}
                      </MlLabeled>
                    ) : isInfoType(input.type) ? (
                      renderInfo(input)
                    ) : null}
                  </div>
                );
              }}
            />
          );
        })}

        {!props.readOnly && ( // Solo mostrar botones si no está en modo lectura
          <div className="flex justify-between">
            {props.buttons?.map((button, index) => (
              <AtButton {...button} key={button.key ?? index} />
            ))}
          </div>
        )}
      </form>
    </div>
  );
};

export default OrForm;
