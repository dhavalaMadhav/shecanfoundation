import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { 
  ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend,
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  BarChart, Bar
} from 'recharts';
import { 
  Search, Calendar, Download, Trash2, Eye, 
  Smile, Meh, Frown, Users, Activity, FileDown
} from 'lucide-react';
import API from '../services/api';
import Spinner from '../components/UI/Spinner';
import Modal from '../components/UI/Modal';

const AdminDashboard = ({ setCurrentPage }) => {
  const [submissions, setSubmissions] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Filters state
  const [searchTerm, setSearchTerm] = useState('');
  const [interestArea, setInterestArea] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Selected Submission Detail
  const [selectedSub, setSelectedSub] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('shecan-admin-token');
    if (!token) {
      setCurrentPage('admin-login');
      window.location.hash = '#admin-login';
      return;
    }

    fetchSubmissions();
    fetchAnalytics();
  }, [page, interestArea, startDate, endDate]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      const token = localStorage.getItem('shecan-admin-token');
      if (token) {
        setPage(1);
        fetchSubmissions();
      }
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  const fetchSubmissions = async () => {
    try {
      const response = await API.get('/submissions', {
        params: {
          page,
          limit: 8,
          search: searchTerm,
          interestArea,
          startDate,
          endDate
        }
      });
      if (response.data.success) {
        setSubmissions(response.data.data);
        setTotalPages(response.data.pagination.pages);
      }
    } catch (error) {
      console.error('Failed to fetch volunteer listings', error);
      if (error.response?.status === 401) {
        handleSessionExpired();
      }
    }
  };

  const fetchAnalytics = async () => {
    try {
      const response = await API.get('/submissions/analytics/dashboard');
      if (response.data.success) {
        setAnalytics(response.data.data);
      }
    } catch (error) {
      console.error('Failed to pull analytics dashboard data', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSessionExpired = () => {
    localStorage.removeItem('shecan-admin-token');
    toast.error('Session expired. Please log in again.');
    setCurrentPage('admin-login');
    window.location.hash = '#admin-login';
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete volunteer record permanently?')) {
      return;
    }

    try {
      const response = await API.delete(`/submissions/${id}`);
      if (response.data.success) {
        toast.success('Record removed.');
        if (submissions.length === 1 && page > 1) {
          setPage(prev => prev - 1);
        } else {
          fetchSubmissions();
        }
        fetchAnalytics();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to remove entry.');
    }
  };

  const handleExportCSV = () => {
    const token = localStorage.getItem('shecan-admin-token');
    const exportUrl = `${API.defaults.baseURL}/submissions/export/csv?interestArea=${interestArea}&startDate=${startDate}&endDate=${endDate}`;
    const link = document.createElement('a');
    
    toast.promise(
      fetch(exportUrl, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      .then(res => {
        if (!res.ok) throw new Error();
        return res.blob();
      })
      .then(blob => {
        const blobUrl = window.URL.createObjectURL(blob);
        link.href = blobUrl;
        link.download = `shecan_volunteer_export_${Date.now()}.csv`;
        link.click();
        window.URL.revokeObjectURL(blobUrl);
      }),
      {
        loading: 'Compiling CSV...',
        success: 'Submissions exported successfully!',
        error: 'Failed to compile CSV data.'
      }
    );
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setInterestArea('');
    setStartDate('');
    setEndDate('');
    setPage(1);
    toast.success('Filters reset.');
  };

  if (isLoading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '70vh', gap: '16px' }}>
        <Spinner size="medium" />
        <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Gathering console analytics...</span>
      </div>
    );
  }

  // Strictly Monochrome Graph Cell Mappings (Pure Whites & Grays)
  const sentimentPieData = analytics ? [
    { name: 'Positive', value: analytics.sentimentStats.Positive, color: '#FFFFFF' },
    { name: 'Neutral', value: analytics.sentimentStats.Neutral, color: '#A1A1AA' },
    { name: 'Negative', value: analytics.sentimentStats.Negative, color: '#3F3F46' }
  ].filter(item => item.value > 0) : [];

  if (sentimentPieData.length === 0 && analytics) {
    sentimentPieData.push({ name: 'No Submissions', value: 1, color: 'var(--text-muted)' });
  }

  return (
    <div className="max-container" style={{ paddingTop: '48px', paddingBottom: '120px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
      
      {/* 1. HEADER HERO WIDGET */}
      <div className="glass-panel" style={{ padding: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '24px', background: 'var(--bg-card)' }}>
        <div>
          <h1 className="text-card" style={{ fontSize: '24px', margin: 0 }}>
            Console Dashboard
          </h1>
          <p className="text-body" style={{ fontSize: '13px', marginTop: '4px', margin: '4px 0 0 0' }}>
            Aggregated system metrics and registration indexes.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn-glass-primary" onClick={handleExportCSV} style={{ height: '36px', padding: '0 16px', fontSize: '12.5px' }}>
            <Download size={13} /> Export CSV
          </button>
          <button className="btn-glass" onClick={handleResetFilters} style={{ height: '36px', padding: '0 16px', fontSize: '12.5px' }}>
            Reset Filters
          </button>
        </div>
      </div>

      {/* 2. STATS KPI WIDGETS */}
      <div className="kpi-grid">
        <div className="glass-panel kpi-card">
          <div className="kpi-icon"><Users size={16} /></div>
          <div>
            <span className="text-caption">Total Registrations</span>
            <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#FFFFFF', margin: '2px 0 0 0' }}>{analytics?.totalSubmissions || 0}</h2>
          </div>
        </div>

        <div className="glass-panel kpi-card">
          <div className="kpi-icon"><Smile size={16} /></div>
          <div>
            <span className="text-caption">Positive Sentiment</span>
            <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#FFFFFF', margin: '2px 0 0 0' }}>
              {analytics?.totalSubmissions ? Math.round((analytics.sentimentStats.Positive / analytics.totalSubmissions) * 100) : 0}%
            </h2>
          </div>
        </div>

        <div className="glass-panel kpi-card">
          <div className="kpi-icon"><Meh size={16} /></div>
          <div>
            <span className="text-caption">Neutral Sentiment</span>
            <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#FFFFFF', margin: '2px 0 0 0' }}>
              {analytics?.totalSubmissions ? Math.round((analytics.sentimentStats.Neutral / analytics.totalSubmissions) * 100) : 0}%
            </h2>
          </div>
        </div>

        <div className="glass-panel kpi-card">
          <div className="kpi-icon"><Frown size={16} /></div>
          <div>
            <span className="text-caption">Negative Sentiment</span>
            <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#FFFFFF', margin: '2px 0 0 0' }}>
              {analytics?.totalSubmissions ? Math.round((analytics.sentimentStats.Negative / analytics.totalSubmissions) * 100) : 0}%
            </h2>
          </div>
        </div>
      </div>

      {/* 3. DENSE SAAS CHARTS LAYOUT */}
      <div 
        style={{ 
          display: 'grid', 
          gridTemplateColumns: '1.2fr 1.8fr', 
          gap: '24px',
          alignItems: 'start'
        }}
        className="charts-layout"
      >
        {/* Sentiment Pie */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', background: 'var(--bg-card)' }}>
          <h3 className="text-card" style={{ fontSize: '15px', display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
            <Smile size={16} style={{ color: '#FFFFFF' }} /> Sentiment Analysis
          </h3>
          
          <div style={{ width: '100%', height: '220px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sentimentPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {sentimentPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    background: '#111111', 
                    border: '1px solid #242424', 
                    borderRadius: 'var(--radius-sm)',
                    color: '#FFFFFF'
                  }} 
                />
                <Legend iconSize={8} layout="horizontal" verticalAlign="bottom" align="center" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Volume Trend Line */}
        <div className="glass-panel" style={{ padding: '24px', background: 'var(--bg-card)' }}>
          <h3 className="text-card" style={{ fontSize: '15px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
            <Activity size={16} style={{ color: '#FFFFFF' }} /> Registration volume
          </h3>
          <div style={{ width: '100%', height: '220px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analytics?.trendStats || []} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#242424" vertical={false} />
                <XAxis dataKey="date" stroke="var(--text-secondary)" fontSize={10} tickLine={false} />
                <YAxis stroke="var(--text-secondary)" fontSize={10} tickLine={false} allowDecimals={false} />
                <Tooltip 
                  contentStyle={{ 
                    background: '#111111', 
                    border: '1px solid #242424', 
                    borderRadius: 'var(--radius-sm)',
                    color: '#FFFFFF'
                  }}
                />
                <Area type="monotone" dataKey="count" name="Submissions" stroke="#FFFFFF" strokeWidth={1.5} fill="rgba(255, 255, 255, 0.03)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 2 Chart: Program Allocation */}
      <div className="glass-panel" style={{ padding: '24px', background: 'var(--bg-card)' }}>
        <h3 className="text-card" style={{ fontSize: '15px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
          <Users size={16} style={{ color: '#FFFFFF' }} /> Allocations by Program Topic
        </h3>
        <div style={{ width: '100%', height: '220px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={analytics?.interestStats || []} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#242424" vertical={false} />
              <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={10} tickLine={false} />
              <YAxis stroke="var(--text-secondary)" fontSize={10} tickLine={false} allowDecimals={false} />
              <Tooltip 
                contentStyle={{ 
                  background: '#111111', 
                  border: '1px solid #242424', 
                  borderRadius: 'var(--radius-sm)'
                }}
              />
              <Bar dataKey="count" name="Volunteers" fill="#FFFFFF" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 4. SUBMISSIONS DENSE TABLE */}
      <div className="glass-panel" style={{ padding: '32px', background: 'var(--bg-card)' }}>
        <h3 className="text-card" style={{ marginBottom: '20px' }}>
          Database Registry
        </h3>

        {/* DENSE SEARCH PANEL */}
        <div 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: '2fr 1fr 1fr 1fr', 
            gap: '16px',
            marginBottom: '20px'
          }}
          className="filters-grid"
        >
          {/* Keyword Search */}
          <div style={{ position: 'relative' }}>
            <Search size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search keyword (Name, Email, City...)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-glass"
              style={{ paddingLeft: '36px', width: '100%', fontSize: '13px', height: '40px' }}
            />
          </div>

          {/* Area of Interest */}
          <div>
            <select
              value={interestArea}
              onChange={(e) => { setInterestArea(e.target.value); setPage(1); }}
              className="input-glass"
              style={{ width: '100%', fontSize: '13px', height: '40px', appearance: 'none', background: 'var(--bg-secondary)' }}
            >
              <option value="">All Programs</option>
              <option value="CodeShe Mentor">CodeShe Tech Mentor</option>
              <option value="SpeakUp Trainer">SpeakUp Corporate Trainer</option>
              <option value="STEM Instructor">STEM School Instructor</option>
              <option value="Career Advisor">Career Advisor</option>
              <option value="Operations Help">Operations Operations Help</option>
            </select>
          </div>

          {/* Start Date */}
          <div>
            <input
              type="date"
              value={startDate}
              onChange={(e) => { setStartDate(e.target.value); setPage(1); }}
              className="input-glass"
              style={{ width: '100%', fontSize: '13px', height: '40px' }}
            />
          </div>

          {/* End Date */}
          <div>
            <input
              type="date"
              value={endDate}
              onChange={(e) => { setEndDate(e.target.value); setPage(1); }}
              className="input-glass"
              style={{ width: '100%', fontSize: '13px', height: '40px' }}
            />
          </div>
        </div>

        {/* DENSE TABLE GRID */}
        <div className="dense-table-wrapper">
          <table className="dense-table">
            <thead>
              <tr>
                <th>Candidate</th>
                <th>Email Address</th>
                <th>Interest Program</th>
                <th>Date</th>
                <th>AI Score</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {submissions.length > 0 ? (
                submissions.map((sub) => (
                  <tr 
                    key={sub._id} 
                    style={{ transition: 'background 0.2s' }}
                    onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.01)'}
                    onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ fontWeight: 600, color: '#FFFFFF' }}>{sub.name}</td>
                    <td>{sub.email}</td>
                    <td>
                      <span style={{
                        padding: '3px 8px',
                        borderRadius: '4px',
                        fontSize: '11px',
                        fontWeight: 600,
                        background: 'var(--bg-card)',
                        border: '1px solid var(--border-color)',
                        color: '#FFFFFF'
                      }}>
                        {sub.interestArea}
                      </span>
                    </td>
                    <td>
                      {new Date(sub.createdAt).toLocaleDateString()}
                    </td>
                    <td>
                      <span style={{
                        fontSize: '12px',
                        fontWeight: 700,
                        color: sub.sentiment.label === 'Positive' ? '#FFFFFF' : sub.sentiment.label === 'Negative' ? 'var(--text-muted)' : 'var(--text-secondary)'
                      }}>
                        {sub.sentiment.label}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: '6px' }}>
                        <button
                          onClick={() => setSelectedSub(sub)}
                          className="btn-glass"
                          style={{ padding: '0 8px', borderRadius: '4px', height: '28px' }}
                        >
                          <Eye size={12} />
                        </button>
                        <button
                          onClick={() => handleDelete(sub._id)}
                          style={{
                            background: 'transparent',
                            border: '1px solid #ef4444',
                            borderRadius: '4px',
                            color: '#ef4444',
                            padding: '0 8px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            height: '28px'
                          }}
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)' }}>
                    No volunteer registration matches found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION PANEL */}
        {totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '16px', marginTop: '24px' }}>
            <button
              disabled={page === 1}
              onClick={() => setPage(prev => Math.max(prev - 1, 1))}
              className="btn-glass"
              style={{ padding: '0 16px', fontSize: '12.5px', height: '36px' }}
            >
              Previous
            </button>
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              Page <strong>{page}</strong> of {totalPages}
            </span>
            <button
              disabled={page === totalPages}
              onClick={() => setPage(prev => Math.min(prev + 1, totalPages))}
              className="btn-glass"
              style={{ padding: '0 16px', fontSize: '12.5px', height: '36px' }}
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* 5. VOLUNTEER DETAIL MODAL POPUP */}
      <Modal
        isOpen={!!selectedSub}
        onClose={() => setSelectedSub(null)}
        title="Volunteer Registration Particulars"
      >
        {selectedSub && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Grid details */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <span className="text-caption">Name</span>
                <p style={{ fontSize: '14.5px', color: '#FFFFFF', fontWeight: 600, margin: '2px 0 0 0' }}>{selectedSub.name}</p>
              </div>
              <div>
                <span className="text-caption">Email Address</span>
                <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)', margin: '2px 0 0 0' }}>{selectedSub.email}</p>
              </div>
              <div>
                <span className="text-caption">Phone</span>
                <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)', margin: '2px 0 0 0' }}>{selectedSub.phone}</p>
              </div>
              <div>
                <span className="text-caption">City Coordinates</span>
                <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)', margin: '2px 0 0 0' }}>{selectedSub.city}</p>
              </div>
            </div>

            <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: 0 }} />

            {/* Program selection and AI rating */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <span className="text-caption">Initiative Track</span>
                <p style={{ margin: '4px 0 0 0' }}>
                  <span style={{
                    padding: '3px 8px',
                    borderRadius: '4px',
                    fontSize: '11.5px',
                    fontWeight: 600,
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    color: '#FFFFFF'
                  }}>
                    {selectedSub.interestArea}
                  </span>
                </p>
              </div>
              <div>
                <span className="text-caption">AI Sentiment Evaluation</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                  <span style={{
                    fontSize: '13px',
                    fontWeight: 700,
                    color: selectedSub.sentiment.label === 'Positive' ? '#FFFFFF' : selectedSub.sentiment.label === 'Negative' ? 'var(--text-muted)' : 'var(--text-secondary)'
                  }}>
                    {selectedSub.sentiment.label}
                  </span>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                    (Score: {selectedSub.sentiment.score})
                  </span>
                </div>
              </div>
            </div>

            <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: 0 }} />

            {/* Message payload */}
            <div>
              <span className="text-caption">Motivation Message Statement</span>
              <div style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-sm)',
                padding: '16px',
                fontSize: '13.5px',
                lineHeight: 1.6,
                color: 'var(--text-secondary)',
                whiteSpace: 'pre-wrap',
                marginTop: '6px'
              }}>
                {selectedSub.message}
              </div>
            </div>

            {/* Document attachment */}
            {selectedSub.resumeUrl ? (
              <div style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-sm)',
                padding: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '12px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FileDown size={18} style={{ color: '#FFFFFF' }} />
                  <div>
                    <h4 style={{ fontSize: '13px', fontWeight: 600, margin: 0, color: '#FFFFFF' }}>Attached Resume</h4>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Verified Document PDF/DOC/DOCX</span>
                  </div>
                </div>
                
                <button
                  onClick={() => {
                    const token = localStorage.getItem('shecan-admin-token');
                    const fileUrl = `${API.defaults.baseURL.replace('/api', '')}${selectedSub.resumeUrl}`;
                    toast.promise(
                      fetch(fileUrl, {
                        headers: { 'Authorization': `Bearer ${token}` }
                      })
                      .then(res => {
                        if (!res.ok) throw new Error();
                        return res.blob();
                      })
                      .then(blob => {
                        const blobUrl = window.URL.createObjectURL(blob);
                        const link = document.createElement('a');
                        link.href = blobUrl;
                        link.download = selectedSub.resumeFilename || 'resume';
                        link.click();
                        window.URL.revokeObjectURL(blobUrl);
                      }),
                      {
                        loading: 'Downloading document...',
                        success: 'Resume fetched!',
                        error: 'Failed to download resume.'
                      }
                    );
                  }}
                  className="btn-glass-primary"
                  style={{ height: '36px', padding: '0 14px', fontSize: '12px' }}
                >
                  Download File
                </button>
              </div>
            ) : (
              <div style={{
                background: 'var(--bg-secondary)',
                border: '1px dashed var(--border-color)',
                borderRadius: 'var(--radius-sm)',
                padding: '12px',
                textAlign: 'center',
                fontSize: '12px',
                color: 'var(--text-muted)'
              }}>
                No document attachment registered by applicant.
              </div>
            )}

            {/* Modal actions */}
            <div style={{ display: 'flex', gap: '12px', borderTop: '1px solid var(--border-color)', paddingTop: '20px', marginTop: '10px' }}>
              <button 
                onClick={() => {
                  const id = selectedSub._id;
                  setSelectedSub(null);
                  handleDelete(id);
                }}
                style={{
                  background: 'transparent',
                  border: '1px solid #ef4444',
                  color: '#ef4444',
                  borderRadius: 'var(--radius-sm)',
                  cursor: 'pointer',
                  padding: '0 16px',
                  height: '40px',
                  fontSize: '13px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                Delete Entry
              </button>
              <button className="btn-glass" onClick={() => setSelectedSub(null)} style={{ flex: 1, height: '40px' }}>
                Close Details
              </button>
            </div>
          </div>
        )}
      </Modal>

      <style>{`
        @media (max-width: 900px) {
          .charts-layout {
            grid-template-columns: 1fr !important;
          }
          .filters-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default AdminDashboard;
