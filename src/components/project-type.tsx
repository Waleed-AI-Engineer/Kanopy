import type { ProjectType } from "@/lib/search";

export function ProjectTypeLabel({ type }: { type: ProjectType }) {
  return type === "government" ? (
    <span className="font-semibold text-leaf">Government</span>
  ) : (
    <span className="font-semibold text-software">Software</span>
  );
}

export function formatMoney(amount: number, compact = false) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: compact ? "compact" : "standard",
    maximumFractionDigits: compact ? 1 : 0,
  }).format(amount);
}
