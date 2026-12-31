"use client";

import { useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import {
  loadPlacesLibrary,
  type PlaceAutocompleteElementInstance,
  type PlacePredictionSelectEvent,
} from "@/lib/google-maps-loader";

/** Anthem, Henderson — Mapcarta place centroid, used only to bias suggestions. */
const ANTHEM_CENTER = { lat: 35.95451, lng: -115.09325 };
const ANTHEM_BIAS_RADIUS_METERS = 15000;

export interface AddressAutocompleteProps {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
}

export function AddressAutocomplete({
  id,
  name,
  label,
  value,
  onChange,
  required = false,
  disabled = false,
  placeholder = "Start typing a street address",
}: AddressAutocompleteProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const fallbackRef = useRef<HTMLInputElement>(null);
  const elementRef = useRef<PlaceAutocompleteElementInstance | null>(null);
  const onChangeRef = useRef(onChange);
  const [widgetReady, setWidgetReady] = useState(false);
  const [restoreFocus, setRestoreFocus] = useState(false);
  const [useFallback, setUseFallback] = useState(
    !process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
  );

  onChangeRef.current = onChange;

  useEffect(() => {
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    if (!apiKey) {
      setUseFallback(true);
      return;
    }
    const mapsApiKey = apiKey;

    let cancelled = false;
    const host = hostRef.current;

    async function mountWidget() {
      try {
        const { PlaceAutocompleteElement } =
          await loadPlacesLibrary(mapsApiKey);
        if (cancelled || !host) {
          return;
        }

        const element = new PlaceAutocompleteElement({
          includedRegionCodes: ["us"],
          includedPrimaryTypes: ["street_address", "premise", "subpremise"],
          locationBias: {
            center: ANTHEM_CENTER,
            radius: ANTHEM_BIAS_RADIUS_METERS,
          },
          placeholder,
          requestedRegion: "us",
        });

        element.id = id;
        element.setAttribute("name", name);
        element.value = value;
        element.disabled = disabled;

        const syncTypedValue = () => {
          onChangeRef.current(element.value);
        };

        const keepTypedValue = () => {
          const typed = element.value.trim();
          if (typed) {
            onChangeRef.current(typed);
          }
        };

        const handleSelect = async (event: Event) => {
          const selectEvent = event as PlacePredictionSelectEvent;
          try {
            const place = selectEvent.placePrediction.toPlace();
            await place.fetchFields({ fields: ["formattedAddress"] });
            const formatted = place.formattedAddress?.trim();
            if (formatted) {
              element.value = formatted;
              onChangeRef.current(formatted);
              return;
            }
          } catch {
            // Keep the typed or predicted text if place details fail.
          }
          onChangeRef.current(element.value);
        };

        const handleError = () => {
          if (!cancelled) {
            keepTypedValue();
            setRestoreFocus(true);
            setUseFallback(true);
            setWidgetReady(false);
          }
        };

        element.addEventListener("input", syncTypedValue);
        element.addEventListener("change", syncTypedValue);
        element.addEventListener("gmp-select", handleSelect);
        element.addEventListener("gmp-error", handleError);

        host.replaceChildren(element);
        elementRef.current = element;
        if (!cancelled) {
          setWidgetReady(true);
        }
      } catch {
        if (!cancelled) {
          setUseFallback(true);
        }
      }
    }

    void mountWidget();

    return () => {
      cancelled = true;
      elementRef.current = null;
      host?.replaceChildren();
    };
    // Mount once per field. Value and disabled sync in later effects.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, name, placeholder]);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) {
      return;
    }
    if (element.value !== value) {
      element.value = value;
    }
    element.disabled = disabled;
  }, [disabled, value, widgetReady]);

  useEffect(() => {
    if (useFallback && restoreFocus) {
      fallbackRef.current?.focus();
      setRestoreFocus(false);
    }
  }, [restoreFocus, useFallback]);

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1 block text-sm font-medium text-slate-900"
      >
        {label}
        {required ? <span className="text-red-500"> *</span> : null}
      </label>
      {useFallback ? (
        <Input
          ref={fallbackRef}
          id={id}
          name={name}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          required={required}
          disabled={disabled}
          placeholder={placeholder}
          autoComplete="street-address"
          maxLength={300}
          className="text-slate-900"
        />
      ) : (
        <div
          ref={hostRef}
          className="address-autocomplete"
          aria-busy={!widgetReady}
        />
      )}
    </div>
  );
}
