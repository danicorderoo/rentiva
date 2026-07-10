import { useTransactionStore } from "~/store/TransactionStore";
import { OwnerEntityType as OwnerEntityEnum } from "~/api/transactions/types";
import { MaintenanceFeeIncludedType } from "~/api/transactions/types";
import { isValidPhoneMX, isValidEmail } from "~/utils/validation";

export const useStepValidation = () => {
  const { data, client, property } = useTransactionStore();

  const validateStep0 = () => {
    if (!client) {
      return true;
    }

    const isCompany = data.owner.ownerType === OwnerEntityEnum.COMPANY;

    if (isCompany) {
      const isCashPayment = (client as any).isCashPayment ?? true;

      const name = (client as any).data?.basicData?.name || "";
      const legalName = (client as any).data?.basicData?.legalName || "";
      const email = (client as any).data?.basicData?.email || "";
      const phone = (client as any).data?.basicData?.phone || "";
      const localPhone = (client as any).data?.basicData?.localPhone || "";

      const representativeName =
        (client as any).data?.representatives?.name || "";
      const representativeSurename =
        (client as any).data?.representatives?.surename || "";
      const representativePhone =
        (client as any).data?.representatives?.phone || "";

      const street = (client as any).data?.address?.street || "";
      const number = (client as any).data?.address?.number || "";
      const interior = (client as any).data?.address?.interior || "";
      const territorialUnit =
        (client as any).data?.address?.territorialUnit || "";
      const state = (client as any).data?.address?.state || "";
      const zip = (client as any).data?.address?.zip || "";

      const basicFieldsNotEmpty = [
        name,
        legalName,
        email,
        phone,
        representativeName,
        representativeSurename,
        representativePhone,
        street,
        number,
        interior,
        territorialUnit,
        state,
        zip,
      ].every((field) => String(field).trim().length > 0);

      const emailValid = isValidEmail(email);
      const phoneValid = isValidPhoneMX(phone);
      const representativePhoneValid = isValidPhoneMX(representativePhone);
      const localPhoneValid = localPhone ? isValidPhoneMX(localPhone) : true;
      const zipValid = /^\d{5}$/.test(zip);

      let coRepresentativesValid = true;
      const coRepresentatives = (client as any).coRepresentatives || [];

      if (coRepresentatives.length > 0) {
        coRepresentativesValid = coRepresentatives.every((rep: any) => {
          const repName = rep.name || "";
          const repSurename = rep.surename || "";
          const repPhone = rep.phone || "";

          const repFieldsNotEmpty = [repName, repSurename, repPhone].every(
            (field) => String(field).trim().length > 0
          );

          const repPhoneValid = isValidPhoneMX(repPhone);

          return repFieldsNotEmpty && repPhoneValid;
        });
      }

      const basicFieldsValid =
        basicFieldsNotEmpty &&
        emailValid &&
        phoneValid &&
        representativePhoneValid &&
        localPhoneValid &&
        zipValid &&
        coRepresentativesValid;

      if (!isCashPayment) {
        const accountHolder = (client as any).data?.bank?.accountHolder || "";
        const accountNumber = (client as any).data?.bank?.accountNumber || "";
        const bankName = (client as any).data?.bank?.bankName || "";
        const clabe = (client as any).data?.bank?.CLABE || "";

        const bankFieldsNotEmpty = [
          accountHolder,
          accountNumber,
          bankName,
          clabe,
        ].every((field) => String(field).trim().length > 0);

        const clabeValid =
          clabe.trim().length === 18 && /^\d{18}$/.test(clabe.trim());

        const accountNumberValid = /^\d{10,20}$/.test(
          accountNumber.replace(/\s/g, "")
        );

        return (
          !basicFieldsValid ||
          !bankFieldsNotEmpty ||
          !clabeValid ||
          !accountNumberValid
        );
      }

      return !basicFieldsValid;
    } else {
      // Validación para persona física
      const isCashPayment = client.bank?.isCashPayment ?? true;

      // Campos básicos requeridos con validaciones específicas
      const name = client.name || "";
      const surename = client.surename || "";
      const email = client.email || "";
      const nationality = client.nationality || "";
      const localPhone = client.localPhone || "";
      const phone = client.phone || "";
      const street = client.address?.street || "";
      const number = client.address?.number || "";
      const interior = client.address?.interior || "";
      const territorialUnit = client.address?.territorialUnit || "";
      const state = client.address?.state || "";
      const zip = client.address?.zip || "";

      // Validar campos básicos (no vacíos)
      const basicFieldsNotEmpty = [
        name,
        surename,
        email,
        nationality,
        localPhone,
        phone,
        street,
        number,
        interior,
        territorialUnit,
        state,
        zip,
      ].every((field) => String(field).trim().length > 0);

      // Validar formato de email
      const emailValid = isValidEmail(email);

      // Validar formato de teléfonos usando la misma función que el formulario
      const phoneValid = isValidPhoneMX(phone);
      const localPhoneValid = isValidPhoneMX(localPhone);

      // Validar código postal (5 dígitos)
      const zipValid = /^\d{5}$/.test(zip);

      // Validar campos básicos completos
      const basicFieldsValid =
        basicFieldsNotEmpty &&
        emailValid &&
        phoneValid &&
        localPhoneValid &&
        zipValid;

      // Si no es pago en efectivo, validar también campos bancarios
      if (!isCashPayment) {
        const accountHolder = client.bank?.accountHolder || "";
        const accountNumber = client.bank?.accountNumber || "";
        const bankName = client.bank?.bankName || "";
        const clabe = client.bank?.CLABE || "";

        // Validar que los campos bancarios no estén vacíos
        const bankFieldsNotEmpty = [
          accountHolder,
          accountNumber,
          bankName,
          clabe,
        ].every((field) => String(field).trim().length > 0);

        // Validar CLABE específicamente (debe tener exactamente 18 dígitos)
        const clabeValid =
          clabe.trim().length === 18 && /^\d{18}$/.test(clabe.trim());

        // Validar número de cuenta (entre 10 y 20 dígitos)
        const accountNumberValid = /^\d{10,20}$/.test(
          accountNumber.replace(/\s/g, "")
        );

        // Retorna true (error) si alguna validación falla
        return (
          !basicFieldsValid ||
          !bankFieldsNotEmpty ||
          !clabeValid ||
          !accountNumberValid
        );
      }

      // Si es pago en efectivo, solo validar campos básicos
      return !basicFieldsValid;
    }
  };

  const validateStep1 = () => {
    // Si ya tenemos un ID de propiedad, podemos avanzar directamente
    if (data.property.id) {
      return false; // No hay error, podemos avanzar
    }

    // Si no tenemos property data, necesitamos validar los campos del formulario
    if (!property || !property.data) {
      return true; // Error: no hay datos de propiedad
    }

    // Validar campos requeridos del formulario inputsCreatePropertyTransition
    const propertyData = property;

    // Campos de dirección requeridos
    const street = propertyData.data?.address?.street || "";
    const externalNumber = propertyData.data?.address?.externalNumber || "";
    const interiorNumber = propertyData.data?.address?.interiorNumber || "";
    const postalCode = propertyData.data?.address?.postalCode || "";
    const district = propertyData.data?.address?.district || "";
    const state = propertyData.data?.address?.state || "";

    // Campos de propiedad (algunos opcionales, otros requeridos)
    const area = propertyData.data?.area;
    const rooms = propertyData.data?.rooms;
    const bathrooms = propertyData.data?.bathrooms;
    const gasType = propertyData.data?.gasType || "";
    const independentServiceRoom = propertyData.data?.independentServiceRoom;

    // Validar que todos los campos requeridos estén presentes
    const addressFieldsValid = [
      street,
      externalNumber,
      interiorNumber,
      postalCode,
      district,
      state,
    ].every((field) => String(field).trim().length > 0);

    // Validar campos de propiedad:
    // - area, rooms, bathrooms, gasType son opcionales pero si están presentes deben ser válidos
    // - independentServiceRoom es requerido
    const areaValid = area == null || (area != null && Number(area) > 0);
    const roomsValid = rooms == null || (rooms != null && Number(rooms) > 0);
    const bathroomsValid =
      bathrooms == null || (bathrooms != null && Number(bathrooms) > 0);
    const independentServiceRoomValid =
      typeof independentServiceRoom === "boolean";

    const propertyFieldsValid =
      areaValid && roomsValid && bathroomsValid && independentServiceRoomValid;

    // Validar código postal (5 dígitos)
    const postalCodeValid = /^\d{5}$/.test(postalCode);

    // Retorna true si hay errores (no puede avanzar)
    return !addressFieldsValid || !propertyFieldsValid || !postalCodeValid;
  };

  const validateStep1WithDetails = () => {
    // Si ya tenemos un ID de propiedad, podemos avanzar directamente
    if (data.property.id) {
      return { isValid: true, errors: [], firstErrorField: null };
    }

    // Si no tenemos property data, necesitamos validar los campos del formulario
    if (!property || !property.data) {
      return {
        isValid: false,
        errors: ["No hay datos de propiedad"],
        firstErrorField: null,
      };
    }

    const propertyData = property;
    const errors: string[] = [];
    let firstErrorField: string | null = null;

    // Campos de dirección requeridos
    const street = propertyData.data?.address?.street || "";
    const externalNumber = propertyData.data?.address?.externalNumber || "";
    const interiorNumber = propertyData.data?.address?.interiorNumber || "";
    const postalCode = propertyData.data?.address?.postalCode || "";
    const district = propertyData.data?.address?.district || "";
    const state = propertyData.data?.address?.state || "";

    // Validar campos requeridos de dirección
    if (!street.trim()) {
      errors.push("La calle es requerida");
      if (!firstErrorField) firstErrorField = "data.address.street";
    }
    if (!externalNumber.trim()) {
      errors.push("El número exterior es requerido");
      if (!firstErrorField) firstErrorField = "data.address.externalNumber";
    }
    if (!interiorNumber.trim()) {
      errors.push("El número interior es requerido");
      if (!firstErrorField) firstErrorField = "data.address.interiorNumber";
    }
    if (!postalCode.trim()) {
      errors.push("El código postal es requerido");
      if (!firstErrorField) firstErrorField = "data.address.postalCode";
    } else if (!/^\d{5}$/.test(postalCode)) {
      errors.push("El código postal debe tener 5 dígitos");
      if (!firstErrorField) firstErrorField = "data.address.postalCode";
    }
    if (!district.trim()) {
      errors.push("La demarcación territorial es requerida");
      if (!firstErrorField) firstErrorField = "data.address.district";
    }
    if (!state.trim()) {
      errors.push("El estado es requerido");
      if (!firstErrorField) firstErrorField = "data.address.state";
    }

    // Campos de propiedad opcionales pero con validación si están presentes
    const area = propertyData.data?.area;
    const rooms = propertyData.data?.rooms;
    const bathrooms = propertyData.data?.bathrooms;
    const independentServiceRoom = propertyData.data?.independentServiceRoom;

    if (area != null && Number(area) <= 0) {
      errors.push("La superficie debe ser mayor a 0");
      if (!firstErrorField) firstErrorField = "data.area";
    }
    if (rooms != null && Number(rooms) <= 0) {
      errors.push("El número de habitaciones debe ser mayor a 0");
      if (!firstErrorField) firstErrorField = "data.rooms";
    }
    if (bathrooms != null && Number(bathrooms) <= 0) {
      errors.push("El número de baños debe ser mayor a 0");
      if (!firstErrorField) firstErrorField = "data.bathrooms";
    }
    if (typeof independentServiceRoom !== "boolean") {
      errors.push("Debe seleccionar si tiene cuarto de servicio independiente");
      if (!firstErrorField) firstErrorField = "data.independentServiceRoom";
    }

    return {
      isValid: errors.length === 0,
      errors,
      firstErrorField,
    };
  };

  const validateStep2 = () => {
    // Validar campos requeridos del arrendamiento
    const leaseDetails = data.leaseDetails;

    if (!leaseDetails) {
      return true; // Error: no hay datos de arrendamiento
    }

    // Campos requeridos básicos
    const monthlyRent = leaseDetails.monthlyRent;
    const startDate = leaseDetails.startDate;
    const durationInMonths = leaseDetails.durationInMonths;

    // Validar campos básicos (solo monthlyRent es requerido)
    const basicFieldsValid = monthlyRent != null && monthlyRent > 0;

    if (!basicFieldsValid) {
      return true; // Error en campos básicos
    }

    // Validar depósito en garantía si está requerido
    const securityDeposit = leaseDetails.securityDeposit;
    if (securityDeposit?.required) {
      const amount = securityDeposit.amount;
      if (!amount || amount <= 0) {
        return true; // Error: monto de depósito requerido
      }
    }

    // Validar cláusulas personalizadas
    const customClauses = leaseDetails.customClauses;
    if (!customClauses) {
      return true; // Error: no hay cláusulas personalizadas
    }

    // Si tiene intereses moratorios, debe tener porcentaje mensual
    if (customClauses.lateFees) {
      const monthlyPercentage = customClauses.monthlyPercentage;
      if (!monthlyPercentage || String(monthlyPercentage).trim().length === 0) {
        return true; // Error: porcentaje mensual requerido
      }
    }

    // Si tiene estacionamiento, debe tener número de cajón
    if (customClauses.parking) {
      const parkingSpaceNumber = customClauses.parkingSpaceNumber;
      if (
        !parkingSpaceNumber ||
        String(parkingSpaceNumber).trim().length === 0
      ) {
        return true; // Error: número de cajón requerido
      }
    }

    // Si el mantenimiento está incluido, debe tener monto
    if (
      customClauses.maintenanceFeeIncluded ===
      MaintenanceFeeIncludedType.INCLUDED
    ) {
      const maintenanceAmount = customClauses.maintenanceAmount;
      if (!maintenanceAmount || maintenanceAmount <= 0) {
        return true; // Error: monto de mantenimiento requerido
      }
    }

    return false; // No hay errores
  };

  const validateStep2WithDetails = () => {
    const leaseDetails = data.leaseDetails;
    const errors: string[] = [];
    let firstErrorField: string | null = null;

    if (!leaseDetails) {
      return {
        isValid: false,
        errors: ["No hay datos de arrendamiento"],
        firstErrorField: null,
      };
    }

    // Validar campos básicos requeridos
    const monthlyRent = leaseDetails.monthlyRent;
    const startDate = leaseDetails.startDate;
    const durationInMonths = leaseDetails.durationInMonths;

    if (!monthlyRent || monthlyRent <= 0) {
      errors.push("La renta mensual es requerida y debe ser mayor a 0");
      if (!firstErrorField) firstErrorField = "monthlyRent";
    }

    // startDate y durationInMonths ya no son requeridos
    // Solo validar si están presentes que tengan valores válidos
    if (durationInMonths != null && durationInMonths <= 0) {
      errors.push("La duración del arrendamiento debe ser mayor a 0");
      if (!firstErrorField) firstErrorField = "durationInMonths";
    }

    // Validar depósito en garantía
    const securityDeposit = leaseDetails.securityDeposit;
    if (securityDeposit?.required) {
      const amount = securityDeposit.amount;
      if (!amount || amount <= 0) {
        errors.push("El monto del depósito es requerido cuando está activado");
        if (!firstErrorField) firstErrorField = "securityDeposit.amount";
      }
    }

    // Validar cláusulas personalizadas
    const customClauses = leaseDetails.customClauses;
    if (!customClauses) {
      errors.push("No hay cláusulas personalizadas definidas");
      return { isValid: false, errors, firstErrorField: null };
    }

    // Validar intereses moratorios
    if (customClauses.lateFees) {
      const monthlyPercentage = customClauses.monthlyPercentage;
      if (!monthlyPercentage || String(monthlyPercentage).trim().length === 0) {
        errors.push(
          "El porcentaje mensual es requerido cuando hay intereses moratorios"
        );
        if (!firstErrorField)
          firstErrorField = "customClauses.monthlyPercentage";
      }
    }

    // Validar estacionamiento
    if (customClauses.parking) {
      const parkingSpaceNumber = customClauses.parkingSpaceNumber;
      if (
        !parkingSpaceNumber ||
        String(parkingSpaceNumber).trim().length === 0
      ) {
        errors.push(
          "El número de cajón es requerido cuando hay estacionamiento"
        );
        if (!firstErrorField)
          firstErrorField = "customClauses.parkingSpaceNumber";
      }
    }

    // Validar mantenimiento incluido
    if (
      customClauses.maintenanceFeeIncluded ===
      MaintenanceFeeIncludedType.INCLUDED
    ) {
      const maintenanceAmount = customClauses.maintenanceAmount;
      if (!maintenanceAmount || maintenanceAmount <= 0) {
        errors.push(
          "El monto del mantenimiento es requerido cuando está incluido"
        );
        if (!firstErrorField)
          firstErrorField = "customClauses.maintenanceAmount";
      }
    }

    return {
      isValid: errors.length === 0,
      errors,
      firstErrorField,
    };
  };

  const canAdvanceFromStep0 = !validateStep0();
  const canAdvanceFromStep1 = !validateStep1();
  const canAdvanceFromStep2 = !validateStep2();

  return {
    validateStep0,
    validateStep1,
    validateStep1WithDetails,
    validateStep2,
    validateStep2WithDetails,
    canAdvanceFromStep0,
    canAdvanceFromStep1,
    canAdvanceFromStep2,
  };
};
