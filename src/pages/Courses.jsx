import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { courseService } from '../services/courseService';
import { useAuth } from '../contexts/AuthContext';
import LoadingSpinner from '../components/Common/LoadingSpinner';
import { Search, Users, BookOpen, Plus, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({ department: '', semester: '', search: '', page: 1, limit: 9 });
  const [pagination, setPagination] = useState({});
  const { isAuthenticated, isFaculty } = useAuth();
  const navigate = useNavigate();

  const departments = ['All', 'Computer Science', 'Engineering', 'Business', 'Arts', 'Science', 'Mathematics', 'Physics', 'Chemistry'];
  const semesters = ['All', '1', '2', '3', '4', '5', '6', '7', '8'];

  useEffect(() => {
    fetchCourses();
  }, [filters]);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await courseService.getCourses(filters);
      if (response.success) {
        setCourses(response.data.courses || []);
        setPagination(response.data.pagination || {});
      } else {
        setError(response.message || 'Failed to load courses');
        toast.error(response.message || 'Failed to load courses');
      }
    } catch (error) {
      const errorMessage = error.message || 'Failed to load courses';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => setFilters(prev => ({ ...prev, [key]: value, page: 1 }));
  const handleSearch = e => handleFilterChange('search', e.target.value);
  const handlePageChange = newPage => setFilters(prev => ({ ...prev, page: newPage }));
  const handleRetry = () => fetchCourses();

  const CourseCard = ({ course }) => (
    <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between">
      <div className="mb-4">
        <span className="inline-block px-3 py-1 bg-primary-100 text-primary-800 text-sm font-medium rounded-full mb-2">{course.department || 'Unknown'}</span>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 line-clamp-2">{course.title || 'Untitled Course'}</h3>
        <p className="text-gray-500 text-sm">{course.code || 'N/A'}</p>
      </div>

      <p className="text-gray-600 mb-4 line-clamp-3">{course.description || 'No description available.'}</p>

      <div className="flex justify-between items-center mb-4 text-gray-500 text-sm">
        <div className="flex items-center">
          <Users size={16} className="mr-1" />
          <span>{(course.enrolledStudents?.length || 0)}/{course.capacity || 0}</span>
        </div>
        <div className="flex items-center">
          <BookOpen size={16} className="mr-1" />
          <span>Sem {course.semester || 'N/A'}</span>
        </div>
      </div>

      <div className="flex items-center justify-between mt-auto">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
            <span className="text-primary-600 text-sm font-semibold">{course.faculty?.name?.charAt(0) || 'F'}</span>
          </div>
          <span className="ml-2 text-sm text-gray-600">{course.faculty?.name || 'Faculty'}</span>
        </div>
        <Link to={`/courses/${course._id}`} className="btn-primary py-2 px-4 text-sm whitespace-nowrap">View Details</Link>
      </div>
    </div>
  );

  if (error && courses.length === 0) return (
    <div className="min-h-screen flex flex-col justify-center items-center px-4 text-center">
      <AlertCircle size={64} className="text-red-500 mb-4" />
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Unable to Load Courses</h2>
      <p className="text-gray-600 mb-6">{error}</p>
      <button onClick={handleRetry} className="btn-primary">Try Again</button>
    </div>
  );

  if (loading && courses.length === 0) return (
    <div className="min-h-screen flex items-center justify-center">
      <LoadingSpinner size="xl" />
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Our Courses</h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">Explore our comprehensive programs designed for career success.</p>
        </div>

        {/* Filters */}
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow mb-8 flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search courses..."
                value={filters.search}
                onChange={handleSearch}
                className="input-field pl-10 w-full"
              />
            </div>

            <select
              value={filters.department}
              onChange={e => handleFilterChange('department', e.target.value)}
              className="input-field w-full sm:w-auto"
            >
              {departments.map(dept => <option key={dept} value={dept === 'All' ? '' : dept}>{dept}</option>)}
            </select>

            <select
              value={filters.semester}
              onChange={e => handleFilterChange('semester', e.target.value)}
              className="input-field w-full sm:w-auto"
            >
              {semesters.map(sem => <option key={sem} value={sem === 'All' ? '' : sem}>{sem === 'All' ? 'All Semesters' : `Semester ${sem}`}</option>)}
            </select>
          </div>

          {isFaculty && (
            <Link to="/dashboard?tab=courses" className="btn-primary flex items-center justify-center whitespace-nowrap mt-2 lg:mt-0">
              <Plus size={20} className="mr-2" /> Create Course
            </Link>
          )}
        </div>

        {/* Courses Grid */}
        {courses.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {courses.map(course => <CourseCard key={course._id} course={course} />)}
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="flex flex-wrap justify-center items-center gap-2">
                <button
                  onClick={() => handlePageChange(filters.page - 1)}
                  disabled={filters.page === 1}
                  className="px-4 py-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  Previous
                </button>

                {[...Array(pagination.totalPages)].map((_, i) => (
                  <button
                    key={i + 1}
                    onClick={() => handlePageChange(i + 1)}
                    className={`px-4 py-2 border rounded-lg ${filters.page === i + 1 ? 'bg-primary-600 text-white border-primary-600' : 'border-gray-300 hover:bg-gray-50'}`}
                  >
                    {i + 1}
                  </button>
                ))}

                <button
                  onClick={() => handlePageChange(filters.page + 1)}
                  disabled={filters.page === pagination.totalPages}
                  className="px-4 py-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  Next
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <BookOpen size={64} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No courses found</h3>
            <p className="text-gray-600">Try adjusting your search filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Courses;
