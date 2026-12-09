import { useState } from "react";

import Modal from "../../ui/Modal";
import Button from "../../ui/Button";
import Input from "../../ui/Input";
import Select from "../../ui/Select";

const countryCodes = [
  "AF", "ZA", "AX", "AL", "DE", "AD", "AO", "AI", "AQ", "AG",
  "SA", "DZ", "AR", "AM", "AW", "AU", "AT", "AZ", "BS", "BD",
  "BB", "BH", "BE", "BZ", "BJ", "BM", "BY", "BO", "BA", "BW",
  "BR", "BN", "BG", "BF", "BI", "BT", "CV", "CM", "KH", "CA",
  "QA", "KZ", "TD", "CZ", "CL", "CN", "CY", "VA", "CO", "KM",
  "CG", "CD", "KP", "KR", "CR", "CI", "HR", "CU", "CW", "DK",
  "DM", "EG", "AE", "EC", "ER", "SK", "SI", "ES", "SZ", "US",
  "EE", "ET", "FJ", "PH", "FI", "FR", "GA", "GM", "GH", "GE",
  "GI", "GD", "GR", "GL", "GP", "GU", "GT", "GG", "GY", "GF",
  "GN", "GQ", "GW", "HT", "HN", "HK", "HU", "YE", "BV", "IM",
  "CX", "NF", "KY", "CK", "CC", "FK", "FO", "GS", "HM", "MP",
  "MH", "UM", "PN", "SB", "TC", "VG", "VI", "IN", "ID", "IR",
  "IQ", "IE", "IS", "IL", "IT", "JM", "JP", "JE", "DJ", "JO",
  "XK", "KW", "LA", "LS", "LV", "LB", "LR", "LY", "LI", "LT",
  "LU", "MO", "MK", "MG", "YT", "MY", "MW", "MV", "ML", "MT",
  "MA", "MQ", "MU", "MR", "MX", "MM", "FM", "MZ", "MD", "MC",
  "MN", "MS", "ME", "NA", "NR", "NP", "NI", "NE", "NG", "NU",
  "NO", "NC", "NZ", "OM", "NL", "BQ", "PW", "PA", "PG", "PK",
  "PY", "PE", "PF", "PL", "PR", "PT", "KE", "KG", "KI", "GB",
  "CF", "DO", "RE", "RO", "RW", "RU", "SV", "WS", "AS", "SH",
  "LC", "BL", "KN", "SM", "MF", "SX", "PM", "ST", "VC", "EH",
  "SC", "SN", "SL", "RS", "SG", "SY", "SO", "LK", "SD", "SS",
  "SE", "CH", "SR", "SJ", "TH", "TW", "TJ", "TZ", "IO", "TF",
  "PS", "TL", "TG", "TO", "TK", "TT", "TN", "TM", "TR", "TV",
  "UA", "UG", "UY", "UZ", "VU", "VE", "VN", "WF", "ZM", "ZW",
];

const getFlag = (code) =>
  String.fromCodePoint(
    ...[...code].map((character) => 127397 + character.charCodeAt(0))
  );

const countryNames = new Intl.DisplayNames(["pt-PT"], {
  type: "region",
});

const countryOptions = [
  { value: "", label: "Seleccione o país" },
  ...countryCodes
    .map((code) => ({
      value: code,
      label: `${getFlag(code)} ${countryNames.of(code)}`,
    }))
    .sort((a, b) => a.label.localeCompare(b.label, "pt")),
  {
    value: "OTHER",
    label: "Outro / escrever",
  },
];

