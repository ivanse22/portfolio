"use client";

export function QuadraLogo({
  size = 24,
  variant = "on-light",
}: {
  size?: number;
  variant?: "on-light" | "on-dark";
}) {
  const baseFill = variant === "on-dark" ? "#F3F4F2" : "#0B1E13";
  const voltFill = "#BDF300";

  return (
    <svg
      width={size}
      height={Math.round(size * 1.15)}
      viewBox="0 0 100 115"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Top-left: outer top-left rounded */}
      <path
        d="M0 36C0 16.118 16.118 0 36 0H42C44.209 0 46 1.791 46 4V42C46 44.209 44.209 46 42 46H4C1.791 46 0 44.209 0 42V36Z"
        fill={baseFill}
      />
      {/* Top-right: outer top-right rounded */}
      <path
        d="M54 4C54 1.791 55.791 0 58 0H64C83.882 0 100 16.118 100 36V42C100 44.209 98.209 46 96 46H58C55.791 46 54 44.209 54 42V4Z"
        fill={baseFill}
      />
      {/* Bottom-left: outer bottom-left rounded */}
      <path
        d="M0 58C0 55.791 1.791 54 4 54H42C44.209 54 46 55.791 46 58V96C46 98.209 44.209 100 42 100H36C16.118 100 0 83.882 0 64V58Z"
        fill={baseFill}
      />
      {/* Bottom-right: taller Volt petal with rounded inner top-left */}
      <path
        d="M54 90C54 70.118 70.118 54 90 54H96C98.209 54 100 55.791 100 58V111C100 113.209 98.209 115 96 115H58C55.791 115 54 113.209 54 111V90Z"
        fill={voltFill}
      />
    </svg>
  );
}
