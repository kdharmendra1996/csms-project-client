import React, {
  useContext,
  useEffect,
  useState,
  useMemo,
  useRef,
} from 'react';
import {
  FiSearch
} from 'react-icons/fi';
import {
  MdOutlineCheckBoxOutlineBlank,
  MdOutlineRefresh
} from 'react-icons/md';
import {
  IoMdCheckboxOutline
} from 'react-icons/io';
import {
  Button,
  Typography,
  FormControl,
  Select,
  MenuItem
} from '@mui/material';
import {
  DarkModeContext
} from '../theme/DarkModeContext';
import {
  useDispatch,
  useSelector
} from 'react-redux';
import {
  format
} from 'date-fns';
import {
  useParams
} from 'react-router-dom';
import {
  fetchLogsByChargeBoxId
} from '../hooks/csms/thunk/logThunk';
import debounce from 'lodash/debounce';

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

const CSMSLogs = () => {
  const dispatch = useDispatch();
  const { id: chargeBoxId } = useParams();
  const { logs, loading } = useSelector((state) => state.ocppLogs);

  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [liveMode, setLiveMode] = useState(false);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [liveEntryLimit, setLiveEntryLimit] = useState(10);
  const [liveLoading, setLiveLoading] = useState(false);
  const { darkMode } = useContext(DarkModeContext);
  const logContainerRef = useRef(null);

  // Debounce search term
  useEffect(() => {
    const handler = debounce(() => setDebouncedSearchTerm(searchTerm), 300);
    handler();
    return () => handler.cancel();
  }, [searchTerm]);

  // Initial data fetch
  useEffect(() => {
    dispatch(fetchLogsByChargeBoxId(chargeBoxId));
  }, [dispatch, chargeBoxId]);

  // Live mode polling
  useEffect(() => {
    if (liveMode) {
      setLiveLoading(true);
      const interval = setInterval(() => {
        dispatch(fetchLogsByChargeBoxId(chargeBoxId));
        setLiveLoading(true);
        setTimeout(() => setLiveLoading(false), 1000);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [liveMode, dispatch, chargeBoxId]);

  // Auto scroll to top in live mode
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

  const totalPages = Math.ceil(filteredLogs.length / itemsPerPage);

const paginatedLogs = useMemo(() => {
  const liveLogs = Object.entries(groupedLogs); // all grouped logs

  if (liveMode) {
    return liveLogs.slice(-liveEntryLimit).reverse(); // latest N groups
  }

  return filteredLogs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
}, [groupedLogs, filteredLogs, liveMode, liveEntryLimit, currentPage, itemsPerPage]);

  const formatPayload = (payload) => {
    try {
      const parsed = JSON.parse(payload);
      return JSON.stringify(parsed, null, 2);
    } catch {
      return payload;
    }
  };
console.log("All logs from Redux:", logs);
console.log("Filtered logs:", filteredLogs);

  const formatLogTime = (timestamp) => {
    try {
      return format(new Date(timestamp * 1000), 'PPP p');
    } catch {
      return 'Invalid Time';
    }
  };

  return (
    <section>
      <div className={`mx-auto p-4 shadow-md rounded ${darkMode ? 'bg-blue-950 text-white' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto">

          {/* Top Controls */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mb-4">
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative w-full sm:w-64">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search logs..."
                  className={`pl-10 pr-4 py-2 text-xs border rounded-md w-full ${
                    darkMode ? 'bg-blue-800 text-white border-gray-600' : 'bg-white border-gray-400'
                  }`}
                />
              </div>

              <Button
                onClick={() => setLiveMode(!liveMode)}
                variant="contained"
                color="success"
                sx={{ bgcolor: '#0ab418' }}
              >
                {liveMode ? <IoMdCheckboxOutline /> : <MdOutlineCheckBoxOutlineBlank />}
                <span className="ml-2 text-white text-[10px]">Live Mode</span>
              </Button>
            </div>

            <Button
              onClick={() => dispatch(fetchLogsByChargeBoxId(chargeBoxId))}
              variant="outlined"
              color="success"
              startIcon={<MdOutlineRefresh />}
            >
              Refresh
            </Button>
          </div>

          {/* Table */}
          <div className="w-[1000px] overflow-x-auto">
            <div
              className="max-h-[600px] overflow-y-auto"
              ref={logContainerRef}
            >
              <table className="min-w-full text-[10px] text-left">
                <thead className={`sticky top-0 z-10 ${darkMode ? 'bg-blue-900 text-gray-200' : 'bg-green-100'}`}>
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
                <tbody>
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
                      <tr key={id} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="px-3 py-2 text-[10px]">{request?.chargeBoxId || response?.chargeBoxId}</td>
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

          {/* Pagination */}
          {!liveMode && totalPages > 1 && (
            <div className="mt-4 flex justify-center items-center gap-2 text-sm">
              <Button size="small" onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))} disabled={currentPage === 1}>
                Prev
              </Button>
              <span>Page {currentPage} of {totalPages}</span>
              <Button size="small" onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages}>
                Next
              </Button>
            </div>
          )}

          {/* Live Controls */}
          {liveMode ? (
            <div className="mt-4 flex items-center gap-4">
              <Typography className="text-sm">Live Entries:</Typography>
              <FormControl size="small">
                <Select
                  value={liveEntryLimit}
                  onChange={(e) => setLiveEntryLimit(Number(e.target.value))}
                >
                  {[10, 30, 50, 100].map((val) => (
                    <MenuItem key={val} value={val}>{val}</MenuItem>
                  ))}
                </Select>
              </FormControl>
              {liveLoading && (
                <span className="text-green-600 animate-pulse text-sm">Refreshing...</span>
              )}
            </div>
          ) : loading && (
            <div role="status" className="flex justify-center items-center mt-4">
              <svg
                aria-hidden="true"
                className="inline w-4 h-4 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600"
                viewBox="0 0 100 101"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                  fill="currentColor"
                />
                <path
                  d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                  fill="currentFill"
                />
              </svg>
              <span className="sr-only">Loading...</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CSMSLogs;
