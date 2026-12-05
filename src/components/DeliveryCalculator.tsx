"use client";

import { useRef, useState, type FormEvent } from "react";
import { deliveryZone, randomDeliveryPrice, type DeliveryZone } from "@/lib/delivery";
import { deliveryCalculator as copy } from "@/lib/site";
import { ArrowIcon } from "./icons";

export function DeliveryCalculator() {
  const [postalCode, setPostalCode] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState<{ zone: DeliveryZone; price: number } | null>(null);
  const prices = useRef(new Map<string, number>());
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

    // Dieselbe PLZ behält ihren Richtpreis, solange die Seite geöffnet ist.
    const price = prices.current.get(code) ?? randomDeliveryPrice(zone);
    prices.current.set(code, price);
    setResult({ zone, price });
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
            <strong>{result.price} €</strong>
          </div>
        )}
      </div>
      <p className="delivery-note" id="delivery-note">{copy.note}</p>
    </form>
  );
}
