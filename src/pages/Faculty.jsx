import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { facultyService } from '../services/facultyService';
import LoadingSpinner from '../components/Common/LoadingSpinner';
import { 
  Search, 
  Filter, 
  Mail, 
  Phone, 
  MapPin, 
  GraduationCap,
  BookOpen,
  Award,
  Calendar,
  ExternalLink,
  User
} from 'lucide-react';
import toast from 'react-hot-toast';

const Faculty = () => {
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    department: '',
    search: '',
    page: 1,
    limit: 12
  });
  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const departments = [
    'All', 'Computer Science', 'Engineering', 'Business', 
    'Arts', 'Science', 'Mathematics', 'Physics', 'Chemistry'
  ];

  const designations = [
    'Professor',
    'Associate Professor', 
    'Assistant Professor',
    'Lecturer',
    'Visiting Faculty'
  ];

  useEffect(() => {
    fetchFaculty();
  }, [filters]);

  const fetchFaculty = async () => {
    try {
      setLoading(true);
      const response = await facultyService.getFaculty();
      if (response.success) {
        setFaculty(response.data);
      }
    } catch (error) {
      console.error('Error fetching faculty:', error);
      toast.error('Failed to load faculty information');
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

  const filteredFaculty = faculty.filter(member => {
    const matchesDepartment = filters.department === '' || 
      member.department === filters.department;
    const matchesSearch = filters.search === '' || 
      member.user?.name?.toLowerCase().includes(filters.search.toLowerCase()) ||
      member.designation?.toLowerCase().includes(filters.search.toLowerCase()) ||
      member.department?.toLowerCase().includes(filters.search.toLowerCase()) ||
      member.specialization?.some(spec => 
        spec.toLowerCase().includes(filters.search.toLowerCase())
      );
    
    return matchesDepartment && matchesSearch;
  });

  const viewFacultyDetails = (facultyMember) => {
    setSelectedFaculty(facultyMember);
    setShowModal(true);
  };

  const getDesignationColor = (designation) => {
    const colors = {
      'Professor': 'bg-purple-100 text-purple-800',
      'Associate Professor': 'bg-blue-100 text-blue-800',
      'Assistant Professor': 'bg-green-100 text-green-800',
      'Lecturer': 'bg-orange-100 text-orange-800',
      'Visiting Faculty': 'bg-red-100 text-red-800'
    };
    return colors[designation] || 'bg-gray-100 text-gray-800';
  };

  const FacultyCard = ({ facultyMember }) => (
    <div className="card p-6 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      {/* Faculty Image/Avatar */}
      <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full mx-auto mb-4 flex items-center justify-center">
        {facultyMember.user?.profile?.avatar ? (
          <img 
            src={facultyMember.user.profile.avatar} 
            alt={facultyMember.user.name}
            className="w-24 h-24 rounded-full object-cover"
          />
        ) : (
          <User className="h-12 w-12 text-white" />
        )}
      </div>

      {/* Basic Info */}
      <h3 className="text-xl font-semibold text-gray-900 mb-2">
        {facultyMember.user?.name}
      </h3>
      
      <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-3 ${getDesignationColor(facultyMember.designation)}`}>
        {facultyMember.designation}
      </div>

      <p className="text-primary-600 font-medium mb-3">
        {facultyMember.department}
      </p>

      {/* Specialization */}
      {facultyMember.specialization && facultyMember.specialization.length > 0 && (
        <div className="mb-4">
          <div className="flex flex-wrap justify-center gap-1">
            {facultyMember.specialization.slice(0, 3).map((spec, index) => (
              <span 
                key={index}
                className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
              >
                {spec}
              </span>
            ))}
            {facultyMember.specialization.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                +{facultyMember.specialization.length - 3} more
              </span>
            )}
          </div>
        </div>
      )}

      {/* Experience */}
      {facultyMember.experience && (
        <div className="text-sm text-gray-600 mb-4">
          <Award className="inline w-4 h-4 mr-1" />
          {facultyMember.experience.years}+ years experience
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex space-x-2">
        <button
          onClick={() => viewFacultyDetails(facultyMember)}
          className="flex-1 btn-primary py-2 text-sm"
        >
          View Profile
        </button>
        <a
          href={`mailto:${facultyMember.user?.email}`}
          className="p-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
          title="Send Email"
        >
          <Mail size={16} />
        </a>
      </div>
    </div>
  );

  const FacultyModal = () => {
    if (!selectedFaculty) return null;

    const facultyMember = selectedFaculty;

    return (
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
          <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={() => setShowModal(false)}></div>

          <div className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 w-full max-w-4xl">
            <div className="bg-white px-6 pb-6 pt-6 sm:p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
                    {facultyMember.user?.profile?.avatar ? (
                      <img 
                        src={facultyMember.user.profile.avatar} 
                        alt={facultyMember.user.name}
                        className="w-20 h-20 rounded-full object-cover"
                      />
                    ) : (
                      <User className="h-10 w-10 text-white" />
                    )}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {facultyMember.user?.name}
                    </h2>
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDesignationColor(facultyMember.designation)}`}>
                        {facultyMember.designation}
                      </span>
                      <span className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm font-medium">
                        {facultyMember.department}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <span className="text-2xl">×</span>
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Contact Information */}
                  <div className="card p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <Mail className="text-primary-600 mr-3 flex-shrink-0" size={20} />
                        <a 
                          href={`mailto:${facultyMember.user?.email}`}
                          className="text-primary-600 hover:text-primary-700"
                        >
                          {facultyMember.user?.email}
                        </a>
                      </div>
                      {facultyMember.officeLocation && (
                        <div className="flex items-center">
                          <MapPin className="text-primary-600 mr-3 flex-shrink-0" size={20} />
                          <span className="text-gray-600">{facultyMember.officeLocation}</span>
                        </div>
                      )}
                      {facultyMember.phoneExtension && (
                        <div className="flex items-center">
                          <Phone className="text-primary-600 mr-3 flex-shrink-0" size={20} />
                          <span className="text-gray-600">Ext: {facultyMember.phoneExtension}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Qualifications */}
                  {facultyMember.qualifications && facultyMember.qualifications.length > 0 && (
                    <div className="card p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Qualifications</h3>
                      <div className="space-y-3">
                        {facultyMember.qualifications.map((qual, index) => (
                          <div key={index} className="flex justify-between items-start">
                            <div>
                              <div className="font-medium text-gray-900">{qual.degree}</div>
                              <div className="text-sm text-gray-600">{qual.institution}</div>
                            </div>
                            {qual.year && (
                              <div className="text-sm text-gray-500">{qual.year}</div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Specialization */}
                  {facultyMember.specialization && facultyMember.specialization.length > 0 && (
                    <div className="card p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Areas of Specialization</h3>
                      <div className="flex flex-wrap gap-2">
                        {facultyMember.specialization.map((spec, index) => (
                          <span 
                            key={index}
                            className="px-3 py-2 bg-primary-100 text-primary-800 rounded-lg text-sm font-medium"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Research Interests */}
                  {facultyMember.researchInterests && facultyMember.researchInterests.length > 0 && (
                    <div className="card p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Research Interests</h3>
                      <div className="flex flex-wrap gap-2">
                        {facultyMember.researchInterests.map((interest, index) => (
                          <span 
                            key={index}
                            className="px-3 py-2 bg-green-100 text-green-800 rounded-lg text-sm font-medium"
                          >
                            {interest}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  {/* Experience */}
                  {facultyMember.experience && (
                    <div className="card p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Experience</h3>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-primary-600 mb-2">
                          {facultyMember.experience.years}+
                        </div>
                        <div className="text-gray-600">Years of Experience</div>
                      </div>
                      {facultyMember.experience.description && (
                        <p className="text-sm text-gray-600 mt-3">
                          {facultyMember.experience.description}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Office Hours */}
                  {facultyMember.officeHours && facultyMember.officeHours.length > 0 && (
                    <div className="card p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Office Hours</h3>
                      <div className="space-y-2">
                        {facultyMember.officeHours.map((hours, index) => (
                          <div key={index} className="flex justify-between text-sm">
                            <span className="font-medium text-gray-900">{hours.day}</span>
                            <span className="text-gray-600">
                              {hours.startTime} - {hours.endTime}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Publications Count */}
                  {facultyMember.publications && facultyMember.publications.length > 0 && (
                    <div className="card p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Publications</h3>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-purple-600 mb-2">
                          {facultyMember.publications.length}
                        </div>
                        <div className="text-gray-600">Research Publications</div>
                      </div>
                      {facultyMember.publications.slice(0, 2).map((pub, index) => (
                        <div key={index} className="mt-3 p-2 bg-gray-50 rounded text-sm">
                          <div className="font-medium text-gray-900 line-clamp-2">
                            {pub.title}
                          </div>
                          <div className="text-gray-600 text-xs mt-1">
                            {pub.journal} ({pub.year})
                          </div>
                        </div>
                      ))}
                      {facultyMember.publications.length > 2 && (
                        <button className="w-full mt-3 text-sm text-primary-600 hover:text-primary-700">
                          View all {facultyMember.publications.length} publications
                        </button>
                      )}
                    </div>
                  )}

                  {/* Social Links */}
                  {facultyMember.socialLinks && (
                    <div className="card p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Connect</h3>
                      <div className="space-y-2">
                        {facultyMember.socialLinks.website && (
                          <a 
                            href={facultyMember.socialLinks.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center text-primary-600 hover:text-primary-700"
                          >
                            <ExternalLink size={16} className="mr-2" />
                            Personal Website
                          </a>
                        )}
                        {facultyMember.socialLinks.linkedin && (
                          <a 
                            href={facultyMember.socialLinks.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center text-primary-600 hover:text-primary-700"
                          >
                            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                            </svg>
                            LinkedIn
                          </a>
                        )}
                        {facultyMember.socialLinks.googleScholar && (
                          <a 
                            href={facultyMember.socialLinks.googleScholar}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center text-primary-600 hover:text-primary-700"
                          >
                            <GraduationCap size={16} className="mr-2" />
                            Google Scholar
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (loading && faculty.length === 0) {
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Faculty</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet our distinguished faculty members who are dedicated to excellence in teaching, 
            research, and student mentorship.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="card p-6 text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">{faculty.length}</div>
            <div className="text-gray-600">Faculty Members</div>
          </div>
          <div className="card p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {faculty.filter(f => f.designation === 'Professor').length}
            </div>
            <div className="text-gray-600">Professors</div>
          </div>
          <div className="card p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {new Set(faculty.map(f => f.department)).size}
            </div>
            <div className="text-gray-600">Departments</div>
          </div>
          <div className="card p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {faculty.reduce((total, f) => total + (f.publications?.length || 0), 0)}
            </div>
            <div className="text-gray-600">Publications</div>
          </div>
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
                  placeholder="Search faculty by name, specialization, or department..."
                  value={filters.search}
                  onChange={handleSearch}
                  className="input-field pl-10"
                />
              </div>

              {/* Department Filter */}
              <select
                value={filters.department}
                onChange={(e) => handleFilterChange('department', e.target.value)}
                className="input-field"
              >
                {departments.map(dept => (
                  <option key={dept} value={dept === 'All' ? '' : dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Faculty Grid */}
        {filteredFaculty.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
            {filteredFaculty.map((facultyMember) => (
              <FacultyCard key={facultyMember._id} facultyMember={facultyMember} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <User size={64} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No faculty members found</h3>
            <p className="text-gray-600">Try adjusting your search filters</p>
          </div>
        )}

        {/* Departments Overview */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Departments</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.filter(dept => dept !== 'All').map((department) => {
              const departmentFaculty = faculty.filter(f => f.department === department);
              const professors = departmentFaculty.filter(f => f.designation === 'Professor').length;
              
              return (
                <div key={department} className="card p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
                      <GraduationCap className="h-6 w-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{department}</h3>
                      <p className="text-gray-600">{departmentFaculty.length} faculty members</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Professors:</span>
                      <span className="font-semibold">{professors}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Faculty:</span>
                      <span className="font-semibold">{departmentFaculty.length}</span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => handleFilterChange('department', department)}
                    className="w-full mt-4 btn-secondary text-sm py-2"
                  >
                    View Department
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Faculty Detail Modal */}
      {showModal && <FacultyModal />}
    </div>
  );
};

export default Faculty;