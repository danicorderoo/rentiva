import { useParams } from "@remix-run/react";
import { useEffect, useState } from "react";
import { AnimatedSwitch } from "~/components";
import { AtLoader } from "~/lib/atomic";
import {
  Forgot,
  Login,
  LoginPhone,
  LoginVerificate,
  ResetPassword,
  Verificate,
} from "~/pages/auth/Login";
import {
  FormRegister,
  NewEnterprice,
  Password,
  Register,
  VerificateRegister,
} from "~/pages/auth/Register";

const SingleProviderPage = () => {
  const { provider } = useParams();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <div className="flex justify-center items-center w-full min-h-full">
        <AtLoader variant="plus-icon" size="3xl" color="blue4" />
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center w-full min-h-full">
      <AnimatedSwitch key={provider}>
        {provider === "login" && <Login />}
        {provider === "loginPhone" && <LoginPhone />}
        {provider === "loginVerificate" && <LoginVerificate />}
        {provider === "forgot" && <Forgot />}
        {provider === "verificate" && <Verificate />}
        {provider === "resetPassword" && <ResetPassword />}
        {provider === "register" && <Register />}
        {provider === "verificateRegister" && <VerificateRegister />}
        {provider === "formRegister" && <FormRegister />}
        {provider === "password" && <Password />}
        {provider === "newEnterprice" && <NewEnterprice />}
      </AnimatedSwitch>
    </div>
  );
};

export default SingleProviderPage;
