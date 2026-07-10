import { useState, useMemo } from "react";
import { MlCombo } from "~/lib/atomic/molecules";
import type { UseFormReturn } from "react-hook-form";

const NATIONALITIES = [
  "Afgana",
  "Albanesa",
  "Alemana",
  "Andorrana",
  "Angoleña",
  "Antiguana",
  "Árabe Saudita",
  "Argentina",
  "Armenia",
  "Australiana",
  "Austriaca",
  "Azerbaiyana",
  "Bahameña",
  "Bangladesí",
  "Barbadense",
  "Bareiní",
  "Belga",
  "Beliceña",
  "Beninesa",
  "Bielorrusa",
  "Boliviana",
  "Bosnia",
  "Botsuanesa",
  "Brasileña",
  "Bruneana",
  "Búlgara",
  "Burkinesa",
  "Burundesa",
  "Butanesa",
  "Caboverdiana",
  "Camboyana",
  "Camerunesa",
  "Canadiense",
  "Catarí",
  "Chadiana",
  "Chilena",
  "China",
  "Chipriota",
  "Colombiana",
  "Comorense",
  "Congoleña",
  "Costarricense",
  "Croata",
  "Cubana",
  "Danesa",
  "Dominicana",
  "Ecuatoriana",
  "Egipcia",
  "Salvadoreña",
  "Emiratí",
  "Eritrea",
  "Eslovaca",
  "Eslovena",
  "Española",
  "Estadounidense",
  "Estonia",
  "Etíope",
  "Fiyiana",
  "Filipina",
  "Finlandesa",
  "Francesa",
  "Gabonesa",
  "Gambiana",
  "Georgiana",
  "Ghanesa",
  "Granadina",
  "Griega",
  "Guatemalteca",
  "Guineana",
  "Guineana Ecuatorial",
  "Haitiana",
  "Hondureña",
  "Húngara",
  "India",
  "Indonesia",
  "Iraní",
  "Iraquí",
  "Irlandesa",
  "Islandesa",
  "Israelí",
  "Italiana",
  "Jamaicana",
  "Japonesa",
  "Jordana",
  "Kazaja",
  "Keniana",
  "Kirguís",
  "Kiribatiana",
  "Kuwaití",
  "Laosiana",
  "Lesotense",
  "Letona",
  "Libanesa",
  "Liberiana",
  "Libia",
  "Liechtensteiniana",
  "Lituana",
  "Luxemburguesa",
  "Macedonia",
  "Malgache",
  "Malasia",
  "Malauí",
  "Maldiva",
  "Maliense",
  "Maltesa",
  "Marfileña",
  "Marroquí",
  "Mauriciana",
  "Mauritana",
  "Mexicana",
  "Micronesia",
  "Moldava",
  "Monegasca",
  "Mongola",
  "Montenegrina",
  "Mozambiqueña",
  "Namibia",
  "Nepalesa",
  "Nicaragüense",
  "Nigerina",
  "Nigeriana",
  "Noruega",
  "Neozelandesa",
  "Omaní",
  "Pakistaní",
  "Palauana",
  "Palestina",
  "Panameña",
  "Papuana",
  "Paraguaya",
  "Peruana",
  "Polaca",
  "Portuguesa",
  "Ruandesa",
  "Rumana",
  "Rusa",
  "Samoana",
  "Sanmarinense",
  "Santotomense",
  "Senegalesa",
  "Serbia",
  "Seychellense",
  "Sierraleonesa",
  "Singapurense",
  "Siria",
  "Somalí",
  "Ceilanesa",
  "Sudafricana",
  "Sudanesa",
  "Sueca",
  "Suiza",
  "Surinamesa",
  "Suazi",
  "Tailandesa",
  "Tanzana",
  "Tayika",
  "Timorense",
  "Togolesa",
  "Tongana",
  "Trinitense",
  "Tunecina",
  "Turca",
  "Turcomana",
  "Ugandesa",
  "Ucraniana",
  "Uruguaya",
  "Uzbeka",
  "Vanuatense",
  "Venezolana",
  "Vietnamita",
  "Yemení",
  "Yibutiana",
  "Zambiana",
  "Zimbabuense",
].map((name) => ({ id: name.toLowerCase().replace(/\s/g, "_"), name }));

export interface NationalityComboProps {
  fieldName?: string;
  form?: UseFormReturn<any>;
  onChange?: (value: string) => void;
  onNationalityChange?: (value: string) => void;
}

const NationalityCombo = ({
  fieldName,
  form,
  onChange,
  onNationalityChange,
}: NationalityComboProps) => {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<{ id: string; name: string } | null>(
    null,
  );

  const filtered = useMemo(() => {
    if (!query) return NATIONALITIES;
    return NATIONALITIES.filter((n) =>
      n.name.toLowerCase().includes(query.toLowerCase()),
    );
  }, [query]);

  const handleSelect = (item: { id: string; name: string } | null) => {
    setSelected(item);
    setQuery(item?.name ?? "");
    const value = item?.name ?? "";
    if (form && fieldName) {
      form.setValue(fieldName, value, {
        shouldValidate: true,
        shouldDirty: true,
        shouldTouch: true,
      });
    }
    onChange?.(value);
    onNationalityChange?.(value);
  };

  return (
    <MlCombo
      placeholder="Escribe para buscar..."
      selected={selected}
      filteredItems={filtered}
      searchQuery={query}
      setQuery={setQuery}
      setSelected={handleSelect}
      noExistsMenssage="No se encontraron resultados"
    />
  );
};

export default NationalityCombo;
