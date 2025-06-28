import { MuseumAreaSkeleton } from "./_components/area-skeleton";
import { ColectionSkeleton } from "./_components/collection-skeleton";
import { MuseumSkeleton } from "./_components/museum-skeleton";

export default function MuseumLoadingPage() {
    return (
        <div className="grid gap-8">
            <MuseumSkeleton />
            <MuseumAreaSkeleton />
            <ColectionSkeleton />
        </div>
    );
}
