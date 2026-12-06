"use client";

import { useEffect, useRef } from "react";

type CertificationFiltersProps = {
  years: string[];
  issuers: string[];
  search: string;
  selectedYears: string[];
  selectedIssuers: string[];
  active: boolean;
};

export function CertificationFilters({
  years,
  issuers,
  search,
  selectedYears,
  selectedIssuers,
  active,
}: CertificationFiltersProps) {
  const panel = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (panel.current && active) panel.current.open = true;
  }, [active]);

  return (
    <details className="filters" ref={panel}>
      <summary>Filter certifications</summary>
      <form className="filter-form" action="/certifications" method="get">
        <label htmlFor="cert-search">
          Search
          <input
            id="cert-search"
            name="search"
            type="search"
            defaultValue={search}
            placeholder="Title, issuer, or description"
          />
        </label>
        {years.length > 0 ? (
          <fieldset>
            <legend>Year</legend>
            {years.map((year) => (
              <label key={year}>
                <input
                  type="checkbox"
                  name="years"
                  value={year}
                  defaultChecked={selectedYears.includes(year)}
                />
                {year}
              </label>
            ))}
          </fieldset>
        ) : null}
        {issuers.length > 0 ? (
          <fieldset>
            <legend>Issuer</legend>
            {issuers.map((issuer) => (
              <label key={issuer}>
                <input
                  type="checkbox"
                  name="issuers"
                  value={issuer}
                  defaultChecked={selectedIssuers.includes(issuer)}
                />
                {issuer}
              </label>
            ))}
          </fieldset>
        ) : null}
        <div className="filter-actions">
          <button className="plate-button" type="submit">
            Apply filters
          </button>
          <a href="/certifications">Clear</a>
        </div>
      </form>
    </details>
  );
}
