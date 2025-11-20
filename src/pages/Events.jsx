import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { eventService } from '../services/eventService';
import { useAuth } from '../contexts/AuthContext';
import LoadingSpinner from '../components/Common/LoadingSpinner';
import { 
  Search, 
  Filter, 
  Calendar, 
  MapPin, 
  Users, 
  Clock,
  Plus,
  Calendar as CalendarIcon,
  Tag
} from 'lucide-react';
import toast from 'react-hot-toast';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState({});
  const [filters, setFilters] = useState({
    type: '',
    status: 'upcoming',
    search: '',
    page: 1,
    limit: 9
  });
  const [pagination, setPagination] = useState({});
  const { isAuthenticated, isFaculty } = useAuth();

  const eventTypes = [
    'All', 'academic', 'cultural', 'sports', 'workshop', 'seminar', 'conference'
  ];

  const statusTypes = [
    { value: 'upcoming', label: 'Upcoming' },
    { value: 'ongoing', label: 'Ongoing' },
    { value: 'completed', label: 'Completed' }
  ];

  useEffect(() => {
    fetchEvents();
  }, [filters]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await eventService.getEvents(filters);
      if (response.success) {
        setEvents(response.data.events);
        setPagination(response.data.pagination);
      }
    } catch (error) {
      console.error('Error fetching events:', error);
      toast.error('Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
      page: 1
    }));
  };

  const handleSearch = (e) => {
    handleFilterChange('search', e.target.value);
  };

  const handlePageChange = (newPage) => {
    setFilters(prev => ({ ...prev, page: newPage }));
  };

  const handleRegister = async (eventId) => {
    if (!isAuthenticated) {
      toast.error('Please login to register for events');
      return;
    }

    try {
      setRegistering(prev => ({ ...prev, [eventId]: true }));
      const response = await eventService.registerForEvent(eventId);
      if (response) {
        toast.success('Successfully registered for event!');
        fetchEvents(); // Refresh events data
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setRegistering(prev => ({ ...prev, [eventId]: false }));
    }
  };

  const getEventTypeColor = (type) => {
    const colors = {
      academic: 'bg-blue-100 text-blue-800',
      cultural: 'bg-purple-100 text-purple-800',
      sports: 'bg-green-100 text-green-800',
      workshop: 'bg-orange-100 text-orange-800',
      seminar: 'bg-indigo-100 text-indigo-800',
      conference: 'bg-red-100 text-red-800'
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  const getStatusColor = (status) => {
    const colors = {
      upcoming: 'bg-green-100 text-green-800',
      ongoing: 'bg-yellow-100 text-yellow-800',
      completed: 'bg-gray-100 text-gray-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const isEventRegistered = (event) => {
    return event.participants?.some(participant => 
      participant.user?._id === useAuth().user?._id
    );
  };

  const isRegistrationOpen = (event) => {
    if (event.registrationDeadline) {
      return new Date() <= new Date(event.registrationDeadline);
    }
    return event.status === 'upcoming' || event.status === 'ongoing';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const EventCard = ({ event }) => {
    const isRegistered = isEventRegistered(event);
    const registrationOpen = isRegistrationOpen(event);
    const isFull = event.participants?.length >= event.maxParticipants;

    return (
      <div className="card p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
        {/* Event Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex flex-wrap gap-2 mb-3">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getEventTypeColor(event.type)}`}>
                {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
              </span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(event.status)}`}>
                {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
              </span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
              {event.title}
            </h3>
          </div>
        </div>

        {/* Event Description */}
        <p className="text-gray-600 mb-4 line-clamp-3">{event.description}</p>

        {/* Event Details */}
        <div className="space-y-3 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <CalendarIcon size={16} className="mr-2 flex-shrink-0" />
            <span>{formatDate(event.date)}</span>
            {event.endDate && (
              <span className="mx-1">-</span>
            )}
            {event.endDate && (
              <span>{formatDate(event.endDate)}</span>
            )}
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <Clock size={16} className="mr-2 flex-shrink-0" />
            <span>{formatTime(event.date)}</span>
            {event.endDate && (
              <>
                <span className="mx-1">to</span>
                <span>{formatTime(event.endDate)}</span>
              </>
            )}
          </div>

          <div className="flex items-center text-sm text-gray-600">
            <MapPin size={16} className="mr-2 flex-shrink-0" />
            <span>{event.venue}</span>
          </div>

          <div className="flex items-center text-sm text-gray-600">
            <Users size={16} className="mr-2 flex-shrink-0" />
            <span>
              {event.participants?.length || 0} / {event.maxParticipants} registered
            </span>
          </div>
        </div>

        {/* Organizer */}
        <div className="flex items-center justify-between mb-4">
          <div className="text-sm text-gray-600">
            Organized by <span className="font-medium text-gray-900">{event.organizer}</span>
          </div>
        </div>

        {/* Registration Deadline */}
        {event.registrationDeadline && (
          <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-center text-sm text-yellow-800">
              <Clock size={16} className="mr-2 flex-shrink-0" />
              <span>
                Registration closes {formatDate(event.registrationDeadline)} at{' '}
                {formatTime(event.registrationDeadline)}
              </span>
            </div>
          </div>
        )}

        {/* Action Button */}
        <button
          onClick={() => handleRegister(event._id)}
          disabled={
            registering[event._id] || 
            isRegistered || 
            !registrationOpen || 
            isFull ||
            event.status === 'completed' ||
            event.status === 'cancelled'
          }
          className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
            isRegistered
              ? 'bg-green-100 text-green-800 cursor-not-allowed'
              : !registrationOpen || event.status === 'completed' || event.status === 'cancelled'
              ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
              : isFull
              ? 'bg-red-100 text-red-800 cursor-not-allowed'
              : 'bg-primary-600 text-white hover:bg-primary-700'
          }`}
        >
          {registering[event._id] ? (
            <LoadingSpinner size="small" />
          ) : isRegistered ? (
            'Registered'
          ) : event.status === 'completed' ? (
            'Event Ended'
          ) : event.status === 'cancelled' ? (
            'Cancelled'
          ) : isFull ? (
            'Event Full'
          ) : !registrationOpen ? (
            'Registration Closed'
          ) : (
            'Register Now'
          )}
        </button>
      </div>
    );
  };

  if (loading && events.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="xl" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">College Events</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover and participate in exciting academic, cultural, and social events 
            happening across our campus.
          </p>
        </div>

        {/* Filters and Search */}
        <div className="card p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search events..."
                  value={filters.search}
                  onChange={handleSearch}
                  className="input-field pl-10"
                />
              </div>

              {/* Type Filter */}
              <select
                value={filters.type}
                onChange={(e) => handleFilterChange('type', e.target.value)}
                className="input-field"
              >
                {eventTypes.map(type => (
                  <option key={type} value={type === 'All' ? '' : type}>
                    {type === 'All' ? 'All Types' : type.charAt(0).toUpperCase() + type.slice(1)}
                  </option>
                ))}
              </select>

              {/* Status Filter */}
              <select
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className="input-field"
              >
                {statusTypes.map(status => (
                  <option key={status.value} value={status.value}>
                    {status.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Create Event Button (Faculty only) */}
            {isFaculty && (
              <Link
                to="/dashboard?tab=events"
                className="btn-primary flex items-center whitespace-nowrap"
              >
                <Plus size={20} className="mr-2" />
                Create Event
              </Link>
            )}
          </div>
        </div>

        {/* Events Grid */}
        {events.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {events.map((event) => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="flex justify-center items-center space-x-2">
                <button
                  onClick={() => handlePageChange(filters.page - 1)}
                  disabled={filters.page === 1}
                  className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  Previous
                </button>
                
                {[...Array(pagination.totalPages)].map((_, index) => (
                  <button
                    key={index + 1}
                    onClick={() => handlePageChange(index + 1)}
                    className={`px-4 py-2 border rounded-lg ${
                      filters.page === index + 1
                        ? 'bg-primary-600 text-white border-primary-600'
                        : 'border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}

                <button
                  onClick={() => handlePageChange(filters.page + 1)}
                  disabled={filters.page === pagination.totalPages}
                  className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  Next
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <Calendar size={64} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No events found</h3>
            <p className="text-gray-600">Try adjusting your search filters or check back later for new events.</p>
          </div>
        )}

        {/* Event Categories Info */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Event Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {eventTypes.filter(type => type !== 'All').map((type) => (
              <div
                key={type}
                className={`p-4 rounded-lg text-center ${getEventTypeColor(type)}`}
              >
                <Tag size={20} className="mx-auto mb-2" />
                <span className="text-sm font-medium capitalize">{type}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Events;