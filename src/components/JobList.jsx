import React from 'react';
import JobCard from './JobCard';

const JobList = ({ jobs, onViewDetails }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {jobs.map((job) => (
        <JobCard 
          key={job.id} 
          job={job} 
          onViewDetails={onViewDetails}
        />
      ))}
    </div>
  );
};

export default JobList;