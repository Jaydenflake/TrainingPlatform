import React from 'react';
import { useAuth } from '../context/AuthContext';
import { AcademicCapIcon, ClipboardDocumentListIcon, UserIcon, ClockIcon } from '../components/icons';

const DashboardPage: React.FC = () => {
  const { user } = useAuth();

  const stats = [
    {
      name: 'Enrolled Courses',
      value: '4',
      icon: AcademicCapIcon,
      color: 'bg-blue-500',
    },
    {
      name: 'Pending Assignments',
      value: '7',
      icon: ClipboardDocumentListIcon,
      color: 'bg-yellow-500',
    },
    {
      name: 'Completed Courses',
      value: '2',
      icon: UserIcon,
      color: 'bg-green-500',
    },
    {
      name: 'Hours Studied',
      value: '42',
      icon: ClockIcon,
      color: 'bg-purple-500',
    },
  ];

  const recentCourses = [
    {
      id: '1',
      title: 'Introduction to Manufacturing Processes',
      progress: 75,
      instructor: 'Dr. Sarah Johnson',
      nextLesson: 'CNC Machining Basics',
    },
    {
      id: '2',
      title: 'Quality Control Systems',
      progress: 45,
      instructor: 'Prof. Michael Chen',
      nextLesson: 'Statistical Process Control',
    },
    {
      id: '3',
      title: 'Lean Manufacturing Principles',
      progress: 90,
      instructor: 'Dr. Emily Rodriguez',
      nextLesson: 'Waste Reduction Strategies',
    },
  ];

  const upcomingAssignments = [
    {
      id: '1',
      title: 'Manufacturing Process Analysis',
      course: 'Introduction to Manufacturing Processes',
      dueDate: '2024-03-25',
      type: 'Project',
    },
    {
      id: '2',
      title: 'Quality Control Quiz',
      course: 'Quality Control Systems',
      dueDate: '2024-03-22',
      type: 'Quiz',
    },
    {
      id: '3',
      title: 'Lean Principles Essay',
      course: 'Lean Manufacturing Principles',
      dueDate: '2024-03-28',
      type: 'Essay',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-secondary-900">
          Welcome back, {user?.firstName}!
        </h1>
        <p className="text-secondary-600">
          Here's what's happening in your manufacturing training journey.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="card">
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-secondary-600">{stat.name}</p>
                <p className="text-2xl font-semibold text-secondary-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Courses */}
        <div className="card">
          <h2 className="text-lg font-semibold text-secondary-900 mb-4">
            Recent Courses
          </h2>
          <div className="space-y-4">
            {recentCourses.map((course) => (
              <div key={course.id} className="border rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-medium text-secondary-900">{course.title}</h3>
                  <span className="text-sm text-secondary-500">{course.progress}%</span>
                </div>
                <div className="w-full bg-secondary-200 rounded-full h-2 mb-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full"
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>
                <p className="text-sm text-secondary-600">Instructor: {course.instructor}</p>
                <p className="text-sm text-primary-600">Next: {course.nextLesson}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Assignments */}
        <div className="card">
          <h2 className="text-lg font-semibold text-secondary-900 mb-4">
            Upcoming Assignments
          </h2>
          <div className="space-y-4">
            {upcomingAssignments.map((assignment) => (
              <div key={assignment.id} className="border rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-medium text-secondary-900">{assignment.title}</h3>
                  <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded">
                    {assignment.type}
                  </span>
                </div>
                <p className="text-sm text-secondary-600 mb-1">{assignment.course}</p>
                <p className="text-sm text-red-600">Due: {assignment.dueDate}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-lg font-semibold text-secondary-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="btn-primary">Browse Courses</button>
          <button className="btn-secondary">View Assignments</button>
          <button className="btn-outline">Check Progress</button>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;