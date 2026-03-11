"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { MapPin, Loader2, AlertTriangle, CheckCircle2, X } from "lucide-react";

interface Suggestion {
  place_name: string;
  id: string;
  inServiceArea: boolean;
}

interface AddressAutocompleteProps {
  value: string;
  onChange: (address: string, confirmed: boolean) => void;
  required?: boolean;
}

export default function AddressAutocomplete({
  value,
  onChange,
  required,
}: AddressAutocompleteProps) {
  const [query, setQuery] = useState(value);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [serviceAreaWarning, setServiceAreaWarning] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [activeIndex, setActiveIndex] = useState(-1);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const fetchSuggestions = useCallback(async (q: string) => {
    if (q.trim().length < 2) {
      setSuggestions([]);
      setOpen(false);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(
        `/api/address/autocomplete?q=${encodeURIComponent(q)}`
      );
      const data = await res.json();
      setSuggestions(data.suggestions ?? []);
      setOpen(true);
      setActiveIndex(-1);
    } catch {
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    setConfirmed(false);
    setServiceAreaWarning(false);
    onChange(val, false);

    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => fetchSuggestions(val), 300);
  };

  const handleSelect = (suggestion: Suggestion) => {
    setQuery(suggestion.place_name);
    setConfirmed(true);
    setOpen(false);
    setSuggestions([]);
    setServiceAreaWarning(!suggestion.inServiceArea);
    onChange(suggestion.place_name, suggestion.inServiceArea);
  };

  const handleClear = () => {
    setQuery("");
    setConfirmed(false);
    setServiceAreaWarning(false);
    setSuggestions([]);
    setOpen(false);
    onChange("", false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open || suggestions.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && activeIndex >= 0) {
      e.preventDefault();
      handleSelect(suggestions[activeIndex]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <div className="relative">
        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => suggestions.length > 0 && setOpen(true)}
          placeholder="Start typing your address…"
          required={required}
          autoComplete="off"
          className={`w-full rounded-lg border px-3 py-2.5 pl-9 pr-9 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors ${
            confirmed && !serviceAreaWarning
              ? "border-green-400 bg-green-50"
              : serviceAreaWarning
              ? "border-yellow-400 bg-yellow-50"
              : "border-border"
          }`}
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2">
          {loading ? (
            <Loader2 className="h-4 w-4 text-muted animate-spin" />
          ) : confirmed && !serviceAreaWarning ? (
            <CheckCircle2 className="h-4 w-4 text-green-600" />
          ) : query ? (
            <button
              type="button"
              onClick={handleClear}
              className="text-muted hover:text-foreground"
              aria-label="Clear address"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>
      </div>

      {/* Dropdown */}
      {open && suggestions.length > 0 && (
        <ul
          ref={listRef}
          role="listbox"
          className="absolute z-50 mt-1 w-full rounded-lg border border-border bg-white shadow-lg overflow-hidden"
        >
          {suggestions.map((s, i) => (
            <li
              key={s.id}
              role="option"
              aria-selected={i === activeIndex}
              onMouseDown={() => handleSelect(s)}
              onMouseEnter={() => setActiveIndex(i)}
              className={`flex items-start gap-2.5 px-3 py-2.5 cursor-pointer text-sm transition-colors ${
                i === activeIndex ? "bg-primary-light" : "hover:bg-gray-50"
              }`}
            >
              <MapPin className="h-4 w-4 text-muted shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <span className="block truncate">{s.place_name}</span>
                {!s.inServiceArea && (
                  <span className="text-xs text-yellow-600 flex items-center gap-1 mt-0.5">
                    <AlertTriangle className="h-3 w-3" />
                    May be outside West Rushville
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Status messages */}
      {confirmed && !serviceAreaWarning && (
        <p className="mt-1 text-xs text-green-700 flex items-center gap-1">
          <CheckCircle2 className="h-3 w-3" />
          Address confirmed — you&apos;re in the service area!
        </p>
      )}
      {serviceAreaWarning && (
        <p className="mt-1 text-xs text-yellow-700 flex items-center gap-1">
          <AlertTriangle className="h-3 w-3" />
          This address may not be in West Rushville, OH. Please select a
          different address or contact us for help.
        </p>
      )}
      {!confirmed && !loading && (
        <p className="mt-1 text-xs text-muted">
          Type your address and select from the suggestions
        </p>
      )}
    </div>
  );
}
