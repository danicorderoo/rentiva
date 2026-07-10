import { CustomModal } from "./DataProperty";
import { useEffect, useState } from "react";
import { OrForm } from "~/lib/atomic/organisms";
import { useForm } from "react-hook-form";
import ShareModal from "./ShareModal";
import { useTransactionStore } from "~/store/TransactionStore";
import { CreateBasicPropertyVariables } from "~/api/property/types";

const PropertyCreate = ({ inputs }: { inputs: any }) => {
  const { setProperty, data, property } = useTransactionStore();
  const [openModalCompleteData, setOpenModalCompleteData] =
    useState<boolean>(false);
  const [openShere, setOpenShere] = useState<boolean>(false);

  const form = useForm<CreateBasicPropertyVariables>({
    mode: "onTouched",
    defaultValues: {
      data: {
        independentServiceRoom: true,
      },
    },
  });

  // Función recursiva para marcar todos los campos como touched
  const markAllFieldsAsTouched = (obj: any, prefix = "") => {
    for (const key in obj) {
      const fieldPath = prefix ? `${prefix}.${key}` : key;

      if (typeof obj[key] === "object" && obj[key] !== null) {
        if (Array.isArray(obj[key])) {
          // Es un array, procesar cada elemento
          obj[key].forEach((item: any, index: number) => {
            const arrayFieldPath = `${fieldPath}.${index}`;
            markAllFieldsAsTouched(item, arrayFieldPath);
          });
        } else {
          // Es un objeto anidado, continuar recursivamente
          markAllFieldsAsTouched(obj[key], fieldPath);
        }
      } else {
        // Es un campo final, marcarlo como touched usando setValue con shouldTouch
        try {
          const currentValue = form.getValues(fieldPath as any);
          form.setValue(fieldPath as any, currentValue, {
            shouldTouch: true,
            shouldValidate: true,
          });
        } catch (error) {
          // Ignorar errores si el campo no existe
        }
      }
    }
  };

  // Función para validar el formulario y hacer focus al primer error
  const validateAndFocusError = async () => {
    // Lista de todos los campos que necesitan validación
    const allFields = [
      "data.address.street",
      "data.address.externalNumber",
      "data.address.interiorNumber",
      "data.address.postalCode",
      "data.address.district",
      "data.address.state",
      "data.independentServiceRoom",
    ];

    // Marcar explícitamente cada campo como touched
    allFields.forEach((fieldPath) => {
      try {
        const currentValue = form.getValues(fieldPath as any);
        form.setValue(fieldPath as any, currentValue, {
          shouldTouch: true,
          shouldValidate: true,
        });

        // Para campos específicos que pueden tener problemas, forzar el touch
        if (
          fieldPath === "data.address.district" ||
          fieldPath === "data.address.state"
        ) {
          // Forzar el estado touched usando setError y clearErrors si es necesario
          setTimeout(() => {
            form.trigger(fieldPath as any);
          }, 50);
        }
      } catch (error) {
        // Ignorar errores si el campo no existe
      }
    });

    // También usar la función recursiva para campos adicionales
    const formValues = form.getValues();
    markAllFieldsAsTouched(formValues);

    // Ejecutar validación
    const isValid = await form.trigger();

    if (!isValid) {
      // Esperar un poco para que se actualicen los errores
      setTimeout(() => {
        // Buscar el primer campo con error y hacer focus
        for (const fieldPath of allFields) {
          const fieldState = form.getFieldState(fieldPath as any);
          if (fieldState.error) {
            const fieldElement = document.querySelector(
              `[name="${fieldPath}"]`,
            ) as HTMLElement;
            if (fieldElement) {
              fieldElement.focus();
              fieldElement.scrollIntoView({
                behavior: "smooth",
                block: "center",
              });
              break;
            }
          }
        }
      }, 100);
    }

    return isValid;
  };

  const street = form.watch("data.address.street");
  const externalNumber = form.watch("data.address.externalNumber");
  const interiorNumber = form.watch("data.address.interiorNumber");
  const postalCode = form.watch("data.address.postalCode");
  const neighborhood = form.watch("data.address.neighborhood");
  const district = form.watch("data.address.district");
  const territorialUnit = form.watch("data.address.territorialUnit");
  const state = form.watch("data.address.state");

  const area = form.watch("data.area");
  const rooms = form.watch("data.rooms");
  const bathrooms = form.watch("data.bathrooms");

  const gasType = form.watch("data.gasType");
  const independentServiceRoom = form.watch("data.independentServiceRoom");
  const nameDirection = form.watch("nameDirection" as any);
  const serviceProofFile = form.watch("data.serviceProofFile");

  const dependenciesOfSetProperty = [
    street,
    externalNumber,
    interiorNumber,
    postalCode,
    neighborhood,
    district,
    territorialUnit,
    state,
    area,
    rooms,
    bathrooms,
    gasType,
    independentServiceRoom,
    nameDirection,
    serviceProofFile,
  ];

  // Exponer la función de validación al componente padre
  useEffect(() => {
    (window as any).validatePropertyCreateForm = validateAndFocusError;
  }, [form.formState.errors]);

  useEffect(() => {
    const newPropertyData = {
      ...property,
      data: {
        ...property?.data,

        owner: data?.owners?.owner?.ownerId,
        ownerType: data?.owners?.owner?.type as any,
        address: {
          ...property?.data.address,
          street,
          interiorNumber,
          postalCode,
          neighborhood,
          district: district || territorialUnit,
          territorialUnit: territorialUnit || district,
          state,
          externalNumber,
        },
        gasType,
        area,
        bathrooms,
        rooms,
        independentServiceRoom,
        serviceProofFile: "",
      },
    };

    setProperty(newPropertyData);
  }, dependenciesOfSetProperty);

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="[&::-webkit-scrollbar-thumb:hover]:bg-light-blue6 [&::-webkit-scrollbar-thumb]:bg--light-blue2 [&::-webkit-scrollbar-track]:bg-light-neutral8 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar]:w-2.5 max-h-[310px] overflow-y-auto [scrollbar-color:theme(colors.sky.200)_theme(colors.gray.100)] [scrollbar-width:thin]">
        <div className="pr-2">
          <OrForm inputs={inputs} form={form} />
        </div>
      </div>
      <CustomModal
        title="Solicitar al propietario que complete sus datos"
        description="Se le enviará un correo al propietario con el formulario para que complete sus datos personales y del arrendamiento"
        inputLabel="Correo electrónico"
        inputPlaceholder="Ingresa el correo electrónico del propietario"
        cancelButtonText="Cancelar"
        confirmButtonText="Solicitar datos"
        onConfirm={() => {}}
        open={openModalCompleteData}
        onClose={() => setOpenModalCompleteData(false)}
      />
      <ShareModal onClose={() => setOpenShere(false)} open={openShere} />
    </div>
  );
};
export default PropertyCreate;
