"use client";

import { useId, useState } from "react";

type ProjectPreviewProps = {
  name: string;
  href: string;
  description: string;
  image: string | null;
};

export function ProjectPreview({ name, href, description, image }: ProjectPreviewProps) {
  const rawId = useId().replace(/:/g, "");
  const hintId = `project-preview-${rawId}`;
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(image) && !imageFailed;
  const summary = description || "No short description is on record.";

  return (
    <li className="work-row">
      <a
        href={href}
        {...({ interestfor: hintId } as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {name}
      </a>
      <button
        type="button"
        className="preview-toggle"
        {...({
          interestfor: hintId,
          popovertarget: hintId,
          popovertargetaction: "toggle",
        } as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        Preview
      </button>
      <div
        id={hintId}
        className="hovercard"
        {...({ popover: "hint" } as React.HTMLAttributes<HTMLDivElement>)}
      >
        {showImage ? (
          <img
            src={image ?? ""}
            alt={`${name} screenshot`}
            width={640}
            height={400}
            onError={() => setImageFailed(true)}
          />
        ) : (
          <p className="preview-missing">No screenshot on record.</p>
        )}
        <p>{summary}</p>
      </div>
    </li>
  );
}
