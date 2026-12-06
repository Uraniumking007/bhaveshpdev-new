import { HintRoot } from "@/components/program/hint-root";
import { Mast } from "@/components/program/mast";
import "../program.css";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="program">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <div className="sheet">
        <Mast />
        <div id="content">{children}</div>
      </div>
      <HintRoot />
    </div>
  );
}
