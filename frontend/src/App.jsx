
import { useEffect, useState } from 'react'
import './App.css'

const initialApplications = [
  { id: 1, company: 'Google', role: 'Software Engineer', location: 'Bengaluru', date: '2026-12-15', status: 'Interview' },
  { id: 2, company: 'Microsoft', role: 'Graduate Engineer Trainee', location: 'Hyderabad', date: '2026-12-14', status: 'Applied' },
  { id: 3, company: 'Amazon', role: 'SDE Intern', location: 'Bengaluru', date: '2026-12-12', status: 'Selected' },
  { id: 4, company: 'Infosys', role: 'Systems Engineer', location: 'Pune', date: '2026-12-10', status: 'Rejected' },
]

const activity = [
  { month: 'Jan', value: 25 },
  { month: 'Feb', value: 42 },
  { month: 'Mar', value: 35 },
  { month: 'Apr', value: 58 },
  { month: 'May', value: 45 },
  { month: 'Jun', value: 72 },
  { month: 'Jul', value: 55 },
  { month: 'Aug', value: 88 },
  { month: 'Sep', value: 65 },
  { month: 'Oct', value: 78 },
  { month: 'Nov', value: 60 },
  { month: 'Dec', value: 95 },
]

function App() {
  const [applications, setApplications] = useState([])

  useEffect(() => {
    const loadApplications = async () => {
      try {
        const response = await fetch('http://127.0.0.1:5000/api/applications')

        if (!response.ok) {
          throw new Error('Failed to load applications')
        }

        const data = await response.json()

        const formattedData = data.map((item) => ({
          ...item,
          id: item._id,
          date: item.appliedDate ? item.appliedDate.slice(0, 10) : '',
          location: item.location || '',
        }))

        setApplications(formattedData)
      } catch (error) {
        console.error('Error loading applications:', error)
      }
    }

    loadApplications()
  }, [])
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [activePage, setActivePage] = useState('Dashboard')
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    location: '',
    date: '',
    status: 'Applied',
  })

  const total = applications.length
  const interviews = applications.filter((item) => item.status === 'Interview').length
  const selected = applications.filter((item) => item.status === 'Selected').length
  const rejected = applications.filter((item) => item.status === 'Rejected').length
  const applied = applications.filter((item) => item.status === 'Applied').length

  const filteredApplications = applications.filter((application) => {
    const matchesSearch =
      application.company.toLowerCase().includes(search.toLowerCase()) ||
      application.role.toLowerCase().includes(search.toLowerCase())

    const matchesFilter = filter === 'All' || application.status === filter

    return matchesSearch && matchesFilter
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
  }

  const resetForm = () => {
    setFormData({
      company: '',
      role: '',
      location: '',
      date: '',
      status: 'Applied',
    })
    setEditingId(null)
    setShowForm(false)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      const payload = {
        company: formData.company,
        role: formData.role,
        location: formData.location,
        status: formData.status,
        appliedDate: formData.date || undefined,
      }

      const isEditing = editingId !== null

      const response = await fetch(
        isEditing
          ? `http://127.0.0.1:5000/api/applications/${editingId}`
          : "http://127.0.0.1:5000/api/applications",
        {
          method: isEditing ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      )

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || "Unable to save application")
      }

      const saved = await response.json()

      const formatted = {
        ...saved,
        id: saved._id,
        date: saved.appliedDate ? saved.appliedDate.slice(0, 10) : "",
        location: saved.location || "",
      }

      if (isEditing) {
        setApplications((previous) =>
          previous.map((application) =>
            application.id === editingId ? formatted : application
          )
        )
      } else {
        setApplications((previous) => [formatted, ...previous])
      }

      resetForm()
      setActivePage("My Applications")
    } catch (error) {
      alert(error.message)
    }
  }
  const handleEdit = (application) => {
    setFormData({
      company: application.company,
      role: application.role,
      location: application.location,
      date: application.date,
      status: application.status,
    })
    setEditingId(application.id)
    setShowForm(true)
    setActivePage('Edit Application')
  }

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?"
    )

    if (!confirmDelete) return

    try {
      const response = await fetch(
        `http://127.0.0.1:5000/api/applications/${id}`,
        { method: "DELETE" }
      )

      if (!response.ok) {
        throw new Error("Unable to delete application")
      }

      setApplications((previous) =>
        previous.filter((application) => application.id !== id)
      )
    } catch (error) {
      alert(error.message)
    }
  }
  const openApplications = () => {
    setActivePage('My Applications')
    resetForm()
  }

  const openForm = () => {
    setFormData({
      company: '',
      role: '',
      location: '',
      date: '',
      status: 'Applied',
    })
    setEditingId(null)
    setActivePage('Add Application')
    setShowForm(true)
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">C</div>
          <span>career<span className="brand-light">track</span></span>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav className="side-nav">
          <button
            className={`nav-link ${activePage === 'Dashboard' ? 'selected' : ''}`}
            onClick={() => {
              setActivePage('Dashboard')
              resetForm()
            }}
          >
            <span className="nav-icon">•</span>
            Dashboard
          </button>

          <button
            className={`nav-link ${activePage === 'My Applications' ? 'selected' : ''}`}
            onClick={openApplications}
          >
            <span className="nav-icon">•</span>
            My Applications
            <span className="nav-number">{total}</span>
          </button>

          <button
            className={`nav-link ${activePage === 'Add Application' ? 'selected' : ''}`}
            onClick={openForm}
          >
            <span className="nav-icon">•</span>
            Add Application
          </button>
        </nav>

        <div className="sidebar-spacer" />

        <div className="sidebar-tip">
          <div className="tip-symbol">*</div>
          <h4>Keep moving forward</h4>
          <p>Every application is one step closer to your next opportunity.</p>
        </div>

        <div className="sidebar-user">
          <div className="user-avatar">S</div>
          <div className="user-details">
            <strong>My Workspace</strong>
            <span>Personal account</span>
          </div>
          <span className="user-menu">...</span>
        </div>
      </aside>

      <main className="main-area">
        <header className="top-header">
          <div className="breadcrumbs">
            Workspace <span>/</span> <strong>{activePage}</strong>
          </div>
          <div className="header-actions">
            <span className="header-date">Your job search workspace</span>
            <button className="notification-button" aria-label="Notifications">!</button>
            <div className="header-avatar">S</div>
          </div>
        </header>

        <div className="content-area">
          <section className="page-intro">
            <div>
              <div className="section-kicker">YOUR CAREER JOURNEY</div>
              <h1>
                {activePage === 'Dashboard'
                  ? 'Welcome back!'
                  : activePage === 'My Applications'
                    ? 'My Applications'
                    : activePage === 'Edit Application'
                      ? 'Edit Application'
                      : 'Add an Application'}
                <span className="wave">!</span>
              </h1>
              <p>
                {activePage === 'Dashboard'
                  ? 'Here is an overview of your job search progress.'
                  : activePage === 'My Applications'
                    ? 'Manage and track all your job opportunities in one place.'
                    : activePage === 'Edit Application'
                      ? 'Update the details of this job opportunity below.'
                      : 'Keep your job search organized. Add a new opportunity below.'}
              </p>
            </div>

            {!showForm && (
              <button className="add-button" onClick={openForm}>
                <span>ï¼‹</span> Add Application
              </button>
            )}
          </section>

          {activePage === 'Dashboard' && (
            <>
              <section className="metrics-grid">
                <div className="metric-card">
                  <div className="metric-heading">
                    <span>Total Applications</span>
                    <div className="metric-icon icon-purple">A</div>
                  </div>
                  <div className="metric-value">{total}</div>
                  <div className="metric-foot">
                    <span className="metric-dot purple-dot" />
                    All applications tracked
                  </div>
                </div>

                <div className="metric-card">
                  <div className="metric-heading">
                    <span>Interviews</span>
                    <div className="metric-icon icon-orange">I</div>
                  </div>
                  <div className="metric-value">{interviews}</div>
                  <div className="metric-foot">
                    <span className="metric-dot orange-dot" />
                    Interview opportunities
                  </div>
                </div>

                <div className="metric-card">
                  <div className="metric-heading">
                    <span>Selected</span>
                    <div className="metric-icon icon-green">V</div>
                  </div>
                  <div className="metric-value">{selected}</div>
                  <div className="metric-foot">
                    <span className="metric-dot green-dot" />
                    Successful applications
                  </div>
                </div>

                <div className="metric-card">
                  <div className="metric-heading">
                    <span>Rejected</span>
                    <div className="metric-icon icon-red">R</div>
                  </div>
                  <div className="metric-value">{rejected}</div>
                  <div className="metric-foot">
                    <span className="metric-dot red-dot" />
                    Unsuccessful applications
                  </div>
                </div>
              </section>

              <section className="overview-grid">
                <div className="panel activity-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Application Activity</h2>
                      <p>Your application activity overview</p>
                    </div>
                    <span className="period-label">Illustrative yearly view</span>
                  </div>

                  <div className="chart-summary">
                    <strong>{total}</strong>
                    <span>applications currently tracked</span>
                  </div>

                  <div className="bar-chart">
                    {activity.map((item) => (
                      <div className="bar-column" key={item.month}>
                        <div className="bar-track">
                          <div
                            className="bar-fill"
                            style={{ height: `${item.value}%` }}
                            title={`${item.month}: illustrative activity`}
                          />
                        </div>
                        <span>{item.month}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="panel status-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Application Status</h2>
                      <p>Current status breakdown</p>
                    </div>
                  </div>

                  <div className="status-total">
                    <strong>{total}</strong>
                    <span>Total</span>
                  </div>

                  <div className="status-list">
                    <div className="status-line">
                      <span className="status-name"><i className="status-dot applied-dot" />Applied</span>
                      <strong>{applied}</strong>
                    </div>
                    <div className="status-line">
                      <span className="status-name"><i className="status-dot interview-dot" />Interview</span>
                      <strong>{interviews}</strong>
                    </div>
                    <div className="status-line">
                      <span className="status-name"><i className="status-dot selected-dot" />Selected</span>
                      <strong>{selected}</strong>
                    </div>
                    <div className="status-line">
                      <span className="status-name"><i className="status-dot rejected-dot" />Rejected</span>
                      <strong>{rejected}</strong>
                    </div>
                  </div>
                </div>
              </section>
            </>
          )}

          {showForm && (
            <section className="panel form-panel">
              <div className="panel-heading form-heading">
                <div>
                  <h2>{editingId !== null ? 'Edit application details' : 'Application details'}</h2>
                  <p>{editingId !== null ? 'Update the information about this job opportunity.' : 'Fill in the information about this job opportunity.'}</p>
                </div>
                <button className="close-form" onClick={() => {
                  resetForm()
                  setActivePage('Dashboard')
                }}>Ã—</button>
              </div>

              <form className="application-form" onSubmit={handleSubmit}>
                <div className="form-field">
                  <label htmlFor="company">Company name</label>
                  <input id="company" name="company" value={formData.company} onChange={handleChange} placeholder="e.g. Google" required />
                </div>

                <div className="form-field">
                  <label htmlFor="role">Job role</label>
                  <input id="role" name="role" value={formData.role} onChange={handleChange} placeholder="e.g. Software Engineer" required />
                </div>

                <div className="form-field">
                  <label htmlFor="location">Location</label>
                  <input id="location" name="location" value={formData.location} onChange={handleChange} placeholder="e.g. Bengaluru" required />
                </div>

                <div className="form-field">
                  <label htmlFor="date">Applied date</label>
                  <input id="date" type="date" name="date" value={formData.date} onChange={handleChange} required />
                </div>

                <div className="form-field">
                  <label htmlFor="status">Application status</label>
                  <select id="status" name="status" value={formData.status} onChange={handleChange}>
                    <option>Applied</option>
                    <option>Interview</option>
                    <option>Selected</option>
                    <option>Rejected</option>
                  </select>
                </div>

                <div className="form-actions">
                  <button type="button" className="cancel-button" onClick={() => {
                    resetForm()
                    setActivePage('Dashboard')
                  }}>Cancel</button>
                  <button type="submit" className="add-button">{editingId !== null ? 'Update Application' : 'Save Application'}</button>
                </div>
              </form>
            </section>
          )}

          {(activePage === 'Dashboard' || activePage === 'My Applications') && (
            <section className="panel applications-panel">
              <div className="panel-heading">
                <div>
                  <h2>{activePage === 'Dashboard' ? 'Recent Applications' : 'All Applications'}</h2>
                  <p>Keep an eye on your latest job opportunities.</p>
                </div>
                <button className="text-button" onClick={openApplications}>
                  View all <span>â†’</span>
                </button>
              </div>

              <div className="table-toolbar">
                <div className="search-field">
                  <span>âŒ•</span>
                  <input
                    type="text"
                    placeholder="Search company or job role..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                </div>

                <select
                  className="filter-field"
                  value={filter}
                  onChange={(event) => setFilter(event.target.value)}
                  aria-label="Filter by status"
                >
                  <option value="All">All statuses</option>
                  <option value="Applied">Applied</option>
                  <option value="Interview">Interview</option>
                  <option value="Selected">Selected</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              <div className="table-scroll">
                <table className="application-table">
                  <thead>
                    <tr>
                      <th>COMPANY & ROLE</th>
                      <th>LOCATION</th>
                      <th>APPLIED DATE</th>
                      <th>STATUS</th>
                      <th>ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(activePage === 'Dashboard'
                      ? filteredApplications.slice(0, 5)
                      : filteredApplications
                    ).map((application) => (
                      <tr key={application.id}>
                        <td>
                          <div className="company-info">
                            <div className="company-logo">
                              {application.company.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <strong>{application.company}</strong>
                              <span>{application.role}</span>
                            </div>
                          </div>
                        </td>
                        <td>{application.location}</td>
                        <td>{application.date}</td>
                        <td>
                          <span className={`status-pill ${application.status.toLowerCase()}`}>
                            <i /> {application.status}
                          </span>
                        </td>
                        <td className="action-cell">
                          <button
                            className="edit-button"
                            onClick={() => handleEdit(application)}
                          >
                            Edit
                          </button>
                          <button
                            className="delete-button"
                            onClick={() => handleDelete(application.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}

                    {filteredApplications.length === 0 && (
                      <tr>
                        <td colSpan="5" className="empty-state">
                          No applications found. Try another search or add a new application.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          <footer className="page-footer">
            <span>Â© 2026 CareerTrack</span>
            <span>Built to keep your career moving forward.</span>
          </footer>
        </div>
      </main>
    </div>
  )
}

export default App




