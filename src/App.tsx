import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useGameStore } from "./store/gameStore";
import { StartScreen } from "./components/StartScreen";
import { HighschoolScene } from "./components/HighschoolScene";
import { ExamRoom } from "./components/ExamRoom";
import { ScoreReveal } from "./components/ScoreReveal";
import { CollegeChoice } from "./components/CollegeChoice";
import { ResultScreen } from "./components/ResultScreen";
import { AdminPanel } from "./components/AdminPanel";

function GameRouter() {
  const phase = useGameStore((state) => state.phase);
  const examPhase = useGameStore((state) => state.examPhase);

  switch (phase) {
    case 'start':
      return <StartScreen />;
    case 'highschool':
      return <HighschoolScene />;
    case 'exam':
      return <ExamRoom />;
    case 'score':
      return <ScoreReveal />;
    case '志愿':
      return <CollegeChoice />;
    case 'result':
      return <ResultScreen />;
    default:
      return <StartScreen />;
  }
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<GameRouter />} />
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
    </Router>
  );
}
