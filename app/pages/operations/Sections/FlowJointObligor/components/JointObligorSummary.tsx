import React from "react";
import { AtTypographic } from "~/lib/atomic";
import {
  useJointObligorStore,
  enumJointObligorType,
} from "~/store/JointObligorStore";

const JointObligorSummary: React.FC = () => {
  const { data, getFisicJointObligorData, getMoralJointObligorData } =
    useJointObligorStore();

  if (!data.jointObligorType) {
    return (
      <div className="bg-gray-50 p-4 rounded-lg">
        <AtTypographic level="p" className="text-gray-500">
          No hay datos del obligado solidario para mostrar
        </AtTypographic>
      </div>
    );
  }

  const renderFisicSummary = () => {
    const fisicData = getFisicJointObligorData();
    const firstItem = fisicData.obligadoSolidarioData?.[0];

    if (!firstItem) return null;

    return (
      <div className="space-y-4">
        <AtTypographic level="h3" className="text-gray-900">
          Obligado Solidario - Persona Física
        </AtTypographic>

        <div className="gap-4 grid grid-cols-1 md:grid-cols-2">
          <div>
            <AtTypographic level="h4" className="mb-2 text-gray-700">Datos Personales</AtTypographic>
            <div className="space-y-1 text-sm">
              <AtTypographic level="p">
                <AtTypographic level="span">Nombre:</AtTypographic>{" "}
                {firstItem.basicData?.name} {firstItem.basicData?.surename}
              </AtTypographic>
              <AtTypographic level="p">
                <AtTypographic level="span">Email:</AtTypographic>{" "}
                {firstItem.basicData?.email}
              </AtTypographic>
              <AtTypographic level="p">
                <AtTypographic level="span">Teléfono:</AtTypographic>{" "}
                {firstItem.basicData?.phone}
              </AtTypographic>
              <AtTypographic level="p">
                <AtTypographic level="span">Nacionalidad:</AtTypographic>{" "}
                {firstItem.basicData?.nationality}
              </AtTypographic>
              <AtTypographic level="p">
                <AtTypographic level="span">RFC:</AtTypographic>{" "}
                {firstItem.basicData?.rfc || "No proporcionado"}
              </AtTypographic>
            </div>
          </div>

          {firstItem.workData && (
            <div>
              <AtTypographic level="h4" className="mb-2 text-gray-700">
                Datos Laborales
              </AtTypographic>
              <div className="space-y-1 text-sm">
                <AtTypographic level="p">
                  <AtTypographic level="span">Empresa:</AtTypographic>{" "}
                  {firstItem.workData.companyName}
                </AtTypographic>
                <AtTypographic level="p">
                  <AtTypographic level="span">Ocupación:</AtTypographic>{" "}
                  {firstItem.workData.occupation}
                </AtTypographic>
                <AtTypographic level="p">
                  <AtTypographic level="span">Puesto:</AtTypographic>{" "}
                  {firstItem.workData.position}
                </AtTypographic>
                <AtTypographic level="p">
                  <AtTypographic level="span">Antigüedad:</AtTypographic>{" "}
                  {firstItem.workData.antiquity}
                </AtTypographic>
              </div>
            </div>
          )}
        </div>

        {firstItem.spouse &&
          (firstItem.spouse.name || firstItem.spouse.surename) && (
            <div>
              <AtTypographic level="h4" className="mb-2 text-gray-700">
                Datos del Cónyuge
              </AtTypographic>
              <div className="space-y-1 text-sm">
                <AtTypographic level="p">
                  <AtTypographic level="span">Nombre:</AtTypographic>{" "}
                  {firstItem.spouse.name} {firstItem.spouse.surename}
                </AtTypographic>
                <AtTypographic level="p">
                  <AtTypographic level="span">Email:</AtTypographic>{" "}
                  {firstItem.spouse.email || "No proporcionado"}
                </AtTypographic>
                <AtTypographic level="p">
                  <AtTypographic level="span">Teléfono:</AtTypographic>{" "}
                  {firstItem.spouse.cellPhone || "No proporcionado"}
                </AtTypographic>
              </div>
            </div>
          )}

        {firstItem.references && firstItem.references.length > 0 && (
          <div>
            <AtTypographic level="h4" className="mb-2 text-gray-700">Referencias</AtTypographic>
            <div className="space-y-2">
              {firstItem.references.map((ref, index) => (
                <div
                  key={index}
                  className="pl-3 border-blue-200 border-l-2 text-sm"
                >
                  <AtTypographic level="p">
                    <AtTypographic level="span">Nombre:</AtTypographic> {ref.name}
                  </AtTypographic>
                  <AtTypographic level="p">
                    <AtTypographic level="span">Teléfono:</AtTypographic> {ref.phone}
                  </AtTypographic>
                  <AtTypographic level="p">
                    <AtTypographic level="span">Relación:</AtTypographic>{" "}
                    {ref.relation}
                  </AtTypographic>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderMoralSummary = () => {
    const moralData = getMoralJointObligorData();
    const firstItem = moralData.obligadoSolidarioData?.[0];

    if (!firstItem) return null;

    return (
      <div className="space-y-4">
        <AtTypographic level="h3" className="text-gray-900">
          Obligado Solidario - Persona Moral
        </AtTypographic>

        <div className="gap-4 grid grid-cols-1 md:grid-cols-2">
          <div>
            <AtTypographic level="h4" className="mb-2 text-gray-700">
              Datos de la Empresa
            </AtTypographic>
            <div className="space-y-1 text-sm">
              <AtTypographic level="p">
                <AtTypographic level="span">Razón Social:</AtTypographic>{" "}
                {firstItem.basicData?.legalName}
              </AtTypographic>
              <AtTypographic level="p">
                <AtTypographic level="span">Nombre Comercial:</AtTypographic>{" "}
                {firstItem.basicData?.commercialName}
              </AtTypographic>
              <AtTypographic level="p">
                <AtTypographic level="span">RFC:</AtTypographic>{" "}
                {firstItem.basicData?.rfc}
              </AtTypographic>
              <AtTypographic level="p">
                <AtTypographic level="span">Giro:</AtTypographic>{" "}
                {firstItem.basicData?.giro}
              </AtTypographic>
            </div>
          </div>

          {firstItem.primaryContact && (
            <div>
              <AtTypographic level="h4" className="mb-2 text-gray-700">
                Contacto Principal
              </AtTypographic>
              <div className="space-y-1 text-sm">
                <AtTypographic level="p">
                  <AtTypographic level="span">Nombre:</AtTypographic>{" "}
                  {firstItem.primaryContact.name}{" "}
                  {firstItem.primaryContact.surename}
                </AtTypographic>
                <AtTypographic level="p">
                  <AtTypographic level="span">Email:</AtTypographic>{" "}
                  {firstItem.primaryContact.email}
                </AtTypographic>
                <AtTypographic level="p">
                  <AtTypographic level="span">Teléfono:</AtTypographic>{" "}
                  {firstItem.primaryContact.phone}
                </AtTypographic>
                <AtTypographic level="p">
                  <AtTypographic level="span">Puesto:</AtTypographic>{" "}
                  {firstItem.primaryContact.position || "No especificado"}
                </AtTypographic>
              </div>
            </div>
          )}
        </div>

        {firstItem.address && (
          <div>
            <AtTypographic level="h4" className="mb-2 text-gray-700">Dirección</AtTypographic>
            <div className="text-sm">
              <AtTypographic level="p">
                {firstItem.address.street} {firstItem.address.number}
                {firstItem.address.interior &&
                  `, Int. ${firstItem.address.interior}`}
              </AtTypographic>
              <AtTypographic level="p">
                {firstItem.address.neighbor &&
                  `${firstItem.address.neighbor}, `}
                {firstItem.address.city && `${firstItem.address.city}, `}
                {firstItem.address.state} {firstItem.address.zip}
              </AtTypographic>
            </div>
          </div>
        )}

        {firstItem.references && firstItem.references.length > 0 && (
          <div>
            <AtTypographic level="h4" className="mb-2 text-gray-700">
              Referencias Comerciales
            </AtTypographic>
            <div className="space-y-2">
              {firstItem.references.map((ref, index) => (
                <div
                  key={index}
                  className="pl-3 border-blue-200 border-l-2 text-sm"
                >
                  <AtTypographic level="p">
                    <AtTypographic level="span">Empresa:</AtTypographic>{" "}
                    {ref.companyName}
                  </AtTypographic>
                  <AtTypographic level="p">
                    <AtTypographic level="span">Contacto:</AtTypographic>{" "}
                    {ref.contactName}
                  </AtTypographic>
                  <AtTypographic level="p">
                    <AtTypographic level="span">Teléfono:</AtTypographic> {ref.phone}
                  </AtTypographic>
                  <AtTypographic level="p">
                    <AtTypographic level="span">Email:</AtTypographic> {ref.email}
                  </AtTypographic>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-white shadow-sm p-6 rounded-lg">
      {data.jointObligorType === enumJointObligorType.FISIC
        ? renderFisicSummary()
        : renderMoralSummary()}
    </div>
  );
};

export default JointObligorSummary;
