
import React, { useState, useContext } from 'react';
import moment from 'moment';
import { useForm, Controller } from 'react-hook-form';
import { FiSearch, FiFilter } from 'react-icons/fi';
import { IoChevronDownSharp, IoChevronUp } from 'react-icons/io5';
import { HiRefresh } from 'react-icons/hi';
import { FaEdit, FaTrash } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { MdOutlineStar } from "react-icons/md";

import Pagination from '../../components/Pagination';
import FloatInput from '../../components/inputs/MUI/FloatInput';
import { DarkModeContext } from '../../theme/DarkModeContext';
import CustomButton from '../../components/CustomButton';

// Color-coded star renderer
const getStarRating = (rating) => {
  let color = '';
  if (rating === 1) color = 'text-red-500';
  else if (rating >= 2 && rating <= 4) color = 'text-yellow-500';
  else if (rating === 5) color = 'text-green-500';

  return (
    <span className={`flex items-center gap-1 font-semibold ${color}`}>
      {Array.from({ length: rating }, (_, i) => (
        <MdOutlineStar key={i} className={color} />
      ))}
      <span className="ml-1 text-xs text-gray-500">({rating}/5)</span>
    </span>
  );
};

const ReviewsList = ({ reviews = [], pageSize = 10 }) => {
  const { darkMode } = useContext(DarkModeContext);


  const { control, setValue, formState: { errors } } = useForm({
    defaultValues: reviews.reduce((acc, review, index) => {
      acc[`reply_${index}`] = review.RESPONSE ?? '';
      return acc;
    }, {})
  });


  const [searchTerm, setSearchTerm] = useState('');
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [expandedRows, setExpandedRows] = useState(new Set());

  const handleSearchChange = (e) => setSearchTerm(e.target.value);
  const handlePageChange = (page) => setCurrentPage(page);
  const toggleRow = (index) => {
    const updatedRows = new Set(expandedRows);
    updatedRows.has(index) ? updatedRows.delete(index) : updatedRows.add(index);
    setExpandedRows(updatedRows);
  };

  const filteredReviews = reviews.filter((r) =>
    r.ORGANISATION?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.CHARGE_STATION?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredReviews.length / pageSize);
  const currentItems = filteredReviews.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <section className={`mx-auto p-4  transition-colors w-full ${darkMode ? 'bg-blue-950 text-white' : ''}`}>
      <section className="max-w-7xl mx-auto py-4">

        {/* Search Bar and Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-2">
          <div className="relative flex items-center gap-2">
            <FiSearch className="absolute left-3 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={handleSearchChange}
              placeholder="Search by organisation or charge point..."
                className={`w-full sm:w-64 pl-10 pr-4 py-2 text-xs border rounded-md focus:outline-none ${
          darkMode
            ? "bg-blue-800 text-white placeholder-gray-400 border-gray-600"
            : "bg-white text-black placeholder-gray-500 border-gray-400 focus:border-green-500"
        }`}
            />
            <button
              onClick={() => setShowFilterModal(true)}
              title="Filter"
             className={`p-2 text-sm border rounded-md ${
          darkMode
            ? "border-gray-600 text-white hover:text-green-400"
            : "border-gray-400 text-gray-700 hover:text-green-600"
        }`}
            >
              <FiFilter size={16} />
            </button>
          </div>

          <Link to="/dashboard/admin/new-location" className="flex items-center gap-1 text-sm font-semibold">
            <HiRefresh size={16} />
          </Link>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <div className="max-w-[920px] w-full">
            <table className="min-w-[1900px] w-full border-collapse text-xs">
              <thead className={`sticky top-0 z-10 uppercase text-[10px] font-semibold ${darkMode ? 'bg-blue-900 text-gray-300' : 'bg-green-100'}`}>
                <tr>
                  <th className="px-4 py-2">#</th>
                  <th className="px-4 py-2">Rating</th>
                  <th className="px-4 py-2">Organisation</th>
                  <th className="px-4 py-2">Location</th>
                  <th className="px-4 py-2">Charge Station</th>
                  <th className="px-4 py-2">User Name</th>
                  <th className="px-4 py-2">Phone Number</th>
                  <th className="px-4 py-2">Title</th>
                  <th className="px-4 py-2">Message</th>
                  <th className="px-4 py-2">Response</th>
                  <th className="px-4 py-2">Comment Date</th>
                  <th className="px-4 py-2">Published</th>
                  <th className="px-4 py-2">Helpful Count</th>
                  <th className="px-4 py-2">Inappropriate</th>
                  <th className="px-4 py-2">Action</th>
                </tr>
              </thead>

              <tbody className={darkMode ? 'text-white' : 'text-gray-800'}>
                {currentItems.length === 0 ? (
                  <tr>
                    <td colSpan={15} className="text-center py-8 text-gray-500">No records found.</td>
                  </tr>
                ) : (
                  currentItems.map((row, idx) => {
                    const globalIndex = (currentPage - 1) * pageSize + idx;

                    return (
                      <React.Fragment key={globalIndex}>
                        <tr className={`border-b transition duration-200 ${darkMode ? 'hover:bg-blue-800' : 'hover:bg-green-50 hover:text-gray-800'}`}>
                          <td className="px-4 py-2 flex gap-2 items-center cursor-pointer" onClick={() => toggleRow(globalIndex)}>
                            <div className="bg-gray-100 rounded-full h-8 w-8 flex items-center justify-center t-1">
                              {expandedRows.has(globalIndex) ? <IoChevronUp size={14} /> : <IoChevronDownSharp size={14} />}
                            </div>
                            <span>{globalIndex + 1}</span>
                          </td>
                          <td className="px-4 py-2">{getStarRating(row.Rating || 0)}</td>
                          <td className="px-4 py-2">{row.ORGANISATION}</td>
                          <td className="px-4 py-2">{row.LOCATION}</td>
                          <td className="px-4 py-2">{row.CHARGE_STATION}</td>
                          <td className="px-4 py-2">{row['USER NAME']}</td>
                          <td className="px-4 py-2">{row.PHONE_NUMBER}</td>
                          <td className="px-4 py-2">{row.TITLE}</td>
                          <td className="px-4 py-2 truncate max-w-[150px]">
                            {row.MESSAGE?.split(' ').slice(0, 20).join(' ')}
                            {row.MESSAGE?.split(' ').length > 20 && '...'}
                          </td>                          
                          <td className="px-4 py-2 text-blue-700 truncate max-w-[150px]">
                             {row.RESPONSE?.split(' ').slice(0, 10).join(' ')}
                            {row.RESPONSE?.split(' ').length > 10 && '...'}
                          </td>
                          <td className="px-4 py-2">{moment(row['Comment Date'], 'MMM D, YYYY h:mm A').format('DD MMM YYYY')}</td>
                          <td className="px-4 py-2">{row.PUBLISHED}</td>
                          <td className="px-4 py-2">{row.HELPFUL_COUNT}</td>
                          <td className="px-4 py-2">{row.INAPPROPRIATE_MARKED}</td>
                          <td className="px-4 py-2">
                            <div className="flex items-center gap-3">
                              <button className="text-amber-500 hover:text-green-700" title="Edit"><FaEdit /></button>
                              <button className="text-red-400 hover:text-red-600" title="Delete"><FaTrash /></button>
                            </div>
                          </td>
                        </tr>

                        {expandedRows.has(globalIndex) && (
                          <tr>
                            <td colSpan={15} className="bg-gray-100 px-4 py-4">
                              <form className="bg-white p-5 rounded-md space-y-3">
                                <h2 className="text-sm font-semibold text-gray-700">Title: {row.TITLE}</h2>

                                {row.MESSAGE ? (
                                  <>
                                    <p className="text-gray-600">Message: {row.MESSAGE}</p>

                                    <Controller
                                      name={`reply_${globalIndex}`}
                                      control={control}
                                      render={({ field }) => (
                                        <FloatInput
                                          label="Reply"
                                          {...field}
                                          sx={{ width: '50%' }}
                                          error={!!errors?.[`reply_${globalIndex}`]}
                                          helperText={errors?.[`reply_${globalIndex}`]?.message}
                                          disabled={!!row.RESPONSE}
                                        />
                                      )}
                                    />

                                    {!row.RESPONSE && (
                                      <>
                                        <div className="flex flex-wrap gap-2 mt-5">
                                          {[
                                            "Thank you!",
                                            "We're sorry for the bad experience. We'll look into it.",
                                            "Please reach out to us at our support helpline.",
                                          ].map((textOption, i) => (
                                            <button
                                              key={i}
                                              type="button"
                                              onClick={() => setValue(`reply_${globalIndex}`, textOption)}
                                              className="px-3 py-2 text-xs bg-gray-200 hover:bg-gray-300 rounded-full"
                                            >
                                              {textOption}
                                            </button>
                                          ))}
                                        </div>

                                        <div className="flex gap-2 justify-end mt-4 ">
                                          <CustomButton
                                            color="success"
                                            type="submit"
                                            className="px-4 py-1 text-sm rounded bg-green-600 text-white hover:bg-green-700"
                                          >
                                            Apply & Public
                                          </CustomButton>
                                        </div>
                                      </>
                                    )}
                                  </>
                                ) : null}
                              </form>


                            </td>

                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={handlePageChange}
          totalItems={filteredReviews.length}
          itemsPerPage={pageSize}
        />
      </section>
    </section>
  );
};

export default ReviewsList;
