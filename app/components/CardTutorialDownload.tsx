import { Image } from "@heroui/image";
import { Card, CardHeader, CardBody } from "@heroui/card";
import { AtIcon, AtTypographic } from "~/lib/atomic/atoms";

export interface CardTutorialDownloadProps {
  text: string;
  title: string;
  tag: string;
  image?: string;
  imageAlt?: string;
  color:
    | "text-light-fbPurple1"
    | "text-light-blue4"
    | "text-light-fbOrage2"
    | "text-light-aqua2";
}

function CardTutorialDownload({
  text,
  tag,
  title,
  color,
  image = "/images/recursos.jpg",
  imageAlt = "Recurso descargable",
}: CardTutorialDownloadProps) {
  return (
    <Card className="relative shadow-none p-4 border border-light-blue7 w-full max-w-[285px]">
      <CardHeader className="relative p-0">
        <Image
          removeWrapper
          alt={imageAlt}
          className="w-full h-28 object-cover"
          src={image}
        />
        <div className="top-3 right-3 z-10 absolute bg-light-blue1 shadow-md p-1 rounded">
          <AtIcon
            library="iconify"
            color="neutral9"
            colorSource="text-color"
            name="material-symbols:download"
            size={17}
          />
        </div>
      </CardHeader>
      <CardBody className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <AtTypographic
              level="text-1-semibold"
              className={`${color} block mb-1`}
            >
              {tag}
            </AtTypographic>
            <AtTypographic level="h5" color="neutral1" className="leading-snug">
              {title}
            </AtTypographic>
          </div>
        </div>
        <AtTypographic level="text-1" color="neutral4">
          {text}
        </AtTypographic>
      </CardBody>
    </Card>
  );
}

export default CardTutorialDownload;
