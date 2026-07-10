import { TmEmailCode } from "~/lib/atomic/templates";
const LogoExpand = "/images/logo-rentiva.svg";
import ilustration from "public/images/tm-email.svg";
import { AtTypographic } from "~/lib/atomic";
import { Button } from "@heroui/button";

export default function Code() {
  const fragmentBody = (
    <>
      <AtTypographic level="h2" className="my-10">
        Código de verificación
      </AtTypographic>
      <div className="flex flex-col gap-5">
        <AtTypographic level="subtitle-1">
          ¡Hola, [Nombre y apellido]!
        </AtTypographic>
        <AtTypographic level="text-1" className="w-[687px] my-5">
          Para continuar con el proceso de verificación de identidad, use el
          siguiente código en nuestra plataforma. Por favor, complete la
          verificación en un tiempo inferior a 10 minutos.
        </AtTypographic>
        <div className="rounded-lg bg-light-neutral8 p-5 w-fit">
          <AtTypographic level="h1">[code]</AtTypographic>
        </div>
        <AtTypographic level="text-1" className="w-[687px] my-5">
          Ingrese por la plataforma web o accede a través de nuestra aplicación
          de teléfono utilizando el correo asociado al momento de realizar el
          registro.
        </AtTypographic>
      </div>
    </>
  );
  const fragmentButtons = (
    <>
      <div className="max-w-[326px] flex flex-col gap-7">
        <Button
          variant="solid"
          className="bg-light-blue4 px-3 py-3 rounded-lg min-w-[326px] min-h-[48px]"
        >
          <AtTypographic
            level="button-1"
            color="neutral9"
            colorSource="text-color"
          >
            Ingrese a Rentiva
          </AtTypographic>
        </Button>
        <div className="flex gap-5 ">
          <Button
            variant="solid"
            className="bg-light-neutral1 px-3 py-3 rounded-lg flex-1"
          >
            <AtTypographic
              level="button-1"
              color="neutral9"
              colorSource="text-color"
            >
              App Store
            </AtTypographic>
          </Button>
          <Button
            variant="solid"
            className="bg-light-neutral1 px-3 py-3 rounded-lg flex-1"
          >
            <AtTypographic
              level="button-1"
              color="neutral9"
              colorSource="text-color"
            >
              Play Store
            </AtTypographic>
          </Button>
        </div>
      </div>
    </>
  );
  const fragmentFooter = (
    <>
      <div className="flex flex-col gap-5 my-10">
        <AtTypographic level="text-1">
          Gracias por confiar en nosotros.
        </AtTypographic>
        <AtTypographic level="text-1">El equipo de Rentiva.</AtTypographic>
        <AtTypographic level="text-1">
          Ante cualquier duda{" "}
          <a href="" className="text-light-blue1 hover:underline ">
            póngase en contacto con soporte
          </a>
        </AtTypographic>
      </div>
    </>
  );

  return (
    <div className="flex flex-col h-screen py-20">
      <TmEmailCode
        logo={LogoExpand}
        fragmentBody={fragmentBody}
        fragmentButtons={fragmentButtons}
        fragmentFooter={fragmentFooter}
        illustration={ilustration}
      />
    </div>
  );
}
