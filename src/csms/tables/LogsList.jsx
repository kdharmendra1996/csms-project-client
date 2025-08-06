import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useParams } from 'react-router-dom';
import { format } from 'date-fns';
import { fetchLogsByChargeBoxId, fetchRecentLogsByChargeBoxId } from '../../hooks/csms/thunk/logThunk';
import { useDispatch, useSelector } from "react-redux";
import { DarkModeContext } from "../../theme/DarkModeContext";
import debounce from 'lodash/debounce';
import LiveLimitSelect from "../../components/inputs/MUI/LiveLimitSelect";
import LoadingSpinner from "../../styles/LoadingSpinner";
import LogsHeaderControls from "../pages/LogsHeaderControls";

const getStatusColor = (status) => {
  switch (status?.toLowerCase()) {
    case 'success':
    case 'outgoing':
      return 'bg-green-200 text-green-800';
    case 'pending':
      return 'bg-yellow-100 text-yellow-800';
    case 'suspended':
      return 'bg-red-100 text-red-800';
    case 'incoming':
      return 'bg-blue-100 text-blue-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const LogsList = () => {
  const dispatch = useDispatch();
  const { id: chargeBoxId } = useParams();
  const { logs, loading } = useSelector((state) => state.ocppLogs);
console.log(logs)
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [liveMode, setLiveMode] = useState(false);
  const [liveEntryLimit, setLiveEntryLimit] = useState(10);
  const [liveLoading, setLiveLoading] = useState(false);
  const { darkMode } = useContext(DarkModeContext);
  const logContainerRef = useRef(null);

  useEffect(() => {
    const handler = debounce(() => setDebouncedSearchTerm(searchTerm), 300);
    handler();
    return () => handler.cancel();
  }, [searchTerm]);


  useEffect(() => {
  if (liveMode) {
    const interval = setInterval(() => {
      if (liveEntryLimit === 'unlimited') {
        dispatch(fetchLogsByChargeBoxId(chargeBoxId)); // fetch ALL logs
      } else {
        dispatch(fetchRecentLogsByChargeBoxId({ chargeBoxId, limit: liveEntryLimit }));
      }
    }, 5000);

    return () => clearInterval(interval);
  } else {
    dispatch(fetchRecentLogsByChargeBoxId({ chargeBoxId, limit: 10 })); // fixed limit for non-live
  }
}, [dispatch, chargeBoxId, liveMode, liveEntryLimit]);

  useEffect(() => {
    if (liveMode) {
      setLiveLoading(true);
      const interval = setInterval(() => {
        dispatch(fetchRecentLogsByChargeBoxId({ chargeBoxId, limit: liveEntryLimit }));
        setLiveLoading(true);
        setTimeout(() => setLiveLoading(false), 1000);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [liveMode, dispatch, chargeBoxId, liveEntryLimit]);

  useEffect(() => {
    if (liveMode && logContainerRef.current) {
      logContainerRef.current.scrollTop = 0;
    }
  }, [liveMode, logs]);

  const groupedLogs = useMemo(() => {
    return logs.reduce((acc, log) => {
      const id = log.messageId;
      if (!acc[id]) acc[id] = { request: null, response: null };

      if (log.payload.trim().startsWith('2')) {
        acc[id].request = log;
      } else if (log.payload.trim().startsWith('3')) {
        acc[id].response = log;
      } else {
        if (!acc[id].request) acc[id].request = log;
        else acc[id].response = log;
      }

      return acc;
    }, {});
  }, [logs]);

  const filteredLogs = useMemo(() => {
    return Object.entries(groupedLogs).filter(([_, value]) => {
      const combined =
        (value.request?.action || '') +
        (value.response?.action || '') +
        (value.request?.payload || '') +
        (value.response?.payload || '');
      return combined.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
    });
  }, [groupedLogs, debouncedSearchTerm]);

const paginatedLogs = useMemo(() => {
  const baseLogs = filteredLogs.slice().reverse();
  if (!liveMode) return baseLogs.slice(0, 10);
  if (liveEntryLimit === 'unlimited') return baseLogs; // show all
  return baseLogs.slice(0, liveEntryLimit);
}, [filteredLogs, liveMode, liveEntryLimit]);

  const formatPayload = (payload) => {
    try {
      const parsed = JSON.parse(payload);
      return JSON.stringify(parsed, null, 2);
    } catch {
      return payload;
    }
  };

  const formatLogTime = (timestamp) => {
    try {
      return format(new Date(timestamp * 1000), 'PPP p');
    } catch {
      return 'Invalid Time';
    }
  };

  return (
    <div className="relative">
      <section className={`w-full mx-auto p-4 rounded-sm transition-colors ${darkMode ? "bg-blue-950 text-white" : "bg-white t-1"}`}>
        {/* Top Controls */}
        <LogsHeaderControls
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          liveMode={liveMode}
          setLiveMode={setLiveMode}
          chargeBoxId={chargeBoxId}
          darkMode={darkMode}
        />

        {/* Table */}
        <div className="overflow-x-auto t-scrollbar" ref={logContainerRef}>
          <div className="max-w-[1120px] w-full">
            <table className="w-full border-collapse">
              <thead className={`sticky top-0 z-10 text-[10px] font-normal uppercase ${darkMode ? "bg-blue-900 text-gray-300" : "bg-green-100"}`}>
                <tr>
                  <th className="px-4 py-2">ID</th>
                  <th className="px-4 py-2">Action</th>
                  <th className="px-4 py-2">Message ID</th>
                  <th className="px-4 py-2">Message Type</th>
                  <th className="px-4 py-2">Request</th>
                  <th className="px-4 py-2">Response</th>
                  <th className="px-4 py-2">Timestamp</th>
                </tr>
              </thead>
              <tbody className="text-gray-900">
                {loading ? (
                  <tr>
                    <td colSpan="7" className="text-center py-4">Loading...</td>
                  </tr>
                ) : paginatedLogs.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center py-4 text-gray-400">No logs found.</td>
                  </tr>
                ) : (
                  paginatedLogs.map(([id, { request, response }], idx) => (
                    <tr key={id} className={idx % 2 === 0 ? 'bg-white hover:bg-green-50' : 'bg-gray-50 hover:bg-green-50'}>
                      <td className="px-3 py-2 font-bold text-black text-[10px]">{request?.chargeBoxId || response?.chargeBoxId}</td>
                      <td className="px-3 py-2 text-[10px]">{request?.action || response?.action || '-'}</td>
                      <td className="px-3 py-2 text-[10px]">{id}</td>
                      <td className="px-3 py-2">
                        <span className={`px-2 py-1 rounded-full text-[10px] font-medium ${getStatusColor(request?.messageType || response?.messageType)}`}>
                          {request?.messageType || response?.messageType}
                        </span>
                      </td>
                      <td className="px-3 py-2 max-w-[250px] text-[10px]">
                        <pre className="max-h-[150px] overflow-auto whitespace-pre-wrap">
                          {request ? formatPayload(request.payload) : '-'}
                        </pre>
                      </td>
                      <td className="px-3 py-2 max-w-[250px] text-[10px]">
                        <pre className="max-h-[150px] overflow-auto whitespace-pre-wrap">
                          {response ? formatPayload(response.payload) : '-'}
                        </pre>
                      </td>
                      <td className="px-3 py-2 text-xs">{formatLogTime(request?.timestamp || response?.timestamp)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Live Entry Controls */}
      <div className="flex items-center justify-center mt-2">
        {liveMode ? (
          <div className="mt-4 flex items-center gap-4">
           <LiveLimitSelect
  value={liveEntryLimit}
  onChange={(e) => setLiveEntryLimit(e.target.value)}
  options={[10, 30, 50, 100, 'unlimited']} // add this
/>

          </div>
        ) : (
          <LoadingSpinner />
        )}
      </div>
    </div>
  );
};

export default LogsList;
