import { useState, type ComponentType } from "react";
import type { PanelId } from "./types";
import Sidebar from "./components/Sidebar";
import CalendarPage from "./pages/CalendarPage";
import TimetablePage from "./pages/TimetablePage";
import ExamsPage from "./pages/ExamsPage";
import PythonTrainPage from "./pages/PythonTrainPage";
import AcademicPage from "./pages/AcademicPage";
import BookshelfPage from "./pages/BookshelfPage";
import CompetitionPage from "./pages/CompetitionPage";
import GoalsPage from "./pages/GoalsPage";
import SkillsPage from "./pages/SkillsPage";

const PAGES: Record<PanelId, ComponentType> = {
  calendar: CalendarPage,
  schedule: TimetablePage,
  exams: ExamsPage,
  python: PythonTrainPage,
  profile: AcademicPage,
  books: BookshelfPage,
  competition: CompetitionPage,
  goals: GoalsPage,
  skills: SkillsPage,
};

export default function App() {
  const [panel, setPanel] = useState<PanelId>("calendar");
  const Page = PAGES[panel];

  return (
    <div className="app">
      <Sidebar active={panel} onChange={setPanel} />
      <main className="content">
        <section className="panel active">
          <Page />
        </section>
      </main>
    </div>
  );
}
