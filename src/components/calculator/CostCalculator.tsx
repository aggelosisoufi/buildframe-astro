import { useMemo, useState } from "react";
import type { GlobalData } from "src/types/content";

type Locale = "en" | "el";
type CalculatorCopy = GlobalData["ui"]["calculator"];
type CalculatorSteps = CalculatorCopy["steps"];
type StepKey = keyof CalculatorSteps;

type PropertyType = "apartment" | "house" | "office" | "hotel";
type LocationZone = "attica" | "cyclades" | "peloponnese" | "other";
type RenovationScope = "light" | "standard" | "full";
type KitchenWork = "none" | "refresh" | "replace";
type FlooringWork = "keep" | "partial" | "full";
type MepWork = "minor" | "partial" | "full";
type EnergyUpgrade = "none" | "some" | "full";

interface Answers {
  propertyType?: PropertyType;
  location?: LocationZone;
  areaM2: number;
  scope?: RenovationScope;
  bedrooms: number;
  bathrooms: number;
  kitchen?: KitchenWork;
  flooring?: FlooringWork;
  mep?: MepWork;
  energy?: EnergyUpgrade;
  name: string;
  email: string;
  phone: string;
  notes: string;
}

interface Props {
  locale: Locale;
  action: string;
  copy: CalculatorCopy;
}

function clampInt(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, Math.round(value)));
}

