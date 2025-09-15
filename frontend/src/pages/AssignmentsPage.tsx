import React, { useState } from 'react';
import { ClipboardDocumentListIcon, ClockIcon } from '../components/icons';

const AssignmentsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'pending' | 'submitted' | 'graded'>('pending');

  const assignments = [
    {
      id: '1',
      title: 'Manufacturing Process Analysis',
      course: 'Introduction to Manufacturing Processes',
      type: 'Project',
      dueDate: '2024-03-25',
      status: 'pending',
      maxPoints: 100,
      description: 'Analyze a specific manufacturing process and identify optimization opportunities.',
    },
    {
      id: '2',
      title: 'Quality Control Quiz',
      course: 'Quality Control Systems',
      type: 'Quiz',
      dueDate: '2024-03-22',
      status: 'pending',
      maxPoints: 50,
      description: 'Test your understanding of statistical process control methods.',
    },
    {
      id: '3',
      title: 'Lean Principles Essay',
      course: 'Lean Manufacturing Principles',
      type: 'Essay',
      dueDate: '2024-03-28',
      status: 'submitted',
      maxPoints: 75,
      submittedDate: '2024-03-26',
      description: 'Write a comprehensive essay on implementing lean principles in manufacturing.',
    },
    {
      id: '4',
      title: 'Process Improvement Plan',
      course: 'Lean Manufacturing Principles',
      type: 'Project',
      dueDate: '2024-03-15',
      status: 'graded',
      maxPoints: 100,
      grade: 92,
      feedback: 'Excellent analysis of waste reduction strategies. Well-structured proposal with practical implementation steps.',
      description: 'Develop a process improvement plan for a manufacturing operation.',
    },
    {
      id: '5',
      title: 'Material Properties Lab',
      course: 'Introduction to Manufacturing Processes',
      type: 'Practical',
      dueDate: '2024-03-20',
      status: 'graded',
      maxPoints: 80,
      grade: 87,
      feedback: 'Good experimental technique and data analysis. Minor improvements needed in conclusions.',
      description: 'Laboratory exercise on testing material properties for manufacturing applications.',
    },
  ];

  const filteredAssignments = assignments.filter(assignment => assignment.status === activeTab);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'submitted': return 'bg-blue-100 text-blue-800';
      case 'graded': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Quiz': return 'bg-purple-100 text-purple-800';
      case 'Project': return 'bg-orange-100 text-orange-800';
      case 'Essay': return 'bg-indigo-100 text-indigo-800';
      case 'Practical': return 'bg-teal-100 text-teal-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const isOverdue = (dueDate: string, status: string) => {
    const due = new Date(dueDate);
    const now = new Date();
    return status === 'pending' && due < now;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-secondary-900">Assignments</h1>
        <p className="text-secondary-600">Track your assignments and submissions</p>
      </div>

      {/* Assignment Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <ClipboardDocumentListIcon className="w-8 h-8 text-yellow-600" />
            <div className="ml-4">
              <p className="text-2xl font-bold text-secondary-900">
                {assignments.filter(a => a.status === 'pending').length}
              </p>
              <p className="text-sm text-secondary-600">Pending</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center">
            <ClockIcon className="w-8 h-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-2xl font-bold text-secondary-900">
                {assignments.filter(a => a.status === 'submitted').length}
              </p>
              <p className="text-sm text-secondary-600">Submitted</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-green-600 font-bold">✓</span>
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-secondary-900">
                {assignments.filter(a => a.status === 'graded').length}
              </p>
              <p className="text-sm text-secondary-600">Graded</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
              <span className="text-primary-600 font-bold">%</span>
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-secondary-900">89%</p>
              <p className="text-sm text-secondary-600">Avg Grade</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-secondary-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { key: 'pending', label: 'Pending', count: assignments.filter(a => a.status === 'pending').length },
            { key: 'submitted', label: 'Submitted', count: assignments.filter(a => a.status === 'submitted').length },
            { key: 'graded', label: 'Graded', count: assignments.filter(a => a.status === 'graded').length },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.key
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-secondary-500 hover:text-secondary-700 hover:border-secondary-300'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </nav>
      </div>

      {/* Assignments List */}
      <div className="space-y-4">
        {filteredAssignments.length === 0 ? (
          <div className="text-center py-12">
            <ClipboardDocumentListIcon className="w-12 h-12 text-secondary-400 mx-auto mb-4" />
            <p className="text-secondary-500">No assignments in this category.</p>
          </div>
        ) : (
          filteredAssignments.map((assignment) => (
            <div key={assignment.id} className="card hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-semibold text-secondary-900">
                      {assignment.title}
                    </h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded ${getTypeColor(assignment.type)}`}>
                      {assignment.type}
                    </span>
                    {isOverdue(assignment.dueDate, assignment.status) && (
                      <span className="px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded">
                        Overdue
                      </span>
                    )}
                  </div>
                  <p className="text-secondary-600 mb-2">{assignment.course}</p>
                  <p className="text-sm text-secondary-500">{assignment.description}</p>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded ${getStatusColor(assignment.status)}`}>
                  {assignment.status.charAt(0).toUpperCase() + assignment.status.slice(1)}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-secondary-600">
                    <span className="font-medium">Due Date:</span> {assignment.dueDate}
                  </p>
                  <p className="text-secondary-600">
                    <span className="font-medium">Max Points:</span> {assignment.maxPoints}
                  </p>
                </div>

                {assignment.status === 'submitted' && assignment.submittedDate && (
                  <div>
                    <p className="text-secondary-600">
                      <span className="font-medium">Submitted:</span> {assignment.submittedDate}
                    </p>
                  </div>
                )}

                {assignment.status === 'graded' && assignment.grade !== undefined && (
                  <div>
                    <p className="text-secondary-600">
                      <span className="font-medium">Grade:</span> {assignment.grade}/{assignment.maxPoints}
                    </p>
                    {assignment.feedback && (
                      <p className="text-secondary-600 mt-2">
                        <span className="font-medium">Feedback:</span> {assignment.feedback}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {assignment.status === 'pending' && (
                <div className="mt-4 flex gap-2">
                  <button className="btn-primary">Submit Assignment</button>
                  <button className="btn-outline">View Details</button>
                </div>
              )}

              {assignment.status === 'submitted' && (
                <div className="mt-4">
                  <button className="btn-outline">View Submission</button>
                </div>
              )}

              {assignment.status === 'graded' && (
                <div className="mt-4 flex gap-2">
                  <button className="btn-outline">View Submission</button>
                  <button className="btn-secondary">View Feedback</button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AssignmentsPage;