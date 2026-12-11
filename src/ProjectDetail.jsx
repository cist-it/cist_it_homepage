import * as React from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { getAllProjects } from "./Project/loadProjects.js";
import PageHeader from "./PageHeader.jsx";
import NotFound from "./NotFound.jsx";

const projects = getAllProjects();

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const project = projects.find((p) => String(p.id) === String(id));
  const canGoBack = window.history.length > 1 && location.key !== "default";

  const handleBack = (e) => {
    if (!canGoBack) return;
    e.preventDefault();
    navigate(-1);
  };

  if (!project) {
    return <NotFound />;
  }

  return (
    <main className="max-w-3xl mx-auto px-4 py-8">
      <div className="mb-4">
        <Link
          to="/projects"
          onClick={handleBack}
          className="text-sm font-medium text-gray-600 hover:text-gray-900"
        >
          ← プロジェクト一覧へ戻る
        </Link>
      </div>

      <PageHeader
        eyebrow={project.date}
        title={project.title}
        description={project.description}
      />

      <article className="border rounded-xl bg-white p-6 shadow-sm space-y-6">
        {project.details && (
          <section>
            <h2 className="text-base font-bold text-gray-900 mb-2">概要</h2>
            <p className="text-sm leading-relaxed text-gray-700 whitespace-pre-line">
              {project.details}
            </p>
          </section>
        )}

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t text-sm">
          <div>
            <dt className="font-semibold text-gray-500">参加メンバー</dt>
            <dd className="mt-1 text-gray-900">
              {(project.members ?? []).join("、 ")}
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-gray-500">使用言語</dt>
            <dd className="mt-1 flex flex-wrap gap-1.5">
              {(project.languages ?? []).map((lang) => (
                <span
                  key={lang}
                  className="px-2 py-0.5 rounded bg-gray-100 text-gray-800 text-xs font-medium"
                >
                  {lang}
                </span>
              ))}
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-gray-500">タグ</dt>
            <dd className="mt-1 flex flex-wrap gap-1.5">
              {(project.tags ?? []).map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-medium text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </dd>
          </div>

          {project.accessUrl && (
            <div>
              <dt className="font-semibold text-gray-500">アクセスURL</dt>
              <dd className="mt-1">
                <a
                  href={project.accessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-blue-700 hover:underline break-all"
                >
                  {project.accessUrl}
                </a>
              </dd>
            </div>
          )}
        </dl>

        {project.repoUrl && (
          <div className="pt-4 border-t">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm font-semibold text-blue-700 hover:underline"
            >
              Githubリポジトリを開く →
            </a>
          </div>
        )}
      </article>
    </main>
  );
}