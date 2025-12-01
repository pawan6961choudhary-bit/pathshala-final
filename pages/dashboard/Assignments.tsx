
import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Calendar, AlertCircle, CheckCircle, Clock, ChevronRight } from 'lucide-react';

const StudentAssignments = () => {
  const assignments = [
    {
      id: 1,
      title: "Test • Polity : DMP 16",
      subject: "Polity (GS-2)",
      dueDate: "Today, 04:30 PM",
      status: "Pending",
      priority: "High",
      type: "Test"
    },
    {
      id: 2,
      title: "Critically examine the role of Pressure Groups in Indian Politics",
      subject: "Polity (GS-2)",
      dueDate: "Tomorrow, 11:59 PM",
      status: "Pending",
      priority: "High",
      type: "Assignment"
    },
    {
      id: 3,
      title: "Discuss the impact of AI on the future of work (Essay)",
      subject: "Essay Paper",
      dueDate: "2 days left",
      status: "In Progress",
      priority: "Medium",
      type: "Essay"
    },
    {
      id: 4,
      title: "Analyze the economic consequences of the Green Revolution",
      subject: "Economy (GS-3)",
      dueDate: "Sep 15, 2024",
      status: "Submitted",
      grade: "8.5/10",
      priority: "Low",
      type: "Assignment"
    },
    {
      id: 5,
      title: "Weekly Current Affairs Quiz - August Week 4",
      subject: "Current Affairs",
      dueDate: "Overdue",
      status: "Missed",
      priority: "High",
      type: "Quiz"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-8">
         <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Your Assignments</h2>
            <p className="text-slate-500 dark:text-slate-400">Track and submit your answer writing tasks</p>
         </div>
         <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-1 flex">
            <button className="px-4 py-1.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-md text-sm font-medium">All</button>
            <button className="px-4 py-1.5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-md text-sm font-medium">Pending</button>
            <button className="px-4 py-1.5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-md text-sm font-medium">Submitted</button>
         </div>
      </div>

      <div className="space-y-4">
        {assignments.map((assignment) => (
          <Link key={assignment.id} to={`/dashboard/assignments/${assignment.id}`} className="block">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row gap-6 group">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                assignment.status === 'Submitted' ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400' : 
                assignment.status === 'Missed' ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' : 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
                }`}>
                <FileText size={24} />
                </div>

                <div className="flex-1">
                <div className="flex justify-between items-start">
                    <div>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{assignment.subject}</span>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1 mb-2 leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{assignment.title}</h3>
                    </div>
                    {assignment.priority === 'High' && assignment.status !== 'Submitted' && (
                        <span className="bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400 text-xs px-2 py-1 rounded-full font-medium border border-red-100 dark:border-red-800 flex items-center gap-1">
                            <AlertCircle size={12} /> High Priority
                        </span>
                    )}
                </div>
                
                <div className="flex items-center gap-6 text-sm text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-1.5">
                        <Calendar size={16} />
                        <span className={assignment.status === 'Missed' ? 'text-red-500 font-medium' : ''}>{assignment.dueDate}</span>
                    </div>
                    {assignment.grade ? (
                        <div className="flex items-center gap-1.5 text-green-600 dark:text-green-400 font-bold">
                            <CheckCircle size={16} />
                            <span>Grade: {assignment.grade}</span>
                        </div>
                    ) : (
                        <div className="flex items-center gap-1.5">
                            <Clock size={16} />
                            <span>{assignment.status}</span>
                        </div>
                    )}
                </div>
                </div>

                <div className="flex items-center">
                    <button className="text-slate-300 group-hover:text-blue-600 dark:text-slate-600 dark:group-hover:text-blue-400 transition-colors">
                        <ChevronRight size={24} />
                    </button>
                </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default StudentAssignments;
