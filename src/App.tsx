import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ArenaPage } from './pages/ArenaPage';
import { HomePage } from './pages/HomePage';
import { ProblemPage } from './pages/ProblemPage';
import { PythonGuidePage } from './pages/PythonGuidePage';
import { ReferencePage } from './pages/ReferencePage';
import { RoadmapPage } from './pages/RoadmapPage';
import { SessionPage } from './pages/SessionPage';
import type { ProgressState, Route } from './types';

const PROGRESS_KEY = 'six_eyes_dsa_progress_v1';
const THEME_KEY = 'six_eyes_dsa_theme_v1';

const DEFAULT_PROGRESS: ProgressState = {
  completedProblems: [],
  bookmarkedProblems: [],
  completedSessions: [],
  quizScores: { answered: 0, correct: 0 },
  pythonModulesDone: [],
};

function parseHash(): Route {
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (!hash || hash === '/') return { name: 'home' };
  const [section, param] = hash.split('/');
  if (section === 'roadmap') return { name: 'roadmap' };
  if (section === 'python') return { name: 'python' };
  if (section === 'arena') return { name: 'arena' };
  if (section === 'reference') return { name: 'reference' };
  if (section === 'session' && param) {
    const id = Number(param);
    if (!Number.isNaN(id)) return { name: 'session', id };
  }
  if (section === 'problem' && param) {
    return { name: 'problem', id: decodeURIComponent(param) };
  }
  return { name: 'home' };
}

function routeToHash(route: Route): string {
  switch (route.name) {
    case 'home':
      return '#/';
    case 'roadmap':
      return '#/roadmap';
    case 'python':
      return '#/python';
    case 'arena':
      return '#/arena';
    case 'reference':
      return '#/reference';
    case 'session':
      return `#/session/${route.id}`;
    case 'problem':
      return `#/problem/${encodeURIComponent(route.id)}`;
  }
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => parseHash());
  const [dark, setDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return saved ? saved === 'dark' : true; // Gojo Infinite Void default
    } catch {
      return true;
    }
  });
  const [progress, setProgress] = useState<ProgressState>(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      return raw ? { ...DEFAULT_PROGRESS, ...JSON.parse(raw) } : DEFAULT_PROGRESS;
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [dark]);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
  }, [progress]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((next: Route) => {
    const nextHash = routeToHash(next);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const toggleComplete = useCallback((id: string) => {
    setProgress((prev) => {
      const exists = prev.completedProblems.includes(id);
      return {
        ...prev,
        completedProblems: exists
          ? prev.completedProblems.filter((x) => x !== id)
          : [...prev.completedProblems, id],
      };
    });
  }, []);

  const toggleBookmark = useCallback((id: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedProblems.includes(id);
      return {
        ...prev,
        bookmarkedProblems: exists
          ? prev.bookmarkedProblems.filter((x) => x !== id)
          : [...prev.bookmarkedProblems, id],
      };
    });
  }, []);

  const togglePythonModule = useCallback((id: string) => {
    setProgress((prev) => {
      const exists = prev.pythonModulesDone.includes(id);
      return {
        ...prev,
        pythonModulesDone: exists
          ? prev.pythonModulesDone.filter((x) => x !== id)
          : [...prev.pythonModulesDone, id],
      };
    });
  }, []);

  const recordQuizAnswer = useCallback((correct: boolean) => {
    setProgress((prev) => ({
      ...prev,
      quizScores: {
        answered: prev.quizScores.answered + 1,
        correct: prev.quizScores.correct + (correct ? 1 : 0),
      },
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F8FC] text-[#0B1120] transition-colors dark:bg-[#060A14] dark:text-[#EEF2F7]">
      <Navbar route={route} onNavigate={navigate} />

      <main className="flex-1">
        {route.name === 'home' && <HomePage progress={progress} onNavigate={navigate} />}
        {route.name === 'roadmap' && <RoadmapPage progress={progress} onNavigate={navigate} />}
        {route.name === 'session' && (
          <SessionPage sessionId={route.id} progress={progress} onNavigate={navigate} />
        )}
        {route.name === 'problem' && (
          <ProblemPage
            problemId={route.id}
            progress={progress}
            onToggleComplete={toggleComplete}
            onToggleBookmark={toggleBookmark}
            onNavigate={navigate}
          />
        )}
        {route.name === 'python' && (
          <PythonGuidePage progress={progress} onTogglePythonModule={togglePythonModule} />
        )}
        {route.name === 'arena' && (
          <ArenaPage progress={progress} onRecordQuizAnswer={recordQuizAnswer} />
        )}
        {route.name === 'reference' && <ReferencePage onNavigate={navigate} />}
      </main>

      <Footer
        dark={dark}
        onToggleTheme={() => setDark((d) => !d)}
        onNavigate={navigate}
        onResetProgress={resetProgress}
      />
    </div>
  );
}
