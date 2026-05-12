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
      <aside className={`flex flex-col border-r border-[hsl(var(--border))] bg-white transition-all duration-300 flex-shrink-0 ${sidebarOpen ? "w-56" : "w-16"}`}>
        <div className="flex items-center gap-3 px-4 py-5 border-b border-[hsl(var(--border))]">
          <div className="w-8 h-8 rounded-lg bg-[hsl(var(--study-green))] flex items-center justify-center flex-shrink-0">
            <Icon name="GraduationCap" size={16} className="text-white" />
          </div>
          {sidebarOpen && <span className="font-display text-[15px] tracking-tight text-[hsl(var(--foreground))]">Studymate</span>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="ml-auto text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">
            <Icon name={sidebarOpen ? "PanelLeftClose" : "PanelLeftOpen"} size={16} />
          </button>
        </div>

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

        {sidebarOpen && (
          <div className="p-3 border-t border-[hsl(var(--border))]">
            <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-[hsl(var(--secondary))] cursor-pointer transition-colors">
              <div className="w-7 h-7 rounded-full bg-[hsl(var(--study-green-light))] flex items-center justify-center text-xs font-medium text-[hsl(152,50%,35%)]">S</div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-[hsl(var(--foreground))] truncate">Studente</p>
                <p className="text-[10px] text-[hsl(var(--muted-foreground))] truncate">Benvenuto!</p>
              </div>
            </div>
          </div>
        )}
      </aside>

      <main className="flex-1 overflow-y-auto">
        {activePage === "home" && <HomePage setActivePage={setActivePage} />}
        {activePage === "dashboard" && <DashboardPage setActivePage={setActivePage} />}
        {activePage === "notes" && <NotesPage setActivePage={setActivePage} />}
        {activePage === "summarize" && <SummarizePage setActivePage={setActivePage} />}
        {activePage === "quizzes" && <QuizzesPage setActivePage={setActivePage} />}
        {activePage === "flashcards" && <FlashcardsPage setActivePage={setActivePage} />}
        {activePage === "progress" && <ProgressPage setActivePage={setActivePage} />}
        {activePage === "upload" && <UploadPage setActivePage={setActivePage} />}
      </main>
    </div>
  );
}

/* ── EMPTY STATE helper ── */
function EmptyState({ icon, title, desc, cta, onCta }: { icon: string; title: string; desc: string; cta: string; onCta: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[60vh] gap-4 text-center px-8">
      <div className="w-16 h-16 rounded-2xl bg-[hsl(var(--secondary))] flex items-center justify-center">
        <Icon name={icon} size={28} className="text-[hsl(var(--muted-foreground))]" />
      </div>
      <div>
        <p className="font-display text-xl text-[hsl(var(--foreground))] mb-1">{title}</p>
        <p className="text-sm font-body text-[hsl(var(--muted-foreground))] max-w-xs">{desc}</p>
      </div>
      <button
        onClick={onCta}
        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[hsl(var(--study-green))] text-white text-sm font-medium font-body hover:opacity-90 transition-opacity"
      >
        <Icon name="Upload" size={14} />
        {cta}
      </button>
    </div>
  );
}