export default function CreateCompanyModal({ isOpen, onClose }) {
  const [country, setCountry] = useState("");
  const [logo, setLogo] = useState(null);
  const [logoError, setLogoError] = useState("");

  const handleLogoChange = (event) => {
    const file = event.target.files?.[0];

    setLogoError("");
    setLogo(null);

    if (!file) return;

    const allowedTypes = ["image/png", "image/jpeg"];

    if (!allowedTypes.includes(file.type)) {
      setLogoError("Seleccione um ficheiro PNG ou JPEG.");
      event.target.value = "";
      return;
    }

    if (file.size > 256 * 1024) {
      setLogoError("O logótipo não pode ultrapassar 256 KB.");
      event.target.value = "";
      return;
    }

    const image = new Image();
    const objectUrl = URL.createObjectURL(file);

    image.onload = () => {
      if (image.width > 2048 || image.height > 2048) {
        setLogoError("A imagem não pode ultrapassar 2048 × 2048 píxeis.");
        event.target.value = "";
      } else {
        setLogo(file);
      }

      URL.revokeObjectURL(objectUrl);
    };

    image.onerror = () => {
      setLogoError("Não foi possível ler a imagem seleccionada.");
      event.target.value = "";
      URL.revokeObjectURL(objectUrl);
    };

    image.src = objectUrl;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Integrar a criação da empresa com o backend.
  };

  const handleClose = () => {
    setCountry("");
    setLogo(null);
    setLogoError("");
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Criar outra empresa"
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-7">
        {/* Dados principais */}
        <section>
          <h3 className="mb-4 text-sm font-semibold text-gray-900">
            Dados principais
          </h3>

          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              label="O seu nome"
              name="userName"
              placeholder="Nome completo"
              required
            />

            <Input
              label="Nome da empresa"
              name="companyName"
              placeholder="Nome da empresa"
              required
            />
          </div>
        </section>

        <div className="border-t border-gray-100" />

        {/* Identificação e contactos */}
        <section>
          <h3 className="mb-4 text-sm font-semibold text-gray-900">
            Identificação e contactos da empresa
          </h3>

          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              label="Denominação legal"
              name="legalName"
              placeholder="Denominação legal da empresa"
              required
            />

            <Input
              label="NIF / identificação fiscal"
              name="taxId"
              placeholder="Número de identificação fiscal"
            />

            <div className="sm:col-span-2">
              <Select
                label="País"
                name="country"
                options={countryOptions}
                value={country}
                onChange={setCountry}
                required
              />
            </div>

            {country === "OTHER" && (
              <Input
                label="Nome do país"
                name="otherCountry"
                placeholder="Escreva o país"
                required
              />
            )}

            <Input
              label="Província / região"
              name="region"
              placeholder={
                country ? "Seleccione ou escreva a província / região" : "Seleccione primeiro o país"
              }
              disabled={!country}
            />

            <Input
              label="Cidade / município"
              name="city"
              placeholder={
                country ? "Seleccione ou escreva a cidade / município" : "Seleccione primeiro o país"
              }
              disabled={!country}
            />

            <div className="sm:col-span-2">
              <Input
                label="Morada da sede"
                name="address"
                placeholder="Morada completa da empresa"
              />
            </div>

            <Input
              label="Código postal"
              name="postalCode"
              placeholder="Código postal"
            />

            <Input
              label="Telefone da empresa"
              name="phone"
              type="tel"
              placeholder="Contacto telefónico"
            />

            <Input
              label="E-mail da empresa"
              name="email"
              type="email"
              placeholder="empresa@dominio.com"
            />

            <Input
              label="Site"
              name="website"
              type="url"
              placeholder="https://www.empresa.com"
            />

            <div className="sm:col-span-2">
              <Input
                label="Área de actividade"
                name="activityArea"
                placeholder="Ex.: Tecnologia, Construção, Saúde..."
              />
            </div>
          </div>

          <div className="mt-4 rounded-lg bg-background p-4">
            <p className="text-xs leading-5 text-muted">
              As listas geográficas dependem do país e da província. Se não
              encontrar a localidade, escolha «Outro / escrever».
            </p>

            <a
              href="https://atividade.hossidev.com/geography/sources.json"
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-2 text-xs font-medium text-brand-700 transition-colors hover:text-brand-900"
            >
              Fontes das listas geográficas
              <i className="fas fa-arrow-up-right-from-square text-[10px]" />
            </a>
          </div>
        </section>

        <div className="border-t border-gray-100" />

        {/* Logótipo */}
        <section>
          <h3 className="text-sm font-semibold text-gray-900">
            Logótipo da empresa
          </h3>

          <p className="mt-1 text-xs leading-5 text-muted">
            PNG/JPEG até 256 KB e 2048 × 2048 píxeis. O logótipo pode ser
            adicionado mais tarde.
          </p>

          <div className="mt-4 rounded-lg border border-dashed border-gray-300 p-4">
            <label className="flex cursor-pointer flex-col items-center justify-center gap-2 py-4 text-center">
              <i className="fas fa-cloud-arrow-up text-2xl text-muted" />

              <span className="text-sm font-medium text-gray-800">
                {logo ? logo.name : "Seleccionar logótipo"}
              </span>

              <span className="text-xs text-muted">
                Formatos PNG ou JPEG
              </span>

              <input
                type="file"
                accept="image/png,image/jpeg"
                onChange={handleLogoChange}
                className="sr-only"
              />
            </label>
          </div>

          {logoError && (
            <p className="mt-2 text-xs text-red-600" role="alert">
              {logoError}
            </p>
          )}
        </section>

        {/* Informação final */}
        <div className="rounded-lg border border-blue-100 bg-blue-50 p-4">
          <div className="flex items-start gap-3">
            <i className="fas fa-circle-info mt-0.5 text-sm text-blue-700" />

            <div>
              <p className="text-sm font-medium text-blue-900">
                Criar espaço de trabalho
              </p>

              <p className="mt-1 text-xs leading-5 text-blue-800">
                Será o administrador desta empresa. Os restantes utilizadores
                entram por convite. As métricas começam a zero e reflectem
                apenas os dados registados.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-5 text-muted sm:max-w-[55%]">
            Já recebeu um convite? Abra a ligação partilhada pelo administrador
            com a conta de e-mail associada.
          </p>

          <div className="flex shrink-0 gap-3">
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={handleClose}
            >
              Cancelar
            </Button>

            <Button type="submit" variant="primary" size="md">
              Criar espaço de trabalho
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  );
}
