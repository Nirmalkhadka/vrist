import React from 'react';

const SuccessModal = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <div className="flex justify-between items-start mb-6">
          <div></div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
          >
            ×
          </button>
        </div>
        
        <div className="text-center">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-2xl font-bold">✓</span>
          </div>
          
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Application Submitted Successfully!
          </h2>
          
          <p className="text-gray-600 mb-6 leading-relaxed">
            Thank you for your interest. We will review your application and contact you if you are shortlisted for the next round.
          </p>
          
          <button
            onClick={onClose}
            className="w-full bg-black text-white py-3 px-6 rounded-lg hover:bg-gray-800 transition-colors duration-200 font-semibold"
          >
            Back to Jobs
          </button>
        </div>
      </div>
    </div>
  );
};

export default SuccessModal;
