// src/types/repo.ts
export type Repo = {
    id: number;
    name: string;
    owner: { login: string; avatar_url: string };
    stargazers_count: number;
    forks_count: number;
    description: string;
    html_url: string;
};
