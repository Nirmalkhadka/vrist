import React from 'react';

const JobCard = ({ job, onViewDetails }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-2">{job.title}</h3>
      <p className="text-gray-600 mb-3">{job.company}</p>
      <div className="flex items-center text-gray-500 text-sm mb-4">
        <span className="mr-1">📍</span>
        <span>{job.location}</span>
      </div>
      <div className="mb-4">
        <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
          {job.type}
        </span>
      </div>
      <button
        onClick={() => onViewDetails(job)}
        className="w-full bg-black text-white py-2 px-4 rounded-lg hover:bg-gray-800 transition-colors duration-200"
      >
        View Details
      </button>
    </div>
  );
};

export default JobCard;