/* ─────────────────── HOME ─────────────────── */
function HomePage({ setActivePage }: { setActivePage: (p: Page) => void }) {
  const quickActions = [
    { label: "Carica documento", icon: "Upload", page: "upload" as Page, color: "var(--study-green)" },
    { label: "Riassumi", icon: "Sparkles", page: "summarize" as Page, color: "var(--study-blue)" },
    { label: "Quiz", icon: "CircleHelp", page: "quizzes" as Page, color: "var(--study-amber)" },
    { label: "Flashcard", icon: "Layers", page: "flashcards" as Page, color: "var(--study-rose)" },
  ];

  return (
    <div className="p-8 max-w-3xl mx-auto animate-fade-in">
      <div className="mb-10">
        <h1 className="font-display text-4xl text-[hsl(var(--foreground))] leading-tight">
          Ciao, benvenuto 👋
        </h1>
        <p className="mt-2 text-[hsl(var(--muted-foreground))] font-body">
          Carica un documento per iniziare. L'AI creerà riassunti, quiz e flashcard per te.
        </p>
      </div>

      <div className="grid grid-cols-4 gap-3 mb-10 stagger">
        {quickActions.map((a) => (
          <button
            key={a.label}
            onClick={() => setActivePage(a.page)}
            className="animate-fade-in flex flex-col items-center gap-2.5 p-4 rounded-2xl border border-[hsl(var(--border))] bg-white hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `hsl(${a.color} / 0.12)` }}>
              <Icon name={a.icon} size={20} style={{ color: `hsl(${a.color})` }} />
            </div>
            <span className="text-xs font-medium text-[hsl(var(--foreground))] font-body text-center">{a.label}</span>
          </button>
        ))}
      </div>

      {/* CTA to upload */}
      <div
        onClick={() => setActivePage("upload")}
        className="cursor-pointer flex items-center gap-5 p-6 rounded-3xl border-2 border-dashed border-[hsl(var(--border))] hover:border-[hsl(var(--study-green))] hover:bg-[hsl(var(--study-green-light))] transition-all duration-200 group"
      >
        <div className="w-12 h-12 rounded-2xl bg-[hsl(var(--study-green-light))] group-hover:bg-[hsl(var(--study-green))] flex items-center justify-center transition-colors flex-shrink-0">
          <Icon name="UploadCloud" size={22} className="text-[hsl(152,50%,38%)] group-hover:text-white transition-colors" />
        </div>
        <div>
          <p className="font-display text-lg text-[hsl(var(--foreground))]">Carica il tuo primo documento</p>
          <p className="text-sm font-body text-[hsl(var(--muted-foreground))] mt-0.5">PDF o Word, senza limiti di dimensione</p>
        </div>
        <Icon name="ArrowRight" size={18} className="ml-auto text-[hsl(var(--muted-foreground))] group-hover:text-[hsl(152,50%,38%)] transition-colors" />
      </div>
    </div>
  );
}

/* ─────────────────── DASHBOARD ─────────────────── */
function DashboardPage({ setActivePage }: { setActivePage: (p: Page) => void }) {
  return (
    <div className="p-8 max-w-4xl mx-auto animate-fade-in">
      <div className="mb-8">
        <h1 className="font-display text-4xl text-[hsl(var(--foreground))]">Dashboard</h1>
        <p className="mt-1 text-[hsl(var(--muted-foreground))] font-body text-sm">Il tuo progresso di apprendimento</p>
      </div>
      <EmptyState
        icon="LayoutDashboard"
        title="Nessun dato ancora"
        desc="Carica documenti, studia con i quiz e le flashcard. Il tuo progresso apparirà qui."
        cta="Carica il primo documento"
        onCta={() => setActivePage("upload")}
      />
    </div>
  );
}

