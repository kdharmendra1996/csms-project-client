import React, { useContext, useEffect, useState } from 'react';
import { MdOutlineRefresh, MdOutlineSettingsRemote } from 'react-icons/md';
import { VscDebugDisconnect } from 'react-icons/vsc';
import { FiAlertCircle, FiInfo } from 'react-icons/fi';
import { DarkModeContext } from '../theme/DarkModeContext';
import RemoteActionModal from '../csms/RemoteActionModal';
import { useDispatch, useSelector } from 'react-redux';
import { fetchConnectorStatusById, fetchConnectorStatuses } from '../hooks/csms/thunk/connectorStatusThunks';
import { motion } from 'framer-motion';

function ConnectorsTable({ chargeBoxId }) {
  const { darkMode } = useContext(DarkModeContext);
  const dispatch = useDispatch();
  const [isRemoteModalOpen, setIsRemoteModalOpen] = useState(false);
  const [selectedConnector, setSelectedConnector] = useState(null);
  const [hoveredRow, setHoveredRow] = useState(null);

  const { statuses, loading, error } = useSelector(state => state.connectorStatus);

  useEffect(() => {
    dispatch(fetchConnectorStatuses(chargeBoxId));
  }, [dispatch, chargeBoxId]);

  const handleRefresh = () => {
    dispatch(fetchConnectorStatuses(chargeBoxId));
  };

  const openModal = (connector) => {
    setSelectedConnector(connector);
    setIsRemoteModalOpen(true);
  };

  const closeModal = () => {
    setSelectedConnector(null);
    setIsRemoteModalOpen(false);
  };

  const getStatusBadge = (status) => {
    let color = '';
    let icon = null;
    
    switch (status.toLowerCase()) {
      case 'available':
        color = darkMode ? 'bg-green-900 text-green-300' : 'bg-green-100 text-green-700';
        icon = <FiInfo className="mr-1" />;
        break;
      case 'charging':
        color = darkMode ? 'bg-orange-900 text-orange-300' : 'bg-orange-100 text-orange-700';
        icon = <div className="w-2 h-2 mr-1 rounded-full bg-orange-500 animate-pulse" />;
        break;
      case 'unavailable':
        color = darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700';
        icon = <VscDebugDisconnect className="mr-1" />;
        break;
      default:
        color = darkMode ? 'bg-red-900 text-red-300' : 'bg-red-100 text-red-700';
        icon = <FiAlertCircle className="mr-1" />;
        break;
    }
    
    return (
      <div className={`flex items-center px-3 py-1 rounded-lg text-xs font-medium ${color}`}>
        {icon}
        {status}
      </div>
    );
  };

  const tableVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };

  const rowVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`mt-4 p-6 rounded-lg shadow space-y-6 transition-colors duration-300 ${
        darkMode
          ? 'bg-gradient-to-br from-blue-900 to-blue-800 text-white'
          : 'bg-white text-gray-900 border border-gray-200'
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${darkMode ? 'bg-blue-800' : 'bg-green-50'}`}>
            <VscDebugDisconnect className='text-green-600' size={24} />
          </div>
          <h2 className="text-lg font-semibold">Connector Status</h2>
          <span className={`ml-2 px-3 py-1 rounded-full text-xs ${
            darkMode ? 'bg-blue-700 text-blue-100' : 'bg-green-100 text-green-700'
          }`}>
            {statuses.length} {statuses.length === 1 ? 'Connector' : 'Connectors'}
          </span>
        </div>
        <button
          onClick={handleRefresh}
          disabled={loading}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
            darkMode 
              ? 'hover:bg-blue-700 text-blue-100' 
              : 'hover:bg-green-50 text-gray-600'
          } ${loading ? 'opacity-70' : ''}`}
        >
          <MdOutlineRefresh size={18} className={`${loading ? 'animate-spin' : ''}`} />
          <span className="text-sm">Refresh</span>
        </button>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full table-auto border-collapse">
          <thead
            className={`sticky top-0 z-10 text-xs font-semibold uppercase ${
              darkMode ? 'bg-blue-800 text-blue-100' : 'bg-green-100 text-green-600'
            }`}
          >
            <tr>
              {['Id', 'Status', 'Last Updated', 'Error Code', 'Info', 'Actions'].map(
                (col, idx) => (
                  <th key={idx} className="px-4 py-3 whitespace-nowrap text-left">
                    {col}
                  </th>
                )
              )}
            </tr>
          </thead>
          <motion.tbody 
            variants={tableVariants}
            initial="hidden"
            animate="visible"
            className={`divide-y ${
              darkMode ? 'divide-blue-700 text-blue-50' : 'divide-gray-200 text-gray-700'
            }`}
          >
            {statuses.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-6">
                  {loading ? (
                    <div className="flex justify-center">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-500"></div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-4">
                      <VscDebugDisconnect className="text-gray-400 mb-2" size={32} />
                      <p className="text-gray-500">No connectors found</p>
                    </div>
                  )}
                </td>
              </tr>
            ) : (
              statuses.map((connector) => (
                <motion.tr 
                  key={connector.id}
                  variants={rowVariants}
                  className={`relative transition-colors ${
                    darkMode 
                      ? 'hover:bg-blue-800/70' 
                      : 'hover:bg-green-50'
                  }`}
                  onMouseEnter={() => setHoveredRow(connector.id)}
                  onMouseLeave={() => setHoveredRow(null)}
                >
                  <td className="px-4 py-3 font-medium">
                    <div className="flex items-center">
                      <span className={`inline-block w-3 h-3 rounded-full mr-2 ${
                        connector.status.toLowerCase() === 'available' ? 'bg-green-500' :
                        connector.status.toLowerCase() === 'charging' ? 'bg-orange-500' :
                        'bg-red-500'
                      }`}></span>
                      {connector.connectorId}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {getStatusBadge(connector.status)}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {new Date(connector.statusTimestamp).toLocaleString('en-IN', {
                      timeZone: 'Asia/Kolkata',
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                      hour: 'numeric',
                      minute: '2-digit',
                      hour12: true,
                    })}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-md text-xs ${
                      connector.errorCode 
                        ? darkMode 
                          ? 'bg-red-900/50 text-red-200' 
                          : 'bg-red-100 text-red-700'
                        : darkMode 
                          ? 'text-blue-300' 
                          : 'text-gray-500'
                    }`}>
                      {connector.errorCode || 'N/A'}
                    </span>
                  </td>
                  <td className="px-4 py-3 max-w-xs truncate" title={connector.info}>
                    {connector.info || '-'}
                  </td>
                  <td className="px-4 py-3">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => openModal(connector)}
                      className={`p-2 rounded-full ${
                        darkMode 
                          ? 'text-blue-300 hover:bg-blue-700' 
                          : 'text-green-600 hover:bg-green-100'
                      }`}
                      title="Remote Actions"
                    >
                      <MdOutlineSettingsRemote size={20} />
                    </motion.button>
                  </td>
                </motion.tr>
              ))
            )}
          </motion.tbody>
        </table>
      </div>

      {isRemoteModalOpen && selectedConnector && (
        <RemoteActionModal
          isOpen={isRemoteModalOpen}
          onClose={closeModal}
          connector={selectedConnector}
          chargeBoxId={selectedConnector?.chargeBoxId}
          connectorId={selectedConnector?.connectorId}
        />
      )}
    </motion.div>
  );
}

export default ConnectorsTable;