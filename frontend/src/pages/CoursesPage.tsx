import React from 'react';
import { AcademicCapIcon, UserIcon, ClockIcon } from '../components/icons';

const CoursesPage: React.FC = () => {
  const courses = [
    {
      id: '1',
      title: 'Introduction to Manufacturing Processes',
      description: 'Learn the fundamental manufacturing processes including machining, forming, and joining.',
      instructor: 'Dr. Sarah Johnson',
      duration: '8 weeks',
      enrolled: 156,
      progress: 75,
      startDate: '2024-02-15',
      endDate: '2024-04-12',
      modules: 12,
    },
    {
      id: '2',
      title: 'Quality Control Systems',
      description: 'Comprehensive coverage of quality control methods and statistical process control.',
      instructor: 'Prof. Michael Chen',
      duration: '10 weeks',
      enrolled: 89,
      progress: 45,
      startDate: '2024-02-20',
      endDate: '2024-04-30',
      modules: 15,
    },
    {
      id: '3',
      title: 'Lean Manufacturing Principles',
      description: 'Master the principles of lean manufacturing and waste reduction techniques.',
      instructor: 'Dr. Emily Rodriguez',
      duration: '6 weeks',
      enrolled: 134,
      progress: 90,
      startDate: '2024-03-01',
      endDate: '2024-04-15',
      modules: 10,
    },
    {
      id: '4',
      title: 'CAD/CAM Systems',
      description: 'Computer-aided design and manufacturing systems for modern production.',
      instructor: 'Prof. David Kim',
      duration: '12 weeks',
      enrolled: 67,
      progress: 0,
      startDate: '2024-04-01',
      endDate: '2024-06-24',
      modules: 18,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">My Courses</h1>
          <p className="text-secondary-600">Manage your enrolled courses and track progress</p>
        </div>
        <button className="btn-primary">Browse All Courses</button>
      </div>

      {/* Course Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <AcademicCapIcon className="w-8 h-8 text-primary-600" />
            <div className="ml-4">
              <p className="text-2xl font-bold text-secondary-900">4</p>
              <p className="text-sm text-secondary-600">Enrolled Courses</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center">
            <ClockIcon className="w-8 h-8 text-green-600" />
            <div className="ml-4">
              <p className="text-2xl font-bold text-secondary-900">2</p>
              <p className="text-sm text-secondary-600">Completed</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center">
            <UserIcon className="w-8 h-8 text-yellow-600" />
            <div className="ml-4">
              <p className="text-2xl font-bold text-secondary-900">1</p>
              <p className="text-sm text-secondary-600">In Progress</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-blue-600 font-bold">%</span>
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-secondary-900">78%</p>
              <p className="text-sm text-secondary-600">Avg Progress</p>
            </div>
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course) => (
          <div key={course.id} className="card hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold text-secondary-900">{course.title}</h3>
              {course.progress > 0 && (
                <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded">
                  In Progress
                </span>
              )}
            </div>

            <p className="text-secondary-600 mb-4">{course.description}</p>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex justify-between text-sm text-secondary-600 mb-1">
                <span>Progress</span>
                <span>{course.progress}%</span>
              </div>
              <div className="w-full bg-secondary-200 rounded-full h-2">
                <div
                  className="bg-primary-600 h-2 rounded-full"
                  style={{ width: `${course.progress}%` }}
                ></div>
              </div>
            </div>

            {/* Course Info */}
            <div className="grid grid-cols-2 gap-4 text-sm text-secondary-600 mb-4">
              <div>
                <p><span className="font-medium">Instructor:</span> {course.instructor}</p>
                <p><span className="font-medium">Duration:</span> {course.duration}</p>
              </div>
              <div>
                <p><span className="font-medium">Modules:</span> {course.modules}</p>
                <p><span className="font-medium">Enrolled:</span> {course.enrolled} students</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <button className="btn-primary flex-1">
                {course.progress > 0 ? 'Continue Course' : 'Start Course'}
              </button>
              <button className="btn-outline">View Details</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CoursesPage;