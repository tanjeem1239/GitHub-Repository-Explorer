import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Github } from "lucide-react";
type RepoDetail = {
	name: string;
	owner: { login: string; avatar_url: string };
	description: string;
	stargazers_count: number;
	forks_count: number;
	html_url: string;
};

const RepoDetailPage: React.FC = () => {
	const { owner, name } = useParams<{ owner: string; name: string }>();
	const [repo, setRepo] = useState<RepoDetail | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	useEffect(() => {
		const fetchRepo = async () => {
			setLoading(true);
			setError("");
			try {
				const res = await fetch(`https://api.github.com/repos/${owner}/${name}`);
				if (!res.ok) throw new Error("Repo not found");
				const data = await res.json();
				setRepo(data);
            } catch {
                setError("Failed to fetch repository details.");
            }
			setLoading(false);
		};
		if (owner && name) fetchRepo();
	}, [owner, name]);

	if (loading) return <div className="p-8 text-center">Loading...</div>;
	if (error) return <div className="p-8 text-center text-red-500">{error}</div>;
	if (!repo) return null;

	return (
        <>
          <header className="bg-black text-white py-4 px-6 flex items-center gap-2">
                <Github size={28} className="text-white" />
                <span className="font-bold text-lg">GitHub Repository Explorer</span>
            </header>
        <div className="min-h-screen bg-gray-50 px-4 py-10">
            <div className="mx-auto bg-white shadow-lg rounded-lg p-10">
                <div className="flex items-center gap-6 mb-8">
                    <img
                        src={repo.owner.avatar_url}
                        alt={repo.owner.login}
                        className="w-24 h-24 rounded-full border"
                    />
                    <div>
                        <h1 className="text-4xl font-bold mb-2">{repo.name}</h1>
                        <p className="text-lg text-gray-700">{repo.owner.login}</p>
                    </div>
                </div>
                <p className="mb-8 text-gray-800 text-lg">{repo.description || "No description provided."}</p>
                <div className="flex gap-10 mb-8 text-xl">
                    <span>⭐ Stars: {repo.stargazers_count}</span>
                    <span>🍴 Forks: {repo.forks_count}</span>
                </div>
                <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition"
                >
                    View on GitHub
                </a>
            </div>
        </div>
        </>
                  
	);
};

export default RepoDetailPage;
