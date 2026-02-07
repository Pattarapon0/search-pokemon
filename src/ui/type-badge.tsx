import { TYPE_BADGE_CLASS } from "@/src/ui/styles";

export function TypeBadge({ type }: { type: string | undefined }) {
  return <span className={TYPE_BADGE_CLASS}>{type}</span>;
}

