import React, { Fragment, useContext, useState } from 'react';
import Breadcrumb from '../../components/Breadcrumb';
import { DarkModeContext } from '../../theme/DarkModeContext';
import ReviewsList from './ReviewsList';
import PageHeader from '../../components/PageHeader';

const dummyReviews = [
  {
    Rating: 1,
    ORGANISATION: 'GreenCharge Ltd.',
    LOCATION: 'New Delhi',
    CHARGE_STATION: 'Station A',
    'USER NAME': 'Amit Sharma',
    PHONE_NUMBER: '9876543210',
    TITLE: 'Great Service!',
    MESSAGE: 'Charging was quick and smooth.',
    RESPONSE: 'Thanks for your feedback!',
    'Comment Date': 'Jul 5, 2024 3:15 PM',
    PUBLISHED: 'Yes',
    HELPFUL_COUNT: 12,
    INAPPROPRIATE_MARKED: 0,
  },
  {
    Rating: 3,
    ORGANISATION: 'PowerUp EV',
    LOCATION: 'Mumbai',
    CHARGE_STATION: 'Station B',
    'USER NAME': 'Neha Verma',
    PHONE_NUMBER: '9823456789',
    TITLE: 'Average Experience',
    MESSAGE: 'The station was crowded.',
    RESPONSE: 'We’ll improve capacity soon.',
    'Comment Date': 'Jul 6, 2024 11:30 AM',
    PUBLISHED: 'Yes',
    HELPFUL_COUNT: 5,
    INAPPROPRIATE_MARKED: 1,
  },
  {
    Rating: 5,
    ORGANISATION: 'EcoCharge India',
    LOCATION: 'Bangalore',
    CHARGE_STATION: 'Station C',
    'USER NAME': 'Rahul Mehra',
    PHONE_NUMBER: '9812345678',
    TITLE: 'Good but room for improvement',
    MESSAGE: 'App could be more user-friendly.',
    RESPONSE: 'We’re working on a new version.',
    'Comment Date': 'Jul 7, 2024 6:45 PM',
    PUBLISHED: 'Yes',
    HELPFUL_COUNT: 8,
    INAPPROPRIATE_MARKED: 0,
  },
  {
    Rating: 4,
    ORGANISATION: 'EcoCharge India',
    LOCATION: 'Bangalore',
    CHARGE_STATION: 'Station C',
    'USER NAME': 'Rahul Mehra',
    PHONE_NUMBER: '9812345678',
    TITLE: 'Good but room for improvement',
    MESSAGE: 'App could be more user-friendly.',
    RESPONSE: '',
    PUBLISHED: 'Yes',
    HELPFUL_COUNT: 8,
    INAPPROPRIATE_MARKED: 0,
  },
   {
    Rating: 1,
    ORGANISATION: 'EcoCharge India',
    LOCATION: 'Bangalore',
    CHARGE_STATION: 'Station C',
    'USER NAME': 'Rahul Mehra',
    PHONE_NUMBER: '9812345678',
    TITLE: 'Good but room for improvement',
    MESSAGE: '',
    RESPONSE: '',
    PUBLISHED: 'Yes',
    HELPFUL_COUNT: 8,
    INAPPROPRIATE_MARKED: 0,
  },
];

const ReviewsPage = () => {
  const { darkMode } = useContext(DarkModeContext);

  const [reviews, setReviews] = useState(dummyReviews); // ✅ Using dummy data
  const [totalPages, setTotalPages] = useState(1);
  const [totalElements, setTotalElements] = useState(dummyReviews.length);
  const [pageNumber, setPageNumber] = useState(0);

  return (
    <Fragment>
      <div className="relative min-h-screen overflow-hidden bg-gray-100">
        {!darkMode && <div className="triangle-half absolute inset-0 z-0" />}

        <div
          className={`relative z-10 transition-colors duration-300 p-4 md:p-6 lg:p-8 ${
            darkMode
              ? 'bg-gradient-to-br from-blue-950 to-blue-700 text-white'
              : ''
          }`}
        >

           <PageHeader           
                      title="Tariff Reviews"
                      paths={[
              { label: 'Dashboard', to: '/dashboard' },
              { label: 'Tariffs', to: '/dashboard/tariffs' },
              { label: 'Reviews' },
            ]}
            />
          

          

          <section className="mt-8 bg-white rounded-md shadow-lg">
            <ReviewsList
              reviews={reviews}
              totalPages={totalPages}
              totalElements={totalElements}
              onPageChangeRequest={setPageNumber}
            />
          </section>
        </div>
      </div>
    </Fragment>
  );
};

export default ReviewsPage;
