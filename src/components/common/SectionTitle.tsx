import type { ReactNode } from "react";

type SectionTitleProps = {
  childeren: ReactNode;
};

function SectionTitle({ children }: SectionTitleProps) {
  return (
    <h3 className="text-headline-md font-normal [&_strong]: font-extrabold">
      {children}
    </h3>
  );
}

export default SectionTitle;
