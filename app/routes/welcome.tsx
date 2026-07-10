import { TmEmailCode } from "~/lib/atomic/templates";
import { AtTypographic } from "~/lib/atomic";
import { Button } from "@heroui/button";
const LogoExpand = "/images/logo-rentiva.svg";
import ilustration from "/images/tm-email.svg?url";

export default function Welcome() {
  const fragmentBody = (
    <>
      <AtTypographic level="h2" className="my-10">
        ¡Bienvenido a Rentiva!
      </AtTypographic>
      <div className="flex flex-col gap-5">
        <AtTypographic level="subtitle-1">
          Tu registro fue exitoso
        </AtTypographic>
        <AtTypographic level="text-1" className="my-5 w-[687px]">
          Hola [Nombre del usuario], ¡Te damos la bienvenida a Rentiva! Tu cuenta se
          ha registrado correctamente con los siguientes datos:
        </AtTypographic>
        <div className="flex flex-col gap-2 bg-light-neutral8 p-5 rounded-lg w-[687px]">
          <AtTypographic level="text-1">
            • <b>Nombre:</b> Ana Sofía Fraire Gómez{" "}
          </AtTypographic>
          <AtTypographic level="text-1">
            • <b>Correo electrónico:</b> correo@correo.com
          </AtTypographic>
          <AtTypographic level="text-1">
            • <b>Teléfono:</b> ******1234
          </AtTypographic>
          <AtTypographic level="text-1">
            • <b>Franquicia inmobiliaria:</b> Inmobiliaria Loren Ipsum
          </AtTypographic>
          <AtTypographic level="text-1">
            • <b>Rol asignado:</b> Propietario
          </AtTypographic>
          <AtTypographic level="text-1" className="my-2">
            Si registraste usuarios para colaborar contigo en tu franquicia,
            aquí están sus datos:
          </AtTypographic>
          <AtTypographic level="text-1" className="mt-2">
            Usuario 1:{" "}
          </AtTypographic>
          <AtTypographic level="text-1">
            • <b>Nombre:</b> Juan Pérez{" "}
          </AtTypographic>
          <AtTypographic level="text-1">
            • <b>Correo electrónico:</b> correo@correo.com
          </AtTypographic>
          <AtTypographic level="text-1">
            • <b>Rol asignado:</b> Gerente
          </AtTypographic>
          <AtTypographic level="text-1" className="mt-2">
            Usuario 2:{" "}
          </AtTypographic>
          <AtTypographic level="text-1">
            • <b>Nombre:</b> Juan Pérez{" "}
          </AtTypographic>
          <AtTypographic level="text-1">
            • <b>Correo electrónico:</b> correo@correo.com
          </AtTypographic>
          <AtTypographic level="text-1">
            • <b>Rol asignado:</b> Asesor
          </AtTypographic>
        </div>
        <div className="flex flex-col gap-4 pb-4">
          <AtTypographic level="text-1-semibold">
            Empieza ahora mismo:
          </AtTypographic>
          <AtTypographic level="text-1">
            1. Crea tu primera operación
          </AtTypographic>
          <AtTypographic level="text-1">
            2. Cotiza tu primera póliza jurídica
          </AtTypographic>
          <AtTypographic level="text-1">
            3. Investiga un folio real en el RPP directamente desde Rentiva
          </AtTypographic>
        </div>
      </div>
    </>
  );
  const fragmentButtons = (
    <>
      <div className="flex flex-col gap-7 max-w-[326px]">
        <Button
          variant="solid"
          className="bg-light-blue4 px-3 py-3 rounded-lg min-w-[326px] min-h-[48px]"
        >
          <AtTypographic
            level="button-1"
            color="neutral9"
            colorSource="text-color"
          >
            Ingrese a RG Partners
          </AtTypographic>
        </Button>
        <div className="flex gap-5">
          <Button
            variant="solid"
            className="flex-1 bg-light-neutral1 px-3 py-3 rounded-lg"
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
            className="flex-1 bg-light-neutral1 px-3 py-3 rounded-lg"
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
          <a href="" className="text-light-blue1 hover:underline">
            póngase en contacto con soporte
          </a>
        </AtTypographic>
      </div>
    </>
  );

  return (
    <div className="flex flex-col py-20 h-screen">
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
