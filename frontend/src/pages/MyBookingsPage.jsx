import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Calendar, Clock } from 'lucide-react';

const MyBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { token } = useContext(AuthContext);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/v1/bookings/my', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setBookings(response.data);
      } catch (err) {
        setError('Failed to load bookings.');
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, [token]);

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-4xl font-bold text-slate-800 mb-8">My Bookings</h1>

      {loading && (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
        </div>
      )}
      
      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-200">
          {error}
        </div>
      )}

      {!loading && !error && bookings.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl shadow-sm border border-slate-100">
          <p className="text-slate-500 text-lg">You have no upcoming bookings.</p>
        </div>
      )}

      {!loading && !error && bookings.length > 0 && (
        <div className="space-y-4">
          {bookings.map(booking => (
            <div key={booking._id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex justify-between items-center hover:shadow-md transition-shadow">
              <div>
                <h3 className="text-xl font-bold text-slate-800">{booking.className}</h3>
                <p className="text-slate-600 mb-2">Trainer: {booking.trainerId?.name || 'N/A'}</p>
                <div className="flex items-center gap-4 text-sm text-slate-500">
                  <span className="flex items-center gap-1"><Calendar size={16} /> {booking.date}</span>
                  <span className="flex items-center gap-1"><Clock size={16} /> {booking.timeSlot}</span>
                </div>
              </div>
              <div>
                <span className={`px-4 py-1.5 rounded-full text-sm font-semibold capitalize
                  ${booking.status === 'booked' ? 'bg-blue-100 text-blue-700' : ''}
                  ${booking.status === 'attended' ? 'bg-emerald-100 text-emerald-700' : ''}
                  ${booking.status === 'cancelled' ? 'bg-red-100 text-red-700' : ''}
                `}>
                  {booking.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookingsPage;
