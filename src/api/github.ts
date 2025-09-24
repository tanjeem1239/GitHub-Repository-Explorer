import type { Repo } from "@/types/repo";

const BASE_URL = "https://api.github.com";
const RESULTS_PER_PAGE = 9;

export async function fetchTrendingRepos(): Promise<{ items: Repo[]; total_count: number }> {
    const res = await fetch(
        `${BASE_URL}/search/repositories?q=stars:>10000&sort=stars&order=desc&per_page=${RESULTS_PER_PAGE}&page=1`
    );
    const data = await res.json();
    return data;
}

export async function searchRepos(query: string, page = 1): Promise<{ items: Repo[]; total_count: number }> {
    const res = await fetch(
        `${BASE_URL}/search/repositories?q=${encodeURIComponent(query)}&sort=stars&order=desc&per_page=${RESULTS_PER_PAGE}&page=${page}`
    );
    const data = await res.json();
    return data;
}