/* ─────────────────── NOTES ─────────────────── */
function NotesPage({ setActivePage }: { setActivePage: (p: Page) => void }) {
  return (
    <div className="p-8 max-w-3xl mx-auto animate-fade-in">
      <div className="mb-8">
        <h1 className="font-display text-4xl text-[hsl(var(--foreground))]">Note</h1>
        <p className="mt-1 text-[hsl(var(--muted-foreground))] font-body text-sm">Le tue note dai documenti caricati</p>
      </div>
      <EmptyState
        icon="NotebookPen"
        title="Nessuna nota"
        desc="Le note vengono generate automaticamente dai tuoi documenti. Carica un file per iniziare."
        cta="Carica documento"
        onCta={() => setActivePage("upload")}
      />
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
    .replace(/^[-•] (.+)$/gm, '<div class="flex gap-2 my-1.5"><span class="flex-shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-[hsl(var(--study-green))] inline-block"></span><span class="text-sm font-body text-[hsl(var(--foreground))] leading-relaxed">$1</span></div>')
    .replace(/\n\n/g, '<div class="h-2"></div>')
    .replace(/\n/g, '');
}

function SummarizePage({ setActivePage }: { setActivePage: (p: Page) => void }) {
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
      if (!res.ok) throw new Error(data.error || "Errore");
      setSummary(data.summary);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Qualcosa è andato storto. Riprova.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-3xl mx-auto animate-fade-in">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <Icon name="Sparkles" size={20} className="text-[hsl(var(--study-green))]" />
          <h1 className="font-display text-4xl text-[hsl(var(--foreground))]">Riassumi</h1>
        </div>
        <p className="text-sm text-[hsl(var(--muted-foreground))] font-body">
          L'AI si comporta come un professore universitario e crea un riassunto dettagliato per prepararti all'esame.
        </p>
      </div>

      {!summary ? (
        <div>
          {/* Upload link */}
          <button
            onClick={() => setActivePage("upload")}
            className="w-full mb-4 flex items-center gap-3 p-3.5 rounded-2xl border border-dashed border-[hsl(var(--border))] hover:border-[hsl(var(--study-green))] hover:bg-[hsl(var(--study-green-light))] transition-all group"
          >
            <div className="w-8 h-8 rounded-lg bg-[hsl(var(--secondary))] group-hover:bg-[hsl(var(--study-green))] flex items-center justify-center transition-colors flex-shrink-0">
              <Icon name="Upload" size={14} className="text-[hsl(var(--muted-foreground))] group-hover:text-white transition-colors" />
            </div>
            <div className="text-left">
              <p className="text-sm font-medium font-body text-[hsl(var(--foreground))]">Carica un documento PDF o Word</p>
              <p className="text-xs font-body text-[hsl(var(--muted-foreground))]">oppure incolla il testo qui sotto manualmente</p>
            </div>
            <Icon name="ArrowRight" size={14} className="ml-auto text-[hsl(var(--muted-foreground))] group-hover:text-[hsl(152,50%,38%)] transition-colors" />
          </button>

          <div className="flex items-center gap-3 mb-3">
            <div className="flex-1 h-px bg-[hsl(var(--border))]" />
            <span className="text-xs font-body text-[hsl(var(--muted-foreground))]">oppure incolla il testo</span>
            <div className="flex-1 h-px bg-[hsl(var(--border))]" />
          </div>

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

          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Incolla qui il testo del libro, le slide, gli appunti della lezione…"
            className="w-full h-56 p-4 rounded-2xl border border-[hsl(var(--border))] text-sm font-body leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-[hsl(var(--study-green))] focus:border-transparent bg-white placeholder:text-[hsl(var(--muted-foreground))] text-[hsl(var(--foreground))]"
          />

          {error && (
            <div className="mt-3 flex items-center gap-2 text-sm text-[hsl(var(--study-rose))] font-body">
              <Icon name="AlertCircle" size={14} />
              {error}
            </div>
          )}

          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs text-[hsl(var(--muted-foreground))] font-body">
              {inputText.length > 0 ? `${inputText.split(" ").filter(Boolean).length} parole` : "Fino a 10.000 parole"}
            </span>
            <button
              onClick={handleSummarize}
              disabled={loading || !inputText.trim()}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[hsl(var(--study-green))] text-white text-sm font-medium font-body hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <><Icon name="Loader" size={14} className="animate-spin" /> Il professore sta studiando…</>
              ) : (
                <><Icon name="GraduationCap" size={14} /> Riassumi da professore</>
              )}
            </button>
          </div>
        </div>
      ) : (
        <div className="animate-fade-in">
          <div className="flex items-center gap-3 mb-5 p-3 rounded-2xl bg-[hsl(var(--study-green-light))] border border-[hsl(var(--study-green))]">
            <span className="text-2xl">👨‍🏫</span>
            <div>
              <p className="text-xs font-medium font-body text-[hsl(152,50%,30%)]">
                Riassunto del Professore{subject ? ` di ${subject}` : ""}
              </p>
              <p className="text-[10px] font-body text-[hsl(152,45%,40%)]">Dettagliato per preparazione all'esame · generato da AI</p>
            </div>
            <button
              onClick={() => navigator.clipboard.writeText(summary)}
              className="ml-auto flex items-center gap-1.5 text-xs font-body font-medium text-[hsl(152,50%,35%)] hover:text-[hsl(152,50%,28%)] transition-colors px-2 py-1 rounded-lg hover:bg-white/60"
            >
              <Icon name="Copy" size={12} /> Copia
            </button>
          </div>

          <div
            className="p-6 rounded-2xl border border-[hsl(var(--border))] bg-white mb-4 overflow-hidden"
            dangerouslySetInnerHTML={{ __html: renderMarkdown(summary) }}
          />

          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[hsl(var(--border))] text-sm font-body font-medium text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))] transition-colors">
              <Icon name="Layers" size={14} /> Crea Flashcard
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[hsl(var(--border))] text-sm font-body font-medium text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))] transition-colors">
              <Icon name="CircleHelp" size={14} /> Genera Quiz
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
function QuizzesPage({ setActivePage }: { setActivePage: (p: Page) => void }) {
  return (
    <div className="p-8 max-w-3xl mx-auto animate-fade-in">
      <div className="mb-8">
        <h1 className="font-display text-4xl text-[hsl(var(--foreground))]">Quiz</h1>
        <p className="mt-1 text-[hsl(var(--muted-foreground))] font-body text-sm">L'AI genera domande dai tuoi documenti</p>
      </div>
      <EmptyState
        icon="CircleHelp"
        title="Nessun quiz disponibile"
        desc="Carica un documento e riassumilo. Da lì potrai generare quiz personalizzati sulla materia."
        cta="Carica documento"
        onCta={() => setActivePage("upload")}
      />
    </div>
  );
}

