import React from "react";
import { AtTypographic } from "~/lib/atomic";
import { useProspectStore } from "~/store/ProspectStore";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Divider } from "@heroui/divider";

const ProspectSummary: React.FC = () => {
  const { data } = useProspectStore();

  if (!data.prospectType) {
    return (
      <div className="py-8 text-center">
        <AtTypographic level="p" color="neutral4">No hay datos para mostrar</AtTypographic>
      </div>
    );
  }

  const renderFisicSummary = () => {
    const { basicData, workData, numberOfOccupants, numberOfAdults } =
      data.fisicProspect;

    return (
      <div className="space-y-4">
        <Card>
          <CardHeader>
            <AtTypographic level="h3">Datos Básicos</AtTypographic>
          </CardHeader>
          <CardBody className="space-y-2">
            <AtTypographic level="p">
              <strong>Nombre:</strong> {basicData?.name || "No especificado"}
            </AtTypographic>
            <AtTypographic level="p">
              <strong>Apellido:</strong>{" "}
              {basicData?.surename || "No especificado"}
            </AtTypographic>
            <AtTypographic level="p">
              <strong>Email:</strong> {basicData?.email || "No especificado"}
            </AtTypographic>
            <AtTypographic level="p">
              <strong>Teléfono:</strong>{" "}
              {basicData?.cellPhone || "No especificado"}
            </AtTypographic>
            <AtTypographic level="p">
              <strong>RFC:</strong> {basicData?.rfc || "No especificado"}
            </AtTypographic>
            <AtTypographic level="p">
              <strong>Nacionalidad:</strong>{" "}
              {basicData?.nationality || "No especificado"}
            </AtTypographic>
          </CardBody>
        </Card>

        {workData && (
          <Card>
            <CardHeader>
              <AtTypographic level="h3">Datos Laborales</AtTypographic>
            </CardHeader>
            <CardBody className="space-y-2">
              <AtTypographic level="p">
                <strong>Ocupación:</strong>{" "}
                {workData.occupation || "No especificado"}
              </AtTypographic>
              <AtTypographic level="p">
                <strong>Empresa:</strong>{" "}
                {workData.companyName || "No especificado"}
              </AtTypographic>
              <AtTypographic level="p">
                <strong>Puesto:</strong>{" "}
                {workData.position || "No especificado"}
              </AtTypographic>
              <AtTypographic level="p">
                <strong>Ingreso mensual:</strong>{" "}
                {workData.monthlyIncome
                  ? `$${workData.monthlyIncome}`
                  : "No especificado"}
              </AtTypographic>
            </CardBody>
          </Card>
        )}

        <Card>
          <CardHeader>
            <AtTypographic level="h3">Información del Hogar</AtTypographic>
          </CardHeader>
          <CardBody className="space-y-2">
            <AtTypographic level="p">
              <strong>Número de ocupantes:</strong>{" "}
              {numberOfOccupants || "No especificado"}
            </AtTypographic>
            <AtTypographic level="p">
              <strong>Número de adultos:</strong>{" "}
              {numberOfAdults || "No especificado"}
            </AtTypographic>
          </CardBody>
        </Card>
      </div>
    );
  };

  const renderMoralSummary = () => {
    const { basicData, primaryContact, address } = data.moralProspect;

    return (
      <div className="space-y-4">
        <Card>
          <CardHeader>
            <AtTypographic level="h3">Datos de la Empresa</AtTypographic>
          </CardHeader>
          <CardBody className="space-y-2">
            <AtTypographic level="p">
              <strong>Nombre comercial:</strong>{" "}
              {basicData?.name || "No especificado"}
            </AtTypographic>
            <AtTypographic level="p">
              <strong>Razón social:</strong>{" "}
              {basicData?.legalName || "No especificado"}
            </AtTypographic>
            <AtTypographic level="p">
              <strong>Email:</strong> {basicData?.email || "No especificado"}
            </AtTypographic>
            <AtTypographic level="p">
              <strong>Teléfono:</strong> {basicData?.phone || "No especificado"}
            </AtTypographic>
            <AtTypographic level="p">
              <strong>RFC:</strong> {basicData?.rfc || "No especificado"}
            </AtTypographic>
            <AtTypographic level="p">
              <strong>Actividad:</strong>{" "}
              {basicData?.businessActivity || "No especificado"}
            </AtTypographic>
            <AtTypographic level="p">
              <strong>Página web:</strong>{" "}
              {basicData?.webPage || "No especificado"}
            </AtTypographic>
          </CardBody>
        </Card>

        {primaryContact && (
          <Card>
            <CardHeader>
              <AtTypographic level="h3">Contacto Principal</AtTypographic>
            </CardHeader>
            <CardBody className="space-y-2">
              <AtTypographic level="p">
                <strong>Nombre:</strong>{" "}
                {primaryContact.name || "No especificado"}
              </AtTypographic>
              <AtTypographic level="p">
                <strong>Apellido:</strong>{" "}
                {primaryContact.surename || "No especificado"}
              </AtTypographic>
              <AtTypographic level="p">
                <strong>Email:</strong>{" "}
                {primaryContact.email || "No especificado"}
              </AtTypographic>
              <AtTypographic level="p">
                <strong>Teléfono:</strong>{" "}
                {primaryContact.phone || "No especificado"}
              </AtTypographic>
            </CardBody>
          </Card>
        )}

        {address && (
          <Card>
            <CardHeader>
              <AtTypographic level="h3">Dirección</AtTypographic>
            </CardHeader>
            <CardBody className="space-y-2">
              <AtTypographic level="p">
                <strong>Calle:</strong> {address.street || "No especificado"}
              </AtTypographic>
              <AtTypographic level="p">
                <strong>Número:</strong> {address.number || "No especificado"}
              </AtTypographic>
              <AtTypographic level="p">
                <strong>Colonia:</strong>{" "}
                {address.neighbor || "No especificado"}
              </AtTypographic>
              <AtTypographic level="p">
                <strong>Ciudad:</strong> {address.city || "No especificado"}
              </AtTypographic>
              <AtTypographic level="p">
                <strong>Estado:</strong> {address.state || "No especificado"}
              </AtTypographic>
              <AtTypographic level="p">
                <strong>CP:</strong> {address.zip || "No especificado"}
              </AtTypographic>
            </CardBody>
          </Card>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <div>
        <AtTypographic level="p" color="neutral1" className="mb-2">
          Resumen del Prospecto
        </AtTypographic>
        <AtTypographic level="span" color="neutral4">
          Revisa la información antes de continuar
        </AtTypographic>
      </div>

      <Divider />

      <div className="bg-light-blue1 p-3 rounded-lg">
        <AtTypographic level="p" color="blue4">
          Tipo de prospecto:{" "}
          {data.prospectType === "FISIC" ? "Persona Física" : "Persona Moral"}
        </AtTypographic>
      </div>

      {data.prospectType === "FISIC" && renderFisicSummary()}
      {data.prospectType === "MORAL" && renderMoralSummary()}
    </div>
  );
};

export default ProspectSummary;
