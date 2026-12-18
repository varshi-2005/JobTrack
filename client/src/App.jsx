
import { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

const API = 'http://localhost:5000/api/jobs';

function App() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [error, setError] = useState('');

  const today = new Date().toISOString().split('T')[0];

  const initialForm = {
    company: '',
    position: '',
    location: '',
    status: 'Applied',
    applicationDate: today,
    notes: ''
  };

  const [form, setForm] = useState(initialForm);

  // Fetch all jobs
  const fetchJobs = async () => {
    try {
      setError('');
      const response = await axios.get(API);
      setJobs(response.data);
    } catch (err) {
      setError('Unable to load applications. Check your backend server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Handle form inputs
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add or update a job
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await axios.put(`${API}/${editingId}`, form);
      } else {
        await axios.post(API, form);
      }

      setForm(initialForm);
      setEditingId(null);
      setShowForm(false);
      fetchJobs();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to save application.');
    }
  };

  // Edit a job
  const handleEdit = (job) => {
    setForm({
      company: job.company,
      position: job.position,
      location: job.location || '',
      status: job.status,
      applicationDate: job.applicationDate
        ? new Date(job.applicationDate).toISOString().split('T')[0]
        : today,
      notes: job.notes || ''
    });

    setEditingId(job._id);
    setShowForm(true);
  };

  // Delete a job
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this application?')) {
      return;
    }

    try {
      await axios.delete(`${API}/${id}`);
      fetchJobs();
    } catch (err) {
      setError('Unable to delete application.');
    }
  };

  // Search and status filtering
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      `${job.company} ${job.position} ${job.location}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === 'All' || job.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Dashboard statistics
  const applied = jobs.filter((job) => job.status === 'Applied').length;
  const interviews = jobs.filter((job) => job.status === 'Interview').length;
  const selected = jobs.filter((job) => job.status === 'Selected').length;
  const rejected = jobs.filter((job) => job.status === 'Rejected').length;

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(initialForm);
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="logo">JobTrack<span>.</span></h2>
        <p className="sidebar-label">WORKSPACE</p>
        <div className="nav-item active">▦ &nbsp; Dashboard</div>
        <div className="sidebar-footer">Manage your career journey.</div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="eyebrow">OVERVIEW</p>
            <h1>Dashboard</h1>
            <p className="subtitle">Track your job search, one step at a time.</p>
          </div>

          <button className="primary-btn" onClick={() => setShowForm(true)}>
            + Add Application
          </button>
        </header>

        {error && <div className="error-message">{error}</div>}

        <section className="stats-grid">
          <div className="stat-card">
            <p>Total Applications</p>
            <h2>{jobs.length}</h2>
            <span>All applications</span>
          </div>

          <div className="stat-card">
            <p>Applied</p>
            <h2>{applied}</h2>
            <span>Applications submitted</span>
          </div>

          <div className="stat-card">
            <p>Interviews</p>
            <h2>{interviews}</h2>
            <span>Interview opportunities</span>
          </div>

          <div className="stat-card">
            <p>Selected</p>
            <h2>{selected}</h2>
            <span>Successful applications</span>
          </div>
        </section>

        <section className="applications-section">
          <div className="section-header">
            <div>
              <h2>Recent Applications</h2>
              <p>Keep track of your job opportunities.</p>
            </div>

            <div>
              <input
                className="search-input"
                type="text"
                placeholder="Search company or role..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select
                className="search-input"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Statuses</option>
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>

          {loading ? (
            <p className="empty-message">Loading applications...</p>
          ) : filteredJobs.length === 0 ? (
            <p className="empty-message">
              No applications found. Add your first job application!
            </p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Position</th>
                    <th>Location</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredJobs.map((job) => (
                    <tr key={job._id}>
                      <td className="company-name">{job.company}</td>
                      <td>{job.position}</td>
                      <td>{job.location || '-'}</td>
                      <td>
                        <span className={`status ${job.status.toLowerCase()}`}>
                          {job.status}
                        </span>
                      </td>
                      <td>
                        {new Date(job.applicationDate).toLocaleDateString()}
                      </td>
                      <td>
                        <button
                          className="action-btn"
                          onClick={() => handleEdit(job)}
                        >
                          Edit
                        </button>
                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(job._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <p className="summary-text">
            {rejected} rejected application{rejected === 1 ? '' : 's'}
          </p>
        </section>

        {showForm && (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-header">
                <h2>{editingId ? 'Edit Application' : 'Add Application'}</h2>
                <button className="close-btn" onClick={closeForm}>×</button>
              </div>

              <form onSubmit={handleSubmit}>
                <label>Company Name *</label>
                <input
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="e.g. Frigga Cloud"
                  required
                />

                <label>Job Position *</label>
                <input
                  name="position"
                  value={form.position}
                  onChange={handleChange}
                  placeholder="e.g. Software Developer Intern"
                  required
                />

                <label>Location</label>
                <input
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="e.g. Bengaluru"
                />

                <label>Application Status</label>
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option>Applied</option>
                  <option>Interview</option>
                  <option>Selected</option>
                  <option>Rejected</option>
                </select>

                <label>Application Date *</label>
                <input
                  type="date"
                  name="applicationDate"
                  value={form.applicationDate}
                  onChange={handleChange}
                  max={today}
                  required
                />

                <label>Notes</label>
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Add any notes..."
                  rows="3"
                />

                <div className="modal-actions">
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={closeForm}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="primary-btn">
                    {editingId ? 'Save Changes' : 'Add Application'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