/* ─────────────────── FLASHCARDS ─────────────────── */
function FlashcardsPage({ setActivePage }: { setActivePage: (p: Page) => void }) {
  return (
    <div className="p-8 max-w-3xl mx-auto animate-fade-in">
      <div className="mb-8">
        <h1 className="font-display text-4xl text-[hsl(var(--foreground))]">Flashcard</h1>
        <p className="mt-1 text-[hsl(var(--muted-foreground))] font-body text-sm">Carte per memorizzare i concetti chiave</p>
      </div>
      <EmptyState
        icon="Layers"
        title="Nessuna flashcard"
        desc="Le flashcard vengono create automaticamente dai riassunti. Inizia caricando un documento."
        cta="Carica documento"
        onCta={() => setActivePage("upload")}
      />
    </div>
  );
}

/* ─────────────────── PROGRESS ─────────────────── */
function ProgressPage({ setActivePage }: { setActivePage: (p: Page) => void }) {
  return (
    <div className="p-8 max-w-4xl mx-auto animate-fade-in">
      <div className="mb-8">
        <h1 className="font-display text-4xl text-[hsl(var(--foreground))]">Progresso</h1>
        <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))] font-body">Il tuo percorso di apprendimento</p>
      </div>
      <EmptyState
        icon="TrendingUp"
        title="Nessun progresso ancora"
        desc="Studia con i quiz e le flashcard per vedere le tue statistiche di apprendimento qui."
        cta="Carica documento"
        onCta={() => setActivePage("upload")}
      />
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
  errorMsg?: string;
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

