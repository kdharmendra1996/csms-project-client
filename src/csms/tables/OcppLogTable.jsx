import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RefreshCw, Download } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { format } from 'date-fns';
import { fetchLogsByChargeBoxId } from '../../hooks/csms/thunk/logThunk';

export default function OcppLogTable() {
  const dispatch = useDispatch();
  const { id: chargeBoxId } = useParams();
  const [search, setSearch] = useState('');

  const { logs, loading } = useSelector((state) => state.ocppLogs);

  useEffect(() => {
    dispatch(fetchLogsByChargeBoxId(chargeBoxId));
  }, [dispatch, chargeBoxId]);

  const groupedLogs = logs.reduce((acc, log) => {
    const id = log.messageId;
    if (!acc[id]) acc[id] = { request: null, response: null };

    if (log.payload.trim().startsWith('2')) {
      acc[id].request = log;
    } else if (log.payload.trim().startsWith('3')) {
      acc[id].response = log;
    } else {
      // Fallback if unknown format
      if (!acc[id].request) acc[id].request = log;
      else acc[id].response = log;
    }

    return acc;
  }, {});

  const filteredLogs = Object.entries(groupedLogs).filter(([key, value]) => {
    const combined = JSON.stringify(value).toLowerCase();
    return combined.includes(search.toLowerCase());
  });

  const formatPayload = (payload) => {
    try {
      const parsed = JSON.parse(payload);
      return JSON.stringify(parsed, null, 2); // Pretty print
    } catch (e) {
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
    <div className="p-6 bg-gray-50 rounded-xl shadow">
      <div className="flex justify-between items-center mb-4">
        <input
          type="text"
          placeholder="Search for logs"
          className="p-2 px-4 w-1/3 border rounded-md shadow-sm focus:outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="flex gap-2 items-center">
          <button className="flex items-center px-3 py-1 text-sm font-semibold bg-green-100 text-green-700 rounded-md shadow-sm border border-green-400">
            ✅ Live Mode
          </button>

          <button
            onClick={() => dispatch(fetchLogsByChargeBoxId(chargeBoxId))}
            className="p-2 bg-white border rounded-md hover:bg-green-50"
          >
            <RefreshCw size={18} className="text-green-600" />
          </button>

          <button className="p-2 bg-white border rounded-md hover:bg-green-50">
            <Download size={18} className="text-green-600" />
          </button>
        </div>
      </div>

      <div className="overflow-auto max-h-[60vh] rounded-md border">
        <table className="min-w-full text-sm text-left bg-white">
          <thead className="bg-gray-100 sticky top-0 z-10">
            <tr>
              <th className="px-3 py-2">ID</th>
              <th className="px-3 py-2">ACTION</th>
              <th className="px-3 py-2">REQUEST</th>
              <th className="px-3 py-2">RESPONSE</th>
              <th className="px-3 py-2">LOG TIME</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="p-4 text-center text-gray-500">
                  Loading...
                </td>
              </tr>
            ) : filteredLogs.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-4 text-center text-gray-400">
                  No logs found.
                </td>
              </tr>
            ) : (
              filteredLogs.map(([messageId, { request, response }], index) => (
                <tr
                  key={messageId}
                  className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                >
                  <td className="px-3 py-2 font-medium">{request?.chargeBoxId || response?.chargeBoxId}</td>
                  <td className="px-3 py-2">{request?.action || response?.action || '-'}</td>
                  <td className="px-3 py-2 whitespace-pre-wrap text-xs break-words max-w-xs">
                    {request ? formatPayload(request.payload) : '-'}
                  </td>
                  <td className="px-3 py-2 whitespace-pre-wrap text-xs break-words max-w-xs">
                    {response ? formatPayload(response.payload) : '-'}
                  </td>
                  <td className="px-3 py-2 text-sm text-gray-700">
                    {formatLogTime(request?.timestamp || response?.timestamp)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
