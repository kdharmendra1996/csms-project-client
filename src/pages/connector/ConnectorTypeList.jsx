import React, { useContext, useState } from 'react';
import { DarkModeContext } from '../../theme/DarkModeContext';
import { IoAddCircle } from 'react-icons/io5';
import { FiSearch, FiFilter } from 'react-icons/fi';
import { FaEdit, FaTrash } from 'react-icons/fa';
import CsFilterModal from '../modal/CsFilterModel';
import { Link } from 'react-router-dom';
import Pagination from '../../components/Pagination';

// Sample connector data
const dummyconnectors = [
    {
        id: 1,
        name: "Type-1",
        organisation: "Tesla",
        type: "AC",
        variant: "Single Phase",
        currentType: "AC",
        powerRating: "3.7 kW",
        rangePerHourCharge: "20-30 km",
        updationDate: "2024-05-10",
        creationDate: "2024-01-01",
    },
    {
        id: 2,
        name: "Type-2",
        organisation: "ABB",
        type: "DC",
        variant: "Dual Phase",
        currentType: "DC",
        powerRating: "22 kW",
        rangePerHourCharge: "120-150 km",
        updationDate: "2024-06-01",
        creationDate: "2023-12-15",
    },
];

const ConnectorTypeList = () => {
    const { darkMode } = useContext(DarkModeContext);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [showFilterModal, setShowFilterModal] = useState(false);

    const itemsPerPage = 5;

    const filteredconnectors = dummyconnectors.filter((t) =>
        t.name.toLowerCase().includes(searchTerm) || t.organisation.toLowerCase().includes(searchTerm)
    );

    const totalPages = Math.ceil(filteredconnectors.length / itemsPerPage);
    const indexOfLast = currentPage * itemsPerPage;
    const currentItems = filteredconnectors.slice(indexOfLast - itemsPerPage, indexOfLast);

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value.toLowerCase());
        setCurrentPage(1);
    };

    return (
        <section
            className={`mx-auto p-4 shadow-lg transition-colors rounded-md ${darkMode ? 'bg-blue-950 text-white' : 'bg-white'}`}
        >
            {/* Search & Filter */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                <div className="relative flex items-center gap-2">
                    <FiSearch className="absolute left-3 text-gray-400" />
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={handleSearchChange}
                        placeholder="Search connector by name or org..."
                        className={`w-64 pl-10 pr-4 py-2 text-sm rounded-md border focus:outline-none ${darkMode
                            ? 'bg-blue-700 text-white placeholder-gray-300 border-gray-600'
                            : 'bg-white text-black border-gray-300'
                            }`}
                    />
                    <button
                        onClick={() => setShowFilterModal(true)}
                        className="p-2 border rounded-md text-sm border-gray-400 hover:text-green-600"
                    >
                        <FiFilter size={16} />
                    </button>
                </div>
            </div>

            {/* Modal */}
            {showFilterModal && (
                <div className="fixed inset-0 z-50 flex transition-transform duration-300">
                    <CsFilterModal setShowFilterModal={setShowFilterModal} />
                </div>
            )}

            {/* Table */}
            <div className="overflow-x-auto t-scrollbar">
                <table className="min-w-full text-sm border-collapse">
                    <thead className={`uppercase text-[12px] font-semibold ${darkMode ? 'bg-blue-900 text-gray-300' : 'bg-green-100 text-green-700'}`}>
                        <tr>
                            {["#", "Unique Code", "Icon", "Type", "Varient", "Current Type", "Power Ratings", "Range Per Hour Charge", "Updated At", "CreatedAt", "Actions"].map((col, i) => (
                                <th key={i} className="px-4 py-2 text-left whitespace-nowrap">
                                    {col}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {currentItems.length === 0 ? (
                            <tr>
                                <td colSpan="11" className="text-center py-6 text-gray-500">
                                    No connectors found.
                                </td>
                            </tr>
                        ) : (
                            currentItems.map((connector, idx) => (
                                <tr
                                    key={connector.id}
                                    className={`border-b text-xs text-gray-500 ${darkMode ? 'hover:bg-blue-800' : 'hover:bg-green-50'}`}
                                >
                                    <td className="px-4 py-2 text-green-600">{idx + 1 + (currentPage - 1) * itemsPerPage}</td>
                                    <td className="px-4 py-2">{connector.id}</td>
                                    <td className="px-4 py-2">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold 
            ${darkMode ? 'bg-green-600 text-white' : 'bg-green-200 text-green-800'}`}>
                                            {connector.name.charAt(0)}
                                        </div>
                                    </td>
                                    <td className="px-4 py-2">{connector.type}</td>
                                    <td className="px-4 py-2">{connector.variant}</td>
                                    <td className="px-4 py-2">{connector.currentType}</td>
                                    <td className="px-4 py-2">{connector.powerRating}</td>
                                    <td className="px-4 py-2">{connector.rangePerHourCharge}</td>
                                    <td className="px-4 py-2">{connector.updationDate}</td>
                                    <td className="px-4 py-2">{connector.creationDate}</td>
                                    <td className="px-4 py-2">
                                        <div className="flex gap-3">
                                            <button className="text-amber-400 hover:text-green-700" title="Edit">
                                                <FaEdit />
                                            </button>
                                            <button className="text-red-400 hover:text-red-600" title="Delete">
                                                <FaTrash />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>

                </table>
            </div>

            {/* Pagination */}
            <Pagination
                totalPages={totalPages}
                currentPage={currentPage}
                onPageChange={setCurrentPage}
                totalItems={filteredconnectors.length}
                itemsPerPage={itemsPerPage}
            />
        </section>
    );
};

export default ConnectorTypeList;
