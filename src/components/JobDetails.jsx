import React from 'react';

const JobDetails = ({ job, onClose, onApply }) => {
  if (!job) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-2xl font-bold text-gray-900">{job.title}</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
            >
              ×
            </button>
          </div>
          
          <div className="flex items-center text-gray-600 mb-4">
            <span className="mr-4">{job.company}</span>
            <div className="flex items-center">
              <span className="mr-1">📍</span>
              <span>{job.location}</span>
            </div>
          </div>
          
          <div className="mb-6">
            <span className="inline-block bg-gray-800 text-white px-3 py-1 rounded-full text-sm">
              {job.type}
            </span>
          </div>
          
          <div className="mb-6">
            <p className="text-gray-700 leading-relaxed">{job.description}</p>
          </div>
          
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Required Skills</h3>
            <div className="flex flex-wrap gap-2">
              {job.skills.map((skill, index) => (
                <span
                  key={index}
                  className="inline-block bg-gray-800 text-white px-3 py-1 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
          
          <button
            onClick={onApply}
            className="w-full bg-black text-white py-3 px-6 rounded-lg hover:bg-gray-800 transition-colors duration-200 font-semibold"
          >
            APPLY NOW
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;