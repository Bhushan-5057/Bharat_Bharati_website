import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
  children?: ReactNode;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  as: Tag = "h2",
  className = "",
  children,
}: SectionHeadingProps) {
  const alignment =
    align === "left"
      ? "text-left items-start"
      : "text-center items-center mx-auto";

  return (
    <div className={`mb-8 md:mb-12 flex flex-col ${alignment} ${className}`}>
      {eyebrow ? <p className="eyebrow mb-3">{eyebrow}</p> : null}
      <Tag className="heading-section max-w-4xl">{title}</Tag>
      <div
        className={`mx-auto mt-4 h-1 w-24 rounded-full ${align === "left" ? "ml-0" : "mx-auto"}`}
        style={{
          background:
            "linear-gradient(to right, #FF9933, #FFFFFF, #138808)",
        }}
      />
      {description ? (
        <p className={`body-copy mt-5 ${align === "center" ? "mx-auto text-center" : ""}`}>
          {description}
        </p>
      ) : null}
      {children}
    </div>
  );
}
