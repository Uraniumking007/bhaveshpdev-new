"use client";

import { useEffect, useRef } from "react";

type ProjectFiltersProps = {
  technologies: string[];
  categories: string[];
  search: string;
  selectedTech: string[];
  selectedCategories: string[];
  completed: boolean;
  ongoing: boolean;
  active: boolean;
};

function checked(selected: string[], value: string) {
  return selected.some((item) => item.toLowerCase() === value.toLowerCase());
}

export function ProjectFilters({
  technologies,
  categories,
  search,
  selectedTech,
  selectedCategories,
  completed,
  ongoing,
  active,
}: ProjectFiltersProps) {
  const panel = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (panel.current && active) panel.current.open = true;
  }, [active]);

  return (
    <details className="filters" ref={panel}>
      <summary>Filter projects</summary>
      <form className="filter-form" action="/projects" method="get">
        <label htmlFor="project-search">
          Search
          <input
            id="project-search"
            name="search"
            type="search"
            defaultValue={search}
            placeholder="Name, description, or tool"
          />
        </label>
        <fieldset>
          <legend>Status</legend>
          <input type="hidden" name="completed" value="false" />
          <input type="hidden" name="ongoing" value="false" />
          <label>
            <input type="checkbox" name="completed" value="true" defaultChecked={completed} />
            Completed
          </label>
          <label>
            <input type="checkbox" name="ongoing" value="true" defaultChecked={ongoing} />
            In progress
          </label>
        </fieldset>
        {categories.length > 0 ? (
          <fieldset>
            <legend>Categories</legend>
            {categories.map((category) => (
              <label key={category}>
                <input
                  type="checkbox"
                  name="categories"
                  value={category}
                  defaultChecked={checked(selectedCategories, category)}
                />
                {category}
              </label>
            ))}
          </fieldset>
        ) : null}
        {technologies.length > 0 ? (
          <fieldset>
            <legend>Tools</legend>
            {technologies.map((tech) => (
              <label key={tech}>
                <input
                  type="checkbox"
                  name="tech"
                  value={tech}
                  defaultChecked={checked(selectedTech, tech)}
                />
                {tech}
              </label>
            ))}
          </fieldset>
        ) : null}
        <div className="filter-actions">
          <button className="plate-button" type="submit">
            Apply filters
          </button>
          <a href="/projects">Clear</a>
        </div>
      </form>
    </details>
  );
}
