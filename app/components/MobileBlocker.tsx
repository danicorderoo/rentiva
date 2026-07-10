import { AtIcon, AtTypographic } from "~/lib/atomic/atoms";

const STORES = [
  {
    href: "https://play.google.com/store",
    icon: "simple-icons:googleplay",
    caption: "Disponible en",
    store: "Google Play",
  },
  {
    href: "https://www.apple.com/app-store/",
    icon: "simple-icons:apple",
    caption: "Descárgala en",
    store: "App Store",
  },
] as const;

function MobileBlocker() {
  return (
    <div className="lg:hidden fixed inset-0 z-[9999] flex flex-col justify-center items-center gap-6 bg-light-neutral9 px-8 text-center">
      <img
        src="/images/logo-rentiva.svg"
        alt="Rentiva"
        className="h-10 w-auto"
      />
      <div className="flex justify-center items-center bg-light-blue8 rounded-full w-20 h-20">
        <AtIcon
          library="iconify"
          name="material-symbols:phone-android-outline"
          color="blue4"
          size={40}
        />
      </div>
      <div className="flex flex-col gap-2 max-w-md">
        <AtTypographic level="h3" color="blue1">
          Descarga nuestra app
        </AtTypographic>
        <AtTypographic level="p" color="neutral4">
          Esta versión web está optimizada para computadoras de escritorio.
          Para usar Rentiva desde tu tablet o celular, descarga nuestra app
          móvil.
        </AtTypographic>
      </div>
      <div className="flex sm:flex-row flex-col gap-4">
        {STORES.map(({ href, icon, caption, store }) => (
          <a
            key={store}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 bg-light-neutral1 px-5 py-2.5 rounded-xl min-w-[180px]"
          >
            <AtIcon library="iconify" name={icon} color="neutral9" size={28} />
            <span className="flex flex-col items-start leading-tight">
              <span className="text-light-neutral9 text-xs">{caption}</span>
              <span className="font-semibold text-light-neutral9 text-lg">
                {store}
              </span>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

export default MobileBlocker;
