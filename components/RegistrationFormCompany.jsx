"use client";
import { useState } from "react";
import Button from "@/components/Button";

const RegistrationFormCompany = ({ setSuccess }) => {
  const [form, setForm] = useState({
    nip: "",
    companyName: "",
    address: "",
    phone: "",
    email: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState("");

  const handleNIPLookup = async () => {
    if (form.nip.length !== 10) return;
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`/api/gus?nip=${form.nip}`);
      const data = await response.json();

      if (response.ok && data.companyName) {
        setForm((prev) => ({
          ...prev,
          companyName: data.companyName,
          address: data.address,
        }));
      } else {
        setError(data.error || "Nie znaleziono danych dla podanego NIP");
      }
    } catch (error) {
      console.error("Błąd podczas pobierania danych z GUS:", error);
      setError("Wystąpił błąd podczas pobierania danych. Spróbuj ponownie.");
    } finally {
      setLoading(false);
    }
  };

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
          NIP <span className="text-red-500">*</span>
        </label>
        <div className="flex items-center gap-2 mt-1">
          <input
            type="text"
            placeholder="NIP"
            value={form.nip}
            onChange={(e) => setForm({ ...form, nip: e.target.value })}
            required
            className="flex-1 border border-gray-300 rounded px-4 py-2"
          />
          <button
            type="button"
            onClick={handleNIPLookup}
            disabled={loading}
            className="text-sm px-4 py-2 rounded border border-gray-300 hover:bg-gray-100 disabled:opacity-50"
          >
            {loading ? "Ładowanie..." : "Pobierz dane z GUS"}
          </button>
        </div>
        {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
      </div>

      <div>
        <label className="text-sm font-medium">
          Nazwa firmy <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          placeholder="Nazwa firmy"
          value={form.companyName}
          onChange={(e) => setForm({ ...form, companyName: e.target.value })}
          required
          className="w-full border border-gray-300 rounded px-4 py-2 mt-1"
        />
      </div>

      <div>
        <label className="text-sm font-medium">
          Adres <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          placeholder="Adres"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          required
          className="w-full border border-gray-300 rounded px-4 py-2 mt-1"
        />
      </div>

      <div>
        <label className="text-sm font-medium">
          Numer telefonu <span className="text-red-500">*</span>
        </label>
        <input
          type="tel"
          placeholder="Numer telefonu"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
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
    required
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
  . Mam świadomość, że mogę wycofać tę zgodę w każdej chwili, co nie wpływa na zgodność z prawem przetwarzania dokonanego przed jej wycofaniem.
</label>
</div>


      <Button type="submit" className="w-full">
        Aktywuj konto
      </Button>
    </form>
  );
};

export default RegistrationFormCompany;
