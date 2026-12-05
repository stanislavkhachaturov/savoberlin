"use client";

import { useState, type FormEvent } from "react";
import { deliveryPriceRange, deliveryZone, type DeliveryZone } from "@/lib/delivery";
import { deliveryCalculator as copy } from "@/lib/site";
import { ArrowIcon } from "./icons";

type DeliveryResult = {
  zone: DeliveryZone;
  min: number;
  max: number;
};

export function DeliveryCalculator() {
  const [postalCode, setPostalCode] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState<DeliveryResult | null>(null);
  const invalid = submitted && !result;

  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    const code = postalCode.trim();
    const zone = deliveryZone(code);
    if (!zone) {
      setResult(null);
      return;
    }

    const { min, max } = deliveryPriceRange(zone);
    setResult({ zone, min, max });
  }

  return (
    <form className="delivery-calc" onSubmit={calculate} noValidate aria-labelledby="delivery-title">
      <h4 id="delivery-title">{copy.title}</h4>
      <div className="field">
        <label htmlFor="delivery-postal-code">{copy.postalCodeLabel}</label>
        <div className="delivery-calc-controls">
          <input
            id="delivery-postal-code"
            name="postal-code"
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            placeholder={copy.placeholder}
            value={postalCode}
            onChange={(event) => {
              setPostalCode(event.target.value);
              setSubmitted(false);
              setResult(null);
            }}
            aria-invalid={invalid}
            aria-describedby="delivery-feedback delivery-note"
            required
          />
          <button type="submit" className="btn btn-gold">
            {copy.submit} <ArrowIcon />
          </button>
        </div>
      </div>
      <div id="delivery-feedback" className="delivery-feedback" aria-live="polite" aria-atomic="true">
        {invalid && <p className="delivery-error">{copy.error}</p>}
        {result && (
          <div className="delivery-result">
            <div>
              <span>{copy.resultLabel}</span>
              <b>{copy[result.zone].label}</b>
            </div>
            <strong>
              {result.min} – {result.max} €
            </strong>
          </div>
        )}
      </div>
      <p className="delivery-note" id="delivery-note">{copy.note}</p>
    </form>
  );
}
