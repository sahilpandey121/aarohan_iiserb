import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [applying, setApplying] = useState(false);

  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    async function refresh() {
      try {
        const headers = { Authorization: `Bearer ${token}` };
        const [profileRes, tasksRes] = await Promise.all([
          axios.get('/api/auth/me', { headers }),
          axios.get('/api/tasks', { headers }),
        ]);
        setUser(profileRes.data.user);
        localStorage.setItem('user', JSON.stringify(profileRes.data.user));
        setTasks(Array.isArray(tasksRes.data) ? tasksRes.data : []);
      } catch (err) {
        if (err.response?.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          navigate('/login');
        } else {
          setError('Could not refresh profile data from server.');
        }
      }
    }

    refresh();
  }, [navigate, token]);

  const handleApplyPass = async () => {
    setError('');
    setMessage('');
    setApplying(true);
    try {
      const res = await axios.post(
        '/api/auth/delegate-pass/apply',
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setUser(res.data.user);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setMessage(res.data.msg || 'Delegate pass application submitted!');
    } catch (err) {
      setError(err.response?.data?.msg || 'Failed to apply for delegate pass.');
    } finally {
      setApplying(false);
    }
  };

  if (!user) {
    return <p className="muted">Loading dashboard...</p>;
  }

  return (
    <div>
      <h1 className="section-title">Welcome, {user.name}</h1>
      {error && <div className="alert-error">{error}</div>}
      {message && <div className="alert-success">{message}</div>}

      <div className="grid grid-3 section">
        <div className="card">
          <p className="muted">Profile ID</p>
          <h2 style={{ color: 'var(--accent-color)' }}>{user.profileId || 'N/A'}</h2>
        </div>
        <div className="card">
          <p className="muted">Total Points</p>
          <h2>{user.points ?? 0}</h2>
        </div>
        <div className="card">
          <p className="muted">Referral Code</p>
          <h2>{user.referralCode || 'N/A'}</h2>
        </div>
      </div>

      <div className="grid grid-2 section">
        <div className="card">
          <h2 className="section-title">Profile Details</h2>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>College:</strong> {user.college || '-'}</p>
          <p><strong>City:</strong> {user.city || '-'}</p>
          <p><strong>Mobile:</strong> {user.mobile || '-'}</p>
        </div>

        <div className="card">
          <h2 className="section-title">Delegate Pass</h2>
          <p style={{ marginBottom: '1rem' }}>
            Current Status:{' '}
            <span className={`badge badge-${user.delegatePassStatus || 'none'}`}>
              {user.delegatePassStatus || 'none'}
            </span>
          </p>
          {user.delegatePassStatus !== 'approved' && user.delegatePassStatus !== 'pending' && (
            <button type="button" className="btn btn-primary" onClick={handleApplyPass} disabled={applying}>
              {applying ? 'Submitting...' : 'Apply for Pass'}
            </button>
          )}
          {user.delegatePassStatus === 'pending' && (
            <p className="muted">Your application is awaiting admin approval.</p>
          )}
          {user.delegatePassStatus === 'approved' && (
            <p style={{ color: 'var(--success)' }}>Pass Approved! Show your Profile ID at the registration desk.</p>
          )}
        </div>
      </div>

      <section className="section">
        <h2 className="section-title">Available Tasks</h2>
        <div className="card">
          {tasks.length === 0 ? (
            <p className="muted">No active tasks right now. Check back soon!</p>
          ) : (
            <div className="grid grid-2">
              {tasks.map((task) => (
                <div key={task._id} className="card" style={{ background: 'var(--bg-dark)' }}>
                  <h3>{task.title}</h3>
                  <p className="muted">{task.description}</p>
                  <p style={{ color: 'var(--accent-color)', marginTop: '0.5rem' }}>{task.points} pts</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
