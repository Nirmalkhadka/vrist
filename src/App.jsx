import React, { useState } from 'react';
import jobData from './data/jobdata';
import JobList from './components/JobList';
// import JobDetails from './components/JobDetails';
import SuccessModal from './components/SuccessModal';
// import img from './data/1.png';
function App() {
  const [selectedJob, setSelectedJob] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleViewDetails = (job) => {
    setSelectedJob(job);
  };

  const handleApply = () => {
    setShowSuccess(true);
    setSelectedJob(null);
  };

  const handleCloseDetails = () => {
    setSelectedJob(null);
  };

  const handleCloseSuccess = () => {
    setShowSuccess(false);
  };

  // Filter jobs based on search query
  const filteredJobs = jobData.filter(job =>
    job.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f5f5f0]">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center">
            <div className="flex items-center">
              <span className="text-2xl mr-2">🔍</span>
              <h1 className="text-2xl font-bold text-gray-900">JobFinder</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Left Column - Text Content */}
            <div className="text-left">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Find Your Dream Job Today
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Explore thousands of job opportunities from top companies and apply with confidence. Your next career move starts here.
              </p>
            </div>
            
            {/* Right Column - Image Placeholder */}
            <div className="flex justify-center lg:justify-end">
              <div className="w-full max-w-md h-80 bg-gray-200 rounded-lg flex items-center justify-center">
                {/* Add your hero image here */}
                {/* <img src={img} alt="Hero" className="w-full h-full object-cover" style={{ borderRadius: '0.5rem' }} /> */}
                {/* <span className="text-gray-400 text-lg">Hero Image Placeholder</span> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Jobs Section */}
      <section className="pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Available Jobs</h3>
            <div className="max-w-md">
              <input
                type="text"
                placeholder="Search Jobs"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>
          </div>
          
          <JobList jobs={filteredJobs} onViewDetails={handleViewDetails} />
        </div>
      </section>

      {/* Modals */}
      {selectedJob && (
        <JobDetails
          job={selectedJob}
          onClose={handleCloseDetails}
          onApply={handleApply}
        />
      )}

      {showSuccess && (
        <SuccessModal onClose={handleCloseSuccess} />
      )}
    </div>
  );
}

export default App;