function UploadPage({ setActivePage }: { setActivePage: (p: Page) => void }) {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const UPLOAD_URL = func2url["upload-file"];

  const uploadFile = useCallback(async (file: File) => {
    const id = crypto.randomUUID();
    setFiles((prev) => [
      { id, name: file.name, size: file.size, type: file.type || "application/octet-stream", url: "", status: "uploading", progress: 0 },
      ...prev,
    ]);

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
      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = () => reject(new Error("Impossibile leggere il file"));
        reader.readAsDataURL(file);
      });

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 120000);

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
      setFiles((prev) => prev.map((f) => f.id === id ? { ...f, url: data.url, status: "done", progress: 100 } : f));
    } catch (e: unknown) {
      clearInterval(tick);
      const msg = e instanceof Error ? e.message : "Errore sconosciuto";
      setFiles((prev) => prev.map((f) => f.id === id ? { ...f, status: "error", progress: 0, errorMsg: msg } : f));
    }
  }, [UPLOAD_URL]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    Array.from(e.dataTransfer.files).forEach(uploadFile);
  }, [uploadFile]);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    Array.from(e.target.files || []).forEach(uploadFile);
    e.target.value = "";
  };

  const removeFile = (id: string) => setFiles((prev) => prev.filter((f) => f.id !== id));

  const doneFiles = files.filter((f) => f.status === "done");

  return (
    <div className="p-8 max-w-3xl mx-auto animate-fade-in">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <Icon name="Upload" size={20} className="text-[hsl(var(--study-green))]" />
          <h1 className="font-display text-4xl text-[hsl(var(--foreground))]">Carica documento</h1>
        </div>
        <p className="text-sm text-[hsl(var(--muted-foreground))] font-body">
          PDF o Word, senza limiti di dimensione. L'AI processerà il documento automaticamente.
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
          <Icon name="UploadCloud" size={30} className={dragging ? "text-white" : "text-[hsl(var(--muted-foreground))]"} />
        </div>
        <div className="text-center">
          <p className="font-display text-xl text-[hsl(var(--foreground))] mb-1">
            {dragging ? "Rilascia per caricare" : "Trascina qui il tuo file"}
          </p>
          <p className="text-sm text-[hsl(var(--muted-foreground))] font-body">
            oppure <span className="text-[hsl(152,50%,38%)] font-medium underline underline-offset-2">sfoglia i file</span>
          </p>
        </div>
        <div className="flex items-center gap-3">
          {[["FileText", "PDF"], ["FileType", "Word (.doc, .docx)"], ["Infinity", "Nessun limite"]].map(([icon, label]) => (
            <span key={label} className="flex items-center gap-1.5 text-xs font-body text-[hsl(var(--muted-foreground))] bg-[hsl(var(--secondary))] px-3 py-1.5 rounded-lg">
              <Icon name={icon} size={12} /> {label}
            </span>
          ))}
        </div>
        <input ref={inputRef} type="file" multiple accept=".pdf,.doc,.docx,.odt,.txt" onChange={handleInput} className="hidden" />
      </div>

      {/* File list */}
      {files.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display text-xl text-[hsl(var(--foreground))]">Documenti</h2>
            <span className="text-xs font-body text-[hsl(var(--muted-foreground))]">{files.length} {files.length === 1 ? "file" : "file"}</span>
          </div>
          <div className="space-y-3 stagger">
            {files.map((f) => (
              <div key={f.id} className="animate-fade-in flex items-center gap-4 p-4 rounded-2xl border border-[hsl(var(--border))] bg-white">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${f.status === "error" ? "bg-[hsl(var(--study-rose-light))]" : "bg-[hsl(var(--study-green-light))]"}`}>
                  <Icon
                    name={f.status === "error" ? "AlertCircle" : fileIcon(f.type)}
                    size={18}
                    className={f.status === "error" ? "text-[hsl(var(--study-rose))]" : "text-[hsl(152,50%,38%)]"}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium font-body text-[hsl(var(--foreground))] truncate pr-4">{f.name}</p>
                    <span className="text-xs font-body text-[hsl(var(--muted-foreground))] flex-shrink-0">{formatBytes(f.size)}</span>
                  </div>

                  {f.status === "uploading" && (
                    <div>
                      <div className="h-1.5 rounded-full bg-[hsl(var(--secondary))] overflow-hidden">
                        <div className="h-full rounded-full bg-[hsl(var(--study-green))] transition-all duration-300" style={{ width: `${Math.min(f.progress, 95)}%` }} />
                      </div>
                      <p className="text-[10px] font-body text-[hsl(var(--muted-foreground))] mt-1">Caricamento in corso…</p>
                    </div>
                  )}

                  {f.status === "done" && (
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5">
                        <Icon name="CheckCircle" size={12} className="text-[hsl(var(--study-green))] flex-shrink-0" />
                        <a href={f.url} target="_blank" rel="noreferrer" className="text-xs font-body text-[hsl(152,50%,38%)] hover:underline">
                          Apri file ↗
                        </a>
                      </div>
                      <button
                        onClick={() => setActivePage("summarize")}
                        className="flex items-center gap-1.5 text-xs font-body font-medium px-2.5 py-1 rounded-lg bg-[hsl(var(--study-green))] text-white hover:opacity-90 transition-opacity"
                      >
                        <Icon name="Sparkles" size={11} />
                        Riassumi ora
                      </button>
                    </div>
                  )}

                  {f.status === "error" && (
                    <p className="text-xs font-body text-[hsl(var(--study-rose))]">{f.errorMsg || "Upload fallito — riprova"}</p>
                  )}
                </div>

                <button
                  onClick={() => removeFile(f.id)}
                  className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--foreground))] transition-colors"
                >
                  <Icon name="X" size={14} />
                </button>
              </div>
            ))}
          </div>

          {/* CTA after successful uploads */}
          {doneFiles.length > 0 && (
            <button
              onClick={() => setActivePage("summarize")}
              className="mt-5 w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-[hsl(var(--study-green))] text-white text-sm font-medium font-body hover:opacity-90 transition-opacity"
            >
              <Icon name="Sparkles" size={15} />
              Vai a Riassumi per creare il riassunto
            </button>
          )}
        </div>
      )}
    </div>
  );
}
