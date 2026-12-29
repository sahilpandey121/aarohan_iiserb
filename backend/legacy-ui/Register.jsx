import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    age: '',
    mobile: '',
    city: '',
    college: '',
    referralCode: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await axios.post('/api/auth/register', formData);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.msg || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card form-card" style={{ maxWidth: '560px' }}>
      <h2 className="section-title">Participant Registration</h2>
      {error && <div className="alert-error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="grid grid-2">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input id="name" name="name" required value={formData.name} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="age">Age</label>
            <input id="age" name="age" type="number" min="15" max="99" value={formData.age} onChange={handleChange} />
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required value={formData.email} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" required minLength="6" value={formData.password} onChange={handleChange} />
        </div>
        <div className="grid grid-2">
          <div className="form-group">
            <label htmlFor="mobile">Mobile</label>
            <input id="mobile" name="mobile" value={formData.mobile} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="city">City</label>
            <input id="city" name="city" value={formData.city} onChange={handleChange} />
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="college">College / Institution</label>
          <input id="college" name="college" value={formData.college} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="referralCode">Referral Code (Optional)</label>
          <input id="referralCode" name="referralCode" value={formData.referralCode} onChange={handleChange} />
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
          {loading ? 'Creating account...' : 'Create Account'}
        </button>
      </form>
      <p className="muted" style={{ marginTop: '1rem', fontSize: '0.9rem' }}>
        Already registered? <Link to="/login" style={{ color: 'var(--accent-color)' }}>Login here</Link>
      </p>
    </div>
  );
}

export default Register;
