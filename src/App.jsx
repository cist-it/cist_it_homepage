import { Routes, Route } from "react-router-dom";
import Top from "./top.jsx";
import Member from "./Member.jsx";
import Project from "./Project.jsx";
import ProjectDetail from "./ProjectDetail.jsx";
import NotFound from "./NotFound.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Top />} />
      <Route path="/members" element={<Member />} />
      <Route path="/projects" element={<Project />} />
      <Route path="/projects/:id" element={<ProjectDetail />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App