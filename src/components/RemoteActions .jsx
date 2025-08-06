import React, { useState, useContext } from 'react';
import moment from 'moment';
import {
  MdKeyboardArrowDown,
  MdKeyboardArrowUp,
} from 'react-icons/md';
import { Tooltip } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { DarkModeContext } from '../theme/DarkModeContext';

const currentLogs = [
  {
    invitedAt: '2025-07-09T18:28:00Z',
    remoteAction: 'RemoteStartTransaction',
    params: '{"connectorId":1,"idTag":"pextkzyezqkc7o16","vehicleId":"xEA01GpmYCUKuRTMhZqA"}',
    status: 'Success',
    reasons: 'Triggered manually for vehicle session start',
    completed: true,
    action: 'Start Transaction',
    details: 'Executed at 6:28 PM for vehicle xEA01GpmYCUKuRTMhZqA.',
    response: 'Remote transaction started successfully',
    invitedBy: 'AdminUser123',
  },
  {
    invitedAt: '2025-07-09T18:28:00Z',
    remoteAction: 'RemoteStopTransaction',
    params: '{"transactionId": 987654}',
    status: 'Failed',
    reasons: 'Device offline',
    completed: false,
    action: 'Stop Transaction',
    details: 'Attempt failed due to device being unreachable.',
    response: 'No response received',
    invitedBy: 'SupportAgent007',
  },
];

const RemoteActions = () => {
  const { darkMode } = useContext(DarkModeContext);
  const [expandedRow, setExpandedRow] = useState(null);

  const handleToggle = (index) => {
    setExpandedRow((prev) => (prev === index ? null : index));
  };

  const getStatusBadgeClass = (status) => {
    const base = 'px-2 py-1 text-xs font-semibold rounded-full';
    if (status === 'Success') return `${base} bg-green-100 text-green-700`;
    if (status === 'Failed') return `${base} bg-red-100 text-red-600`;
    if (status === 'In Progress') return `${base} bg-yellow-100 text-yellow-700`;
    return `${base} bg-gray-200 text-gray-600`;
  };

  return (
    <section>
      <div
        className={`mx-auto p-4 shadow-lg transition-colors rounded-md ${
          darkMode ? 'bg-blue-950 text-white' : 'bg-white'
        } w-full`}
      >
        <div className="max-w-6xl mx-auto py-4">
          <div className="overflow-x-auto max-w-full">
            <div className="min-w-[800px] w-full">
              <table className="w-full border-collapse">
                <thead
                  className={`sticky top-0 z-10 uppercase text-[10px] font-normal ${
                    darkMode ? 'bg-blue-900 text-gray-300' : 'bg-green-100'
                  }`}
                >
                  <tr>
                    {[
                      '',
                      'Invited At',
                      'Remote Action',
                      'Params',
                      'Status',
                      'Reasons',
                      'Completed',
                      'Action',
                    ].map((col, idx) => (
                      <th key={idx} className="px-4 py-2 whitespace-nowrap text-[11px]">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className={`text-[11px] ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                  {currentLogs.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="text-center py-6 text-gray-500">
                        No records found.
                      </td>
                    </tr>
                  ) : (
                    currentLogs.map((log, index) => (
                      <React.Fragment key={index}>
                        <tr
                          className={`transition ${
                            darkMode
                              ? 'hover:bg-blue-50 hover:text-blue-700'
                              : 'hover:bg-green-50 text-gray-600 hover:text-green-500'
                          } ${index !== currentLogs.length - 1 ? 'border-b' : ''}`}
                        >
                          <td className="px-4 py-2 text-center">
                            <Tooltip title={expandedRow === index ? 'Collapse' : 'Expand'} arrow>
                              <button
                                className={`rounded-full transition-all p-2 hover:scale-105 ${
                                  darkMode
                                    ? 'bg-blue-800 hover:bg-blue-700 text-white'
                                    : 'bg-gray-100 hover:bg-gray-200 text-green-600'
                                }`}
                                onClick={() => handleToggle(index)}
                              >
                                {expandedRow === index ? (
                                  <MdKeyboardArrowUp size={18} />
                                ) : (
                                  <MdKeyboardArrowDown size={18} />
                                )}
                              </button>
                            </Tooltip>
                          </td>
                          <td className="px-4 py-2">{moment(log.invitedAt).format('LLL')}</td>
                          <td className="px-4 py-2">{log.remoteAction}</td>
                          <td className="px-4 py-2 break-words max-w-[200px]">{log.params}</td>
                          <td className="px-4 py-2">
                            <Tooltip title={`Status: ${log.status}`} arrow>
                              <span className={getStatusBadgeClass(log.status)}>{log.status}</span>
                            </Tooltip>
                          </td>
                          <td className="px-4 py-2">{log.reasons}</td>
                          <td className="px-4 py-2">{log.completed ? 'Yes' : 'No'}</td>
                          <td className="px-4 py-2">{log.action}</td>
                        </tr>

                        <AnimatePresence>
                          {expandedRow === index && (
                            <motion.tr
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.3 }}
                              className="bg-gray-100 dark:bg-blue-900 overflow-hidden"
                            >
                              <td colSpan="8" className="px-4 py-3">
                                <div className="text-sm bg-white dark:bg-blue-900 rounded-md overflow-hidden">
                                  <table className="w-full border-collapse text-xs">
                                    <thead
                                      className={`text-left uppercase text-[10px] font-normal ${
                                        darkMode
                                          ? 'bg-blue-800 text-white'
                                          : 'bg-gray-200 text-gray-800'
                                      }`}
                                    >
                                      <tr>
                                        <th className="px-3 py-2">Response</th>
                                        <th className="px-3 py-2">Invited By</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      <tr>
                                        <td className="px-3 py-2">{log.response ?? 'N/A'}</td>
                                        <td className="px-3 py-2">{log.invitedBy ?? 'System'}</td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </div>
                              </td>
                            </motion.tr>
                          )}
                        </AnimatePresence>
                      </React.Fragment>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RemoteActions;
