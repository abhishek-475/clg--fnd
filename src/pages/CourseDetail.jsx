import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { courseService } from '../services/courseService';
import { useAuth } from '../contexts/AuthContext';
import LoadingSpinner from '../components/Common/LoadingSpinner';
import { 
  Calendar, 
  Users, 
  BookOpen, 
  Clock, 
  MapPin, 
  Download,
  User,
  ArrowLeft,
  AlertCircle
} from 'lucide-react';
import toast from 'react-hot-toast';

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [enrolling, setEnrolling] = useState(false);
  const { isAuthenticated, isStudent, user } = useAuth();

  useEffect(() => {
    if (id) {
      fetchCourse();
    } else {
      setError('Invalid course ID');
      setLoading(false);
    }
  }, [id]);

  const fetchCourse = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await courseService.getCourse(id);
      
      if (response.success) {
        setCourse(response.data.course);
      } else {
        setError(response.message || 'Failed to load course');
        toast.error(response.message || 'Failed to load course');
      }
    } catch (error) {
      console.error('Error fetching course:', error);
      const errorMessage = error.message || 'Failed to load course details';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to enroll in courses');
      navigate('/login');
      return;
    }

    if (!isStudent) {
      toast.error('Only students can enroll in courses');
      return;
    }

    try {
      setEnrolling(true);
      const response = await courseService.enrollInCourse(id);
      if (response.success) {
        toast.success('Successfully enrolled in course!');
        fetchCourse(); // Refresh course data
      }
    } catch (error) {
      toast.error(error.message || 'Enrollment failed');
    } finally {
      setEnrolling(false);
    }
  };

  const isEnrolled = course?.enrolledStudents?.some(
    student => student._id === user?._id
  );

  const handleRetry = () => {
    fetchCourse();
  };

  // Error State
  if (error && !loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link 
            to="/courses" 
            className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Courses
          </Link>
          
          <div className="text-center py-12">
            <AlertCircle size={64} className="mx-auto text-red-500 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Unable to Load Course</h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <div className="space-x-4">
              <button
                onClick={handleRetry}
                className="btn-primary"
              >
                Try Again
              </button>
              <Link
                to="/courses"
                className="btn-secondary"
              >
                Back to Courses
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="xl" />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link 
            to="/courses" 
            className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Courses
          </Link>
          
          <div className="text-center py-12">
            <AlertCircle size={64} className="mx-auto text-yellow-500 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Course not found</h2>
            <p className="text-gray-600 mb-6">The course you're looking for doesn't exist or has been removed.</p>
            <Link to="/courses" className="btn-primary">
              Browse All Courses
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link 
          to="/courses" 
          className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Courses
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Course Header */}
            <div className="card p-6 mb-6">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium">
                  {course.department}
                </span>
                <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                  Semester {course.semester}
                </span>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  {course.credits} Credits
                </span>
                {!course.isActive && (
                  <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                    Inactive
                  </span>
                )}
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-4">{course.title}</h1>
              <p className="text-gray-600 text-lg mb-6">{course.description}</p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="flex items-center">
                  <Users className="text-primary-600 mr-2" size={20} />
                  <div>
                    <div className="text-sm text-gray-500">Enrolled</div>
                    <div className="font-semibold">
                      {course.enrolledStudents?.length || 0}/{course.capacity}
                    </div>
                  </div>
                </div>
                <div className="flex items-center">
                  <BookOpen className="text-primary-600 mr-2" size={20} />
                  <div>
                    <div className="text-sm text-gray-500">Credits</div>
                    <div className="font-semibold">{course.credits}</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <Calendar className="text-primary-600 mr-2" size={20} />
                  <div>
                    <div className="text-sm text-gray-500">Semester</div>
                    <div className="font-semibold">{course.semester}</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <Clock className="text-primary-600 mr-2" size={20} />
                  <div>
                    <div className="text-sm text-gray-500">Code</div>
                    <div className="font-semibold font-mono">{course.code}</div>
                  </div>
                </div>
              </div>

              {/* Enrollment Button */}
              {isStudent && course.isActive && (
                <button
                  onClick={handleEnroll}
                  disabled={enrolling || isEnrolled || course.enrolledStudents?.length >= course.capacity}
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                    isEnrolled
                      ? 'bg-green-100 text-green-800 cursor-not-allowed'
                      : course.enrolledStudents?.length >= course.capacity
                      ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                      : 'bg-primary-600 text-white hover:bg-primary-700'
                  }`}
                >
                  {enrolling ? (
                    <LoadingSpinner size="small" />
                  ) : isEnrolled ? (
                    'Already Enrolled'
                  ) : course.enrolledStudents?.length >= course.capacity ? (
                    'Course Full'
                  ) : (
                    'Enroll in Course'
                  )}
                </button>
              )}
            </div>

            {/* Rest of the component remains the same */}
            {/* ... */}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Faculty Info */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Instructor</h3>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                  <User className="text-primary-600" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{course.faculty?.name || 'Unknown Faculty'}</h4>
                  <p className="text-primary-600 text-sm">{course.faculty?.email || 'No email'}</p>
                </div>
              </div>
            </div>

            {/* Resources */}
            {course.resources && course.resources.length > 0 && (
              <div className="card p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Course Resources</h3>
                <div className="space-y-3">
                  {course.resources.map((resource, index) => (
                    <a
                      key={index}
                      href={resource.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-primary-300 transition-colors"
                    >
                      <div className="flex items-center">
                        <BookOpen className="text-primary-600 mr-3" size={20} />
                        <div>
                          <div className="font-medium text-gray-900">{resource.title}</div>
                          {resource.description && (
                            <div className="text-sm text-gray-600">{resource.description}</div>
                          )}
                        </div>
                      </div>
                      <Download size={16} className="text-gray-400" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Enrollment Stats */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Enrollment Status</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Available Seats</span>
                  <span className="font-semibold">
                    {course.capacity - (course.enrolledStudents?.length || 0)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Capacity</span>
                  <span className="font-semibold">{course.capacity}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${((course.enrolledStudents?.length || 0) / course.capacity) * 100}%`
                    }}
                  ></div>
                </div>
                <div className="text-center text-sm text-gray-600">
                  {Math.round(((course.enrolledStudents?.length || 0) / course.capacity) * 100)}% Full
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
