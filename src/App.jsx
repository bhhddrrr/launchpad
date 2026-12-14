import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [opportunities, setOpportunities] = useState(() => {
    return JSON.parse(localStorage.getItem("opportunities")) || [
      { id: 1, name: "Build my portfolio", category: "Personal", status: "In Progress", priority: "High" },
      { id: 2, name: "Find freelance clients", category: "Business", status: "Planning", priority: "High" },
      { id: 3, name: "Apply for internships", category: "Career", status: "Discovered", priority: "Medium" },
    ];
  });

  const [tasks, setTasks] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem("launchpad-tasks")) || [];
  } catch {
    return [];
  }
  });

  const [taskName, setTaskName] = useState("");
  const [taskPriority, setTaskPriority] = useState("Medium");
  const [taskDueDate, setTaskDueDate] = useState(""); 

  const [showModal, setShowModal] = useState(false);
  const [activePage, setActivePage] = useState("Overview");
  const [newName, setNewName] = useState("");
  const [newCategory, setNewCategory] = useState("Personal");

  useEffect(() => {
    localStorage.setItem("opportunities", JSON.stringify(opportunities));
  }, [opportunities]);

  useEffect(() => {
  localStorage.setItem("launchpad-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  const addOpportunity = (e) => {
    e.preventDefault();
    if (!newName.trim()) return;

    setOpportunities([
      ...opportunities,
      {
        id: Date.now(),
        name: newName,
        category: newCategory,
        status: "Discovered",
        priority: "Medium",
      },
    ]);

    setNewName("");
    setShowModal(false);
  };

  const addTask = (e) => {
  e.preventDefault();

  if (!taskName.trim()) return;

  const newTask = {
    id: Date.now(),
    title: taskName.trim(),
    priority: taskPriority,
    dueDate: taskDueDate,
    completed: false,
  };

  setTasks((previousTasks) => [...previousTasks, newTask]);

  setTaskName("");
  setTaskPriority("Medium");
  setTaskDueDate("");
  };

  const updateStatus = (id, status) => {
    setOpportunities(
      opportunities.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  const deleteOpportunity = (id) => {
    setOpportunities(opportunities.filter((item) => item.id !== id));
  };

  const statuses = ["Discovered", "Planning", "In Progress", "Completed"];

  const completed = opportunities.filter(
    (o) => o.status === "Completed"
  ).length;

  const inProgress = opportunities.filter(
    (o) => o.status === "In Progress"
  ).length;

  const recent = [...opportunities].slice(-4).reverse();

  const date = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="app">

      {/* SIDEBAR */}

      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">✦</span>
          LaunchPad<span className="brand-version">.01</span>
        </div>

        <p className="nav-label">WORKSPACE</p>

      {[
        { name: "Overview", icon: "◫" },
        { name: "Opportunities", icon: "◈" },
        { name: "Tasks", icon: "✓" },
        { name: "Calendar", icon: "▦" },
        { name: "Analytics", icon: "⌁" },
      ].map((item) => (
        <button
          key={item.name}
          className={`nav-item ${activePage === item.name ? "active" : ""}`}
          onClick={() => setActivePage(item.name)}
        >
          <span>{item.icon}</span>
          {item.name}
        </button>
      ))}

        <div className="sidebar-bottom">
          <div className="avatar">B</div>
          <div>
            <strong>My Workspace</strong>
            <small>Personal account</small>
          </div>
          <span className="online-dot"></span>
        </div>
      </aside>

      {/* MAIN CONTENT */}

      <main className="main">
      {activePage === "Opportunities" ? (
  <section className="opportunities-page">
    <header className="topbar">
      <span>Workspace / Opportunities</span>
      <span className="date">{date.toUpperCase()}</span>
    </header>

    <div className="section-title">
      <div>
        <h2>All opportunities ✦</h2>
        <p>Every idea deserves a chance to become something real.</p>
      </div>

      <button
        className="primary-btn"
        onClick={() => setShowModal(true)}
      >
        + New opportunity
      </button>
    </div>

    <div className="board">
      {statuses.map((status) => (
        <div className="column" key={status}>
          <div className="column-heading">
            <span>{status}</span>
            <span className="count">
              {opportunities.filter((o) => o.status === status).length}
            </span>
          </div>

          {opportunities
            .filter((o) => o.status === status)
            .map((item) => (
              <div className="opportunity-card" key={item.id}>
                <div className="card-top">
                  <span className="category">{item.category}</span>
                  <button
                    className="delete-btn"
                    onClick={() => deleteOpportunity(item.id)}
                  >
                    ×
                  </button>
                </div>

                <h3>{item.name}</h3>

                <div className="card-footer">
                  <span className={`priority ${item.priority.toLowerCase()}`}>
                    {item.priority} priority
                  </span>

                  <select
                    value={item.status}
                    onChange={(e) =>
                      updateStatus(item.id, e.target.value)
                    }
                  >
                    {statuses.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>
            ))}

          {opportunities.filter((o) => o.status === status).length === 0 && (
            <div className="empty">Nothing here yet.</div>
          )}
        </div>
      ))}
    </div>
  </section>
  ) : activePage === "Tasks" ? (
  <section className="tasks-page">
    <header className="topbar">
      <span>Workspace / Tasks</span>
      <span className="date">{date.toUpperCase()}</span>
    </header>

    <div className="section-title">
      <div>
        <h2>Your Tasks ✦</h2>
        <p>Small steps. Big achievements.</p>
      </div>
    </div>

    <div className="task-stats">
      <div className="stat-card">
        <span>Total tasks</span>
        <h2>{tasks.length}</h2>
      </div>

      <div className="stat-card">
        <span>Pending</span>
        <h2>{tasks.filter((t) => !t.completed).length}</h2>
      </div>

      <div className="stat-card highlight">
        <span>Completed</span>
        <h2>{tasks.filter((t) => t.completed).length}</h2>
      </div>
    </div>

    <form className="task-form" onSubmit={addTask}>
      <input
        type="text"
        placeholder="What needs to be done?"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
      />

      <select
        value={taskPriority}
        onChange={(e) => setTaskPriority(e.target.value)}
      >
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <input
        type="date"
        value={taskDueDate}
        onChange={(e) => setTaskDueDate(e.target.value)}
      />

      <button className="primary-btn" type="submit">
        + Add task
      </button>
    </form>

    <div className="task-list">
      {tasks.length === 0 ? (
        <div className="empty">
          No tasks yet. Add your first task above!
        </div>
      ) : (
        tasks.map((task) => (
          <div className="task-item" key={task.id}>
              <button
                type="button"
                className={`task-complete-btn ${task.completed ? "completed" : ""}`}
                onClick={() =>
                setTasks((previousTasks) =>
                  previousTasks.map((t) =>
                    t.id === task.id
                      ? { ...t, completed: !t.completed }
                      : t
                  )
                )
                }
>
  {task.completed ? "✓ Completed" : "○ Mark complete"}
</button>

            <div className="task-details">
              <strong className={task.completed ? "task-done" : ""}>
                {task.title}
              </strong>

              <small>
                {task.priority} priority
                {task.dueDate ? ` · Due ${task.dueDate}` : ""}
              </small>
            </div>

            <button
              className="delete-btn"
              type="button"
              onClick={() =>
                setTasks((previousTasks) =>
                  previousTasks.filter((t) => t.id !== task.id)
                )
              }
            >
              ×
            </button>
          </div>
        ))
      )}
    </div>
  </section>
) : activePage === "Analytics" ? (
  <section className="analytics-page">
    <header className="topbar">
      <span>Workspace / Analytics</span>
      <span className="date">{date.toUpperCase()}</span>
    </header>

    <div className="section-title">
      <div>
        <h2>Your progress, visualised. ✦</h2>
        <p>A snapshot of everything you're working towards.</p>
      </div>
    </div>

    <div className="stats">
      <div className="stat-card">
        <span>Total opportunities</span>
        <h2>{opportunities.length}</h2>
        <small>Everything you've created</small>
      </div>

      <div className="stat-card">
        <span>Completed</span>
        <h2>{completed}</h2>
        <small>Ideas turned into achievements</small>
      </div>

      <div className="stat-card">
        <span>In progress</span>
        <h2>{inProgress}</h2>
        <small>Currently moving forward</small>
      </div>

      <div className="stat-card highlight">
        <span>Completion rate</span>
        <h2>
          {opportunities.length
            ? Math.round((completed / opportunities.length) * 100)
            : 0}%
        </h2>
        <small>Your overall progress</small>
      </div>
    </div>

    <section className="analytics-card">
      <h2>Opportunity breakdown</h2>
      <p>Where your ideas currently stand.</p>

      {statuses.map((status) => {
        const count = opportunities.filter(
          (o) => o.status === status
        ).length;

        const percentage = opportunities.length
          ? (count / opportunities.length) * 100
          : 0;

        return (
          <div className="analytics-row" key={status}>
            <div className="analytics-label">
              <span>{status}</span>
              <strong>{count}</strong>
            </div>

            <div className="analytics-track">
              <div
                className="analytics-fill"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        );
      })}
    </section>
  </section>
) : activePage !== "Overview" ? (
  <section className="page-placeholder">
    <p className="eyebrow">YOUR WORKSPACE</p>
    <h1>{activePage}</h1>
    <p>
      Your {activePage.toLowerCase()} workspace is coming to life.
    </p>

    <button
      className="primary-btn"
      onClick={() => setActivePage("Overview")}
    >
      ← Back to Overview
    </button>
  </section>
) : (
  <>
  

        <header className="topbar">
          <span>Workspace / Overview</span>
          <span className="date">{date.toUpperCase()}</span>
        </header>

        {/* WELCOME BANNER */}

        <section className="hero">
          <div className="hero-content">
            <div className="hero-tag">
              <span className="live-dot"></span>
              YOUR PERSONAL COMMAND CENTRE
            </div>

            <h1>{greeting()}, <span>Creator.</span></h1>

            <p>
              Your ideas deserve more than just a place in your head.
              Let's turn them into something real.
            </p>

            <button
              className="primary-btn"
              onClick={() => setShowModal(true)}
            >
              + Create opportunity
            </button>
          </div>

          <div className="hero-decoration">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="orbit orbit-three"></div>
            <div className="orbit-core">✦</div>
          </div>
        </section>

        {/* STATISTICS */}

        <section className="stats">
          <div className="stat-card">
            <span>Total opportunities</span>
            <h2>{opportunities.length}</h2>
            <small>Ideas worth pursuing</small>
          </div>

          <div className="stat-card">
            <span>In progress</span>
            <h2>{inProgress}</h2>
            <small>Moving forward</small>
          </div>

          <div className="stat-card">
            <span>Completed</span>
            <h2>{completed}</h2>
            <small>Achievements unlocked</small>
          </div>

          <div className="stat-card highlight">
            <span>Completion rate</span>
            <h2>
              {opportunities.length
                ? Math.round((completed / opportunities.length) * 100)
                : 0}%
            </h2>
            <small>Your progress so far</small>
          </div>
        </section>

        {/* QUICK ACTIONS */}

        <section className="quick-section">
          <div className="section-title">
            <div>
              <h2>Quick actions</h2>
              <p>What would you like to work on?</p>
            </div>
          </div>

          <div className="quick-grid">
            <button onClick={() => setShowModal(true)} className="quick-card">
              <span className="quick-icon purple">✦</span>
              <strong>New opportunity</strong>
              <small>Capture a new idea</small>
            </button>

            <button
              onClick={() => document.getElementById("opportunity-board")?.scrollIntoView({ behavior: "smooth" })}
              className="quick-card"
            >
              <span className="quick-icon blue">◈</span>
              <strong>View opportunities</strong>
              <small>Check your progress</small>
            </button>

            <button
              onClick={() => document.getElementById("recent-activity")?.scrollIntoView({ behavior: "smooth" })}
              className="quick-card"
            >
              <span className="quick-icon green">↗</span>
              <strong>Recent activity</strong>
              <small>See what's happening</small>
            </button>
          </div>
        </section>

        {/* OPPORTUNITY BOARD */}

        <section className="board-section" id="opportunity-board">
          <div className="section-title">
            <div>
              <h2>Your opportunities</h2>
              <p>From a small idea to a finished achievement.</p>
            </div>
          </div>

          <div className="board">
            {statuses.map((status) => (
              <div className="column" key={status}>
                <div className="column-heading">
                  <span>{status}</span>
                  <span className="count">
                    {opportunities.filter(o => o.status === status).length}
                  </span>
                </div>

                {opportunities
                  .filter(o => o.status === status)
                  .map((item) => (
                    <div className="opportunity-card" key={item.id}>
                      <div className="card-top">
                        <span className="category">{item.category}</span>
                        <button
                          className="delete-btn"
                          onClick={() => deleteOpportunity(item.id)}
                        >
                          ×
                        </button>
                      </div>

                      <h3>{item.name}</h3>

                      <div className="card-footer">
                        <span className={`priority ${item.priority.toLowerCase()}`}>
                          {item.priority} priority
                        </span>

                        <select
                          value={item.status}
                          onChange={(e) => updateStatus(item.id, e.target.value)}
                        >
                          {statuses.map(s => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ))}

                {opportunities.filter(o => o.status === status).length === 0 && (
                  <div className="empty">Nothing here yet.</div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* RECENT ACTIVITY */}

        <section className="recent-section" id="recent-activity">
          <div className="section-title">
            <div>
              <h2>Recent opportunities</h2>
              <p>A quick look at your latest additions.</p>
            </div>
          </div>

          <div className="recent-list">
            {recent.length === 0 && (
              <p className="empty">Your activity will appear here.</p>
            )}

            {recent.map((item) => (
              <div className="recent-item" key={item.id}>
                <div className="recent-icon">✦</div>

                <div className="recent-info">
                  <strong>{item.name}</strong>
                  <small>{item.category}</small>
                </div>

                <span className="recent-status">{item.status}</span>
              </div>
            ))}
          </div>
        </section>

        <footer className="footer">
          <span>LAUNCHPAD © 2026</span>
          <span>BUILT TO MAKE THINGS HAPPEN ✦</span>
        </footer>

        </>
      )}
      </main>

      {/* ADD OPPORTUNITY MODAL */}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <form
            className="modal"
            onSubmit={addOpportunity}
            onClick={(e) => e.stopPropagation()}
          >
            <h2>Create something new ✦</h2>
            <p>Every great achievement starts somewhere.</p>

            <label>Opportunity name</label>
            <input
              autoFocus
              placeholder="e.g. Launch my first website"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />

            <label>Category</label>
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
            >
              <option>Personal</option>
              <option>Business</option>
              <option>Career</option>
              <option>Education</option>
              <option>Creative</option>
            </select>

            <div className="modal-actions">
              <button
                type="button"
                className="cancel-btn"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>

              <button className="primary-btn" type="submit">
                Create opportunity
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}

export default App;