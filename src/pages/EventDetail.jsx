import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { eventService } from '../services/eventService';
import { useAuth } from '../contexts/AuthContext';
import LoadingSpinner from '../components/Common/LoadingSpinner';
import { 
  Calendar, 
  MapPin, 
  Users, 
  Clock, 
  ArrowLeft,
  User,
  Tag,
  Mail,
  Phone,
  Share2,
  Bookmark
} from 'lucide-react';
import toast from 'react-hot-toast';

const EventDetail = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState(false);
  const { isAuthenticated, user } = useAuth();

  useEffect(() => {
    fetchEvent();
  }, [id]);

  const fetchEvent = async () => {
    try {
      setLoading(true);
      const response = await eventService.getEvent(id);
      if (response) {
        setEvent(response);
      }
    } catch (error) {
      console.error('Error fetching event:', error);
      toast.error('Failed to load event details');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to register for events');
      return;
    }

    try {
      setRegistering(true);
      const response = await eventService.registerForEvent(id);
      if (response) {
        toast.success('Successfully registered for event!');
        fetchEvent(); // Refresh event data
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setRegistering(false);
    }
  };

  const isRegistered = event?.participants?.some(
    participant => participant.user?._id === user?._id
  );

  const isRegistrationOpen = () => {
    if (event?.registrationDeadline) {
      return new Date() <= new Date(event.registrationDeadline);
    }
    return event?.status === 'upcoming' || event?.status === 'ongoing';
  };

  const isFull = event?.participants?.length >= event?.maxParticipants;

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

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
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

  const shareEvent = () => {
    if (navigator.share) {
      navigator.share({
        title: event.title,
        text: event.description,
        url: window.location.href,
      })
      .catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Event link copied to clipboard!');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="xl" />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Event not found</h2>
          <Link to="/events" className="btn-primary">
            Back to Events
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link 
          to="/events" 
          className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Events
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Event Header */}
            <div className="card p-6 mb-6">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getEventTypeColor(event.type)}`}>
                  {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(event.status)}`}>
                  {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                </span>
                {event.tags?.map((tag, index) => (
                  <span 
                    key={index}
                    className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-4">{event.title}</h1>
              <p className="text-gray-600 text-lg leading-relaxed">{event.description}</p>
            </div>

            {/* Event Details */}
            <div className="card p-6 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Event Details</h2>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <Calendar className="text-primary-600 mr-3 mt-1 flex-shrink-0" size={20} />
                  <div>
                    <div className="font-semibold text-gray-900">Date & Time</div>
                    <div className="text-gray-600">
                      {formatDate(event.date)} at {formatTime(event.date)}
                      {event.endDate && (
                        <> to {formatDate(event.endDate)} at {formatTime(event.endDate)}</>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <MapPin className="text-primary-600 mr-3 mt-1 flex-shrink-0" size={20} />
                  <div>
                    <div className="font-semibold text-gray-900">Venue</div>
                    <div className="text-gray-600">{event.venue}</div>
                  </div>
                </div>

                <div className="flex items-start">
                  <Users className="text-primary-600 mr-3 mt-1 flex-shrink-0" size={20} />
                  <div>
                    <div className="font-semibold text-gray-900">Participants</div>
                    <div className="text-gray-600">
                      {event.participants?.length || 0} out of {event.maxParticipants} registered
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                        <div
                          className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                          style={{
                            width: `${((event.participants?.length || 0) / event.maxParticipants) * 100}%`
                          }}
                        ></div>
                      </div>
                      <div className="text-sm text-gray-500 mt-1">
                        {Math.round(((event.participants?.length || 0) / event.maxParticipants) * 100)}% full
                      </div>
                    </div>
                  </div>
                </div>

                {event.registrationDeadline && (
                  <div className="flex items-start">
                    <Clock className="text-primary-600 mr-3 mt-1 flex-shrink-0" size={20} />
                    <div>
                      <div className="font-semibold text-gray-900">Registration Deadline</div>
                      <div className="text-gray-600">
                        {formatDate(event.registrationDeadline)} at {formatTime(event.registrationDeadline)}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Requirements */}
            {event.requirements && event.requirements.length > 0 && (
              <div className="card p-6 mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Requirements</h2>
                <ul className="space-y-2">
                  {event.requirements.map((requirement, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-600">{requirement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Contact Information */}
            {event.contactInfo && (
              <div className="card p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
                <div className="space-y-3">
                  {event.contactInfo.name && (
                    <div className="flex items-center">
                      <User className="text-primary-600 mr-3" size={20} />
                      <span className="text-gray-600">{event.contactInfo.name}</span>
                    </div>
                  )}
                  {event.contactInfo.email && (
                    <div className="flex items-center">
                      <Mail className="text-primary-600 mr-3" size={20} />
                      <a 
                        href={`mailto:${event.contactInfo.email}`}
                        className="text-primary-600 hover:text-primary-700"
                      >
                        {event.contactInfo.email}
                      </a>
                    </div>
                  )}
                  {event.contactInfo.phone && (
                    <div className="flex items-center">
                      <Phone className="text-primary-600 mr-3" size={20} />
                      <a 
                        href={`tel:${event.contactInfo.phone}`}
                        className="text-primary-600 hover:text-primary-700"
                      >
                        {event.contactInfo.phone}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Registration Card */}
            <div className="card p-6 sticky top-6">
              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-primary-600 mb-2">
                  {event.participants?.length || 0}
                </div>
                <div className="text-gray-600">Registered Participants</div>
              </div>

              <button
                onClick={handleRegister}
                disabled={
                  registering || 
                  isRegistered || 
                  !isRegistrationOpen() || 
                  isFull ||
                  event.status === 'completed' ||
                  event.status === 'cancelled'
                }
                className={`w-full py-3 px-4 rounded-lg font-semibold mb-4 transition-colors ${
                  isRegistered
                    ? 'bg-green-100 text-green-800 cursor-not-allowed'
                    : !isRegistrationOpen() || event.status === 'completed' || event.status === 'cancelled'
                    ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                    : isFull
                    ? 'bg-red-100 text-red-800 cursor-not-allowed'
                    : 'bg-primary-600 text-white hover:bg-primary-700'
                }`}
              >
                {registering ? (
                  <LoadingSpinner size="small" />
                ) : isRegistered ? (
                  'Already Registered'
                ) : event.status === 'completed' ? (
                  'Event Ended'
                ) : event.status === 'cancelled' ? (
                  'Event Cancelled'
                ) : isFull ? (
                  'Event Full'
                ) : !isRegistrationOpen() ? (
                  'Registration Closed'
                ) : (
                  'Register for Event'
                )}
              </button>

              <div className="flex space-x-2">
                <button
                  onClick={shareEvent}
                  className="flex-1 flex items-center justify-center py-2 px-4 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <Share2 size={16} className="mr-2" />
                  Share
                </button>
                <button className="flex-1 flex items-center justify-center py-2 px-4 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                  <Bookmark size={16} className="mr-2" />
                  Save
                </button>
              </div>

              {/* Registration Info */}
              <div className="mt-6 space-y-3 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Capacity:</span>
                  <span className="font-semibold">{event.maxParticipants}</span>
                </div>
                <div className="flex justify-between">
                  <span>Available:</span>
                  <span className="font-semibold">
                    {event.maxParticipants - (event.participants?.length || 0)}
                  </span>
                </div>
                {event.registrationDeadline && (
                  <div className="pt-3 border-t">
                    <div className="text-center">
                      <Clock size={16} className="inline mr-1" />
                      <span>Registration closes {formatDate(event.registrationDeadline)}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Organizer Info */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Organizer</h3>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                  <User className="text-primary-600" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{event.organizer}</h4>
                  <p className="text-primary-600 text-sm">Event Organizer</p>
                </div>
              </div>
            </div>

            {/* Event Type Info */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Event Type</h3>
              <div className={`inline-flex items-center px-3 py-2 rounded-lg ${getEventTypeColor(event.type)}`}>
                <Tag size={16} className="mr-2" />
                <span className="font-medium capitalize">{event.type}</span>
              </div>
              <p className="text-sm text-gray-600 mt-3">
                {event.type === 'academic' && 'Educational events focused on learning and knowledge sharing'}
                {event.type === 'cultural' && 'Cultural celebrations and artistic performances'}
                {event.type === 'sports' && 'Athletic competitions and physical activities'}
                {event.type === 'workshop' && 'Hands-on learning sessions with practical skills'}
                {event.type === 'seminar' && 'Expert-led discussions on specific topics'}
                {event.type === 'conference' && 'Large-scale professional gatherings'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;