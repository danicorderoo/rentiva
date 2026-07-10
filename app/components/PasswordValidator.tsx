import React, { useState, useEffect } from "react";

interface ValidationRule {
  label: string;
  validator: (password: string) => boolean;
}

interface PasswordValidatorProps {
  label?: string;
  validationRules: ValidationRule[];
  onValidationChange?: (isValid: boolean) => void;
  inputClassName?: string;
  validatorClassName?: string;
}

const PasswordValidator: React.FC<PasswordValidatorProps> = ({
  label = "Contraseña",
  validationRules,
  onValidationChange,
  inputClassName = "",
  validatorClassName = "",
}) => {
  const [password, setPassword] = useState("");
  const [validations, setValidations] = useState<boolean[]>([]);

  useEffect(() => {
    const newValidations = validationRules.map((rule) =>
      rule.validator(password)
    );
    setValidations(newValidations);

    if (onValidationChange) {
      const allValid = newValidations.every((valid) => valid);
      onValidationChange(allValid);
    }
  }, [password, validationRules, onValidationChange]);

  return (
    <div className="w-full max-w-md">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${inputClassName}`}
        autoComplete="current-password"
      />

      <div className={`mt-4 space-y-2 ${validatorClassName}`}>
        {validationRules.map((rule, index) => (
          <div key={index} className="flex items-center">
            <div
              className={`w-4 h-4 rounded-sm mr-2 flex-shrink-0 ${
                validations[index]
                  ? "bg-light-green1-500"
                  : "bg-light-fbRed1-500"
              }`}
              aria-hidden="true"
            />
            <span
              className={`text-sm ${
                validations[index]
                  ? "text-light-green1-600"
                  : "text-light-fbRed1-600"
              }`}
            >
              {rule.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PasswordValidator;
