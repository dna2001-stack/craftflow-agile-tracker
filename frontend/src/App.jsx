import { useEffect, useState } from 'react';
import {
  createBug,
  createStory,
  deleteBug,
  deleteStory,
  fetchBugs,
  fetchStories,
  updateBugStatus,
  updateStoryStatus,
} from './api';

const STATUS_OPTIONS = ['TODO', 'IN_PROGRESS', 'DONE'];
const SEVERITY_OPTIONS = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];

const STATUS_BADGE = {
  TODO: 'bg-secondary',
  IN_PROGRESS: 'bg-primary',
  DONE: 'bg-success',
};

export default function App() {
  const [stories, setStories] = useState([]);
  const [bugs, setBugs] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const [storyTitle, setStoryTitle] = useState('');
  const [storyDescription, setStoryDescription] = useState('');
  const [storyPoints, setStoryPoints] = useState(3);

  const [bugTitle, setBugTitle] = useState('');
  const [bugDescription, setBugDescription] = useState('');
  const [bugSeverity, setBugSeverity] = useState('MEDIUM');

  useEffect(() => {
    async function loadBoard() {
      try {
        const [storiesData, bugsData] = await Promise.all([fetchStories(), fetchBugs()]);
        setStories(storiesData);
        setBugs(bugsData);
      } catch (err) {
        setError(err.message || 'Failed to load board data');
      } finally {
        setLoading(false);
      }
    }
    loadBoard();
  }, []);

  async function handleAddStory(event) {
    event.preventDefault();
    setError('');
    try {
      const created = await createStory({
        title: storyTitle,
        description: storyDescription,
        storyPoints: Number(storyPoints),
      });
      setStories((prev) => [...prev, created]);
      setStoryTitle('');
      setStoryDescription('');
      setStoryPoints(3);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleAddBug(event) {
    event.preventDefault();
    setError('');
    try {
      const created = await createBug({
        title: bugTitle,
        description: bugDescription,
        severity: bugSeverity,
      });
      setBugs((prev) => [...prev, created]);
      setBugTitle('');
      setBugDescription('');
      setBugSeverity('MEDIUM');
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleStoryStatusChange(id, status) {
    setError('');
    try {
      const updated = await updateStoryStatus(id, status);
      setStories((prev) => prev.map((item) => (item.id === id ? updated : item)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleBugStatusChange(id, status) {
    setError('');
    try {
      const updated = await updateBugStatus(id, status);
      setBugs((prev) => prev.map((item) => (item.id === id ? updated : item)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDeleteStory(id) {
    setError('');
    try {
      await deleteStory(id);
      setStories((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDeleteBug(id) {
    setError('');
    try {
      await deleteBug(id);
      setBugs((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  const doneCount =
    stories.filter((s) => s.status === 'DONE').length +
    bugs.filter((b) => b.status === 'DONE').length;

  return (
    <div className="container py-4">
      <header className="d-flex flex-wrap justify-content-between align-items-center mb-4 pb-3 border-bottom">
        <div>
          <h1 className="h3 mb-1 fw-bold text-dark">CraftFlow Agile Tracker</h1>
          <p className="text-muted mb-0">User Stories &amp; Bug Workflow Board</p>
        </div>
        <div className="d-flex gap-2 mt-2 mt-md-0">
          <span className="badge text-bg-light border px-3 py-2">Stories: {stories.length}</span>
          <span className="badge text-bg-light border px-3 py-2">Bugs: {bugs.length}</span>
          <span className="badge text-bg-success px-3 py-2">Done: {doneCount}</span>
        </div>
      </header>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-muted">Loading board...</p>
      ) : (
        <div className="row g-4">
          <section className="col-lg-6">
            <div className="card shadow-sm mb-3">
              <div className="card-header bg-white fw-semibold">New User Story</div>
              <div className="card-body">
                <form onSubmit={handleAddStory} className="row g-2">
                  <div className="col-12">
                    <label htmlFor="story-title" className="form-label small fw-semibold">
                      Story Title
                    </label>
                    <input
                      id="story-title"
                      className="form-control"
                      value={storyTitle}
                      onChange={(e) => setStoryTitle(e.target.value)}
                      placeholder="e.g., Add password reset"
                      required
                    />
                  </div>
                  <div className="col-8">
                    <label htmlFor="story-desc" className="form-label small fw-semibold">
                      Description
                    </label>
                    <input
                      id="story-desc"
                      className="form-control"
                      value={storyDescription}
                      onChange={(e) => setStoryDescription(e.target.value)}
                      placeholder="Acceptance details"
                    />
                  </div>
                  <div className="col-4">
                    <label htmlFor="story-points" className="form-label small fw-semibold">
                      Points
                    </label>
                    <input
                      id="story-points"
                      type="number"
                      min="1"
                      max="21"
                      className="form-control"
                      value={storyPoints}
                      onChange={(e) => setStoryPoints(e.target.value)}
                    />
                  </div>
                  <div className="col-12 mt-2">
                    <button type="submit" className="btn btn-primary btn-sm">
                      Add Story
                    </button>
                  </div>
                </form>
              </div>
            </div>

            <h2 className="h5 mb-3">User Stories</h2>
            {stories.length === 0 ? (
              <p className="text-muted small">No stories yet.</p>
            ) : (
              <div className="d-flex flex-column gap-2">
                {stories.map((story) => (
                  <div key={story.id} className="card shadow-sm">
                    <div className="card-body d-flex justify-content-between align-items-start gap-2">
                      <div>
                        <div className="d-flex align-items-center gap-2 mb-1">
                          <strong>{story.title}</strong>
                          <span className={`badge ${STATUS_BADGE[story.status]}`}>
                            {story.status}
                          </span>
                          <span className="badge text-bg-light border">{story.storyPoints} pts</span>
                        </div>
                        {story.description && (
                          <p className="text-muted small mb-0">{story.description}</p>
                        )}
                      </div>
                      <div className="d-flex align-items-center gap-2">
                        <select
                          aria-label={`Status for ${story.title}`}
                          className="form-select form-select-sm"
                          value={story.status}
                          onChange={(e) => handleStoryStatusChange(story.id, e.target.value)}
                        >
                          {STATUS_OPTIONS.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => handleDeleteStory(story.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="col-lg-6">
            <div className="card shadow-sm mb-3">
              <div className="card-header bg-white fw-semibold">Report Bug</div>
              <div className="card-body">
                <form onSubmit={handleAddBug} className="row g-2">
                  <div className="col-12">
                    <label htmlFor="bug-title" className="form-label small fw-semibold">
                      Bug Title
                    </label>
                    <input
                      id="bug-title"
                      className="form-control"
                      value={bugTitle}
                      onChange={(e) => setBugTitle(e.target.value)}
                      placeholder="e.g., Fix alignment on mobile"
                      required
                    />
                  </div>
                  <div className="col-8">
                    <label htmlFor="bug-desc" className="form-label small fw-semibold">
                      Description
                    </label>
                    <input
                      id="bug-desc"
                      className="form-control"
                      value={bugDescription}
                      onChange={(e) => setBugDescription(e.target.value)}
                      placeholder="Steps to reproduce"
                    />
                  </div>
                  <div className="col-4">
                    <label htmlFor="bug-severity" className="form-label small fw-semibold">
                      Severity
                    </label>
                    <select
                      id="bug-severity"
                      className="form-select"
                      value={bugSeverity}
                      onChange={(e) => setBugSeverity(e.target.value)}
                    >
                      {SEVERITY_OPTIONS.map((sev) => (
                        <option key={sev} value={sev}>
                          {sev}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-12 mt-2">
                    <button type="submit" className="btn btn-danger btn-sm">
                      Report Bug
                    </button>
                  </div>
                </form>
              </div>
            </div>

            <h2 className="h5 mb-3">Bugs</h2>
            {bugs.length === 0 ? (
              <p className="text-muted small">No bugs reported.</p>
            ) : (
              <div className="d-flex flex-column gap-2">
                {bugs.map((bug) => (
                  <div key={bug.id} className="card shadow-sm">
                    <div className="card-body d-flex justify-content-between align-items-start gap-2">
                      <div>
                        <div className="d-flex align-items-center gap-2 mb-1">
                          <strong>{bug.title}</strong>
                          <span className={`badge ${STATUS_BADGE[bug.status]}`}>{bug.status}</span>
                          <span className="badge text-bg-warning">{bug.severity}</span>
                        </div>
                        {bug.description && (
                          <p className="text-muted small mb-0">{bug.description}</p>
                        )}
                      </div>
                      <div className="d-flex align-items-center gap-2">
                        <select
                          aria-label={`Status for ${bug.title}`}
                          className="form-select form-select-sm"
                          value={bug.status}
                          onChange={(e) => handleBugStatusChange(bug.id, e.target.value)}
                        >
                          {STATUS_OPTIONS.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => handleDeleteBug(bug.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
