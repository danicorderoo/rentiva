import { getCurrentLoginUser } from "~/api/client/types";

function hasMissingConfig(user: getCurrentLoginUser) {
  const requiredTopLevel = ["name", "email", "surename", "phone"] as const;
  const missingTopLevel = requiredTopLevel.some(
    (key) =>
      !user[key] || (typeof user[key] === "string" && user[key].trim() === "")
  );

  const requiredAddress = [
    "street",
    "number",
    "interior",
    "neighbor",
    "zip",
    "province",
    "city",
  ] as const;
  const address = user?.address;
  const missingAddress = requiredAddress.some(
    (key) =>
      !address?.[key] ||
      (typeof address[key] === "string" && address[key].trim() === "")
  );

  return missingTopLevel || missingAddress;
}

export default hasMissingConfig;
