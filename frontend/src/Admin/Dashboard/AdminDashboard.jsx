import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [adminRole, setAdminRole] = useState('');
  const [adminUsername, setAdminUsername] = useState('');
  const [stats, setStats] = useState({
    totalComplaints: 0,
    pendingComplaints: 0,
    processingComplaints: 0,
    completedComplaints: 0
  });
  const [recentComplaints, setRecentComplaints] = useState([]);

  useEffect(() => {
    const admin = JSON.parse(localStorage.getItem('admin'));
    
    if (!admin.role || !admin.username) {
      navigate('/admin/login');
      return;
    }

    setAdminRole(admin.role);
    setAdminUsername(admin.username);

    // Mock data - In real app, this would be API call
    const mockStats = {
      totalComplaints: 156,
      pendingComplaints: 23,
      processingComplaints: 45,
      completedComplaints: 88
    };

    setStats(mockStats);

    // Replace with API call in real app
    setRecentComplaints([
      {
        id: 'VCM123456001',
        title: 'Broken Street Light',
        category: 'Electricity Problems',
        status: 'pending',
        submittedBy: 'Ravi Kumar',
        location: 'Main Road, Village Center',
        submittedDate: '2025-10-20'
      },
      {
        id: 'VCM123456002',
        title: 'Water Supply Disruption',
        category: 'Water Supply Issues',
        status: 'processing',
        submittedBy: 'Sita Devi',
        location: 'North Block, Village',
        submittedDate: '2025-10-21'
      },
      {
        id: 'VCM123456003',
        title: 'Corruption in Welfare Scheme',
        category: 'Corruption or Misuse',
        status: 'pending',
        submittedBy: 'Anonymous',
        location: 'Village Panchayat Office',
        submittedDate: '2025-10-22'
      },
      {
        id: 'VCM123456004',
        title: 'Garbage Not Collected',
        category: 'Sanitation & Drainage',
        status: 'completed',
        submittedBy: 'Lakshmi N',
        location: 'Ward 7, South Zone',
        submittedDate: '2025-10-19'
      },
      {
        id: 'VCM123456005',
        title: 'School Building Repair Needed',
        category: 'Education Facilities',
        status: 'processing',
        submittedBy: 'Manoj P',
        location: 'Govt School, East Block',
        submittedDate: '2025-10-18'
      },
      {
        id: 'VCM123456006',
        title: 'Unsafe Drinking Water',
        category: 'Health & Hygiene',
        status: 'pending',
        submittedBy: 'Priya S',
        location: 'West Street',
        submittedDate: '2025-10-17'
      },
      {
        id: 'VCM123456007',
        title: 'Street Flooding',
        category: 'Sanitation & Drainage',
        status: 'processing',
        submittedBy: 'Karthik R',
        location: 'Market Road',
        submittedDate: '2025-10-16'
      },
      {
        id: 'VCM123456008',
        title: 'Power Outage',
        category: 'Electricity Problems',
        status: 'completed',
        submittedBy: 'Sundar M',
        location: 'Central Avenue',
        submittedDate: '2025-10-15'
      },
      {
        id: 'VCM123456009',
        title: 'No Street Name Board',
        category: 'Road & Infrastructure',
        status: 'pending',
        submittedBy: 'Meena T',
        location: 'New Extension',
        submittedDate: '2025-10-14'
      },
      {
        id: 'VCM123456010',
        title: 'Public Park Maintenance',
        category: 'Others',
        status: 'completed',
        submittedBy: 'Vijay A',
        location: 'Park Road',
        submittedDate: '2025-10-13'
      }
    ]);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminRole');
    localStorage.removeItem('adminUsername');
    navigate('/admin/login');
  };

  const getRoleDisplayName = (role) => {
    switch (role) {
      case 'union': return 'Union Office';
      case 'collector': return 'Collector Office';
      case 'cm': return 'CM Office';
      default: return 'Admin';
    }
  };

  const navigateToPanel = () => {
    switch (adminRole) {
      case 'union':
        navigate('/admin/union-office');
        break;
      case 'collector':
        navigate('/admin/collector-office');
        break;
      case 'cm':
        navigate('/admin/cm-office');
        break;
      default:
        navigate('/admin/login');
    }
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p style={{ margin: '5px 0 0 0', color: '#666' }}>
            Welcome, {adminUsername} ({getRoleDisplayName(adminRole)})
          </p>
        </div>
        <div className="admin-nav">
          <button className="admin-nav-btn" onClick={navigateToPanel}>
            Go to {getRoleDisplayName(adminRole)} Panel
          </button>
          <button className="admin-logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="admin-content">
        <div className="admin-stats-grid">
          <div className="stat-card">
            <h3>Total Complaints</h3>
            <p className="stat-number">{stats.totalComplaints}</p>
            <p className="stat-label">All time complaints received</p>
          </div>
          
          <div className="stat-card">
            <h3>Pending Complaints</h3>
            <p className="stat-number">{stats.pendingComplaints}</p>
            <p className="stat-label">Awaiting review</p>
          </div>
          
          <div className="stat-card">
            <h3>Processing Complaints</h3>
            <p className="stat-number">{stats.processingComplaints}</p>
            <p className="stat-label">Currently being handled</p>
          </div>
          
          <div className="stat-card">
            <h3>Completed Complaints</h3>
            <p className="stat-number">{stats.completedComplaints}</p>
            <p className="stat-label">Successfully resolved</p>
          </div>
        </div>

        <div className="complaints-container">
          <div className="complaints-header">
            <h2>Quick Actions</h2>
          </div>
          <div style={{ padding: '30px' }}>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
              gap: '20px' 
            }}>
              <button 
                className="admin-nav-btn" 
                style={{ padding: '20px', fontSize: '16px' }}
                onClick={() => navigate('/admin/union-office')}
              >
                Union Office Panel
              </button>
              <button 
                className="admin-nav-btn" 
                style={{ padding: '20px', fontSize: '16px' }}
                onClick={() => navigate('/admin/collector-office')}
              >
                Collector Office Panel
              </button>
              <button 
                className="admin-nav-btn" 
                style={{ padding: '20px', fontSize: '16px' }}
                onClick={() => navigate('/admin/cm-office')}
              >
                CM Office Panel
              </button>
            </div>
          </div>
        </div>

        <div className="complaints-container" style={{ marginTop: '30px' }}>
          <div className="complaints-header">
            <h2>Recent Complaints</h2>
          </div>
          <table className="complaints-table" style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
            <thead>
              <tr style={{ background: '#f0f0f0' }}>
                <th>ID</th>
                <th>Title</th>
                <th>Category</th>
                <th>Status</th>
                <th>Submitted By</th>
                <th>Location</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {recentComplaints.map(c => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>{c.title}</td>
                  <td>{c.category}</td>
                  <td>{c.status}</td>
                  <td>{c.submittedBy}</td>
                  <td>{c.location}</td>
                  <td>{c.submittedDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="complaints-container" style={{ marginTop: '30px' }}>
          <div className="complaints-header">
            <h2>System Information</h2>
          </div>
          <div style={{ padding: '30px' }}>
            <div style={{ 
              background: '#f8f9fa', 
              padding: '20px', 
              borderRadius: '10px',
              marginBottom: '20px'
            }}>
              <h3 style={{ margin: '0 0 15px 0', color: '#333' }}>Admin Panel Features</h3>
              <ul style={{ margin: 0, paddingLeft: '20px', color: '#666' }}>
                <li>Role-based access control</li>
                <li>Real-time complaint tracking</li>
                <li>Photo evidence management</li>
                <li>Status update capabilities</li>
                <li>Comprehensive dashboard analytics</li>
              </ul>
            </div>
            
            <div style={{ 
              background: '#e7f3ff', 
              padding: '20px', 
              borderRadius: '10px',
              color: '#0066cc'
            }}>
              <h3 style={{ margin: '0 0 15px 0' }}>Current Session</h3>
              <p><strong>Role:</strong> {getRoleDisplayName(adminRole)}</p>
              <p><strong>Username:</strong> {adminUsername}</p>
              <p><strong>Login Time:</strong> {new Date().toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;