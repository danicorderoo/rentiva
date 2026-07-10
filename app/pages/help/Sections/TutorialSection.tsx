import React from "react";

import { DATA_TUTORIAL, DATA_TUTORIAL_DOWNLOAD } from "../fakedata";
import { Divider } from "@heroui/divider";
import { AtTypographic } from "~/lib/atomic";
import { CardTutorial, CardTutorialDownload } from "~/components";

const TutorialSection = () => {
  return (
    <div className="flex flex-col gap-4 bg-light-neutral9 p-8 rounded-lg">
      <AtTypographic level="p">
        <AtTypographic level="span">¡Bienvenido!</AtTypographic> Aquí empieza el
        siguiente paso en tu crecimiento profesional. Elegiste aprender y eso ya
        te hace diferente. 🏆
      </AtTypographic>
      <div className="gap-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 p-4">
        {DATA_TUTORIAL.map((tutorial, index) => (
          <CardTutorial
            key={index}
            color={tutorial.color}
            text={tutorial.text}
            title={tutorial.title}
          />
        ))}
      </div>
      <Divider />
      <div className="flex flex-col gap-2">
        <AtTypographic
          color="neutral1"
          level="h1"
        >
          Recursos descargables
        </AtTypographic>
        <AtTypographic level="p" color="neutral1">
          En este espacio encontrarás materiales que apoyarán tu formación y
          mejorarán tu desempeño profesional.
        </AtTypographic>
        <div className="gap-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 p-4">
          {DATA_TUTORIAL_DOWNLOAD.map((tutorial, index) => (
            <CardTutorialDownload
              key={index}
              color={tutorial.color}
              text={tutorial.text}
              title={tutorial.title}
              tag={tutorial.tag}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TutorialSection;
