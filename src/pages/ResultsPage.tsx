import React, { useState, useEffect } from "react";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Star, GitFork, Github } from "lucide-react";
import { useNavigate } from 'react-router-dom';
import { fetchTrendingRepos, searchRepos } from "@/api/github";
import type { Repo } from "@/types/repo";
const RESULTS_PER_PAGE = 9;

const ResultsPage: React.FC = () => {
    const [search, setSearch] = useState("");
    const [repos, setRepos] = useState<Repo[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [page, setPage] = useState(1);
    const [totalCount, setTotalCount] = useState(0);
    const [showTrending, setShowTrending] = useState(true);

    const navigate = useNavigate();

    // Fetch trending repos on mount
    useEffect(() => {
        const fetchTrending = async () => {
            setLoading(true);
            setError("");
            try {
                const data = await fetchTrendingRepos();
                if (data.items) {
                    setRepos(data.items);
                    setTotalCount(data.total_count);
                } else {
                    setRepos([]);
                    setError("No trending repositories found.");
                    setTotalCount(0);
                }
            } catch {
                setError("Failed to fetch trending repositories.");
                setRepos([]);
                setTotalCount(0);
            }
            setLoading(false);
        };
        fetchTrending();
    }, []);

    const handleSearch = async (newPage = 1) => {
        if (!search.trim()) return;
        setLoading(true);
        setError("");
        setShowTrending(false);
        try {
            const data = await searchRepos(search, newPage);
            if (data.items) {
                setRepos(data.items);
                setTotalCount(data.total_count);
                setPage(newPage);
            } else {
                setRepos([]);
                setError("No repositories found.");
                setTotalCount(0);
            }
        } catch {
            setError("Failed to fetch repositories.");
            setRepos([]);
            setTotalCount(0);
        }
        setLoading(false);
    };

    const totalPages = Math.ceil(totalCount / RESULTS_PER_PAGE);

    // Memoized RepoCard
    const RepoCard = React.memo(({ repo }: { repo: Repo }) => (
        <Card
            key={repo.id}
            className="h-full flex flex-col cursor-pointer hover:shadow-lg"
            onClick={() => navigate(`/repo/${repo.owner.login}/${repo.name}`)}
        >
            <CardHeader className="flex flex-row items-center gap-3 pb-2">
                <Avatar>
                    <AvatarImage src={repo.owner.avatar_url} alt={repo.owner.login} />
                    <AvatarFallback>{repo.owner.login[0]}</AvatarFallback>
                </Avatar>
                <div>
                    <CardTitle>
                        <span className="text-primary font-bold hover:underline">
                            {repo.name}
                        </span>
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                        {repo.owner.login}
                    </CardDescription>
                </div>
            </CardHeader>
            <Separator />
            <CardContent className="flex-1 py-2">
                <div className="text-sm mb-2">
                    {repo.description || "No description"}
                </div>
                <div className="flex gap-4 items-center">
                    <div className="flex items-center gap-1">
                        <Star size={18} className="text-yellow-500" />
                        <span className="text-xs">{repo.stargazers_count}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <GitFork size={18} className="text-muted-foreground" />
                        <span className="text-xs">{repo.forks_count}</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    ));

    // Memoize the repo list rendering
    const repoList = React.useMemo(() => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {repos.map((repo) => (
                <RepoCard key={repo.id} repo={repo} />
            ))}
        </div>
    ), [repos, RepoCard]);

    return (
        <div className="min-h-screen flex flex-col">
            {/* Header */}
            <header className="bg-black text-white py-4 px-6 flex items-center gap-2">
                <Github size={28} className="text-white" />
                <span className="font-bold text-lg">GitHub Repository Explorer</span>
            </header>

            {/* Body */}
            <main className="flex-1 container mx-auto py-8">
                {/* Search Input */}
                <div className="flex items-center gap-2 mb-6 ">
                    <Input
                        placeholder="Search Repositories"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") handleSearch(1);
                        }}
                    />
                    <Button onClick={() => handleSearch(1)} disabled={loading}>
                        <Github size={28} className="text-white" />
                    </Button>
                </div>
                {error && (
                    <div className="text-red-500 mb-4">{error}</div>
                )}
                {/* Trending Label */}
                {showTrending && (
                    <div className="mb-4 text-lg font-semibold text-primary">
                        Trending Repositories
                    </div>
                )}
                {/* Repository List */}
                {repoList}
                {loading && (
                    <div className="mt-4 text-center">Loading...</div>
                )}
                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex justify-center items-center gap-2 mt-8">
                        <Button
                            variant="outline"
                            size="sm"
                            disabled={page === 1 || loading}
                            onClick={() => handleSearch(page - 1)}
                        >
                            Previous
                        </Button>
                        <span className="px-2 text-sm">
                            Page {page} of {totalPages}
                        </span>
                        <Button
                            variant="outline"
                            size="sm"
                            disabled={page === totalPages || loading}
                            onClick={() => handleSearch(page + 1)}
                        >
                            Next
                        </Button>
                    </div>
                )}
            </main>

            {/* Footer */}
            <footer className="bg-muted py-4 text-center mt-auto">
                <span className="text-muted-foreground text-sm">
                    &copy; {new Date().getFullYear()} GitHub Repository Explorer
                </span>
            </footer>
        </div>
    );
};

export default ResultsPage;
