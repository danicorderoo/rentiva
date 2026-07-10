import { ChipNotificationsProps } from "~/components/ChipNotifications";
import { TabsCustom } from "../clients/@types";
import { CardTutorialProps } from "~/components/CardTutorial";
import { CardTutorialDownloadProps } from "~/components/CardTutorialDownload";

export const ChipNotificationsItemsManager: ChipNotificationsProps[] = [];

export const simpleTabs1: TabsCustom[] = [
  { key: "ayuda", title: "Ayuda" },
  { key: "recursos", title: "Recursos" },
];

type HelpItem = { label: string; text: string };

export const DATA_TUTORIAL: CardTutorialProps[] = [
  {
    color: "text-light-fbPurple1",
    title: "Contratos inteligentes",
    text: "Aprende a generar un contrato en pocos pasos.",
  },
  {
    color: "text-light-blue4",
    title: "Pólizas jurídicas",
    text: "Entiende las características de cada cobertura.",
  },
  {
    color: "text-light-fbOrage2",
    title: "Trámites RPP",
    text: "Conoce cada etapa y domina el flujo del trámite.",
  },
  {
    color: "text-light-fbOrage2",
    title: "ABC del arrendamiento",
    text: "Profundiza en los fundamentos del contrato y domina sus conceptos clave.",
  },
  {
    color: "text-light-aqua2",
    title: "Renovación de póliza",
    text: "Comprende el proceso completo de renovación.",
  },
  {
    color: "text-light-fbPurple1",
    title: "Conceptos jurídicos",
    text: "Domina los conceptos jurídicos que todo asesor inmobiliario debe saber.",
  },
];
export const DATA_TUTORIAL_DOWNLOAD: CardTutorialDownloadProps[] = [
  {
    color: "text-light-fbPurple1",
    tag: "Trámites RPP",
    title: "Guía de documentos necesarios para RPP",
    text: "Lorem ipsum dolor sit amet, consectetur. Lorem ipsum dolor sit amet, consectetur.",
  },
  {
    color: "text-light-fbOrage2",
    tag: "ABC del arrendamiento",
    title: "Checklist previo a la firma de contrato",
    text: "Lorem ipsum dolor sit amet, consectetur. Lorem ipsum dolor sit amet, consectetur.",
  },
  {
    color: "text-light-aqua2",
    tag: "Renovación de póliza",
    title: "Guía para una renovación exitosa",
    text: "Lorem ipsum dolor sit amet, consectetur. Lorem ipsum dolor sit amet, consectetur.",
  },
  {
    color: "text-light-blue4",
    tag: "Conceptos jurídicos",
    title: "Glosario jurídico inmobiliario",
    text: "Lorem ipsum dolor sit amet, consectetur. Lorem ipsum dolor sit amet, consectetur.",
  },
];

export const DATA_HELP_1: HelpItem[] = [
  {
    label: "¿Qué es Rentiva y para quién es?",
    text: "Rentiva es una plataforma para asesores inmobiliarios que quieren cerrar operaciones de renta con más seguridad, rapidez y control, sin depender de nadie más.",
  },
  {
    label: "¿Necesito instalar algo o funciona desde el navegador?",
    text: "Funciona directo desde el navegador, sin descargas ni instalaciones.",
  },
  {
    label: "¿Puedo usarla desde mi celular?",
    text: "Sí, Rentiva está optimizada para usarse desde cualquier dispositivo.",
  },
  {
    label: "¿Cuánto tiempo tarda en configurar mi cuenta por primera vez?",
    text: "Puedes tener tu cuenta lista y tu primera operación corriendo en minutos.",
  },
  {
    label: "¿Puedo tener más de un usuario en la misma cuenta?",
    text: "Sí, puedes colaborar con propietarios, inquilinos etc… en la misma operación en tiempo real.",
  },
  {
    label: "¿Qué cubre exactamente la póliza de arrendamiento?",
    text: "Depende de cuál elijas pero de forma general, cubre recuperación de rentas, respaldo legal, arbitraje y desocupación rápida del inmueble.",
  },
  {
    label: "¿Qué pasa si el inquilino deja de pagar?",
    text: "Rentiva activa el respaldo de FIDENZA para garantizar el pago y gestiona el proceso legal por ti.",
  },
  {
    label: "¿Cómo funciona la garantía de pago respaldada por FIDENZA?",
    text: "FIDENZA es una afianzadora regulada que garantiza hasta $100,000 de renta mensual ante incumplimientos.",
  },
  {
    label: "¿Qué tan rápido se activa la cobertura ante un incumplimiento?",
    text: "El proceso se activa desde la plataforma, sin burocracia ni trámites externos.",
  },
  {
    label: "¿La póliza aplica para cualquier tipo de inmueble?",
    text: "Por el momento aplica para inmuebles habitacionales dentro de las ciudades cubiertas por Rentiva.",
  },
];

export const DATA_HELP_2: HelpItem[] = [
  {
    label: "¿Los contratos generados tienen validez legal?",
    text: "Sí, todos los contratos están respaldados legalmente y diseñados para proteger a todas las partes.",
  },
  {
    label: "¿Puedo personalizar el contrato según cada operación?",
    text: "Sí, puedes ingresar los datos específicos de cada operación y el contrato se genera a la medida.",
  },
  {
    label: "¿Qué pasa si necesito renovar un contrato?",
    text: "Rentiva te avisa cuando una operación está próxima a vencer y puedes renovarla desde la misma plataforma.",
  },
  {
    label: "¿Los documentos quedan guardados dentro de la plataforma?",
    text: "Sí, todos tus contratos y documentos quedan centralizados y accesibles en todo momento.",
  },
  {
    label: "¿Cómo se investiga al inquilino desde Rentiva?",
    text: "Consultamos múltiples fuentes nacionales e internacionales, incluyendo buró de crédito, para validar al prospecto.",
  },
  {
    label: "¿Cuánto tarda el proceso de investigación?",
    text: "El proceso es ágil y puedes tener resultados en poco tiempo, sin gestiones manuales de tu parte.",
  },
  {
    label: "¿Qué pasa si el inquilino no pasa la investigación?",
    text: "Te notificamos de inmediato para que puedas tomar la mejor decisión antes de cerrar la operación.",
  },
  {
    label: "¿En qué ciudades opera Rentiva actualmente?",
    text: "Actualmente operamos en CDMX, Área Metropolitana, Guadalajara, Toluca, Mérida, Puebla y Querétaro.",
  },
  {
    label: "¿Cuáles son los planes disponibles y qué incluye cada uno?",
    text: "Contamos con tres planes: R Blue, R Silver y R Black. Cada uno con distintos niveles de cobertura y servicios.",
  },
  {
    label: "¿Hay periodo de prueba antes de contratar?",
    text: "Sí, puedes probar Rentiva sin tarjeta de crédito. Regístrate y empieza tu primera operación gratis.",
  },
];
