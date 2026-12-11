// src/App.jsx
import { Routes, Route } from "react-router-dom";
import Member from "./Member.jsx";
import Project from "./Project.jsx";
import ProjectDetail from "./ProjectDetail.jsx";
import NotFound from "./NotFound.jsx";

function Home() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12 text-center">
      <h1 className="text-2xl font-bold">トップページ</h1>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/members" element={<Member />} />
      <Route path="/projects" element={<Project />} />
      <Route path="/projects/:id" element={<ProjectDetail />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}