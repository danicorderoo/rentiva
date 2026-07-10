import { Card, CardBody, CardHeader } from "@heroui/card";
import { Divider } from "@heroui/divider";
import React from "react";

import { useGuarantorStore } from "~/store/GuarantorStore";
import { AtTypographic } from "~/lib/atomic";

const GuarantorSummary: React.FC = () => {
  const { data } = useGuarantorStore();
  const { guarantorType, fisicGuarantor, moralGuarantor } = data;

  if (!guarantorType) {
    return (
      <Card>
        <CardBody>
          <AtTypographic level="p" className="text-gray-500">No hay datos de garante para mostrar</AtTypographic>
        </CardBody>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <AtTypographic level="h3">
          Resumen del Garante -{" "}
          {guarantorType === "FISIC" ? "Persona Física" : "Persona Moral"}
        </AtTypographic>
      </CardHeader>
      <Divider />
      <CardBody className="space-y-4">
        {guarantorType === "FISIC" && (
          <div className="space-y-3">
            <div>
              <AtTypographic level="h4" className="text-gray-700">Datos Básicos</AtTypographic>
              <div className="gap-2 grid grid-cols-2 text-sm">
                <div>
                  <AtTypographic level="span" className="text-gray-500">Nombre:</AtTypographic>{" "}
                  {fisicGuarantor.basicData?.name || "No especificado"}
                </div>
                <div>
                  <AtTypographic level="span" className="text-gray-500">Apellidos:</AtTypographic>{" "}
                  {fisicGuarantor.basicData?.surename || "No especificado"}
                </div>
                <div>
                  <AtTypographic level="span" className="text-gray-500">Email:</AtTypographic>{" "}
                  {fisicGuarantor.basicData?.email || "No especificado"}
                </div>
                <div>
                  <AtTypographic level="span" className="text-gray-500">Teléfono:</AtTypographic>{" "}
                  {fisicGuarantor.basicData?.phone || "No especificado"}
                </div>
                <div>
                  <AtTypographic level="span" className="text-gray-500">RFC:</AtTypographic>{" "}
                  {fisicGuarantor.basicData?.rfc || "No especificado"}
                </div>
              </div>
            </div>

            {fisicGuarantor.workData && (
              <div>
                <AtTypographic level="h4" className="text-gray-700">Datos Laborales</AtTypographic>
                <div className="gap-2 grid grid-cols-2 text-sm">
                  <div>
                    <AtTypographic level="span" className="text-gray-500">Ocupación:</AtTypographic>{" "}
                    {fisicGuarantor.workData.occupation || "No especificado"}
                  </div>
                  <div>
                    <AtTypographic level="span" className="text-gray-500">Puesto:</AtTypographic>{" "}
                    {fisicGuarantor.workData.position || "No especificado"}
                  </div>
                </div>
              </div>
            )}

            {fisicGuarantor.relationshipToApplicant && (
              <div>
                <AtTypographic level="h4" className="text-gray-700">Relación</AtTypographic>
                <AtTypographic level="p">
                  <AtTypographic level="span" className="text-gray-500">
                    Relación con el solicitante:
                  </AtTypographic>{" "}
                  {fisicGuarantor.relationshipToApplicant}
                </AtTypographic>
              </div>
            )}
          </div>
        )}

        {guarantorType === "MORAL" && (
          <div className="space-y-3">
            <div>
              <AtTypographic level="h4" className="text-gray-700">Datos de la Empresa</AtTypographic>
              <div className="gap-2 grid grid-cols-2 text-sm">
                <div>
                  <AtTypographic level="span" className="text-gray-500">Razón Social:</AtTypographic>{" "}
                  {moralGuarantor.basicData?.legalName || "No especificado"}
                </div>
                <div>
                  <AtTypographic level="span" className="text-gray-500">Nombre Comercial:</AtTypographic>{" "}
                  {moralGuarantor.basicData?.commercialName ||
                    "No especificado"}
                </div>
                <div>
                  <AtTypographic level="span" className="text-gray-500">RFC:</AtTypographic>{" "}
                  {moralGuarantor.basicData?.rfc || "No especificado"}
                </div>
                <div>
                  <AtTypographic level="span" className="text-gray-500">Giro:</AtTypographic>{" "}
                  {moralGuarantor.basicData?.giro || "No especificado"}
                </div>
              </div>
            </div>

            {moralGuarantor.primaryContact && (
              <div>
                <AtTypographic level="h4" className="text-gray-700">
                  Contacto Principal
                </AtTypographic>
                <div className="gap-2 grid grid-cols-2 text-sm">
                  <div>
                    <AtTypographic level="span" className="text-gray-500">Nombre:</AtTypographic>{" "}
                    {moralGuarantor.primaryContact.name || "No especificado"}
                  </div>
                  <div>
                    <AtTypographic level="span" className="text-gray-500">Apellidos:</AtTypographic>{" "}
                    {moralGuarantor.primaryContact.surename ||
                      "No especificado"}
                  </div>
                  <div>
                    <AtTypographic level="span" className="text-gray-500">Email:</AtTypographic>{" "}
                    {moralGuarantor.primaryContact.email || "No especificado"}
                  </div>
                  <div>
                    <AtTypographic level="span" className="text-gray-500">Teléfono:</AtTypographic>{" "}
                    {moralGuarantor.primaryContact.phone || "No especificado"}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </CardBody>
    </Card>
  );
};

export default GuarantorSummary;
