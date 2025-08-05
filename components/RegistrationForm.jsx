"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import FormInput from "@/components/FormInput";
import FormLabel from "@/components/FormLabel";
import FormAgreementCheckbox from "@/components/FormAgreementCheckbox";
import Link from "next/link";
import Button from "@/components/Button";

const RegistrationForm = ({ setSuccess }) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPass: "",
    // address: "",
    termsAndCondition: false,
  });

  const onFieldChange = (fieldName, newValue) => {
    setFormData((prevData) => ({ ...prevData, [fieldName]: newValue }));
    // Clear error for this field when user starts typing
    if (errors[fieldName]) {
      setErrors((prev) => ({ ...prev, [fieldName]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "Imię jest wymagane";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Nazwisko jest wymagane";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email jest wymagany";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Nieprawidłowy format email";
    }

    if (!formData.password) {
      newErrors.password = "Hasło jest wymagane";
    } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(formData.password)) {
      newErrors.password =
        "Hasło musi zawierać co najmniej jeden znak specjalny";
    }

    if (!formData.confirmPass) {
      newErrors.confirmPass = "Powtórz hasło";
    } else if (formData.password !== formData.confirmPass) {
      newErrors.confirmPass = "Hasła nie są identyczne";
    }

    // if (!formData.address.trim()) {
    //   newErrors.address = "Adres jest wymagany"
    // }

    if (!formData.termsAndCondition) {
      newErrors.termsAndCondition = "Musisz zaakceptować regulamin";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onFormSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Wypełnij poprawnie wszystkie wymagane pola");
      return;
    }

    setIsLoading(true);

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/auth/register`,
        {
          email: formData.email,
          password: formData.password,
          first_name: formData.firstName,
          last_name: formData.lastName,
          // address: formData.address,
        }
      );

      if (response.data.success) {
        setSuccess(true);
        //toast.success(response.data.message || "Sprawdź swoją skrzynkę email, aby zweryfikować konto.")

        // Reset form after successful registration
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          password: "",
          confirmPass: "",
          // address: "",
          termsAndCondition: false,
        });

        // Redirect to login page after a short delay to allow the toast to be seen
        setTimeout(() => {
          router.push("/login");
        }, 2000);
      }
    } catch (error) {
      console.error("Registration error:", error);

      // Handle validation errors from API
      if (
        error.response?.data?.errors &&
        Array.isArray(error.response.data.errors)
      ) {
        const apiErrors = {};

        error.response.data.errors.forEach((err) => {
          if (err.path && err.path.length > 0) {
            const field = err.path[0];

            // Map API field names to form field names
            const fieldMapping = {
              first_name: "firstName",
              last_name: "lastName",
              password: "password",
              email: "email",
              // address: "address",
            };

            const formField = fieldMapping[field] || field;
            apiErrors[formField] = err.message;
          }
        });

        setErrors((prev) => ({ ...prev, ...apiErrors }));
        toast.error(
          error.response.data.message || "Walidacja nie powiodła się"
        );
      } else {
        toast.error(
          error.response?.data?.message ||
            "Wystąpił błąd podczas rejestracji. Spróbuj ponownie."
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          success: {
            style: {
              background: "green",
              color: "white",
              fontWeight: "bold",
            },
          },
        }}
      />
      <form onSubmit={onFormSubmit} className="mt-8">
        <div className="space-y-4">
          <div className="flex justify-between items-center gap-3">
            <div className="space-y-[6px]">
              <FormLabel htmlFor="firstName">Imię</FormLabel>
              <FormInput
                id="firstName"
                type="text"
                value={formData.firstName}
                onChange={(e) => onFieldChange("firstName", e.target.value)}
              />
              {errors.firstName && (
                <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>
              )}
            </div>

            <div className="space-y-[6px]">
              <FormLabel htmlFor="lastName">Nazwisko</FormLabel>
              <FormInput
                id="lastName"
                type="text"
                value={formData.lastName}
                onChange={(e) => onFieldChange("lastName", e.target.value)}
              />
              {errors.lastName && (
                <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>
              )}
            </div>
          </div>

          <div className="space-y-[6px]">
            <FormLabel htmlFor="email">Email</FormLabel>
            <FormInput
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => onFieldChange("email", e.target.value)}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          {/* <div className="space-y-[6px]">
            <FormLabel htmlFor="address">Adres</FormLabel>
            <FormInput
              id="address"
              type="text"
              value={formData.address}
              onChange={(e) => onFieldChange("address", e.target.value)}
            />
            {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
          </div> */}

          <div className="flex justify-between items-center gap-3">
            <div className="space-y-[6px]">
              <FormLabel htmlFor="password">Hasło</FormLabel>
              <FormInput
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => onFieldChange("password", e.target.value)}
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
              )}
            </div>

            <div className="space-y-[6px]">
              <FormLabel htmlFor="confirmPass">Powtórz hasło</FormLabel>
              <FormInput
                id="confirmPass"
                type="password"
                value={formData.confirmPass}
                onChange={(e) => onFieldChange("confirmPass", e.target.value)}
              />
              {errors.confirmPass && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.confirmPass}
                </p>
              )}
            </div>
          </div>

          <div className="flex justify-between items-end gap-4">
            <FormAgreementCheckbox
              checked={formData.termsAndCondition}
              name="termsAndCondition"
              className="w-full"
              label="Zapoznałem się i akceptuję"
              onChange={(e) =>
                onFieldChange("termsAndCondition", e.target.checked)
              }
            />

            <Link
              href="/privacy-policy"
              className="w-full text-sm text-chineseBlack font-bold hover:opacity-60 underline transform transition duration-300 ease-out"
            >
              Regulamin i Politykę Prywatności
            </Link>
          </div>
          {errors.termsAndCondition && (
            <p className="text-red-500 text-xs mt-1">
              {errors.termsAndCondition}
            </p>
          )}
        </div>

        <Button className="w-full mt-7 bg-castletonGreen" disabled={isLoading}>
          {isLoading ? "Przetwarzanie..." : "Załóż konto"}
        </Button>

        <p className="mt-1.5 text-sm text-darkSlateGray font-bold">
          Masz już konto?
          <Link
            href="/login"
            className="ml-1 text-chineseBlack hover:opacity-60 underline transform transition duration-300 ease-out"
          >
            Zaloguj się.
          </Link>
          .
        </p>
      </form>
    </>
  );
};

export default RegistrationForm;
