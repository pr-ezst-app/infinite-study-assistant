import { useState, useRef, useCallback } from "react";
import Icon from "@/components/ui/icon";
import func2url from "../../backend/func2url.json";

type Page = "home" | "notes" | "summarize" | "quizzes" | "flashcards" | "progress" | "dashboard" | "upload";

const NAV_ITEMS: { id: Page; label: string; icon: string }[] = [
  { id: "home", label: "Home", icon: "House" },
  { id: "dashboard", label: "Dashboard", icon: "LayoutDashboard" },
  { id: "notes", label: "Notes", icon: "NotebookPen" },
  { id: "summarize", label: "Summarize", icon: "Sparkles" },
  { id: "quizzes", label: "Quizzes", icon: "CircleHelp" },
  { id: "flashcards", label: "Flashcards", icon: "Layers" },
  { id: "progress", label: "Progress", icon: "TrendingUp" },
  { id: "upload", label: "Upload", icon: "Upload" },
];

export default function Index() {
  const [activePage, setActivePage] = useState<Page>("home");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-[hsl(var(--background))] overflow-hidden">
      {/* Sidebar */}
      <aside
        className={`flex flex-col border-r border-[hsl(var(--border))] bg-white transition-all duration-300 flex-shrink-0 ${
          sidebarOpen ? "w-56" : "w-16"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-[hsl(var(--border))]">
          <div className="w-8 h-8 rounded-lg bg-[hsl(var(--study-green))] flex items-center justify-center flex-shrink-0">
            <Icon name="GraduationCap" size={16} className="text-white" />
          </div>
          {sidebarOpen && (
            <span className="font-display text-[15px] tracking-tight text-[hsl(var(--foreground))]">
              Studymate
            </span>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="ml-auto text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors"
          >
            <Icon name={sidebarOpen ? "PanelLeftClose" : "PanelLeftOpen"} size={16} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-3 px-2 space-y-0.5">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-body font-medium transition-all duration-150 ${
                activePage === item.id
                  ? "bg-[hsl(var(--study-green-light))] text-[hsl(152,50%,35%)]"
                  : "text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--foreground))]"
              }`}
            >
              <Icon name={item.icon} size={17} className="flex-shrink-0" />
              {sidebarOpen && <span>{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* User */}
        {sidebarOpen && (
          <div className="p-3 border-t border-[hsl(var(--border))]">
            <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-[hsl(var(--secondary))] cursor-pointer transition-colors">
              <div className="w-7 h-7 rounded-full bg-[hsl(var(--study-green-light))] flex items-center justify-center text-xs font-medium text-[hsl(152,50%,35%)]">
                A
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-[hsl(var(--foreground))] truncate">Alex Student</p>
                <p className="text-[10px] text-[hsl(var(--muted-foreground))] truncate">Level 7 · 420 XP</p>
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        {activePage === "home" && <HomePage setActivePage={setActivePage} />}
        {activePage === "dashboard" && <DashboardPage />}
        {activePage === "notes" && <NotesPage />}
        {activePage === "summarize" && <SummarizePage />}
        {activePage === "quizzes" && <QuizzesPage />}
        {activePage === "flashcards" && <FlashcardsPage />}
        {activePage === "progress" && <ProgressPage />}
        {activePage === "upload" && <UploadPage />}
      </main>
    </div>
  );
}

/* ─────────────────── HOME ─────────────────── */
function HomePage({ setActivePage }: { setActivePage: (p: Page) => void }) {
  const weakAreas = [
    { subject: "Organic Chemistry", score: 42, color: "var(--study-rose)" },
    { subject: "Calculus — Integrals", score: 55, color: "var(--study-amber)" },
    { subject: "English Grammar", score: 68, color: "var(--study-blue)" },
  ];

  const quickActions = [
    { label: "New Note", icon: "NotebookPen", page: "notes" as Page, color: "var(--study-green)" },
    { label: "Quick Quiz", icon: "CircleHelp", page: "quizzes" as Page, color: "var(--study-blue)" },
    { label: "Flashcards", icon: "Layers", page: "flashcards" as Page, color: "var(--study-amber)" },
    { label: "Summarize", icon: "Sparkles", page: "summarize" as Page, color: "var(--study-rose)" },
  ];

  return (
    <div className="p-8 max-w-4xl mx-auto animate-fade-in">
      <div className="mb-10">
        <p className="text-sm text-[hsl(var(--muted-foreground))] mb-1 font-body">Monday, May 12</p>
        <h1 className="font-display text-4xl text-[hsl(var(--foreground))] leading-tight">
          Good morning, Alex 👋
        </h1>
        <p className="mt-2 text-[hsl(var(--muted-foreground))] font-body">
          Your AI identified 3 weak areas to focus on today.
        </p>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-4 gap-3 mb-10 stagger">
        {quickActions.map((a) => (
          <button
            key={a.label}
            onClick={() => setActivePage(a.page)}
            className="animate-fade-in flex flex-col items-center gap-2.5 p-4 rounded-2xl border border-[hsl(var(--border))] bg-white hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: `hsl(${a.color} / 0.12)` }}
            >
              <Icon name={a.icon} size={20} style={{ color: `hsl(${a.color})` }} />
            </div>
            <span className="text-xs font-medium text-[hsl(var(--foreground))] font-body">{a.label}</span>
          </button>
        ))}
      </div>

      {/* AI Focus */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-5 h-5 rounded-full bg-[hsl(var(--study-green))] flex items-center justify-center">
            <Icon name="Brain" size={11} className="text-white" />
          </div>
          <h2 className="font-display text-xl text-[hsl(var(--foreground))]">AI Learning Focus</h2>
        </div>
        <div className="space-y-3 stagger">
          {weakAreas.map((area) => (
            <div
              key={area.subject}
              className="animate-fade-in flex items-center gap-4 p-4 rounded-2xl border border-[hsl(var(--border))] bg-white hover:shadow-sm transition-all"
            >
              <div
                className="w-2 h-10 rounded-full flex-shrink-0"
                style={{ background: `hsl(${area.color})` }}
              />
              <div className="flex-1">
                <p className="text-sm font-medium text-[hsl(var(--foreground))] font-body">{area.subject}</p>
                <div className="mt-1.5 flex items-center gap-2">
                  <div className="flex-1 h-1.5 rounded-full bg-[hsl(var(--secondary))]">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${area.score}%`, background: `hsl(${area.color})` }}
                    />
                  </div>
                  <span className="text-xs text-[hsl(var(--muted-foreground))]">{area.score}%</span>
                </div>
              </div>
              <button className="text-xs font-medium px-3 py-1.5 rounded-lg border border-[hsl(var(--border))] hover:bg-[hsl(var(--secondary))] transition-colors font-body text-[hsl(var(--foreground))]">
                Study →
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Today's plan */}
      <div>
        <h2 className="font-display text-xl text-[hsl(var(--foreground))] mb-4">Today's Plan</h2>
        <div className="grid grid-cols-3 gap-4 stagger">
          {[
            { label: "Review 12 flashcards", icon: "Layers", done: true },
            { label: "Take Chemistry quiz", icon: "CircleHelp", done: false },
            { label: "Summarize Chapter 5", icon: "Sparkles", done: false },
          ].map((task) => (
            <div
              key={task.label}
              className="animate-fade-in flex items-start gap-3 p-4 rounded-2xl border border-[hsl(var(--border))] bg-white"
            >
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${task.done ? "bg-[hsl(var(--study-green))] border-[hsl(var(--study-green))]" : "border-[hsl(var(--border))]"}`}>
                {task.done && <Icon name="Check" size={10} className="text-white" />}
              </div>
              <p className={`text-sm font-body ${task.done ? "line-through text-[hsl(var(--muted-foreground))]" : "text-[hsl(var(--foreground))]"}`}>
                {task.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────── DASHBOARD ─────────────────── */
function DashboardPage() {
  const stats = [
    { label: "Study Streak", value: "14", unit: "days", icon: "Flame", color: "var(--study-amber)" },
    { label: "Cards Mastered", value: "248", unit: "total", icon: "Layers", color: "var(--study-green)" },
    { label: "Quiz Accuracy", value: "78", unit: "%", icon: "Target", color: "var(--study-blue)" },
    { label: "Hours This Week", value: "12.5", unit: "hrs", icon: "Clock", color: "var(--study-rose)" },
  ];

  const subjects = [
    { name: "Biology", progress: 82, sessions: 14 },
    { name: "Mathematics", progress: 61, sessions: 9 },
    { name: "History", progress: 74, sessions: 11 },
    { name: "Chemistry", progress: 42, sessions: 5 },
    { name: "English", progress: 68, sessions: 8 },
  ];

  return (
    <div className="p-8 max-w-4xl mx-auto animate-fade-in">
      <div className="mb-8">
        <h1 className="font-display text-4xl text-[hsl(var(--foreground))]">Dashboard</h1>
        <p className="mt-1 text-[hsl(var(--muted-foreground))] font-body text-sm">Your learning overview, personalized by AI</p>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-8 stagger">
        {stats.map((s) => (
          <div key={s.label} className="animate-fade-in p-5 rounded-2xl border border-[hsl(var(--border))] bg-white">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] text-[hsl(var(--muted-foreground))] font-body uppercase tracking-wider">{s.label}</span>
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: `hsl(${s.color} / 0.12)` }}>
                <Icon name={s.icon} size={14} style={{ color: `hsl(${s.color})` }} />
              </div>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="font-display text-3xl text-[hsl(var(--foreground))]">{s.value}</span>
              <span className="text-xs text-[hsl(var(--muted-foreground))] font-body">{s.unit}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="p-6 rounded-2xl border border-[hsl(var(--border))] bg-white mb-6">
        <h2 className="font-display text-xl text-[hsl(var(--foreground))] mb-5">Subject Mastery</h2>
        <div className="space-y-4">
          {subjects.map((s) => (
            <div key={s.name} className="flex items-center gap-4">
              <span className="text-sm font-body font-medium text-[hsl(var(--foreground))] w-24 flex-shrink-0">{s.name}</span>
              <div className="flex-1 h-2 rounded-full bg-[hsl(var(--secondary))]">
                <div
                  className="h-full rounded-full bg-[hsl(var(--study-green))] transition-all duration-700"
                  style={{ width: `${s.progress}%` }}
                />
              </div>
              <span className="text-sm font-body text-[hsl(var(--muted-foreground))] w-8 text-right">{s.progress}%</span>
              <span className="text-xs font-body text-[hsl(var(--muted-foreground))] w-16 text-right">{s.sessions} sessions</span>
            </div>
          ))}
        </div>
      </div>

      <div className="p-5 rounded-2xl border border-[hsl(var(--study-green))] bg-[hsl(var(--study-green-light))]">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-xl bg-[hsl(var(--study-green))] flex items-center justify-center flex-shrink-0">
            <Icon name="Brain" size={15} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-medium font-body text-[hsl(152,50%,28%)] mb-1">AI Recommendation</p>
            <p className="text-sm font-body text-[hsl(152,40%,30%)] leading-relaxed">
              Based on your performance, focus on <strong>Organic Chemistry</strong> this week. Your recall rate drops after 3 days — try reviewing flashcards daily to lock in memory.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────── NOTES ─────────────────── */
function NotesPage() {
  const [activeNote, setActiveNote] = useState(0);
  const [content, setContent] = useState("Start writing your note here...\n\nThe AI will analyze your notes and suggest flashcards and quiz questions automatically.");

  const notes = [
    { title: "Cell Biology — Chapter 3", subject: "Biology", date: "Today", preview: "Mitosis phases: prophase, metaphase..." },
    { title: "Newton's Laws", subject: "Physics", date: "Yesterday", preview: "First law: An object at rest stays..." },
    { title: "World War II Timeline", subject: "History", date: "May 10", preview: "1939: Germany invades Poland..." },
  ];

  return (
    <div className="flex h-full animate-fade-in">
      <div className="w-64 border-r border-[hsl(var(--border))] flex flex-col flex-shrink-0">
        <div className="p-4 border-b border-[hsl(var(--border))]">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display text-xl text-[hsl(var(--foreground))]">Notes</h2>
            <button className="w-7 h-7 rounded-lg bg-[hsl(var(--study-green))] flex items-center justify-center hover:opacity-90 transition-opacity">
              <Icon name="Plus" size={14} className="text-white" />
            </button>
          </div>
          <div className="relative">
            <Icon name="Search" size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" />
            <input
              type="text"
              placeholder="Search notes..."
              className="w-full pl-7 pr-3 py-1.5 text-xs rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--secondary))] focus:outline-none focus:ring-1 focus:ring-[hsl(var(--study-green))] font-body placeholder:text-[hsl(var(--muted-foreground))] text-[hsl(var(--foreground))]"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {notes.map((note, i) => (
            <button
              key={i}
              onClick={() => setActiveNote(i)}
              className={`w-full text-left p-3 rounded-xl transition-all ${
                activeNote === i ? "bg-[hsl(var(--study-green-light))]" : "hover:bg-[hsl(var(--secondary))]"
              }`}
            >
              <p className="text-xs font-medium text-[hsl(var(--foreground))] font-body mb-0.5 truncate">{note.title}</p>
              <p className="text-[10px] text-[hsl(152,50%,35%)] font-body mb-1">{note.subject}</p>
              <p className="text-[10px] text-[hsl(var(--muted-foreground))] font-body truncate">{note.preview}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        <div className="flex items-center justify-between px-8 py-4 border-b border-[hsl(var(--border))]">
          <div>
            <h2 className="font-display text-xl text-[hsl(var(--foreground))]">{notes[activeNote].title}</h2>
            <p className="text-xs text-[hsl(var(--muted-foreground))] font-body mt-0.5">{notes[activeNote].subject} · {notes[activeNote].date}</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-[hsl(var(--border))] hover:bg-[hsl(var(--secondary))] transition-colors font-body text-[hsl(var(--foreground))]">
              <Icon name="Sparkles" size={12} />
              Generate Flashcards
            </button>
            <button className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-[hsl(var(--study-green))] hover:opacity-90 transition-opacity font-body text-white">
              <Icon name="Save" size={12} />
              Save
            </button>
          </div>
        </div>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="flex-1 p-8 text-sm font-body text-[hsl(var(--foreground))] leading-relaxed resize-none focus:outline-none bg-transparent placeholder:text-[hsl(var(--muted-foreground))]"
        />
      </div>
    </div>
  );
}

/* ─────────────────── SUMMARIZE ─────────────────── */
function renderMarkdown(text: string): string {
  return text
    .replace(/^## (.+)$/gm, '<h2 class="font-display text-xl text-[hsl(var(--foreground))] mt-7 mb-3 pb-1 border-b border-[hsl(var(--border))]">$1</h2>')
    .replace(/^### (.+)$/gm, '<h3 class="font-display text-base text-[hsl(var(--foreground))] mt-5 mb-2">$1</h3>')
    .replace(/^> Professor's Note: (.+)$/gm, '<div class="my-3 flex gap-2 p-3 rounded-xl bg-[hsl(var(--study-green-light))] border border-[hsl(var(--study-green))]"><span class="text-[hsl(152,50%,38%)] text-xs font-body font-semibold flex-shrink-0 mt-0.5">👨‍🏫 Prof:</span><span class="text-xs font-body text-[hsl(152,40%,30%)] leading-relaxed">$1</span></div>')
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-[hsl(var(--foreground))]">$1</strong>')
    .replace(/^(\d+)\. (.+)$/gm, '<div class="flex gap-2 my-1"><span class="text-xs font-bold text-[hsl(152,50%,38%)] font-body w-4 flex-shrink-0 mt-0.5">$1.</span><span class="text-sm font-body text-[hsl(var(--foreground))] leading-relaxed">$2</span></div>')
    .replace(/^[-•] (.+)$/gm, '<div class="flex gap-2 my-1"><span class="text-[hsl(var(--study-green))] flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-[hsl(var(--study-green))] inline-block"></span><span class="text-sm font-body text-[hsl(var(--foreground))] leading-relaxed">$1</span></div>')
    .replace(/\n\n/g, '<div class="h-2"></div>')
    .replace(/\n/g, '');
}

function SummarizePage() {
  const [inputText, setInputText] = useState("");
  const [subject, setSubject] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const SUMMARIZE_URL = func2url["summarize-ai"];

  const handleSummarize = async () => {
    if (!inputText.trim()) return;
    setLoading(true);
    setError("");
    setSummary("");
    try {
      const res = await fetch(SUMMARIZE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: inputText, subject, language: "it" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error");
      setSummary(data.summary);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-3xl mx-auto animate-fade-in">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <Icon name="Sparkles" size={20} className="text-[hsl(var(--study-green))]" />
          <h1 className="font-display text-4xl text-[hsl(var(--foreground))]">Summarize</h1>
        </div>
        <p className="text-sm text-[hsl(var(--muted-foreground))] font-body">
          L'AI si comporta come un professore universitario e crea un riassunto dettagliato per prepararti all'esame.
        </p>
      </div>

      {!summary ? (
        <div>
          {/* Subject hint */}
          <div className="mb-3">
            <label className="text-xs font-body font-medium text-[hsl(var(--muted-foreground))] mb-1.5 block uppercase tracking-wider">
              Materia (opzionale)
            </label>
            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="es. Biochimica, Diritto privato, Storia moderna…"
              className="w-full px-4 py-2.5 rounded-xl border border-[hsl(var(--border))] text-sm font-body bg-white focus:outline-none focus:ring-2 focus:ring-[hsl(var(--study-green))] focus:border-transparent placeholder:text-[hsl(var(--muted-foreground))] text-[hsl(var(--foreground))]"
            />
          </div>

          {/* Text input */}
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Incolla qui il testo del libro, le slide, gli appunti della lezione…"
            className="w-full h-64 p-4 rounded-2xl border border-[hsl(var(--border))] text-sm font-body leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-[hsl(var(--study-green))] focus:border-transparent bg-white placeholder:text-[hsl(var(--muted-foreground))] text-[hsl(var(--foreground))]"
          />

          {error && (
            <div className="mt-3 flex items-center gap-2 text-sm text-[hsl(var(--study-rose))] font-body">
              <Icon name="AlertCircle" size={14} />
              {error}
            </div>
          )}

          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs text-[hsl(var(--muted-foreground))] font-body">
              {inputText.length > 0
                ? `${inputText.split(" ").filter(Boolean).length} parole`
                : "Fino a 10.000 parole"}
            </span>
            <button
              onClick={handleSummarize}
              disabled={loading || !inputText.trim()}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[hsl(var(--study-green))] text-white text-sm font-medium font-body hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Icon name="Loader" size={14} className="animate-spin" />
                  Il professore sta studiando…
                </>
              ) : (
                <>
                  <Icon name="GraduationCap" size={14} />
                  Riassumi da professore
                </>
              )}
            </button>
          </div>

          {/* Professor persona hint */}
          <div className="mt-5 p-4 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--secondary))] flex items-start gap-3">
            <span className="text-2xl flex-shrink-0">👨‍🏫</span>
            <div>
              <p className="text-xs font-medium font-body text-[hsl(var(--foreground))] mb-0.5">Come funziona</p>
              <p className="text-xs font-body text-[hsl(var(--muted-foreground))] leading-relaxed">
                L'AI si mette nei panni di un <strong className="text-[hsl(var(--foreground))]">professore universitario esperto</strong> della materia.
                Crea un riassunto strutturato con concetti chiave, definizioni, esempi, note d'esame e i punti più importanti da ricordare.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="animate-fade-in">
          {/* Professor badge */}
          <div className="flex items-center gap-3 mb-5 p-3 rounded-2xl bg-[hsl(var(--study-green-light))] border border-[hsl(var(--study-green))]">
            <span className="text-2xl">👨‍🏫</span>
            <div>
              <p className="text-xs font-medium font-body text-[hsl(152,50%,30%)]">
                Riassunto del Professore{subject ? ` di ${subject}` : ""}
              </p>
              <p className="text-[10px] font-body text-[hsl(152,45%,40%)]">
                Dettagliato per preparazione all'esame · generato da AI
              </p>
            </div>
            <button
              onClick={() => navigator.clipboard.writeText(summary)}
              className="ml-auto flex items-center gap-1.5 text-xs font-body font-medium text-[hsl(152,50%,35%)] hover:text-[hsl(152,50%,28%)] transition-colors px-2 py-1 rounded-lg hover:bg-white/60"
            >
              <Icon name="Copy" size={12} />
              Copia
            </button>
          </div>

          {/* Summary content */}
          <div
            className="p-6 rounded-2xl border border-[hsl(var(--border))] bg-white mb-4 overflow-hidden"
            dangerouslySetInnerHTML={{ __html: renderMarkdown(summary) }}
          />

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[hsl(var(--border))] text-sm font-body font-medium text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))] transition-colors">
              <Icon name="Layers" size={14} />
              Crea Flashcard
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[hsl(var(--border))] text-sm font-body font-medium text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))] transition-colors">
              <Icon name="CircleHelp" size={14} />
              Genera Quiz
            </button>
            <button
              onClick={() => { setSummary(""); setError(""); }}
              className="ml-auto text-xs font-body text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors"
            >
              ← Nuovo riassunto
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─────────────────── QUIZZES ─────────────────── */
function QuizzesPage() {
  const [started, setStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const questions = [
    {
      question: "What is the primary function of mitochondria?",
      options: ["Protein synthesis", "Energy production (ATP)", "Cell division", "DNA storage"],
      correct: 1,
    },
    {
      question: "Which phase of mitosis involves chromosome alignment at the cell's equator?",
      options: ["Prophase", "Anaphase", "Metaphase", "Telophase"],
      correct: 2,
    },
    {
      question: "What molecule carries genetic information from DNA to ribosomes?",
      options: ["tRNA", "rRNA", "mRNA", "snRNA"],
      correct: 2,
    },
  ];

  const handleAnswer = (idx: number) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    if (idx === questions[currentQ].correct) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (currentQ + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrentQ((q) => q + 1);
      setSelected(null);
      setAnswered(false);
    }
  };

  if (!started) {
    return (
      <div className="p-8 max-w-2xl mx-auto animate-fade-in">
        <h1 className="font-display text-4xl text-[hsl(var(--foreground))] mb-2">Quizzes</h1>
        <p className="text-sm text-[hsl(var(--muted-foreground))] font-body mb-8">AI generates questions from your notes and weak areas.</p>
        <div className="space-y-3 mb-8">
          {[
            { title: "Cell Biology — Chapter 3", questions: 8, difficulty: "Medium", color: "var(--study-green)" },
            { title: "Organic Chemistry Reactions", questions: 12, difficulty: "Hard", color: "var(--study-rose)" },
            { title: "Newton's Laws & Motion", questions: 6, difficulty: "Easy", color: "var(--study-blue)" },
          ].map((quiz) => (
            <div key={quiz.title} className="flex items-center justify-between p-4 rounded-2xl border border-[hsl(var(--border))] bg-white hover:shadow-sm transition-all">
              <div className="flex items-center gap-3">
                <div className="w-2 h-10 rounded-full" style={{ background: `hsl(${quiz.color})` }} />
                <div>
                  <p className="text-sm font-medium font-body text-[hsl(var(--foreground))]">{quiz.title}</p>
                  <p className="text-xs text-[hsl(var(--muted-foreground))] font-body">{quiz.questions} questions · {quiz.difficulty}</p>
                </div>
              </div>
              <button
                onClick={() => setStarted(true)}
                className="text-xs font-medium px-3 py-1.5 rounded-lg bg-[hsl(var(--study-green))] text-white hover:opacity-90 transition-opacity font-body"
              >
                Start →
              </button>
            </div>
          ))}
        </div>
        <button className="w-full py-3 rounded-2xl border border-dashed border-[hsl(var(--border))] text-sm font-body text-[hsl(var(--muted-foreground))] hover:border-[hsl(var(--study-green))] hover:text-[hsl(152,50%,35%)] transition-colors">
          + Generate new quiz with AI
        </button>
      </div>
    );
  }

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="p-8 max-w-xl mx-auto text-center animate-scale-in">
        <div className="w-24 h-24 rounded-full bg-[hsl(var(--study-green-light))] flex items-center justify-center mx-auto mb-6">
          <span className="font-display text-4xl text-[hsl(152,50%,35%)]">{pct}%</span>
        </div>
        <h2 className="font-display text-3xl text-[hsl(var(--foreground))] mb-2">Quiz Complete!</h2>
        <p className="text-sm text-[hsl(var(--muted-foreground))] font-body mb-8">
          You answered {score} out of {questions.length} correctly.
          {pct >= 70 ? " Great work! 🎉" : " Keep practicing — you've got this!"}
        </p>
        <div className="p-4 rounded-2xl bg-[hsl(var(--study-green-light))] border border-[hsl(var(--study-green))] mb-6 text-left">
          <div className="flex items-start gap-2">
            <Icon name="Brain" size={15} className="text-[hsl(152,50%,35%)] mt-0.5 flex-shrink-0" />
            <p className="text-sm font-body text-[hsl(152,40%,30%)]">
              AI noted you struggled with <strong>mRNA function</strong>. Added to your personalized study path.
            </p>
          </div>
        </div>
        <button
          onClick={() => { setStarted(false); setCurrentQ(0); setScore(0); setFinished(false); setSelected(null); setAnswered(false); }}
          className="px-6 py-2.5 rounded-xl bg-[hsl(var(--study-green))] text-white text-sm font-medium font-body hover:opacity-90 transition-opacity"
        >
          Back to Quizzes
        </button>
      </div>
    );
  }

  const q = questions[currentQ];
  return (
    <div className="p-8 max-w-xl mx-auto animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <span className="text-xs font-body text-[hsl(var(--muted-foreground))]">Question {currentQ + 1} of {questions.length}</span>
        <div className="flex gap-1.5">
          {questions.map((_, i) => (
            <div key={i} className={`h-1.5 w-8 rounded-full transition-all ${i <= currentQ ? "bg-[hsl(var(--study-green))]" : "bg-[hsl(var(--border))]"}`} />
          ))}
        </div>
      </div>
      <h2 className="font-display text-2xl text-[hsl(var(--foreground))] mb-6 leading-snug">{q.question}</h2>
      <div className="space-y-3 mb-6">
        {q.options.map((opt, i) => {
          let style = "border border-[hsl(var(--border))] bg-white hover:border-[hsl(var(--study-green))] hover:bg-[hsl(var(--study-green-light))]";
          if (answered) {
            if (i === q.correct) style = "border border-[hsl(var(--study-green))] bg-[hsl(var(--study-green-light))]";
            else if (i === selected) style = "border border-[hsl(var(--study-rose))] bg-[hsl(var(--study-rose-light))]";
            else style = "border border-[hsl(var(--border))] bg-white opacity-50";
          }
          return (
            <button
              key={i}
              onClick={() => handleAnswer(i)}
              className={`w-full text-left p-4 rounded-2xl text-sm font-body font-medium transition-all ${style} ${answered ? "cursor-default" : "cursor-pointer"} text-[hsl(var(--foreground))]`}
            >
              <span className="text-[hsl(var(--muted-foreground))] mr-2">{String.fromCharCode(65 + i)}.</span>
              {opt}
            </button>
          );
        })}
      </div>
      {answered && (
        <button
          onClick={handleNext}
          className="w-full py-3 rounded-xl bg-[hsl(var(--study-green))] text-white text-sm font-medium font-body hover:opacity-90 transition-opacity"
        >
          {currentQ + 1 >= questions.length ? "See Results" : "Next Question →"}
        </button>
      )}
    </div>
  );
}

/* ─────────────────── FLASHCARDS ─────────────────── */
function FlashcardsPage() {
  const [currentCard, setCurrentCard] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const cards = [
    { front: "What is the powerhouse of the cell?", back: "The mitochondria — produces ATP through cellular respiration via the electron transport chain." },
    { front: "Define osmosis", back: "The movement of water molecules through a semipermeable membrane from a region of low solute concentration to high solute concentration." },
    { front: "What is DNA replication?", back: "The process by which DNA makes a copy of itself during cell division. It is semi-conservative — each new DNA molecule has one original and one new strand." },
    { front: "Products of photosynthesis?", back: "Glucose (C₆H₁₂O₆) and oxygen (O₂), produced from carbon dioxide and water using light energy." },
  ];

  const next = () => { setFlipped(false); setTimeout(() => setCurrentCard((c) => (c + 1) % cards.length), 150); };
  const prev = () => { setFlipped(false); setTimeout(() => setCurrentCard((c) => (c - 1 + cards.length) % cards.length), 150); };

  return (
    <div className="p-8 max-w-2xl mx-auto animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-4xl text-[hsl(var(--foreground))]">Flashcards</h1>
          <p className="text-sm text-[hsl(var(--muted-foreground))] font-body mt-1">Cell Biology · {cards.length} cards</p>
        </div>
        <span className="text-sm font-body text-[hsl(var(--muted-foreground))]">{currentCard + 1} / {cards.length}</span>
      </div>

      <div className="card-flip-container mb-6 h-64" onClick={() => setFlipped(!flipped)}>
        <div className={`card-flip-inner ${flipped ? "flipped" : ""}`}>
          <div className="card-face flex flex-col items-center justify-center p-8 rounded-3xl border border-[hsl(var(--border))] bg-white cursor-pointer hover:shadow-md transition-shadow">
            <p className="text-[10px] uppercase tracking-widest text-[hsl(var(--muted-foreground))] font-body mb-4">Question</p>
            <p className="font-display text-2xl text-[hsl(var(--foreground))] text-center leading-snug">{cards[currentCard].front}</p>
            <p className="mt-6 text-xs text-[hsl(var(--muted-foreground))] font-body">Tap to reveal answer</p>
          </div>
          <div className="card-back card-face flex flex-col items-center justify-center p-8 rounded-3xl border border-[hsl(var(--study-green))] bg-[hsl(var(--study-green-light))] cursor-pointer">
            <p className="text-[10px] uppercase tracking-widest text-[hsl(152,50%,45%)] font-body mb-4">Answer</p>
            <p className="text-sm font-body text-[hsl(152,40%,28%)] text-center leading-relaxed">{cards[currentCard].back}</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-6">
        <button onClick={prev} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[hsl(var(--border))] text-sm font-body font-medium text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))] transition-colors">
          <Icon name="ChevronLeft" size={16} /> Previous
        </button>
        <div className="flex items-center gap-2">
          {[...Array(cards.length)].map((_, i) => (
            <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === currentCard ? "bg-[hsl(var(--study-green))] w-4" : "bg-[hsl(var(--border))] w-1.5"}`} />
          ))}
        </div>
        <button onClick={next} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[hsl(var(--border))] text-sm font-body font-medium text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))] transition-colors">
          Next <Icon name="ChevronRight" size={16} />
        </button>
      </div>

      {flipped && (
        <div className="animate-fade-in flex items-center justify-center gap-3">
          <p className="text-xs text-[hsl(var(--muted-foreground))] font-body mr-2">How well did you know this?</p>
          {["Forgot", "Hard", "Good", "Easy"].map((label, i) => {
            const colors = [
              "border-[hsl(var(--study-rose))] text-[hsl(350,70%,50%)] hover:bg-[hsl(var(--study-rose-light))]",
              "border-[hsl(var(--study-amber))] text-[hsl(38,80%,45%)] hover:bg-[hsl(var(--study-amber-light))]",
              "border-[hsl(var(--study-blue))] text-[hsl(213,75%,48%)] hover:bg-[hsl(var(--study-blue-light))]",
              "border-[hsl(var(--study-green))] text-[hsl(152,50%,38%)] hover:bg-[hsl(var(--study-green-light))]",
            ];
            return (
              <button key={label} onClick={next} className={`px-3 py-1.5 text-xs font-medium font-body rounded-lg border transition-colors ${colors[i]}`}>
                {label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ─────────────────── PROGRESS ─────────────────── */
function ProgressPage() {
  const weekData = [
    { day: "Mon", hours: 2.5, correct: 85 },
    { day: "Tue", hours: 1.0, correct: 72 },
    { day: "Wed", hours: 3.0, correct: 90 },
    { day: "Thu", hours: 0.5, correct: 60 },
    { day: "Fri", hours: 2.0, correct: 78 },
    { day: "Sat", hours: 1.5, correct: 82 },
    { day: "Sun", hours: 2.0, correct: 88 },
  ];
  const maxHours = Math.max(...weekData.map((d) => d.hours));

  const achievements = [
    { label: "7-Day Streak", icon: "Flame", earned: true },
    { label: "100 Flashcards", icon: "Layers", earned: true },
    { label: "Perfect Quiz", icon: "Trophy", earned: true },
    { label: "30-Day Streak", icon: "Star", earned: false },
  ];

  return (
    <div className="p-8 max-w-4xl mx-auto animate-fade-in">
      <div className="mb-8">
        <h1 className="font-display text-4xl text-[hsl(var(--foreground))]">Progress</h1>
        <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))] font-body">Track your growth and AI learning path</p>
      </div>

      <div className="p-6 rounded-2xl border border-[hsl(var(--border))] bg-white mb-6">
        <h2 className="font-display text-xl text-[hsl(var(--foreground))] mb-5">This Week — Study Hours</h2>
        <div className="flex items-end gap-3 h-36">
          {weekData.map((d, i) => (
            <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full flex items-end" style={{ height: "96px" }}>
                <div
                  className="w-full rounded-t-lg bg-[hsl(var(--study-green))] opacity-80 transition-all duration-500"
                  style={{ height: `${(d.hours / maxHours) * 100}%`, animationDelay: `${i * 60}ms` }}
                />
              </div>
              <span className="text-[10px] font-body text-[hsl(var(--muted-foreground))]">{d.day}</span>
              <span className="text-[10px] font-body font-medium text-[hsl(var(--foreground))]">{d.hours}h</span>
            </div>
          ))}
        </div>
      </div>

      <div className="p-6 rounded-2xl border border-[hsl(var(--border))] bg-white mb-6">
        <h2 className="font-display text-xl text-[hsl(var(--foreground))] mb-4">Quiz Accuracy by Day</h2>
        <div className="flex items-center gap-3">
          {weekData.map((d) => (
            <div key={d.day} className="flex-1 text-center">
              <div className="relative w-10 h-10 mx-auto mb-2">
                <svg className="w-full h-full" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="15" fill="none" stroke="hsl(var(--secondary))" strokeWidth="3" />
                  <circle
                    className="progress-ring-circle"
                    cx="18" cy="18" r="15" fill="none"
                    stroke="hsl(var(--study-green))"
                    strokeWidth="3"
                    strokeDasharray={`${(d.correct / 100) * 94.2} 94.2`}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold font-body text-[hsl(var(--foreground))]">{d.correct}%</span>
              </div>
              <span className="text-[10px] font-body text-[hsl(var(--muted-foreground))]">{d.day}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="font-display text-xl text-[hsl(var(--foreground))] mb-4">Achievements</h2>
        <div className="grid grid-cols-4 gap-3 stagger">
          {achievements.map((a) => (
            <div
              key={a.label}
              className={`animate-fade-in flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all ${
                a.earned ? "border-[hsl(var(--study-amber))] bg-[hsl(var(--study-amber-light))]" : "border-[hsl(var(--border))] bg-white opacity-40"
              }`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${a.earned ? "bg-[hsl(var(--study-amber))]" : "bg-[hsl(var(--secondary))]"}`}>
                <Icon name={a.icon} size={18} className={a.earned ? "text-white" : "text-[hsl(var(--muted-foreground))]"} />
              </div>
              <span className="text-xs font-body font-medium text-center text-[hsl(var(--foreground))]">{a.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────── UPLOAD ─────────────────── */
type UploadedFile = {
  id: string;
  name: string;
  size: number;
  type: string;
  url: string;
  status: "uploading" | "done" | "error";
  progress: number;
};

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function fileIcon(type: string) {
  if (type.includes("pdf")) return "FileText";
  if (type.includes("word") || type.includes("docx") || type.includes("doc")) return "FileType";
  return "File";
}

function UploadPage() {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const UPLOAD_URL = func2url["upload-file"];
  const ACCEPTED = ".pdf,.doc,.docx,.odt,.txt";

  const uploadFile = useCallback(async (file: File) => {
    const id = crypto.randomUUID();

    // Accept any file type — just warn if not PDF/Word
    setFiles((prev) => [
      { id, name: file.name, size: file.size, type: file.type || "application/octet-stream", url: "", status: "uploading", progress: 0 },
      ...prev,
    ]);

    // Progress ticker
    const tick = setInterval(() => {
      setFiles((prev) =>
        prev.map((f) =>
          f.id === id && f.status === "uploading" && f.progress < 80
            ? { ...f, progress: f.progress + Math.random() * 12 }
            : f
        )
      );
    }, 400);

    try {
      // Read file as base64
      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = () => reject(new Error("Impossibile leggere il file"));
        reader.readAsDataURL(file);
      });

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 120000); // 2 min timeout

      const res = await fetch(UPLOAD_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ file: base64, name: file.name, type: file.type || "application/octet-stream" }),
        signal: controller.signal,
      });

      clearTimeout(timeout);
      clearInterval(tick);

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || `Errore server (${res.status})`);
      }

      const data = await res.json();

      setFiles((prev) =>
        prev.map((f) =>
          f.id === id ? { ...f, url: data.url, status: "done", progress: 100 } : f
        )
      );
    } catch (e: unknown) {
      clearInterval(tick);
      const msg = e instanceof Error ? e.message : "Errore sconosciuto";
      setFiles((prev) =>
        prev.map((f) => (f.id === id ? { ...f, status: "error", progress: 0, url: msg } : f))
      );
    }
  }, [UPLOAD_URL]);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      Array.from(e.dataTransfer.files).forEach(uploadFile);
    },
    [uploadFile]
  );

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    Array.from(e.target.files || []).forEach(uploadFile);
    e.target.value = "";
  };

  const removeFile = (id: string) => setFiles((prev) => prev.filter((f) => f.id !== id));

  return (
    <div className="p-8 max-w-3xl mx-auto animate-fade-in">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <Icon name="Upload" size={20} className="text-[hsl(var(--study-green))]" />
          <h1 className="font-display text-4xl text-[hsl(var(--foreground))]">Upload</h1>
        </div>
        <p className="text-sm text-[hsl(var(--muted-foreground))] font-body">
          Upload PDF or Word documents — no size limit. AI will process them automatically.
        </p>
      </div>

      {/* Drop zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`relative mb-8 flex flex-col items-center justify-center gap-4 rounded-3xl border-2 border-dashed py-16 px-8 cursor-pointer transition-all duration-200 ${
          dragging
            ? "border-[hsl(var(--study-green))] bg-[hsl(var(--study-green-light))]"
            : "border-[hsl(var(--border))] bg-white hover:border-[hsl(var(--study-green))] hover:bg-[hsl(var(--study-green-light))]"
        }`}
      >
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-colors ${dragging ? "bg-[hsl(var(--study-green))]" : "bg-[hsl(var(--secondary))]"}`}>
          <Icon
            name="UploadCloud"
            size={30}
            className={dragging ? "text-white" : "text-[hsl(var(--muted-foreground))]"}
          />
        </div>
        <div className="text-center">
          <p className="font-display text-xl text-[hsl(var(--foreground))] mb-1">
            {dragging ? "Drop to upload" : "Drag & drop your files here"}
          </p>
          <p className="text-sm text-[hsl(var(--muted-foreground))] font-body">
            or <span className="text-[hsl(152,50%,38%)] font-medium underline underline-offset-2">browse files</span>
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-xs font-body text-[hsl(var(--muted-foreground))] bg-[hsl(var(--secondary))] px-3 py-1.5 rounded-lg">
            <Icon name="FileText" size={12} /> PDF
          </span>
          <span className="flex items-center gap-1.5 text-xs font-body text-[hsl(var(--muted-foreground))] bg-[hsl(var(--secondary))] px-3 py-1.5 rounded-lg">
            <Icon name="FileType" size={12} /> Word (.doc, .docx)
          </span>
          <span className="flex items-center gap-1.5 text-xs font-body text-[hsl(var(--muted-foreground))] bg-[hsl(var(--secondary))] px-3 py-1.5 rounded-lg">
            <Icon name="Infinity" size={12} /> No size limit
          </span>
        </div>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={ACCEPTED}
          onChange={handleInput}
          className="hidden"
        />
      </div>

      {/* File list */}
      {files.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display text-xl text-[hsl(var(--foreground))]">Uploaded files</h2>
            <span className="text-xs font-body text-[hsl(var(--muted-foreground))]">{files.length} file{files.length !== 1 ? "s" : ""}</span>
          </div>
          <div className="space-y-3 stagger">
            {files.map((f) => (
              <div
                key={f.id}
                className="animate-fade-in flex items-center gap-4 p-4 rounded-2xl border border-[hsl(var(--border))] bg-white"
              >
                {/* Icon */}
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  f.status === "error" ? "bg-[hsl(var(--study-rose-light))]" : "bg-[hsl(var(--study-green-light))]"
                }`}>
                  <Icon
                    name={f.status === "error" ? "AlertCircle" : fileIcon(f.type)}
                    size={18}
                    className={f.status === "error" ? "text-[hsl(var(--study-rose))]" : "text-[hsl(152,50%,38%)]"}
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium font-body text-[hsl(var(--foreground))] truncate pr-4">{f.name}</p>
                    <span className="text-xs font-body text-[hsl(var(--muted-foreground))] flex-shrink-0">{formatBytes(f.size)}</span>
                  </div>

                  {f.status === "uploading" && (
                    <div>
                      <div className="h-1.5 rounded-full bg-[hsl(var(--secondary))] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[hsl(var(--study-green))] transition-all duration-300"
                          style={{ width: `${Math.min(f.progress, 95)}%` }}
                        />
                      </div>
                      <p className="text-[10px] font-body text-[hsl(var(--muted-foreground))] mt-1">Uploading…</p>
                    </div>
                  )}

                  {f.status === "done" && (
                    <div className="flex items-center gap-2">
                      <Icon name="CheckCircle" size={12} className="text-[hsl(var(--study-green))] flex-shrink-0" />
                      <a
                        href={f.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-body text-[hsl(152,50%,38%)] hover:underline truncate"
                      >
                        View file ↗
                      </a>
                    </div>
                  )}

                  {f.status === "error" && (
                    <p className="text-xs font-body text-[hsl(var(--study-rose))]">
                      {f.url && f.url.startsWith("http") ? "Errore upload" : f.url || "Upload fallito — riprova"}
                    </p>
                  )}
                </div>

                {/* Remove */}
                <button
                  onClick={() => removeFile(f.id)}
                  className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--foreground))] transition-colors"
                >
                  <Icon name="X" size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {files.length === 0 && (
        <div className="text-center py-8">
          <p className="text-sm font-body text-[hsl(var(--muted-foreground))]">No files uploaded yet</p>
        </div>
      )}
    </div>
  );
}