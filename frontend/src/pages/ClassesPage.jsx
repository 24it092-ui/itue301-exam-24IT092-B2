import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import TrainerCard from '../components/TrainerCard';
import { AuthContext } from '../context/AuthContext';
import { Search, Calendar, Clock, CheckCircle2 } from 'lucide-react';

const ClassesPage = () => {
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Form State
  const [selectedTrainer, setSelectedTrainer] = useState(null);
  const [className, setClassName] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  
  const [bookingStatus, setBookingStatus] = useState(null);
  const { token } = useContext(AuthContext);

  useEffect(() => {
    const fetchTrainers = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/v1/trainers');
        setTrainers(response.data);
      } catch (err) {
        setError('Failed to fetch trainers. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchTrainers();
  }, []);

  const filteredTrainers = trainers.filter(t => 
    t.specialization.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!selectedTrainer) return;

    try {
      setBookingStatus({ type: 'loading', message: 'Booking...' });
      await axios.post('http://localhost:5000/api/v1/bookings', {
        trainerId: selectedTrainer._id,
        className,
        date,
        timeSlot
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setBookingStatus({ type: 'success', message: 'Booking successful!' });
      
      // Reset form
      setSelectedTrainer(null);
      setClassName('');
      setDate('');
      setTimeSlot('');
      
      setTimeout(() => setBookingStatus(null), 3000);
    } catch (err) {
      setBookingStatus({ 
        type: 'error', 
        message: err.response?.data?.error || 'Booking failed' 
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-4xl font-bold text-slate-800 mb-2">Book a Class</h1>
          <p className="text-slate-500">Find your perfect trainer and reserve your spot.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Left Column: Trainers List */}
        <div className="md:col-span-2">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Search by specialization..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>
          </div>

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

          {!loading && !error && (
            <div className="grid sm:grid-cols-2 gap-4">
              {filteredTrainers.map(trainer => (
                <TrainerCard
                  key={trainer._id}
                  name={trainer.name}
                  specialization={trainer.specialization}
                  available={trainer.available}
                  onSelect={() => setSelectedTrainer(trainer)}
                />
              ))}
              {filteredTrainers.length === 0 && (
                <div className="col-span-2 text-center py-8 text-slate-500">
                  No trainers found matching your search.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column: Booking Form */}
        <div className="md:col-span-1">
          <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 sticky top-24">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">New Booking</h2>
            
            {bookingStatus && (
              <div className={`p-4 rounded-xl mb-6 flex items-center gap-2 ${
                bookingStatus.type === 'success' ? 'bg-emerald-50 text-emerald-700' :
                bookingStatus.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-blue-50 text-blue-700'
              }`}>
                {bookingStatus.type === 'success' && <CheckCircle2 size={20} />}
                {bookingStatus.message}
              </div>
            )}

            <form onSubmit={handleBooking} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Selected Trainer</label>
                <div className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-600">
                  {selectedTrainer ? (
                    <span className="font-semibold text-emerald-600">{selectedTrainer.name} ({selectedTrainer.specialization})</span>
                  ) : (
                    "Please select a trainer from the list"
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Class Name</label>
                <input
                  type="text"
                  required
                  value={className}
                  onChange={(e) => setClassName(e.target.value)}
                  placeholder="e.g. Morning Yoga"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Time Slot</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input
                      type="time"
                      required
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={!selectedTrainer || bookingStatus?.type === 'loading'}
                className="w-full mt-4 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Confirm Booking
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClassesPage;
