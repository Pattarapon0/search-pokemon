import { CARD_CLASS } from "@/src/ui/styles";
import { SkeletonBlock } from "@/src/ui/skeleton-block";

function SkeletonBadgeGroup({
  groupKey,
  itemCount,
}: {
  groupKey: string;
  itemCount: number;
}) {
  return (
    <div className="space-y-2">
      <SkeletonBlock className="h-4 w-12" />
      <div className="flex gap-2">
        {Array.from({ length: itemCount }).map((_, index) => (
          <SkeletonBlock key={`${groupKey}-${index}`} className="h-5.5 w-12" />
        ))}
      </div>
    </div>
  );
}

export function PokemonDetailsSkeleton() {
  return (
    <>
      <section
        className={`grid gap-4 sm:grid-cols-[180px_1fr] ${CARD_CLASS}`}
        style={{ viewTransitionName: "pokemon-card" }}
      >
        <SkeletonBlock
          className="h-[180px] w-[180px]"
          style={{ viewTransitionName: "pokemon-image" }}
        />
        <div className="space-y-3">
          <SkeletonBlock
            className="h-7 w-56"
            style={{ viewTransitionName: "pokemon-title" }}
          />
          <SkeletonBlock className="h-4 w-40" />
          <div className="grid gap-2 sm:grid-cols-2">
            {Array.from({ length: 5 }).map((_, index) => (
              <SkeletonBlock
                key={`stat-${index}`}
                className={`h-4 ${index === 4 ? "sm:col-span-2" : ""}`}
              />
            ))}
          </div>
          <SkeletonBadgeGroup groupKey="type" itemCount={2} />
          <SkeletonBadgeGroup groupKey="resistant" itemCount={3} />
          <SkeletonBadgeGroup groupKey="weak" itemCount={3} />
        </div>
      </section>

      <section className={`grid gap-4 sm:grid-cols-2 ${CARD_CLASS}`}>
        <div className="space-y-2">
          <SkeletonBlock className="h-6 w-28" />
          <div className="space-y-1">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={`fast-row-${index}`}
                className="flex items-center gap-2"
              >
                <SkeletonBlock className="h-4 w-24" />
                <SkeletonBlock className="h-5.5 w-14" />
                <SkeletonBlock className="h-4 w-6" />
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <SkeletonBlock className="h-6 w-32" />
          <div className="space-y-1">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={`special-row-${index}`}
                className="flex items-center gap-2"
              >
                <SkeletonBlock className="h-4 w-24" />
                <SkeletonBlock className="h-5.5 w-14" />
                <SkeletonBlock className="h-4 w-6" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={CARD_CLASS}>
        <SkeletonBlock className="mb-3 h-6 w-28" />
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={`evo-${index}`}
              className="w-[140px] rounded border border-zinc-200 p-2 dark:border-zinc-800"
            >
              <SkeletonBlock className="mb-1 aspect-square w-full rounded" />
              <SkeletonBlock className="h-4 w-24" />
              <div className="mt-1 flex gap-1">
                <SkeletonBlock className="h-5.5 w-12" />
                <SkeletonBlock className="h-5.5 w-12" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
