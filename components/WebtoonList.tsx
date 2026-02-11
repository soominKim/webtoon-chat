"use client";

import { useState, useMemo } from "react";
import { Webtoon } from "@/lib/types";
import { WebtoonCard } from "./WebtoonCard";
import { Search } from "lucide-react";

interface WebtoonListProps {
    initialWebtoons: Webtoon[];
}

export function WebtoonList({ initialWebtoons }: WebtoonListProps) {
    const [query, setQuery] = useState("");

    const filteredWebtoons = useMemo(() => {
        if (!query) return initialWebtoons;
        const lowerQuery = query.toLowerCase();
        return initialWebtoons.filter(
            (w) =>
                w.title.toLowerCase().includes(lowerQuery) ||
                w.author.toLowerCase().includes(lowerQuery) ||
                w.genre.some((g) => g.toLowerCase().includes(lowerQuery))
        );
    }, [query, initialWebtoons]);

    return (
        <div className="space-y-6">
            <div className="sticky top-0 z-30 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 py-4">
                <div className="relative mx-auto max-w-2xl">
                    <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search webtoons, authors, or genres..."
                        className="w-full rounded-full border border-input bg-background pl-10 pr-4 py-3 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 shadow-sm"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {filteredWebtoons.map((webtoon, index) => (
                    // Using title + index as key because title might not be unique (e.g. slight variations or duplicates, though assuming unique for now)
                    // Ideally use ID, but JSON doesn't have ID.
                    <WebtoonCard key={webtoon.title + index} webtoon={webtoon} />
                ))}
            </div>

            {filteredWebtoons.length === 0 && (
                <div className="flex h-40 flex-col items-center justify-center text-center text-muted-foreground">
                    <p>No webtoons found.</p>
                </div>
            )}
        </div>
    );
}
