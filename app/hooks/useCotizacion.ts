import { useMutation, useQuery } from "@apollo/client/index";
import {
  CREATE_COTIZACION_MUTATION,
  UPDATE_COTIZACION_MUTATION,
  ARCHIVE_COTIZACION_MUTATION,
  DELETE_COTIZACION_MUTATION,
  SEND_REMINDER_MUTATION,
  SEND_COTIZATION_MUTATION,
  CHANGE_STATUS_COTIZACION_MUTATION,
} from "~/api/cotizacion/mutations";
import {
  GET_COTIZACION_BY_ID_QUERY,
  GET_PRODUCTS_QUERY,
  GET_RGP_PRODUCTS_QUERY,
} from "~/api/cotizacion/querys";
import {
  ArchiveCotizacionInput,
  CreateCotizacionInput,
  DeleteCotizacionInput,
  GetCotizacionesInput,
  GetCotizacionesResponse,
  GetProductsResponse,
  GetRgpProductsResponse,
  SendReminderInput,
  SendCotizacionInput,
  UpdateCotizacionInput,
  ChangeStatusCotizacionInput,
} from "~/api/cotizacion/types";

export const useCotizacion = () => {
  const getProducts = useQuery<GetProductsResponse>(GET_PRODUCTS_QUERY);
  const getRgpProducts = useQuery<GetRgpProductsResponse>(
    GET_RGP_PRODUCTS_QUERY,
  );

  const getCotizacionesByWorkspaceId = useQuery<
    GetCotizacionesResponse,
    GetCotizacionesInput
  >(GET_COTIZACION_BY_ID_QUERY);

  const createCotizacion = useMutation<void, CreateCotizacionInput>(
    CREATE_COTIZACION_MUTATION,
  );

  const updateCotizacion = useMutation<void, UpdateCotizacionInput>(
    UPDATE_COTIZACION_MUTATION,
  );

  const archiveCotizacion = useMutation<void, ArchiveCotizacionInput>(
    ARCHIVE_COTIZACION_MUTATION,
  );
  const changeStatusCotizacion = useMutation<void, ChangeStatusCotizacionInput>(
    CHANGE_STATUS_COTIZACION_MUTATION,
  );
  const deleteCotizacion = useMutation<void, DeleteCotizacionInput>(
    DELETE_COTIZACION_MUTATION,
  );

  const sendReminder = useMutation<void, SendReminderInput>(
    SEND_REMINDER_MUTATION,
  );

  const sendCotization = useMutation<void, SendCotizacionInput>(
    SEND_COTIZATION_MUTATION,
  );

  return {
    getCotizacionesByWorkspaceId,
    createCotizacion,
    sendReminder,
    sendCotization,
    updateCotizacion,
    archiveCotizacion,
    deleteCotizacion,
    getProducts,
    getRgpProducts,
    changeStatusCotizacion,
  };
};
