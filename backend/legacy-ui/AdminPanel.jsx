import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function AdminPanel() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem('token');
  const storedUser = localStorage.getItem('user');
  const currentUser = storedUser ? JSON.parse(storedUser) : null;

  useEffect(() => {
    if (!token || !currentUser || currentUser.role !== 'admin') {
      navigate('/login');
      return;
    }

    async function loadUsers() {
      try {
        const res = await axios.get('/api/admin/users', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsers(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        setError(err.response?.data?.msg || 'Failed to load users.');
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, [navigate, token]);

  const handlePassAction = async (userId, status) => {
    setError('');
    try {
      const res = await axios.put(
        `/api/admin/delegate-pass/${userId}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setUsers((prev) => prev.map((u) => (u._id === userId ? res.data : u)));
    } catch (err) {
      setError(err.response?.data?.msg || 'Failed to update pass status.');
    }
  };

  return (
    <div>
      <h1 className="section-title">Admin Panel</h1>
      {error && <div className="alert-error">{error}</div>}
      <div className="card table-wrapper">
        {loading ? (
          <p className="muted">Loading users...</p>
        ) : users.length === 0 ? (
          <p className="muted">No registered users yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Profile ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>College</th>
                <th>Points</th>
                <th>Pass Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id}>
                  <td>{u.profileId || '-'}</td>
                  <td>{u.name}</td>
                  <td className="muted">{u.email}</td>
                  <td className="muted">{u.college || '-'}</td>
                  <td>{u.points}</td>
                  <td>
                    <span className={`badge badge-${u.delegatePassStatus || 'none'}`}>
                      {u.delegatePassStatus || 'none'}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <button
                        type="button"
                        className="btn btn-success btn-sm"
                        onClick={() => handlePassAction(u._id, 'approved')}
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => handlePassAction(u._id, 'rejected')}
                      >
                        Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default AdminPanel;
