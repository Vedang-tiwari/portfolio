import fs from "fs";
import path from "path";

const DATA_PATH = path.resolve(process.cwd(), "data", "portfolio.json");

export default async function handler(req, res) {
  // CORS Headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method === "GET") {
    try {
      res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
      const token = process.env.GITHUB_TOKEN;
      const owner = process.env.GITHUB_REPO_OWNER;
      const repo = process.env.GITHUB_REPO_NAME;
      const branch = process.env.GITHUB_BRANCH || "main";

      if (token && owner && repo) {
        try {
          const ghUrl = `https://api.github.com/repos/${owner}/${repo}/contents/data/portfolio.json?ref=${branch}`;
          const ghRes = await fetch(ghUrl, {
            cache: "no-store",
            signal: AbortSignal.timeout(5000),
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: "application/vnd.github.raw+json",
            },
          });
          if (ghRes.ok) {
            const parsed = await ghRes.json();
            if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
              return res.status(200).json(parsed);
            }
          }
        } catch (ghReadErr) {
          console.warn(
            "[GitHub API] Failed to read fresh portfolio.json, using bundled file:",
            ghReadErr,
          );
        }
      }

      if (fs.existsSync(DATA_PATH)) {
        const content = fs.readFileSync(DATA_PATH, "utf-8");
        return res.status(200).json(JSON.parse(content));
      }
      const publicDataPath = path.resolve(process.cwd(), "public", "data", "portfolio.json");
      if (fs.existsSync(publicDataPath)) {
        const content = fs.readFileSync(publicDataPath, "utf-8");
        return res.status(200).json(JSON.parse(content));
      }
      return res.status(404).json({ error: "Data file not found" });
    } catch (err) {
      return res.status(500).json({ error: "Failed to read portfolio data" });
    }
  }

  if (req.method === "POST") {
    try {
      const payload = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
      if (!payload || typeof payload !== "object") {
        return res.status(400).json({ error: "Invalid payload" });
      }

      res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
      const serialized = JSON.stringify(payload, null, 2);
      let persistedToDisk = false;
      let persistedToGitHub = false;
      let githubError = null;

      try {
        const dataDir = path.dirname(DATA_PATH);
        if (!fs.existsSync(dataDir)) {
          fs.mkdirSync(dataDir, { recursive: true });
        }
        fs.writeFileSync(DATA_PATH, serialized, "utf-8");

        const publicDataPath = path.resolve(process.cwd(), "public", "data", "portfolio.json");
        if (fs.existsSync(path.dirname(publicDataPath))) {
          fs.writeFileSync(publicDataPath, serialized, "utf-8");
        }
        persistedToDisk = true;
      } catch (writeErr) {
        // In read-only serverless environments (e.g. Vercel deployment), disk writes fail.
        // Surface persistedToDisk=false so the client knows whether remote sync succeeded.
        console.warn("Could not write portfolio.json to disk (read-only filesystem):", writeErr);
      }

      // --- GitHub API Integration for Vercel Persistence ---
      const hasGitHubConfig = Boolean(
        process.env.GITHUB_TOKEN && process.env.GITHUB_REPO_OWNER && process.env.GITHUB_REPO_NAME,
      );
      if (hasGitHubConfig) {
        try {
          const token = process.env.GITHUB_TOKEN;
          const owner = process.env.GITHUB_REPO_OWNER;
          const repo = process.env.GITHUB_REPO_NAME;
          const branch = process.env.GITHUB_BRANCH || "main";

          const filesToUpdate = ["data/portfolio.json", "public/data/portfolio.json"];
          const contentEncoded = Buffer.from(serialized).toString("base64");
          let allCommitted = true;

          const commitFile = async (filePath) => {
            const fileUrl = `https://api.github.com/repos/${owner}/${repo}/contents/${filePath}?ref=${branch}`;
            const fetchSha = async () => {
              const getRes = await fetch(fileUrl, {
                cache: "no-store",
                headers: {
                  Authorization: `Bearer ${token}`,
                  Accept: "application/vnd.github.v3+json",
                },
              });
              if (!getRes.ok) return undefined;
              const fileData = await getRes.json();
              return fileData.sha;
            };

            let sha = await fetchSha();
            let putRes = await fetch(
              `https://api.github.com/repos/${owner}/${repo}/contents/${filePath}`,
              {
                method: "PUT",
                headers: {
                  Authorization: `Bearer ${token}`,
                  Accept: "application/vnd.github.v3+json",
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  message: `chore: update ${filePath} via owner section`,
                  content: contentEncoded,
                  sha,
                  branch,
                }),
              },
            );

            // Retry once on 409/422 SHA race
            if (putRes.status === 409 || putRes.status === 422) {
              sha = await fetchSha();
              putRes = await fetch(
                `https://api.github.com/repos/${owner}/${repo}/contents/${filePath}`,
                {
                  method: "PUT",
                  headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: "application/vnd.github.v3+json",
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({
                    message: `chore: update ${filePath} via owner section`,
                    content: contentEncoded,
                    sha,
                    branch,
                  }),
                },
              );
            }

            if (!putRes.ok) {
              const errText = await putRes.text();
              console.error(`[GitHub API] Failed to commit ${filePath}:`, errText);
              return `GitHub commit failed for ${filePath} (${putRes.status})`;
            }
            console.log(`[GitHub API] Successfully committed ${filePath}`);
            return null;
          };

          for (const filePath of filesToUpdate) {
            const err = await commitFile(filePath);
            if (err) {
              allCommitted = false;
              githubError = err;
            }
          }

          persistedToGitHub = allCommitted;
        } catch (githubErr) {
          console.error("[GitHub API] Error:", githubErr);
          githubError = githubErr instanceof Error ? githubErr.message : "GitHub API error";
        }
      }
      // ----------------------------------------------------

      const remotePersisted = persistedToDisk || persistedToGitHub;
      if (hasGitHubConfig && !remotePersisted) {
        return res.status(502).json({
          success: false,
          persistedToDisk,
          persistedToGitHub,
          remotePersisted: false,
          error: githubError || "Failed to persist portfolio data to GitHub repository",
          githubError: githubError || "Failed to persist portfolio data to GitHub repository",
        });
      }

      return res.status(200).json({
        success: true,
        persistedToDisk,
        persistedToGitHub,
        remotePersisted,
        ...(persistedToDisk || hasGitHubConfig ? {} : { reason: "github-not-configured" }),
        ...(githubError ? { githubError } : {}),
        data: payload,
      });
    } catch (err) {
      return res.status(500).json({ error: "Failed to save portfolio data" });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
