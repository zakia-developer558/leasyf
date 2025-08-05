"use client";
import { useState } from "react";
import Button from "@/components/Button";

const RegistrationFormPrivate = ({ setSuccess }) => {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
  });

  const [consent, setConsent] = useState(false); // Dodany stan checkboxa
  const [consentError, setConsentError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!consent) {
      setConsentError("Musisz wyrazić zgodę, aby kontynuować.");
      return;
    }
    setConsentError("");
    setSuccess(true);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <div>
        <label className="text-sm font-medium">
          Imię i Nazwisko <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          placeholder="Imię i Nazwisko"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          required
          className="w-full border border-gray-300 rounded px-4 py-2 mt-1"
        />
      </div>

      <div>
        <label className="text-sm font-medium">
          E-mail <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          placeholder="E-mail"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
          className="w-full border border-gray-300 rounded px-4 py-2 mt-1"
        />
      </div>

      <div className="flex items-start space-x-3">
        <input
          type="checkbox"
          id="consent"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 w-20 h-4 accent-blue-600"
        />
        <label htmlFor="consent" className="text-sm text-gray-700">
          Wyrażam zgodę na otrzymywanie informacji handlowych i marketingowych (w tym newslettera, ofert promocyjnych,
          informacji o produktach i usługach Leasy Sp. z o.o.) drogą elektroniczną na podany przy rejestracji adres e-mail,
          zgodnie z{" "}
          <a
            href="/regulamin-test"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            Regulaminem
          </a>{" "}
          i{" "}
          <a
            href="/privacy-policy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            Polityką Prywatności
          </a>
          . Mam świadomość, że mogę wycofać tę zgodę w każdej chwili, co nie wpływa na zgodność z prawem przetwarzania
          dokonanego przed jej wycofaniem.
        </label>
      </div>
      {consentError && <p className="text-sm text-red-600">{consentError}</p>}

      <Button type="submit" className="w-full">
        Zarejestruj się
      </Button>
    </form>
  );
};

export default RegistrationFormPrivate;