function formatCurrency(locale: Locale, amount: number) {
  const normalizedLocale = locale === "el" ? "el-GR" : "en-US";
  return new Intl.NumberFormat(normalizedLocale, {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function buildEstimate(answers: Answers) {
  const area = Math.max(10, answers.areaM2);

  const baseRateByScope: Record<RenovationScope, number> = {
    light: 550,
    standard: 850,
    full: 1150,
  };

  const propertyMultiplier: Record<PropertyType, number> = {
    apartment: 1,
    house: 1.08,
    office: 1.03,
    hotel: 1.18,
  };

  const locationMultiplier: Record<LocationZone, number> = {
    attica: 1,
    cyclades: 1.18,
    peloponnese: 1.06,
    other: 1.1,
  };

  const scope = answers.scope ?? "standard";
  const propertyType = answers.propertyType ?? "apartment";
  const location = answers.location ?? "attica";

  let rate = baseRateByScope[scope];
  rate *= propertyMultiplier[propertyType];
  rate *= locationMultiplier[location];

  const kitchenAdd: Record<KitchenWork, number> = {
    none: 0,
    refresh: 65,
    replace: 140,
  };

  const flooringAdd: Record<FlooringWork, number> = {
    keep: 0,
    partial: 55,
    full: 120,
  };

  const mepAdd: Record<MepWork, number> = {
    minor: 0,
    partial: 70,
    full: 150,
  };

  const energyAdd: Record<EnergyUpgrade, number> = {
    none: 0,
    some: 55,
    full: 140,
  };

  const kitchen = answers.kitchen ?? "refresh";
  const flooring = answers.flooring ?? "partial";
  const mep = answers.mep ?? "partial";
  const energy = answers.energy ?? "some";

  rate += kitchenAdd[kitchen];
  rate += flooringAdd[flooring];
  rate += mepAdd[mep];
  rate += energyAdd[energy];

  // Light adjustment based on room count to avoid underestimating small-but-complex layouts.
  const complexity = 1 + Math.min(0.12, (answers.bathrooms * 0.025 + answers.bedrooms * 0.01));
  const total = area * rate * complexity;

  const roundTo = 100;
  const center = Math.round(total / roundTo) * roundTo;
  const min = Math.round((total * 0.9) / roundTo) * roundTo;
  const max = Math.round((total * 1.12) / roundTo) * roundTo;

  return { min, max, center };
}

function toMessage(
  locale: Locale,
  t: GlobalData["ui"]["calculator"],
  answers: Answers,
  estimate: ReturnType<typeof buildEstimate>,
) {
  const steps = t.steps;
  const propertyTypeLabel =
    answers.propertyType ? steps.propertyType.options[answers.propertyType] : "-";
  const locationLabel = answers.location ? steps.location.options[answers.location] : "-";
  const scopeLabel = answers.scope ? steps.scope.options[answers.scope] : "-";
  const kitchenLabel = answers.kitchen ? steps.kitchen.options[answers.kitchen] : "-";
  const flooringLabel = answers.flooring ? steps.flooring.options[answers.flooring] : "-";
  const mepLabel = answers.mep ? steps.mep.options[answers.mep] : "-";
  const energyLabel = answers.energy ? steps.energy.options[answers.energy] : "-";

  const lines = [
    "Calculator estimate request",
    `Locale: ${locale}`,
    "",
    `${steps.propertyType.title}: ${propertyTypeLabel}`,
    `${steps.location.title}: ${locationLabel}`,
    `${steps.area.label}: ${answers.areaM2} ${steps.area.unit}`,
    `${steps.scope.title}: ${scopeLabel}`,
    `${steps.bedrooms.label}: ${answers.bedrooms}`,
    `${steps.bathrooms.label}: ${answers.bathrooms}`,
    `${steps.kitchen.title}: ${kitchenLabel}`,
    `${steps.flooring.title}: ${flooringLabel}`,
    `${steps.mep.title}: ${mepLabel}`,
    `${steps.energy.title}: ${energyLabel}`,
    "",
    `${t.resultTitle}: ${formatCurrency(locale, estimate.min)} – ${formatCurrency(locale, estimate.max)}`,
    "",
    answers.notes.trim() ? `Notes: ${answers.notes.trim()}` : "Notes: -",
  ];

  return lines.join("\n");
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function isPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 6;
}

export default function CostCalculator({ locale, action, copy }: Props) {
  const t = copy;
  const steps = t.steps;
  const stepKeys = [
    "propertyType",
    "location",
    "area",
    "scope",
    "bedrooms",
    "bathrooms",
    "kitchen",
    "flooring",
    "mep",
    "energy",
    "contact",
  ] as const satisfies readonly StepKey[];

  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({
    areaM2: 85,
    bedrooms: 2,
    bathrooms: 1,
    name: "",
    email: "",
    phone: "",
    notes: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<
    | { kind: "idle" }
    | { kind: "success" }
    | { kind: "error"; message?: string }
  >({ kind: "idle" });

  const stepKey = stepKeys[stepIndex];
  const estimate = useMemo(() => buildEstimate(answers), [answers]);
  const progress = (stepIndex + 1) / stepKeys.length;

  const canGoBack = stepIndex > 0 && status.kind !== "success";
  const canReset = stepKey === "contact" && status.kind === "success";
  const canGoNext = status.kind !== "success" && stepIndex < stepKeys.length - 1;

  const stepIsComplete = useMemo(() => {
    switch (stepKey) {
      case "propertyType":
        return Boolean(answers.propertyType);
      case "location":
        return Boolean(answers.location);
      case "scope":
        return Boolean(answers.scope);
      case "kitchen":
        return Boolean(answers.kitchen);
      case "flooring":
        return Boolean(answers.flooring);
      case "mep":
        return Boolean(answers.mep);
      case "energy":
        return Boolean(answers.energy);
      case "contact":
        return (
          answers.name.trim().length > 1 &&
          isEmail(answers.email) &&
          isPhone(answers.phone)
        );
      default:
        return true;
    }
  }, [answers, stepKey]);

  function goNext() {
    if (!canGoNext || !stepIsComplete) return;
    setStepIndex((idx) => Math.min(stepKeys.length - 1, idx + 1));
    setStatus({ kind: "idle" });
  }

  function goBack() {
    if (!canGoBack) return;
    setStepIndex((idx) => Math.max(0, idx - 1));
    setStatus({ kind: "idle" });
  }

  function reset() {
    setStepIndex(0);
    setAnswers({
      areaM2: 85,
      bedrooms: 2,
      bathrooms: 1,
      name: "",
      email: "",
      phone: "",
      notes: "",
    });
    setIsSubmitting(false);
    setStatus({ kind: "idle" });
  }

  async function submit() {
    if (stepKey !== "contact" || isSubmitting || !stepIsComplete) return;

    setIsSubmitting(true);
    setStatus({ kind: "idle" });
    try {
      const message = toMessage(locale, t, answers, estimate);
      const formData = new FormData();
      formData.set("name", answers.name);
      formData.set("email", answers.email);
      formData.set("phone", answers.phone);
      formData.set("message", message);

      const response = await fetch(action, {
        method: "POST",
        body: formData,
      });

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; message?: string }
        | null;

      if (!response.ok || data?.ok === false) {
        throw new Error(data?.message || "Request failed");
      }

      setStatus({ kind: "success" });
    } catch (error) {
      const message = error instanceof Error ? error.message : undefined;
      setStatus({ kind: "error", message });
    } finally {
      setIsSubmitting(false);
    }
  }

  const step = steps[stepKey];
  const propertyTypeStep = steps.propertyType;
  const locationStep = steps.location;
  const areaStep = steps.area;
  const scopeStep = steps.scope;
  const bedroomsStep = steps.bedrooms;
  const bathroomsStep = steps.bathrooms;
  const kitchenStep = steps.kitchen;
  const flooringStep = steps.flooring;
  const mepStep = steps.mep;
  const energyStep = steps.energy;

  return (
    <div className="calc" data-locale={locale}>
      <div className="calc-progress">
        <div className="calc-progress-row">
          <span className="calc-progress-label">
            {t.stepLabel} {stepIndex + 1}/{stepKeys.length}
          </span>
          <span className="calc-progress-title">{step.title}</span>
        </div>
        <div className="calc-progress-bar" aria-hidden="true">
          <span
            className="calc-progress-bar-fill"
            style={{ width: `${Math.round(progress * 100)}%` }}
          ></span>
        </div>
      </div>

      <div className="calc-card">
        <div className="calc-card-head">
          <h2 className="calc-title">{step.title}</h2>
          <p className="calc-desc">{step.description}</p>
        </div>

        {stepKey === "propertyType" ? (
          <fieldset className="calc-fieldset">
            <legend className="visually-hidden">{propertyTypeStep.title}</legend>
            <div className="calc-options">
              {(
                [
                  ["apartment", propertyTypeStep.options.apartment],
                  ["house", propertyTypeStep.options.house],
                  ["office", propertyTypeStep.options.office],
                  ["hotel", propertyTypeStep.options.hotel],
                ] as const
              ).map(([value, label]) => (
                <label className="calc-option" key={value}>
                  <input
                    type="radio"
                    name="propertyType"
                    value={value}
                    checked={answers.propertyType === value}
                    onChange={() =>
                      setAnswers((prev) => ({ ...prev, propertyType: value }))
                    }
                  />
                  <span className="calc-option-box">
                    <span className="calc-option-title">{label}</span>
                    <span className="calc-option-meta">{t.required}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        {stepKey === "location" ? (
          <fieldset className="calc-fieldset">
            <legend className="visually-hidden">{locationStep.title}</legend>
            <div className="calc-options">
              {(
                [
                  ["attica", locationStep.options.attica],
                  ["cyclades", locationStep.options.cyclades],
                  ["peloponnese", locationStep.options.peloponnese],
                  ["other", locationStep.options.other],
                ] as const
              ).map(([value, label]) => (
                <label className="calc-option" key={value}>
                  <input
                    type="radio"
                    name="location"
                    value={value}
                    checked={answers.location === value}
                    onChange={() =>
                      setAnswers((prev) => ({ ...prev, location: value }))
                    }
                  />
                  <span className="calc-option-box">
                    <span className="calc-option-title">{label}</span>
                    <span className="calc-option-meta">{t.required}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        {stepKey === "area" ? (
          <div className="calc-range">
            <div className="calc-range-head">
              <span className="calc-range-label">{areaStep.label}</span>
              <output className="calc-range-value">
                {answers.areaM2} {areaStep.unit}
              </output>
            </div>
            <input
              className="calc-range-input"
              type="range"
              min={20}
              max={400}
              step={1}
              value={answers.areaM2}
              onChange={(event) =>
                setAnswers((prev) => ({
                  ...prev,
                  areaM2: clampInt(Number(event.target.value), 20, 400),
                }))
              }
            />
          </div>
        ) : null}

        {stepKey === "scope" ? (
          <fieldset className="calc-fieldset">
            <legend className="visually-hidden">{scopeStep.title}</legend>
            <div className="calc-options">
              {(
                [
                  ["light", scopeStep.options.light],
                  ["standard", scopeStep.options.standard],
                  ["full", scopeStep.options.full],
                ] as const
              ).map(([value, label]) => (
                <label className="calc-option" key={value}>
                  <input
                    type="radio"
                    name="scope"
                    value={value}
                    checked={answers.scope === value}
                    onChange={() => setAnswers((prev) => ({ ...prev, scope: value }))}
                  />
                  <span className="calc-option-box">
                    <span className="calc-option-title">{label}</span>
                    <span className="calc-option-meta">{t.required}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        {stepKey === "bedrooms" ? (
          <div className="calc-range">
            <div className="calc-range-head">
              <span className="calc-range-label">{bedroomsStep.label}</span>
              <output className="calc-range-value">{answers.bedrooms}</output>
            </div>
            <input
              className="calc-range-input"
              type="range"
              min={0}
              max={7}
              step={1}
              value={answers.bedrooms}
              onChange={(event) =>
                setAnswers((prev) => ({
                  ...prev,
                  bedrooms: clampInt(Number(event.target.value), 0, 7),
                }))
              }
            />
          </div>
        ) : null}

        {stepKey === "bathrooms" ? (
          <div className="calc-range">
            <div className="calc-range-head">
              <span className="calc-range-label">{bathroomsStep.label}</span>
              <output className="calc-range-value">{answers.bathrooms}</output>
            </div>
            <input
              className="calc-range-input"
              type="range"
              min={0}
              max={5}
              step={1}
              value={answers.bathrooms}
              onChange={(event) =>
                setAnswers((prev) => ({
                  ...prev,
                  bathrooms: clampInt(Number(event.target.value), 0, 5),
                }))
              }
            />
          </div>
        ) : null}

        {stepKey === "kitchen" ? (
          <fieldset className="calc-fieldset">
            <legend className="visually-hidden">{kitchenStep.title}</legend>
            <div className="calc-options">
              {(
                [
                  ["none", kitchenStep.options.none],
                  ["refresh", kitchenStep.options.refresh],
                  ["replace", kitchenStep.options.replace],
                ] as const
              ).map(([value, label]) => (
                <label className="calc-option" key={value}>
                  <input
                    type="radio"
                    name="kitchen"
                    value={value}
                    checked={answers.kitchen === value}
                    onChange={() =>
                      setAnswers((prev) => ({ ...prev, kitchen: value }))
                    }
                  />
                  <span className="calc-option-box">
                    <span className="calc-option-title">{label}</span>
                    <span className="calc-option-meta">{t.required}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        {stepKey === "flooring" ? (
          <fieldset className="calc-fieldset">
            <legend className="visually-hidden">{flooringStep.title}</legend>
            <div className="calc-options">
              {(
                [
                  ["keep", flooringStep.options.keep],
                  ["partial", flooringStep.options.partial],
                  ["full", flooringStep.options.full],
                ] as const
              ).map(([value, label]) => (
                <label className="calc-option" key={value}>
                  <input
                    type="radio"
                    name="flooring"
                    value={value}
                    checked={answers.flooring === value}
                    onChange={() =>
                      setAnswers((prev) => ({ ...prev, flooring: value }))
                    }
                  />
                  <span className="calc-option-box">
                    <span className="calc-option-title">{label}</span>
                    <span className="calc-option-meta">{t.required}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        {stepKey === "mep" ? (
          <fieldset className="calc-fieldset">
            <legend className="visually-hidden">{mepStep.title}</legend>
            <div className="calc-options">
              {(
                [
                  ["minor", mepStep.options.minor],
                  ["partial", mepStep.options.partial],
                  ["full", mepStep.options.full],
                ] as const
              ).map(([value, label]) => (
                <label className="calc-option" key={value}>
                  <input
                    type="radio"
                    name="mep"
                    value={value}
                    checked={answers.mep === value}
                    onChange={() => setAnswers((prev) => ({ ...prev, mep: value }))}
                  />
                  <span className="calc-option-box">
                    <span className="calc-option-title">{label}</span>
                    <span className="calc-option-meta">{t.required}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        {stepKey === "energy" ? (
          <fieldset className="calc-fieldset">
            <legend className="visually-hidden">{energyStep.title}</legend>
            <div className="calc-options">
              {(
                [
                  ["none", energyStep.options.none],
                  ["some", energyStep.options.some],
                  ["full", energyStep.options.full],
                ] as const
              ).map(([value, label]) => (
                <label className="calc-option" key={value}>
                  <input
                    type="radio"
                    name="energy"
                    value={value}
                    checked={answers.energy === value}
                    onChange={() =>
                      setAnswers((prev) => ({ ...prev, energy: value }))
                    }
                  />
                  <span className="calc-option-box">
                    <span className="calc-option-title">{label}</span>
                    <span className="calc-option-meta">{t.required}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        {stepKey === "contact" ? (
          <div className="calc-contact">
            <div className="calc-result">
              <span className="calc-result-label">{t.resultTitle}</span>
              <span className="calc-result-value">
                {formatCurrency(locale, estimate.min)} –{" "}
                {formatCurrency(locale, estimate.max)}
              </span>
              <p className="calc-result-hint">{t.resultHint}</p>
            </div>

            <div className="calc-contact-grid">
              <h3 className="calc-subtitle">{t.formTitle}</h3>
              <div className="calc-form">
                <label className="form-field">
                  <span>{t.name}</span>
                  <input
                    value={answers.name}
                    onChange={(event) =>
                      setAnswers((prev) => ({ ...prev, name: event.target.value }))
                    }
                    autoComplete="name"
                  />
                </label>

                <label className="form-field">
                  <span>{t.email}</span>
                  <input
                    type="email"
                    value={answers.email}
                    onChange={(event) =>
                      setAnswers((prev) => ({ ...prev, email: event.target.value }))
                    }
                    autoComplete="email"
                    inputMode="email"
                  />
                </label>

                <label className="form-field">
                  <span>{t.phone}</span>
                  <input
                    type="tel"
                    value={answers.phone}
                    onChange={(event) =>
                      setAnswers((prev) => ({ ...prev, phone: event.target.value }))
                    }
                    autoComplete="tel"
                    inputMode="tel"
                  />
                </label>

                <label className="form-field">
                  <span>
                    {t.notes} <span className="calc-optional">({t.optional})</span>
                  </span>
                  <textarea
                    value={answers.notes}
                    onChange={(event) =>
                      setAnswers((prev) => ({ ...prev, notes: event.target.value }))
                    }
                    placeholder={t.notesPlaceholder}
                  ></textarea>
                </label>
              </div>

              {status.kind === "success" ? (
                <div className="calc-alert calc-alert--success" role="status">
                  <strong>{t.sentTitle}</strong>
                  <p>{t.sentBody}</p>
                </div>
              ) : null}

              {status.kind === "error" ? (
                <div className="calc-alert calc-alert--error" role="alert">
                  <strong>{t.errorTitle}</strong>
                  <p>{status.message || t.errorBody}</p>
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>

      <div className="calc-actions">
        {stepKey === "contact" ? (
          <>
            {canReset ? (
              <button className="btn btn-outline" type="button" onClick={reset}>
                {t.startOver}
              </button>
            ) : (
              <button
                className="calc-pager-btn"
                type="button"
                onClick={goBack}
                disabled={!canGoBack}
              >
                <span className="calc-pager-icon" aria-hidden="true">{"<"}</span>
                <span>{t.back}</span>
              </button>
            )}

            <button
              className="btn"
              type="button"
              onClick={submit}
              disabled={isSubmitting || !stepIsComplete || status.kind === "success"}
            >
              {isSubmitting ? t.sending : t.submit}
            </button>
          </>
        ) : (
          <div className="calc-pager" role="group" aria-label={`${t.back} / ${t.next}`}>
            <button
              className="calc-pager-btn"
              type="button"
              onClick={goBack}
              disabled={!canGoBack}
            >
              <span className="calc-pager-icon" aria-hidden="true">{"<"}</span>
              <span>{t.back}</span>
            </button>
            <span className="calc-pager-divider" aria-hidden="true"></span>
            <button
              className="calc-pager-btn"
              type="button"
              onClick={goNext}
              disabled={!canGoNext || !stepIsComplete}
            >
              <span>{t.next}</span>
              <span className="calc-pager-icon" aria-hidden="true">{">"}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
