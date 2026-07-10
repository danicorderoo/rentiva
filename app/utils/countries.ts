import {
  getCountries,
  getCountryCallingCode,
  type CountryCode,
} from "libphonenumber-js";

export interface Country {
  iso2: CountryCode;
  name: string;
  dialCode: string;
}

const regionNames = new Intl.DisplayNames(["es"], { type: "region" });

export const COUNTRIES: Country[] = getCountries()
  .map<Country>((iso2) => ({
    iso2,
    name: regionNames.of(iso2) ?? iso2,
    dialCode: getCountryCallingCode(iso2),
  }))
  .sort((a, b) => a.name.localeCompare(b.name, "es"));

export const DEFAULT_COUNTRY: Country =
  COUNTRIES.find((c) => c.iso2 === "MX") ?? COUNTRIES[0];

export const findCountryByIso = (iso2: string): Country | undefined =>
  COUNTRIES.find((c) => c.iso2.toUpperCase() === iso2.toUpperCase());

export const flagIcon = (iso2: string): string =>
  `circle-flags:${iso2.toLowerCase()}`;

export const normalizeDigits = (value: string): string =>
  (value || "").replace(/\D+/g, "");
