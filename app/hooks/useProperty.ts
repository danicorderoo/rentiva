import { useQuery, useLazyQuery, useMutation } from "@apollo/client/index";
import {
  CREATE_PROPERTY,
  UPDATE_PROPERTY,
  DELETE_PROPERTY,
  CREATE_BASIC_PROPERTY,
  CREATE_RENTAL_PROPERTY,
  CREATE_GUARANTEED_PROPERTY,
} from "~/api/property/mutations";
import {
  GET_OWNER_PROPERTIES_QUERY,
  GET_RENTAL_PROPERTY_BY_ID_QUERY,
  GET_GUARANTEED_PROPERTY_BY_ID_QUERY,
  GET_OWNER_GUARANTEED_PROPERTIES_QUERY,
} from "~/api/property/querys";
import {
  CreateRentalPropertyResponse,
  CreateRentalPropertyVariables,
  GetOwnerPropertiesResponse,
  GetOwnerPropertiesVariables,
  GetRentalPropertyByIdResponse,
  GetGuaranteedPropertyByIdResponse,
  GetPropertyByIdVariables,
  CreatePropertyResponse,
  CreatePropertyVariables,
  UpdatePropertyResponse,
  UpdatePropertyVariables,
  DeletePropertyResponse,
  DeletePropertyVariables,
  CreateBasicPropertyResponse2,
  CreateBasicPropertyVariables2,
  CreateGuaranteedPropertyResponse,
  CreateGuaranteedPropertyVariables,
  GuaranteedPropertiesResponse,
  GetOwnerGuaranteedPropertiesVariables,
} from "~/api/property/types";

export const useProperty = () => {
  // Queries
  const getOwnerProperties = useQuery<
    GetOwnerPropertiesResponse,
    GetOwnerPropertiesVariables
  >(GET_OWNER_PROPERTIES_QUERY);

  // Consultas por ID en modo lazy: no se disparan al montar (evita la llamada
  // fallida al abrir el detalle). Se invocan según el tipo de propiedad.
  const getRentalPropertyById = useLazyQuery<
    GetRentalPropertyByIdResponse,
    GetPropertyByIdVariables
  >(GET_RENTAL_PROPERTY_BY_ID_QUERY);

  const getGuaranteedPropertyById = useLazyQuery<
    GetGuaranteedPropertyByIdResponse,
    GetPropertyByIdVariables
  >(GET_GUARANTEED_PROPERTY_BY_ID_QUERY);

  const getOwnerGuaranteedProperties = useQuery<
    GuaranteedPropertiesResponse,
    GetOwnerGuaranteedPropertiesVariables
  >(GET_OWNER_GUARANTEED_PROPERTIES_QUERY);

  // Mutations
  const createProperty = useMutation<
    CreatePropertyResponse,
    CreatePropertyVariables
  >(CREATE_PROPERTY);

  const createBasicProperty = useMutation<
    CreateBasicPropertyResponse2,
    CreateBasicPropertyVariables2
  >(CREATE_BASIC_PROPERTY);

  const createGuaranteedProperty = useMutation<
    CreateGuaranteedPropertyResponse,
    CreateGuaranteedPropertyVariables
  >(CREATE_GUARANTEED_PROPERTY);

  const createRentalProperty = useMutation<
    CreateRentalPropertyResponse,
    CreateRentalPropertyVariables
  >(CREATE_RENTAL_PROPERTY);

  const updateProperty = useMutation<
    UpdatePropertyResponse,
    UpdatePropertyVariables
  >(UPDATE_PROPERTY);

  const deleteProperty = useMutation<
    DeletePropertyResponse,
    DeletePropertyVariables
  >(DELETE_PROPERTY);

  return {
    // Queries
    getOwnerProperties,
    getRentalPropertyById,
    getGuaranteedPropertyById,
    getOwnerGuaranteedProperties,

    // Mutations
    createBasicProperty,
    createGuaranteedProperty,
    createRentalProperty,
    createProperty,
    updateProperty,
    deleteProperty,
  };
};
