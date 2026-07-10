import {
  BasicPropertyInput,
  Property,
  PropertyAvailability,
  PropertyRolPurpose,
  PropertyTypeEnum,
} from "~/api/property/types";
import { AtChip, AtTypographic } from "~/lib/atomic";
import { AtIcon } from "~/lib/atomic/atoms";
import { Color } from "~/lib/@types";
import { Chip } from "@heroui/chip";

interface CardPropertiesProps {
  property: Property;
}

const CardProperties = ({ property }: CardPropertiesProps) => {
  let icon = "";
  let title = "";
  let type = "";
  const address = `C. ${property.street} ${property.interiorNumber}, ${property.neighborhood}, ${property.postalCode} ${property.district}, ${property.state}`;

  switch (property.rol) {
    case PropertyRolPurpose.ARRENDADO:
      icon = "material-symbols:today-rounded";
      title = "En renta";
      break;
    case PropertyRolPurpose.GARANTIA:
      icon = "material-symbols:editor-choice-rounded";
      title = "En garantía";
      break;
    case PropertyRolPurpose.RPP:
      icon = "material-symbols:cottage-outline-rounded";
      title = "Propiedad RPP";
      break;

    default:
      icon = "material-symbols:today-rounded";
      break;
  }

  switch (property.type) {
    case PropertyTypeEnum.HOUSE:
      type = "Casa";
      break;
    case PropertyTypeEnum.APARTMENT:
      type = "Apartamento";
      break;
    case PropertyTypeEnum.COMMERCIAL:
      type = "Comercial";
      break;
    case PropertyTypeEnum.OTHER:
      type = "Otro";
      break;

    default:
      break;
  }

  const statusConfig: Record<
    Property["availability"],
    { label: string; color: Color; tailwindClass?: string }
  > = {
    DRAFT: {
      label: "Por renovar",
      color: Color.FBRed3,
      tailwindClass: "bg-light-fbRed3",
    },
    ACTIVE: {
      label: "Vigente",
      color: Color.Green2,
      tailwindClass: "bg-light-green2",
    },
    IN_REVIEW: {
      label: "Investigación",
      color: Color.Blue2,
      tailwindClass: "bg-light-blue2",
    },
    INACTIVE: {
      label: "Propietario",
      color: Color.Purple2,
      tailwindClass: "bg-light-purple2",
    },
    [PropertyAvailability.AVAILABLE]: {
      label: "",
      color: Color.Neutral1,
      tailwindClass: undefined,
    },
    [PropertyAvailability.UNAVAILABLE]: {
      label: "",
      color: Color.Neutral1,
      tailwindClass: undefined,
    },
    [PropertyAvailability.RENTED]: {
      label: "",
      color: Color.Neutral1,
      tailwindClass: undefined,
    },
    [PropertyAvailability.SOLD]: {
      label: "",
      color: Color.Neutral1,
      tailwindClass: undefined,
    },
  };

  const config = statusConfig[property?.availability];

  return (
    <div className="flex items-center gap-2 bg-light-neutral8 hover:bg-light-neutral7 rounded-lg w-full transition-colors duration-300 cursor-pointer">
      <div className="flex justify-center items-center w-20 h-20">
        <AtIcon
          library="iconify"
          name={icon}
          color="blue1"
          colorSource="text-color"
          className="w-6 h-6"
        />
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex flex-row items-center gap-4 font-normal text-xs">
          <AtTypographic level="p">{title}</AtTypographic>
          <AtChip variant="solid" radius="sm" color={config.color} size="sm">
            {config.label}
          </AtChip>
        </div>
        <div className="flex flex-row gap-1 font-normal text-xs">
          <AtTypographic level="span" color="blue1">{type}</AtTypographic>
          <AtTypographic level="p" color="neutral4">{address}</AtTypographic>
        </div>
      </div>
    </div>
  );
};

export default CardProperties;
