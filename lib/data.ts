import { Webtoon } from "./types";
import webtoonsData from "@/data/webtoons.json";

export function getWebtoons(): Webtoon[] {
    return webtoonsData as Webtoon[];
}

export function searchWebtoons(query: string): Webtoon[] {
    const lowerQuery = query.toLowerCase();
    return getWebtoons().filter((webtoon) =>
        webtoon.title.toLowerCase().includes(lowerQuery) ||
        webtoon.author.toLowerCase().includes(lowerQuery) ||
        webtoon.genre.some((g) => g.toLowerCase().includes(lowerQuery))
    );
}
