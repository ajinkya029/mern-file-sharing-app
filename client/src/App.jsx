import { useEffect, useState } from "react";
import {
  Routes,
  Route,
  Navigate,
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";
import {
  CloudUpload,
  File as FileIcon,
  Download,
  Share2,
  Trash2,
  LogOut,
  Copy,
  ShieldCheck,
  FolderOpen,
} from "lucide-react";
import { API, getToken, request } from "./api";

function Auth({ onAuth }) {
  const [mode, setMode] = useState("login"),
    [name, setName] = useState(""),
    [email, setEmail] = useState(""),
    [password, setPassword] = useState(""),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const data = await request(`/auth/${mode}`, {
        method: "POST",
        body: JSON.stringify({ name, email, password }),
      });
      localStorage.setItem("token", data.token);
      onAuth(data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="auth-wrap">
      <div className="auth-card">
        <div className="brand-mark">
          <CloudUpload size={25} />
        </div>
        <p className="eyebrow">DROPZONE</p>
        <h1>{mode === "login" ? "Welcome back" : "Create your account"}</h1>
        <p className="muted">Your files, organized and ready to share.</p>
        <form onSubmit={submit}>
          {mode === "register" && (
            <label>
              Full name
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Alex Morgan"
              />
            </label>
          )}
          <label>
            Email address
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength="8"
              required
              placeholder="At least 8 characters"
            />
          </label>
          {error && <p className="error">{error}</p>}
          <button className="primary full" disabled={busy}>
            {busy
              ? "Please wait…"
              : mode === "login"
                ? "Sign in"
                : "Create account"}
          </button>
        </form>
        <p className="switch">
          {mode === "login" ? "New to Dropzone?" : "Already have an account?"}{" "}
          <button
            className="text-btn"
            onClick={() => {
              setMode(mode === "login" ? "register" : "login");
              setError("");
            }}
          >
            {mode === "login" ? "Create an account" : "Sign in"}
          </button>
        </p>
      </div>
    </main>
  );
}
function Dashboard({ user, onLogout }) {
  const [files, setFiles] = useState([]),
    [error, setError] = useState(""),
    [uploading, setUploading] = useState(false),
    [share, setShare] = useState(null);
  async function load() {
    try {
      const d = await request("/files");
      setFiles(d.files);
    } catch (e) {
      setError(e.message);
    }
  }
  useEffect(() => {
    load();
  }, []);
  async function upload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    const fd = new FormData();
    fd.append("file", file);
    try {
      await request("/files/upload", { method: "POST", body: fd });
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }
  async function createShare(f) {
    try {
      const d = await request(`/files/${f.id}/share`, {
        method: "POST",
        body: JSON.stringify({ expiresInHours: 24 }),
      });
      setShare(d.shareUrl);
      await load();
    } catch (e) {
      setError(e.message);
    }
  }
  async function remove(f) {
    if (!confirm(`Delete "${f.originalName}" permanently?`)) return;
    try {
      await request(`/files/${f.id}`, { method: "DELETE" });
      load();
    } catch (e) {
      setError(e.message);
    }
  }
  async function disableShare(f) {
    try {
      await request(`/files/${f.id}/share`, { method: "DELETE" });
      load();
    } catch (e) {
      setError(e.message);
    }
  }
  const fmt = (n) =>
    n < 1024
      ? `${n} B`
      : n < 1048576
        ? `${(n / 1024).toFixed(1)} KB`
        : `${(n / 1048576).toFixed(1)} MB`;
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark small">
            <CloudUpload size={20} />
          </span>
          <b>dropzone</b>
        </div>
        <div className="side-label">WORKSPACE</div>
        <div className="side-active">
          <FolderOpen size={17} /> My files
        </div>
        <div className="side-foot">
          <ShieldCheck size={16} /> Private by default
        </div>
      </aside>
      <main className="main">
        <header className="topbar">
          <div>
            <span className="muted small-text">WORKSPACE /</span>
            <b> My files</b>
          </div>
          <div className="user-area">
            <span className="avatar">{user.name?.[0]?.toUpperCase()}</span>
            <span>{user.name}</span>
            <button className="icon-btn" title="Sign out" onClick={onLogout}>
              <LogOut size={17} />
            </button>
          </div>
        </header>
        <section className="content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">YOUR STORAGE</p>
              <h1>My files</h1>
              <p className="muted">Upload, manage, and share your documents.</p>
            </div>
            <label className="primary upload-btn">
              <CloudUpload size={17} />
              {uploading ? "Uploading…" : "Upload file"}
              <input
                type="file"
                onChange={upload}
                disabled={uploading}
                hidden
              />
            </label>
          </div>
          {error && <div className="alert">{error}</div>}
          {share && (
            <div className="share-banner">
              <div>
                <b>Share link created</b>
                <p>{share}</p>
              </div>
              <button
                className="secondary"
                onClick={() => {
                  navigator.clipboard.writeText(share);
                  setShare(null);
                }}
              >
                <Copy size={15} /> Copy link
              </button>
              <button className="icon-btn" onClick={() => setShare(null)}>
                ×
              </button>
            </div>
          )}
          <div className="stats">
            <div className="stat-card">
              <span className="stat-icon">
                <FileIcon size={19} />
              </span>
              <div>
                <strong>{files.length}</strong>
                <small>Files uploaded</small>
              </div>
            </div>
            <div className="stat-card">
              <span className="stat-icon">
                <Share2 size={19} />
              </span>
              <div>
                <strong>{files.filter((f) => f.shareToken).length}</strong>
                <small>Active share links</small>
              </div>
            </div>
          </div>
          <div className="section-head">
            <div>
              <h2>All files</h2>
              <p className="muted small-text">Your personal file library</p>
            </div>
            <span className="count">{files.length} items</span>
          </div>
          {files.length === 0 ? (
            <div className="empty">
              <div className="empty-icon">
                <CloudUpload size={28} />
              </div>
              <h3>No files yet</h3>
              <p className="muted">Upload your first file to get started.</p>
              <label className="secondary upload-btn">
                Choose a file
                <input type="file" hidden onChange={upload} />
              </label>
            </div>
          ) : (
            <div className="file-list">
              {files.map((f) => (
                <article className="file-row" key={f.id}>
                  <div className="file-type">
                    <FileIcon size={21} />
                  </div>
                  <div className="file-info">
                    <b title={f.originalName}>{f.originalName}</b>
                    <span>
                      {fmt(f.size)} ·{" "}
                      {new Date(f.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="file-actions">
                    {f.shareToken && (
                      <span className="shared-pill">Shared</span>
                    )}
                    <a
                      className="icon-btn"
                      href={`${API}/files/${f.id}/download`}
                      onClick={async (e) => {
                        e.preventDefault();
                        try {
                          const r = await fetch(
                            `${API}/files/${f.id}/download`,
                            {
                              headers: {
                                Authorization: `Bearer ${getToken()}`,
                              },
                            },
                          );
                          if (!r.ok) throw Error("Download failed");
                          const blob = await r.blob();
                          const url = URL.createObjectURL(blob);
                          const a = document.createElement("a");
                          a.href = url;
                          a.download = f.originalName;
                          a.click();
                          URL.revokeObjectURL(url);
                        } catch (e) {
                          setError(e.message);
                        }
                      }}
                      title="Download"
                    >
                      <Download size={17} />
                    </a>
                    <button
                      className="icon-btn"
                      title="Create 24-hour share link"
                      onClick={() => createShare(f)}
                    >
                      <Share2 size={17} />
                    </button>
                    {f.shareToken && (
                      <button
                        className="icon-btn"
                        title="Disable share link"
                        onClick={() => disableShare(f)}
                      >
                        ⛔
                      </button>
                    )}
                    <button
                      className="icon-btn danger"
                      title="Delete"
                      onClick={() => remove(f)}
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
          <p className="footer-note">
            <ShieldCheck size={14} /> Files are private unless you create a
            share link. Links expire after 24 hours.
          </p>
        </section>
      </main>
    </div>
  );
}
function Shared() {
  const { token } = useParams();
  const [file, setFile] = useState(null),
    [error, setError] = useState("");
  useEffect(() => {
    fetch(`${API}/public/share/${token}`)
      .then(async (r) => {
        const d = await r.json();
        if (!r.ok) throw Error(d.message);
        setFile(d.file);
      })
      .catch((e) => setError(e.message));
  }, [token]);
  return (
    <main className="auth-wrap">
      <div className="auth-card shared-card">
        <div className="brand-mark">
          <Share2 />
        </div>
        <p className="eyebrow">DROPZONE · SHARED FILE</p>
        {error ? (
          <>
            <h1>Link unavailable</h1>
            <p className="error">{error}</p>
          </>
        ) : !file ? (
          <h1>Loading file…</h1>
        ) : (
          <>
            <h1>Your file is ready</h1>
            <p className="muted">{file.originalName}</p>
            <p className="muted">
              {(file.size / 1024).toFixed(1)} KB · This link may expire.
            </p>
            <a
              className="primary full download-link"
              href={`${API}/public/share/${token}/download`}
            >
              <Download size={17} /> Download file
            </a>
          </>
        )}
        <Link to="/" className="back-link">
          Go to Dropzone
        </Link>
      </div>
    </main>
  );
}
export default function App() {
  const [user, setUser] = useState(null),
    [checking, setChecking] = useState(!!getToken()),
    nav = useNavigate();
  useEffect(() => {
    if (getToken())
      request("/auth/me")
        .then((d) => setUser(d.user))
        .catch(() => localStorage.removeItem("token"))
        .finally(() => setChecking(false));
    else setChecking(false);
  }, []);
  function logout() {
    localStorage.removeItem("token");
    setUser(null);
    nav("/");
  }
  if (checking) return <div className="loading">Loading Dropzone…</div>;
  return (
    <Routes>
      <Route path="/share/:token" element={<Shared />} />
      <Route
        path="*"
        element={
          user ? (
            <Dashboard user={user} onLogout={logout} />
          ) : (
            <Auth onAuth={setUser} />
          )
        }
      />
    </Routes>
  );
}
