import { Country } from "~/utils/countries";

export interface MlPhoneInputValue {
  iso2: string;
  dialCode: string;
  national: string;
  e164: string;
}

export interface MlPhoneInputProps {
  value?: MlPhoneInputValue | null;
  onChange?: (value: MlPhoneInputValue) => void;
  onBlur?: () => void;
  name?: string;
  placeholder?: string;
  defaultCountryIso2?: string;
  isInvalid?: boolean;
  isDisabled?: boolean;
  countries?: Country[];
  className?: string;
}
