import React from "react";
import { Accordion, AccordionItem } from "@heroui/accordion";
import { DATA_HELP_1, DATA_HELP_2 } from "../fakedata";
import { Divider } from "@heroui/divider";
import { Button } from "@heroui/button";
import { AtTypographic } from "~/lib/atomic";

const HelpSection = () => {
  return (
    <div className="flex flex-col gap-4 bg-light-neutral9 p-8 rounded-lg">
      <div className="flex gap-4 bg-light-neutral9 rounded-lg">
        <Accordion variant="splitted" className="shadow-none">
          {DATA_HELP_1.map((data, key) => {
            return (
              <AccordionItem
                key={key}
                className="bg-light-neutral9 shadow-none text-sm"
                aria-label={data.label}
                title={data.label}
              >
                <div className="flex flex-col ml-2">
                  <AtTypographic level="p">{data.text}</AtTypographic>
                </div>
              </AccordionItem>
            );
          })}
        </Accordion>

        <Accordion variant="splitted" className="shadow-none">
          {DATA_HELP_2.map((data, key) => {
            return (
              <AccordionItem
                key={key}
                className="bg-light-neutral9 shadow-none text-sm"
                aria-label={data.label}
                title={data.label}
              >
                <div className="flex flex-col ml-2">
                  <AtTypographic level="p">{data.text}</AtTypographic>
                </div>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
      <Divider className="bg-light-blue7 my-4 text-light-blue7" />
      <div className="flex flex-col justify-center items-center gap-4 rounded-lg">
        <AtTypographic level="h2" color="neutral1">
          ¿Tienes otra pregunta?
        </AtTypographic>
        <Button
          size="lg"
          className="bg-light-blue4 rounded-lg w-fit text-light-neutral9 text-sm"
          onClick={() => {}}
        >
          Contáctanos
        </Button>
      </div>
    </div>
  );
};

export default HelpSection;
