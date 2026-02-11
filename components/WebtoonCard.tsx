import { Webtoon } from "@/lib/types";
import Image from "next/image";

export function WebtoonCard({ webtoon }: { webtoon: Webtoon }) {
    // Use unique tags from genre, skipping the first one if it's a long string
    // Handle cases where genre might be undefined
    const genreList = webtoon.genre || [];
    const tags = genreList.length > 1 ? genreList.slice(1).slice(0, 3) : [];

    return (
        <div className="group relative flex flex-col overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm transition-all hover:shadow-md hover:scale-[1.02]">
            <div className="aspect-[3/4] w-full overflow-hidden bg-muted">
                <Image
                    src={webtoon.thumbnail}
                    alt={webtoon.title}
                    width={300}
                    height={400}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    unoptimized // External images might need this or domain config
                />
                <div className="absolute top-2 right-2 flex gap-1">
                    <span className="rounded-md bg-black/60 px-2 py-0.5 text-xs font-medium text-white backdrop-blur-sm">
                        {webtoon.ageRating}
                    </span>
                </div>
            </div>
            <div className="flex flex-1 flex-col p-4">
                <h3 className="line-clamp-1 text-lg font-semibold tracking-tight">{webtoon.title}</h3>
                <p className="mb-2 text-sm text-muted-foreground">{webtoon.author}</p>
                <div className="mt-auto flex flex-wrap gap-1">
                    {tags.map((tag, index) => (
                        <span key={`${tag}-${index}`} className="px-2 py-1 text-xs rounded-full bg-secondary text-secondary-foreground">
                            #{tag}
                        </span>
                    ))}
                </div>
            </div>
            <a href={webtoon.link} target="_blank" rel="noopener noreferrer" className="absolute inset-0 z-10">
                <span className="sr-only">View {webtoon.title}</span>
            </a>
        </div>
    );
}
