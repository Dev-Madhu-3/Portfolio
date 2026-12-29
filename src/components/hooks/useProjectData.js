import { useEffect, useState } from "react";

const GITHUB_USER = "Dev-Madhu-3";
const PROJECTS_JSON =
  `https://raw.githubusercontent.com/${GITHUB_USER}/Portfolio-Projects/main/projects.json`;

export function useProjectData() {
  const [projectData, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProjects() {
      const configRes = await fetch(PROJECTS_JSON);
      const configs = await configRes.json();

      const repoRes = await fetch(
        `https://api.github.com/users/${GITHUB_USER}/repos`,
      );
      const repos = await repoRes.json();

      const finalData = configs.map((p, i) => {
        const repo = repos.find((r) => r.name === p.repo);

        return {
          id: i + 1,
          title: p?.title || repo.name.replace(/[-_]/g, " ")  ,
          description: repo?.description || "No description provided.",
          image: p.customImage || "/api/placeholder/600/400",
          tech: repo?.topics || [],
          github:
            repo?.html_url ?? `https://github.com/${GITHUB_USER}/${p.repo}`,
          demo: repo?.homepage || null,
          private: repo?.private ?? false,
          featured: p.featured,
          category: p.category,
        };
      });

      setData(finalData);
      console.log(finalData);
      
      setLoading(false);
    }

    loadProjects();
  }, []);

  return { projectData, loading };
}