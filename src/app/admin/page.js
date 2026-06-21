'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  Download,
  Upload,
  Plus,
  Trash2,
  Search,
  Filter,
  LogOut,
  CheckCircle,
  Clock,
  XCircle,
  AlertCircle,
  FileText,
  User,
  Phone,
  Calendar,
  Lock,
  RefreshCw,
  SlidersHorizontal
} from 'lucide-react';

const timeSlots = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
  "04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM", "06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM"
];

export default function AdminDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [filteredAppointments, setFilteredAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [authChecked, setAuthChecked] = useState(false);
  const router = useRouter();

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [doctorFilter, setDoctorFilter] = useState('All');
  const [sortField, setSortField] = useState('date');
  const [sortOrder, setSortOrder] = useState('asc'); // 'asc' or 'desc'

  // Inline editing state: { id, field }
  const [editingCell, setEditingCell] = useState(null);
  const [editValue, setEditValue] = useState('');

  // Add Walk-in Modal state
  const [showAddModal, setShowAddModal] = useState(false);
  const [newAppt, setNewAppt] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '09:00 AM',
    doctor: 'Dr. Rohit Patel',
    symptoms: ''
  });

  // Notifications
  const [notification, setNotification] = useState(null);
  const fileInputRef = useRef(null);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const activityTimerRef = useRef(null);

  // Check auth & load data
  useEffect(() => {
    const init = async () => {
      try {
        const authRes = await fetch('/api/auth');
        const authData = await authRes.json();
        if (!authData.authenticated) {
          router.push('/admin/login');
          return;
        }
        setAuthChecked(true);
        await fetchAppointments();
      } catch (err) {
        console.error('Init failed:', err);
        setLoading(false);
      }
    };
    init();
  }, [router]);

  // Inactivity Auto-logout after 15 minutes of idleness
  const resetActivityTimer = () => {
    if (activityTimerRef.current) {
      clearTimeout(activityTimerRef.current);
    }
    activityTimerRef.current = setTimeout(async () => {
      alert("You have been automatically logged out due to 15 minutes of inactivity for security reasons.");
      await handleLogout();
    }, 15 * 60 * 1000); // 15 minutes
  };

  useEffect(() => {
    if (!authChecked) return;
    
    // Initialize timer
    resetActivityTimer();
    
    // Events that reset the inactivity timer
    const events = ['mousemove', 'mousedown', 'keypress', 'scroll', 'touchstart'];
    const handleUserActivity = () => resetActivityTimer();
    
    events.forEach(evt => {
      window.addEventListener(evt, handleUserActivity);
    });
    
    return () => {
      if (activityTimerRef.current) {
        clearTimeout(activityTimerRef.current);
      }
      events.forEach(evt => {
        window.removeEventListener(evt, handleUserActivity);
      });
    };
  }, [authChecked]);

  const fetchAppointments = async () => {
    try {
      const res = await fetch('/api/appointments');
      if (res.ok) {
        const data = await res.json();
        setAppointments(data);
      }
    } catch (err) {
      console.error('Failed to fetch appointments:', err);
    } finally {
      setLoading(false);
    }
  };

  // Run Search, Filter and Sort whenever dependency changes
  useEffect(() => {
    let result = [...appointments];

    // Search filter
    if (searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        apt =>
          apt.name.toLowerCase().includes(term) ||
          apt.phone.includes(term) ||
          (apt.email && apt.email.toLowerCase().includes(term)) ||
          (apt.symptoms && apt.symptoms.toLowerCase().includes(term))
      );
    }

    // Status filter
    if (statusFilter !== 'All') {
      result = result.filter(apt => apt.status === statusFilter);
    }

    // Doctor filter
    if (doctorFilter !== 'All') {
      result = result.filter(apt => apt.doctor === doctorFilter);
    }

    // Sort
    result.sort((a, b) => {
      let aVal = a[sortField] || '';
      let bVal = b[sortField] || '';

      if (sortField === 'date') {
        aVal = new Date(`${a.date} ${a.time}`);
        bVal = new Date(`${b.date} ${b.time}`);
      }

      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    setFilteredAppointments(result);
  }, [appointments, searchTerm, statusFilter, doctorFilter, sortField, sortOrder]);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth', { method: 'DELETE' });
      router.push('/admin/login');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  // Inline Cell Editing
  const startEditing = (id, field, value) => {
    setEditingCell({ id, field });
    setEditValue(value || '');
  };

  const saveEdit = async (id, field) => {
    if (!editingCell) return;
    
    // Optimistic Update locally
    const updated = appointments.map(apt => {
      if (apt.id === id) {
        return { ...apt, [field]: editValue };
      }
      return apt;
    });
    setAppointments(updated);
    setEditingCell(null);

    try {
      const res = await fetch('/api/appointments', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, [field]: editValue })
      });
      const data = await res.json();
      
      if (!res.ok) {
        // Rollback
        fetchAppointments();
        alert(data.error || 'Failed to update record');
      } else {
        if (data.notification) {
          triggerNotification(data.notification);
        }
      }
    } catch (err) {
      fetchAppointments();
      alert('Network error updating record');
    }
  };

  const handleKeyDown = (e, id, field) => {
    if (e.key === 'Enter') {
      saveEdit(id, field);
    } else if (e.key === 'Escape') {
      setEditingCell(null);
    }
  };

  // Status or Doctor Dropdown Edit
  const handleDropdownEdit = async (id, field, value) => {
    const updated = appointments.map(apt => {
      if (apt.id === id) {
        return { ...apt, [field]: value };
      }
      return apt;
    });
    setAppointments(updated);

    try {
      const res = await fetch('/api/appointments', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, [field]: value })
      });
      const data = await res.json();
      
      if (!res.ok) {
        fetchAppointments();
        alert(data.error || 'Failed to update record');
      } else {
        if (data.notification) {
          triggerNotification(data.notification);
        }
      }
    } catch (err) {
      fetchAppointments();
      alert('Network error updating record');
    }
  };

  // Delete appointment
  const handleDelete = async (id, name) => {
    if (!confirm(`Are you sure you want to delete the appointment for ${name}?`)) {
      return;
    }

    // Optimistic Update
    setAppointments(prev => prev.filter(apt => apt.id !== id));

    try {
      const res = await fetch(`/api/appointments?id=${id}`, { method: 'DELETE' });
      if (!res.ok) {
        fetchAppointments();
        alert('Failed to delete appointment');
      } else {
        triggerNotification(`Appointment for ${name} has been deleted.`);
      }
    } catch (err) {
      fetchAppointments();
      alert('Network error deleting record');
    }
  };

  // Add Walk-in submission
  const handleAddWalkin = async (e) => {
    e.preventDefault();
    if (!newAppt.name || !newAppt.phone || !newAppt.date) {
      alert('Please fill in Name, Phone, and Date.');
      return;
    }

    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newAppt,
          symptoms: newAppt.symptoms ? `[Walk-in] ${newAppt.symptoms}` : '[Walk-in]'
        })
      });
      
      if (res.ok) {
        setShowAddModal(false);
        setNewAppt({
          name: '',
          phone: '',
          email: '',
          date: '',
          time: '09:00 AM',
          doctor: 'Dr. Rohit Patel',
          symptoms: ''
        });
        await fetchAppointments();
        triggerNotification('Walk-in appointment added successfully!');
      } else {
        const data = await res.json();
        alert(data.error || 'Failed to add appointment');
      }
    } catch (err) {
      alert('Connection failed adding walk-in');
    }
  };

  // Trigger temporary flash notification
  const triggerNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification(null);
    }, 5500);
  };

  // Sort Handler
  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  // Export to CSV
  const handleExportCSV = () => {
    if (filteredAppointments.length === 0) {
      alert('No data to export.');
      return;
    }

    const headers = ['ID', 'Patient Name', 'Phone', 'Email', 'Doctor', 'Date', 'Time Slot', 'Symptoms/Notes', 'Status', 'Created At'];
    const rows = filteredAppointments.map(apt => [
      apt.id,
      `"${apt.name.replace(/"/g, '""')}"`,
      `"${apt.phone}"`,
      `"${apt.email || ''}"`,
      `"${apt.doctor}"`,
      apt.date,
      apt.time,
      `"${(apt.symptoms || '').replace(/"/g, '""')}"`,
      apt.status,
      apt.createdAt
    ]);

    const csvContent = [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `savita_appointments_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Import from CSV
  const handleImportCSV = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const text = event.target.result;
      const lines = text.split('\n');
      if (lines.length < 2) {
        alert('Invalid CSV structure.');
        return;
      }

      // Check header
      const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
      const required = ['Patient Name', 'Phone', 'Date', 'Time Slot'];
      const missing = required.filter(r => !headers.includes(r));
      
      if (missing.length > 0) {
        alert(`CSV is missing columns: ${missing.join(', ')}`);
        return;
      }

      // Map indices
      const nameIdx = headers.indexOf('Patient Name');
      const phoneIdx = headers.indexOf('Phone');
      const emailIdx = headers.indexOf('Email');
      const doctorIdx = headers.indexOf('Doctor');
      const dateIdx = headers.indexOf('Date');
      const timeIdx = headers.indexOf('Time Slot');
      const symptomsIdx = headers.indexOf('Symptoms/Notes');
      const statusIdx = headers.indexOf('Status');

      setLoading(true);
      let successCount = 0;
      let failCount = 0;

      for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;

        // Simple CSV splitter that respects double quotes
        const match = line.match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g) || line.split(',');
        const values = match.map(v => v.replace(/^"|"$/g, '').trim());

        if (values.length < required.length) continue;

        const name = values[nameIdx];
        const phone = values[phoneIdx];
        const date = values[dateIdx];
        const time = values[timeIdx];
        const email = emailIdx !== -1 ? values[emailIdx] : '';
        const doctor = doctorIdx !== -1 ? values[doctorIdx] : 'Dr. Rohit Patel';
        const symptoms = symptomsIdx !== -1 ? values[symptomsIdx] : '';
        const status = statusIdx !== -1 ? values[statusIdx] : 'Pending';

        if (!name || !phone || !date || !time) {
          failCount++;
          continue;
        }

        try {
          const res = await fetch('/api/appointments', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, phone, email, date, time, doctor, symptoms })
          });
          
          if (res.ok) {
            const data = await res.json();
            // If the CSV specified a status other than Pending, update it
            if (status && status !== 'Pending') {
              await fetch('/api/appointments', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id: data.id, status })
              });
            }
            successCount++;
          } else {
            failCount++;
          }
        } catch (err) {
          failCount++;
        }
      }

      await fetchAppointments();
      triggerNotification(`Import finished: Successfully imported ${successCount} bookings. Fails: ${failCount}`);
      // Reset input
      if (fileInputRef.current) fileInputRef.current.value = '';
    };

    reader.readAsText(file);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Confirmed':
        return <CheckCircle className="w-4 h-4 text-brand-500 mr-1.5" />;
      case 'Completed':
        return <CheckCircle className="w-4 h-4 text-blue-500 mr-1.5" />;
      case 'Cancelled':
        return <XCircle className="w-4 h-4 text-red-500 mr-1.5" />;
      default:
        return <Clock className="w-4 h-4 text-amber-500 mr-1.5" />;
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-brand-50 text-brand-700 border-brand-200';
      case 'Completed':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Cancelled':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-amber-50 text-amber-700 border-amber-200';
    }
  };

  // Helper stats
  const totalCount = appointments.length;
  const pendingCount = appointments.filter(a => a.status === 'Pending').length;
  const confirmedCount = appointments.filter(a => a.status === 'Confirmed').length;
  const completedCount = appointments.filter(a => a.status === 'Completed').length;

  if (loading || !authChecked) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center space-y-4">
        <RefreshCw className="w-10 h-10 text-brand-600 animate-spin" />
        <span className="text-slate-600 font-semibold text-sm">Securing dashboard session...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col pb-16">
      {/* Dashboard Top Title Bar */}
      <div className="bg-slate-900 text-white py-4 px-6 md:px-8 flex items-center justify-between shadow-md">
        <div className="flex items-center space-x-3">
          <div className="bg-brand-600 text-white p-2 rounded-xl">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <span className="font-heading font-extrabold text-lg tracking-tight text-white block">
              SAVITA DENTAL CARE
            </span>
            <span className="text-xs text-brand-400 font-semibold uppercase tracking-widest block -mt-1">
              Reception Booking Console (Excel View)
            </span>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="inline-flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white px-4 py-2 rounded-xl text-sm transition-colors border border-slate-700 cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Floating Notification */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white border border-brand-500/20 px-6 py-4 rounded-2xl shadow-2xl flex items-center space-x-3.5 max-w-md animate-bounce">
          <CheckCircle className="w-6 h-6 text-brand-400 shrink-0" />
          <span className="text-sm font-medium">{notification}</span>
        </div>
      )}

      {/* Statistics Cards */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Bookings</span>
            <span className="text-3xl font-extrabold text-slate-900 mt-2">{totalCount}</span>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">Pending Tasks</span>
            <span className="text-3xl font-extrabold text-amber-600 mt-2">{pendingCount}</span>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <span className="text-xs font-bold text-brand-600 uppercase tracking-wider">Confirmed slots</span>
            <span className="text-3xl font-extrabold text-brand-600 mt-2">{confirmedCount}</span>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Completed visits</span>
            <span className="text-3xl font-extrabold text-blue-600 mt-2">{completedCount}</span>
          </div>
        </div>
      </div>

      {/* Control Panel / Actions */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-8">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6">
          
          {/* Left search/filters */}
          <div className="flex flex-wrap items-center gap-4 flex-grow max-w-3xl">
            {/* Search Input */}
            <div className="relative flex-grow max-w-xs">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search patient, phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500 text-sm"
              />
            </div>

            {/* Status Filter */}
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider hidden sm:inline">Status:</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-slate-50 px-3 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:border-brand-500"
              >
                <option value="All">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>

            {/* Doctor Filter */}
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider hidden sm:inline">Doctor:</span>
              <select
                value={doctorFilter}
                onChange={(e) => setDoctorFilter(e.target.value)}
                className="bg-slate-50 px-3 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:border-brand-500"
              >
                <option value="All">All Doctors</option>
                <option value="Dr. Suhag Patel">Dr. Suhag Patel</option>
                <option value="Dr. Rohit Patel">Dr. Rohit Patel</option>
                <option value="Dr. Simmi Patel">Dr. Simmi Patel</option>
                <option value="Dr. Hetal Patel">Dr. Hetal Patel</option>
              </select>
            </div>
          </div>

          {/* Right Action buttons */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Import Button */}
            <button
              onClick={() => fileInputRef.current.click()}
              className="inline-flex items-center space-x-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 px-4 py-2.5 rounded-xl text-sm font-semibold border border-slate-200 cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span>Import CSV</span>
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImportCSV}
              accept=".csv"
              className="hidden"
            />

            {/* Export Button */}
            <button
              onClick={handleExportCSV}
              className="inline-flex items-center space-x-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 px-4 py-2.5 rounded-xl text-sm font-semibold border border-slate-200 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV</span>
            </button>

            {/* Add Walk-in */}
            <button
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center space-x-1.5 bg-brand-600 hover:bg-brand-700 text-white px-4 py-2.5 rounded-xl text-sm font-bold shadow-md cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Walk-in</span>
            </button>
          </div>

        </div>
      </div>

      {/* Spreadsheet / Table */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 flex-grow flex flex-col">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex-grow flex flex-col">
          <div className="overflow-x-auto custom-scrollbar flex-grow">
            <table className="w-full text-left border-collapse table-fixed min-w-[1100px]">
              
              {/* Table Headers */}
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-4 px-4 border-r border-slate-200 w-24">ID</th>
                  <th className="py-4 px-4 border-r border-slate-200 cursor-pointer hover:bg-slate-100 w-44" onClick={() => handleSort('name')}>
                    Patient Name {sortField === 'name' && (sortOrder === 'asc' ? '▲' : '▼')}
                  </th>
                  <th className="py-4 px-4 border-r border-slate-200 w-36">Phone</th>
                  <th className="py-4 px-4 border-r border-slate-200 w-48">Email</th>
                  <th className="py-4 px-4 border-r border-slate-200 w-44">Doctor Preferred</th>
                  <th className="py-4 px-4 border-r border-slate-200 cursor-pointer hover:bg-slate-100 w-36" onClick={() => handleSort('date')}>
                    Date {sortField === 'date' && (sortOrder === 'asc' ? '▲' : '▼')}
                  </th>
                  <th className="py-4 px-4 border-r border-slate-200 w-28">Time Slot</th>
                  <th className="py-4 px-4 border-r border-slate-200 w-64">Symptoms/Notes</th>
                  <th className="py-4 px-4 border-r border-slate-200 w-36">Status</th>
                  <th className="py-4 px-4 w-28 text-center">Actions</th>
                </tr>
              </thead>

              {/* Table Body */}
              <tbody className="text-sm divide-y divide-slate-200">
                {filteredAppointments.length === 0 ? (
                  <tr>
                    <td colSpan="10" className="py-12 text-center text-slate-400 font-semibold">
                      No matching appointments found.
                    </td>
                  </tr>
                ) : (
                  filteredAppointments.map((apt) => (
                    <tr key={apt.id} className="hover:bg-slate-50/50 transition-colors">
                      {/* ID */}
                      <td className="py-3 px-4 font-mono text-xs text-slate-400 border-r border-slate-100 truncate">
                        {apt.id}
                      </td>

                      {/* Name */}
                      <td
                        className="py-3 px-4 border-r border-slate-100 truncate font-semibold text-slate-800 focus-within:bg-white"
                        onDoubleClick={() => startEditing(apt.id, 'name', apt.name)}
                      >
                        {editingCell?.id === apt.id && editingCell?.field === 'name' ? (
                          <input
                            type="text"
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            onBlur={() => saveEdit(apt.id, 'name')}
                            onKeyDown={(e) => handleKeyDown(e, apt.id, 'name')}
                            className="w-full bg-white border border-brand-500 focus:outline-none px-1.5 py-0.5 rounded text-sm"
                            autoFocus
                          />
                        ) : (
                          <span title="Double click to edit">{apt.name}</span>
                        )}
                      </td>

                      {/* Phone */}
                      <td
                        className="py-3 px-4 border-r border-slate-100 font-mono text-xs text-slate-600 focus-within:bg-white"
                        onDoubleClick={() => startEditing(apt.id, 'phone', apt.phone)}
                      >
                        {editingCell?.id === apt.id && editingCell?.field === 'phone' ? (
                          <input
                            type="text"
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            onBlur={() => saveEdit(apt.id, 'phone')}
                            onKeyDown={(e) => handleKeyDown(e, apt.id, 'phone')}
                            className="w-full bg-white border border-brand-500 focus:outline-none px-1 py-0.5 rounded text-xs font-mono"
                            autoFocus
                          />
                        ) : (
                          <span title="Double click to edit">{apt.phone}</span>
                        )}
                      </td>

                      {/* Email */}
                      <td
                        className="py-3 px-4 border-r border-slate-100 text-slate-500 truncate focus-within:bg-white"
                        onDoubleClick={() => startEditing(apt.id, 'email', apt.email)}
                      >
                        {editingCell?.id === apt.id && editingCell?.field === 'email' ? (
                          <input
                            type="email"
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            onBlur={() => saveEdit(apt.id, 'email')}
                            onKeyDown={(e) => handleKeyDown(e, apt.id, 'email')}
                            className="w-full bg-white border border-brand-500 focus:outline-none px-1 py-0.5 rounded text-xs"
                            autoFocus
                          />
                        ) : (
                          <span title="Double click to edit" className="block truncate">{apt.email || '—'}</span>
                        )}
                      </td>

                      {/* Doctor */}
                      <td className="py-2.5 px-4 border-r border-slate-100">
                        <select
                          value={apt.doctor}
                          onChange={(e) => handleDropdownEdit(apt.id, 'doctor', e.target.value)}
                          className="w-full bg-transparent hover:bg-slate-100 py-1 px-1.5 rounded text-xs font-semibold focus:outline-none focus:bg-white focus:border focus:border-brand-500"
                        >
                          <option value="Dr. Suhag Patel">Dr. Suhag Patel</option>
                          <option value="Dr. Rohit Patel">Dr. Rohit Patel</option>
                          <option value="Dr. Simmi Patel">Dr. Simmi Patel</option>
                          <option value="Dr. Hetal Patel">Dr. Hetal Patel</option>
                        </select>
                      </td>

                      {/* Date */}
                      <td
                        className="py-3 px-4 border-r border-slate-100 text-xs font-medium text-slate-700 focus-within:bg-white"
                        onDoubleClick={() => startEditing(apt.id, 'date', apt.date)}
                      >
                        {editingCell?.id === apt.id && editingCell?.field === 'date' ? (
                          <input
                            type="date"
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            onBlur={() => saveEdit(apt.id, 'date')}
                            onKeyDown={(e) => handleKeyDown(e, apt.id, 'date')}
                            className="w-full bg-white border border-brand-500 focus:outline-none px-1 py-0.5 rounded text-xs"
                            autoFocus
                          />
                        ) : (
                          <span title="Double click to edit">{apt.date}</span>
                        )}
                      </td>

                      {/* Time Slot */}
                      <td className="py-2.5 px-4 border-r border-slate-100">
                        <select
                          value={apt.time}
                          onChange={(e) => handleDropdownEdit(apt.id, 'time', e.target.value)}
                          className="w-full bg-transparent hover:bg-slate-100 py-1 px-1 rounded text-xs focus:outline-none focus:bg-white focus:border focus:border-brand-500"
                        >
                          {timeSlots.map(slot => (
                            <option key={slot} value={slot}>{slot}</option>
                          ))}
                        </select>
                      </td>

                      {/* Symptoms */}
                      <td
                        className="py-3 px-4 border-r border-slate-100 text-slate-600 truncate focus-within:bg-white"
                        onDoubleClick={() => startEditing(apt.id, 'symptoms', apt.symptoms)}
                      >
                        {editingCell?.id === apt.id && editingCell?.field === 'symptoms' ? (
                          <input
                            type="text"
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            onBlur={() => saveEdit(apt.id, 'symptoms')}
                            onKeyDown={(e) => handleKeyDown(e, apt.id, 'symptoms')}
                            className="w-full bg-white border border-brand-500 focus:outline-none px-1.5 py-0.5 rounded text-xs"
                            autoFocus
                          />
                        ) : (
                          <span title="Double click to edit" className="block truncate">{apt.symptoms || '—'}</span>
                        )}
                      </td>

                      {/* Status */}
                      <td className="py-2.5 px-4 border-r border-slate-100">
                        <div className="flex items-center">
                          <select
                            value={apt.status}
                            onChange={(e) => handleDropdownEdit(apt.id, 'status', e.target.value)}
                            className={`py-1 pl-1.5 pr-6 rounded-full text-xs font-bold border cursor-pointer focus:outline-none ${getStatusBadgeClass(apt.status)}`}
                          >
                            <option value="Pending">⏱ Pending</option>
                            <option value="Confirmed">✅ Confirmed</option>
                            <option value="Completed">🔵 Completed</option>
                            <option value="Cancelled">❌ Cancelled</option>
                          </select>
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="py-3 px-4 text-center flex items-center justify-center space-x-1">
                        <button
                          onClick={() => setSelectedInvoice(apt)}
                          className="text-brand-600 hover:text-brand-800 hover:bg-brand-50 p-1.5 rounded-lg transition-colors cursor-pointer"
                          title="Print/Download Invoice"
                        >
                          <FileText className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(apt.id, apt.name)}
                          className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1.5 rounded-lg transition-colors cursor-pointer"
                          title="Delete appointment"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Excel instructions footer */}
          <div className="bg-slate-50 border-t border-slate-200 px-6 py-3 text-xs text-slate-500 flex items-center justify-between">
            <div className="flex items-center space-x-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
              <span>Double-click text cells (Name, Phone, Email, Date, Notes) to edit. Select status and doctor directly via dropdowns.</span>
            </div>
            <span>Filtered: <strong>{filteredAppointments.length}</strong> of <strong>{totalCount}</strong></span>
          </div>
        </div>
      </div>

      {/* Add Walk-in Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-slate-100 relative animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
              <h3 className="font-heading font-extrabold text-lg flex items-center space-x-2">
                <Plus className="w-5 h-5 text-brand-400" />
                <span>Add Walk-in Appointment</span>
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleAddWalkin} className="p-6 space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Patient Name *</label>
                <input
                  type="text"
                  required
                  value={newAppt.name}
                  onChange={(e) => setNewAppt(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g. Rajesh Shah"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Phone *</label>
                  <input
                    type="tel"
                    required
                    value={newAppt.phone}
                    onChange={(e) => setNewAppt(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="10-digit number"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Email</label>
                  <input
                    type="email"
                    value={newAppt.email}
                    onChange={(e) => setNewAppt(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="Optional"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Date *</label>
                  <input
                    type="date"
                    required
                    value={newAppt.date}
                    onChange={(e) => setNewAppt(prev => ({ ...prev, date: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Time Slot *</label>
                  <select
                    value={newAppt.time}
                    onChange={(e) => setNewAppt(prev => ({ ...prev, time: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-500 bg-white"
                  >
                    {timeSlots.map(slot => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Doctor *</label>
                <select
                  value={newAppt.doctor}
                  onChange={(e) => setNewAppt(prev => ({ ...prev, doctor: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-500 bg-white"
                >
                  <option value="Dr. Suhag Patel">Dr. Suhag Patel</option>
                  <option value="Dr. Rohit Patel">Dr. Rohit Patel</option>
                  <option value="Dr. Simmi Patel">Dr. Simmi Patel</option>
                  <option value="Dr. Hetal Patel">Dr. Hetal Patel</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Symptoms / Treatment</label>
                <input
                  type="text"
                  value={newAppt.symptoms}
                  onChange={(e) => setNewAppt(prev => ({ ...prev, symptoms: e.target.value }))}
                  placeholder="e.g. Scaling, scaling and whitening..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-500"
                />
              </div>

              <div className="pt-4 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-sm transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl text-sm shadow-md transition-colors cursor-pointer"
                >
                  Confirm Walk-in
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Printable Invoice Modal */}
      {selectedInvoice && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 print:p-0">
          <div className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl border border-slate-100 relative animate-in fade-in zoom-in-95 duration-200 print:shadow-none print:border-none print:w-full print:max-w-none print:static">
            
            {/* Modal controls - hidden when printing */}
            <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between print:hidden">
              <h3 className="font-heading font-extrabold text-lg flex items-center space-x-2">
                <FileText className="w-5 h-5 text-brand-400" />
                <span>Invoice / Patient Receipt</span>
              </h3>
              <button
                onClick={() => setSelectedInvoice(null)}
                className="text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            {/* Invoice Content */}
            <div id="printable-invoice" className="p-8 sm:p-12 space-y-8 bg-white text-slate-800 print:p-0">
              {/* Header */}
              <div className="flex justify-between items-start border-b border-slate-200 pb-6">
                <div className="space-y-1.5">
                  <h1 className="font-heading font-extrabold text-2xl tracking-tight text-brand-900">
                    SAVITA DENTAL CARE
                  </h1>
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">
                    Have a Healthy Oral Hygiene
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
                    13, Sundarya Square, Opposite Saikrishna Hospital, Near Perfect Plaza, Radhanpur Road, Mehsana - 384002, Gujarat
                  </p>
                </div>
                <div className="text-right space-y-1">
                  <span className={`inline-block font-extrabold text-xs px-3 py-1 rounded-full border uppercase ${
                    selectedInvoice.status === 'Confirmed' || selectedInvoice.status === 'Completed'
                      ? 'bg-brand-50 text-brand-700 border-brand-200'
                      : selectedInvoice.status === 'Cancelled'
                      ? 'bg-red-50 text-red-700 border-red-200'
                      : 'bg-amber-50 text-amber-700 border-amber-200'
                  }`}>
                    {selectedInvoice.status === 'Confirmed' || selectedInvoice.status === 'Completed' ? 'PAID' : selectedInvoice.status === 'Cancelled' ? 'VOID' : 'DUE'}
                  </span>
                  <p className="text-xs text-slate-500 font-mono pt-1">Invoice: INV-2026-{selectedInvoice.id.slice(-5)}</p>
                  <p className="text-xs text-slate-400">Date: {selectedInvoice.date}</p>
                </div>
              </div>

              {/* Client and Doctor Details */}
              <div className="grid grid-cols-2 gap-8 text-sm">
                <div className="space-y-1.5">
                  <h3 className="font-bold text-slate-400 uppercase text-xs tracking-wider">Billed To (Patient):</h3>
                  <p className="font-bold text-slate-900 text-base">{selectedInvoice.name}</p>
                  <p className="text-slate-500 font-mono text-xs">Phone: {selectedInvoice.phone}</p>
                  {selectedInvoice.email && <p className="text-slate-500 text-xs">Email: {selectedInvoice.email}</p>}
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-bold text-slate-400 uppercase text-xs tracking-wider">Practitioner:</h3>
                  <p className="font-bold text-brand-900 text-base">{selectedInvoice.doctor}</p>
                  <p className="text-slate-500 text-xs">Scheduled Slot: {selectedInvoice.time}</p>
                </div>
              </div>

              {/* Service List Table */}
              <div className="border border-slate-200 rounded-2xl overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
                      <th className="p-4">Description of Dental Service</th>
                      <th className="p-4 text-center w-24">Qty</th>
                      <th className="p-4 text-right w-36">Unit Price</th>
                      <th className="p-4 text-right w-36">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm divide-y divide-slate-100">
                    {(() => {
                      let item = "General Oral Consultation & Checkup";
                      let price = 300;
                      const sym = (selectedInvoice.symptoms || '').toLowerCase();
                      
                      if (sym.includes('implant')) {
                        item = "Titanium Dental Implant (Advanced)";
                        price = 25000;
                      } else if (sym.includes('root canal') || sym.includes('rct') || sym.includes('toothache') || sym.includes('pain')) {
                        item = "Pain-Free Single Sitting Root Canal Treatment";
                        price = 4500;
                      } else if (sym.includes('scaling') || sym.includes('clean') || sym.includes('whitening') || sym.includes('polish')) {
                        item = "Dental Scaling & Laser Whitening Therapy";
                        price = 3500;
                      } else if (sym.includes('brace') || sym.includes('align')) {
                        item = "Orthodontic Consultation & Design Plan";
                        price = 1500;
                      }
                      
                      return (
                        <tr>
                          <td className="p-4 font-medium text-slate-800">
                            {item}
                            {selectedInvoice.symptoms && (
                              <span className="block text-xs font-normal text-slate-400 mt-1">
                                Diagnosis/Notes: {selectedInvoice.symptoms}
                              </span>
                            )}
                          </td>
                          <td className="p-4 text-center text-slate-500">1</td>
                          <td className="p-4 text-right text-slate-500 font-mono">₹{price.toLocaleString('en-IN')}</td>
                          <td className="p-4 text-right text-slate-800 font-bold font-mono">₹{price.toLocaleString('en-IN')}</td>
                        </tr>
                      );
                    })()}
                  </tbody>
                </table>
              </div>

              {/* Total Calculations */}
              <div className="flex justify-end pt-4">
                <div className="w-64 space-y-2 text-sm">
                  <div className="flex justify-between text-slate-500">
                    <span>Subtotal</span>
                    <span className="font-mono">
                      {(() => {
                        let price = 300;
                        const sym = (selectedInvoice.symptoms || '').toLowerCase();
                        if (sym.includes('implant')) price = 25000;
                        else if (sym.includes('root canal') || sym.includes('rct') || sym.includes('toothache') || sym.includes('pain')) price = 4500;
                        else if (sym.includes('scaling') || sym.includes('clean') || sym.includes('whitening') || sym.includes('polish')) price = 3500;
                        else if (sym.includes('brace') || sym.includes('align')) price = 1500;
                        return "₹" + price.toLocaleString('en-IN');
                      })()}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Tax (GST Exempted)</span>
                    <span className="font-mono">₹0</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-900">
                    <span>Grand Total</span>
                    <span className="font-mono text-brand-700">
                      {(() => {
                        let price = 300;
                        const sym = (selectedInvoice.symptoms || '').toLowerCase();
                        if (sym.includes('implant')) price = 25000;
                        else if (sym.includes('root canal') || sym.includes('rct') || sym.includes('toothache') || sym.includes('pain')) price = 4500;
                        else if (sym.includes('scaling') || sym.includes('clean') || sym.includes('whitening') || sym.includes('polish')) price = 3500;
                        else if (sym.includes('brace') || sym.includes('align')) price = 1500;
                        return "₹" + price.toLocaleString('en-IN');
                      })()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Footer and Sign */}
              <div className="pt-12 flex justify-between items-end border-t border-slate-100 text-xs text-slate-400">
                <div className="space-y-1">
                  <p className="font-bold text-slate-500 text-[10px] uppercase tracking-wider">Important Notes:</p>
                  <p>1. This is an official digital receipt issued by Savita Dental Care.</p>
                  <p>2. Oral checkups are valid for 15 days from the date of issuance.</p>
                </div>
                <div className="text-center w-48 space-y-2">
                  <div className="border-b border-slate-300 h-8" />
                  <p className="font-semibold text-slate-500 uppercase tracking-wider text-[9px]">Authorized signature</p>
                </div>
              </div>
            </div>

            {/* Actions Footer - hidden when printing */}
            <div className="bg-slate-50 px-6 py-4 flex justify-end space-x-3 border-t border-slate-100 print:hidden">
              <button
                type="button"
                onClick={() => setSelectedInvoice(null)}
                className="px-5 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold rounded-xl text-sm transition-colors cursor-pointer"
              >
                Close Preview
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl text-sm shadow-md transition-colors cursor-pointer flex items-center space-x-1.5"
              >
                <Download className="w-4 h-4" />
                <span>Print / Save PDF</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Print-specific style override */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          /* Hide all outer components on print */
          header, footer, nav, button, .print\\:hidden, #nprogress, .bg-slate-900, .bg-slate-50, .fixed {
            display: none !important;
          }
          body, html {
            background-color: white !important;
            color: black !important;
            font-size: 11pt !important;
            font-family: sans-serif !important;
          }
          /* Make invoice fill page */
          #printable-invoice {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            padding: 0 !important;
            margin: 0 !important;
            visibility: visible !important;
            background: white !important;
            color: black !important;
          }
        }
      `}} />
    </div>
  );
}
