
import React, { useState } from 'react';
import { FaBars, FaStar, FaUser } from 'react-icons/fa';
import { HiRefresh } from 'react-icons/hi';
import { motion } from 'framer-motion';
import ReviewsList from './ReviewsList';

const dummyReviews = [
  { Rating: 5, ORGANISATION: 'EcoCharge', LOCATION: 'Delhi', 'USER NAME': 'Amit', TITLE: 'Great', MESSAGE: 'Smooth!', RESPONSE: 'Thanks!', 'Comment Date': 'Jul 1', PUBLISHED: 'Yes', HELPFUL_COUNT: 12 },
  { Rating: 4, ORGANISATION: 'PowerUp EV', LOCATION: 'Mumbai', 'USER NAME': 'Neha', TITLE: 'Good', MESSAGE: 'Crowded', RESPONSE: '', 'Comment Date': 'Jul 2', PUBLISHED: 'Yes', HELPFUL_COUNT: 8 },
  { Rating: 3, ORGANISATION: 'EVNow', LOCATION: 'Bangalore', 'USER NAME': 'Rahul', TITLE: 'Okay', MESSAGE: 'Average experience', RESPONSE: 'We will improve!', 'Comment Date': 'Jul 3', PUBLISHED: 'Yes', HELPFUL_COUNT: 4 },
  { Rating: 1, ORGANISATION: 'ChargeIt', LOCATION: 'Chennai', 'USER NAME': 'Anita', TITLE: 'Bad', MESSAGE: '', RESPONSE: '', 'Comment Date': 'Jul 4', PUBLISHED: 'Yes', HELPFUL_COUNT: 2 },
  { Rating: 1, ORGANISATION: 'EVMax', LOCATION: 'Pune', 'USER NAME': 'Ravi', TITLE: 'Poor', MESSAGE: 'Didn’t work!', RESPONSE: '', 'Comment Date': 'Jul 5', PUBLISHED: 'Yes', HELPFUL_COUNT: 1 },
];

const starColors = {
  5: 'bg-green-500',
  4: 'bg-yellow-400',
  3: 'bg-gray-400',
  2: 'bg-orange-300',
  1: 'bg-red-500',
};

const ReviewPage = () => {
  const [reviews, setReviews] = useState(dummyReviews);
  const [pageNumber, setPageNumber] = useState(0);
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const totalElements = reviews.length;
  const totalPages = 1;

  const reviewData = [5, 4, 3, 2, 1].map((star) => {
    const count = reviews.filter((r) => r.Rating === star).length;
    return { stars: star, count, color: starColors[star] };
  });

  const handleExport = (type) => {
    alert(`Exporting as ${type}...`);
    setDropdownOpen(false);
  };

  return (
    <section className="bg-gradient-to-br from-white to-green-50 p-6 rounded shadow-lg animate-fadeIn max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-extrabold text-green-600">🌟 Reviews Dashboard</h2>
        <button className="p-2 rounded-full hover:bg-green-100 transition" aria-label="Refresh Reviews">
          <HiRefresh className="text-green-600 text-xl hover:animate-spin" />
        </button>
      </div>

      {/* Animated Summary */}
      <motion.div
        className="flex flex-wrap gap-8 justify-center w-full items-start p-6"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {/* Export Dropdown */}
        <div className="relative">
          <button
            className="p-2 px-4  flex items-center gap-2"
            onClick={() => setDropdownOpen((prev) => !prev)}
          >
            <FaBars /> 
          </button>
          {isDropdownOpen && (
            <div className="absolute mt-2 bg-white rounded p-1 t  z-10 w-44">
              <ul className="text-sm">
                {['SVG', 'PNG', 'CSV'].map((type) => (
                  <li
                    key={type}
                    onClick={() => handleExport(type)}
                    className="px-4 py-2 text-[9px] hover:bg-green-100 cursor-pointer"
                  >
                    📥 Download {type}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Star Rating Bars */}
        <div className="space-y-4 w-[400px]">
          {reviewData.map(({ stars, count, color }) => (
            <div key={stars} className="flex items-center gap-2">
              <div className="w-12 text-sm font-medium text-gray-700">{stars}★</div>
              <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${color} rounded-full transition-all duration-700`}
                  style={{ width: `${(count / totalElements) * 100}%` }}
                />
              </div>
              <div className="w-6 text-sm text-gray-600">{count}</div>
            </div>
          ))}
        </div>

        {/* Reviewers */}
        <div className="space-y-4">
          {reviewData.map(({ stars, count }) => (
            <div key={stars} className="flex items-center gap-2">
              <div className="flex text-yellow-400">
                {[...Array(stars)].map((_, idx) => (
                  <FaStar key={idx} className="text-sm" />
                ))}
              </div>
              <div className="flex items-center gap-1 relative group">
                {[...Array(count)].map((_, idx) => (
                  <div key={idx} className="relative group">
                    <FaUser className="text-green-600 hover:scale-110 transition-transform duration-200" />
                    <div className="absolute top-0 left-6 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                      Reviewer {idx + 1}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Review List */}
      <div className="mt-10">
        <ReviewsList
          reviews={reviews}
          totalPages={totalPages}
          totalElements={totalElements}
          onPageChangeRequest={setPageNumber}
        />
      </div>
    </section>
  );
};

export default ReviewPage;
