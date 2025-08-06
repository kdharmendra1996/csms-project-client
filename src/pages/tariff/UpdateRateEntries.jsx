import React, { useEffect, useState } from 'react';
import Paper from '@mui/material/Paper';
import { DataGrid } from '@mui/x-data-grid';
import Checkbox from '@mui/material/Checkbox';
import Button from '@mui/material/Button';
import { PiMoneyFill } from 'react-icons/pi';
import { MdCurrencyRupee, MdOutlineWatchLater } from 'react-icons/md';
import { PlusIcon, Edit } from 'lucide-react';
import { FiTrash2 } from 'react-icons/fi';

import {
  IconTextField,
  InputTable1,
  InputTableIcon,
  SelcetTable,
} from '../../components/inputs/MUI/TableInput';
import CustomButton from '../../components/CustomButton';

const UpdateRateEntries = ({
  data = [],
  setData = () => {},
  isEditable = false,
}) => {
  const [isEditMode, setIsEditMode] = useState(false);

  const rows = data.map((item, index) => ({
    id: item.id ?? `${item.type || 'entry'}-${index}`,
    ...item,
  }));

  useEffect(() => {
    if (rows.length === 0 && isEditable) {
      setData([
        {
          id: 1,
          name: 'Fixed Rate',
          type: 'fixed',
          rate: 0,
          sameForHour: false,
          startHour: '00',
          endHour: '00',
          comment: '',
          isInitial: true,
        },
        {
          id: 2,
          name: 'Per-Unit Rate',
          type: 'perUnit',
          rate: 0,
          sameForHour: false,
          startHour: '00',
          endHour: '00',
          comment: '',
          isInitial: true,
        },
      ]);
    }
  }, []);

  const handleRowChange = (id, field, value) => {
    setData(prev =>
      prev.map(row => (row.id === id ? { ...row, [field]: value } : row))
    );
  };

  const handleAddRow = type => {
    if (!isEditable) return;
    const newId = rows.length ? Math.max(...rows.map(r => +r.id || 0)) + 1 : 1;
    const newRow = {
      id: newId,
      name: type === 'fixed' ? 'Fixed Rate' : 'Per-Unit Rate',
      type,
      rate: 0,
      sameForHour: false,
      startHour: '00',
      endHour: '00',
      comment: '',
      isInitial: false,
    };
    setData(prev => [...prev, newRow]);
    setIsEditMode(true);
  };

  const handleDeleteRow = id => {
    if (!isEditable) return;
    setData(prev => prev.filter(row => row.id !== id));
  };

 const columnsViewMode = [
  {
    field: 'name',
    headerName: 'Name',
    width: 130,
    renderCell: ({ row }) => (
      <span className="text-xs font-medium capitalize text-gray-800">
        {row.name || '-'}
      </span>
    ),
  },
  {
    field: 'type',
    headerName: 'Type',
    width: 140,
    renderCell: ({ row }) => (
      <span className="text-xs font-medium capitalize text-gray-700">
        {row.type || '-'}
      </span>
    ),
  },
  {
  field: 'rate',
  headerName: 'Rate',
  width: 100,
  renderCell: ({ row }) => (
    <span className="text-[10px] font-semibold text-grey-700">
      {row.rate != null ? `₹ ${row.rate}` : '-'}
    </span>
  ),
},
  {
    field: 'sameForHour',
    headerName: 'Same 24 Hr',
    width: 110,
    renderCell: ({ row }) => (
       <Checkbox
             checked={row.sameForHour}
             onChange={e =>
               handleRowChange(row.id, 'sameForHour', e.target.checked)
             }
             size="medium"
             color="success"
           />
    ),
  },
  {
    field: 'startHour',
    headerName: 'Start Hour',
    width: 120,
    renderCell: ({ row }) => (
      <span className="text-sm text-gray-600">
        {row.startHour || '-'}
      </span>
    ),
  },
  {
    field: 'endHour',
    headerName: 'End Hour',
    width: 120,
    renderCell: ({ row }) => (
      <span className="text-sm text-gray-600">
        {row.endHour || '-'}
      </span>
    ),
  },
  {
    field: 'comment',
    headerName: 'Comment',
    width: 150,
    renderCell: ({ row }) => (
      <span className="text-sm text-gray-500 italic">
        {row.comment || '-'}
      </span>
    ),
  },
  {
    field: 'action',
    headerName: 'Action',
    width: 80,
    align: 'center',
    headerAlign: 'center',
    sortable: false,
    renderCell: ({ row }) =>
      isEditable && !row.isInitial && (
        <button
          onClick={() => setIsEditMode(true)}
          className="text-green-600 hover:text-green-800 p-1 transition duration-150"
          title="Edit"
        >
          <Edit size={16} />
        </button>
      ),
  },
];

  const columnsEditMode = [
    {
      field: 'name',
      headerName: 'Name',
      width: 130,
      renderCell: ({ row }) => (
        <InputTable1
          value={row.name}
          onChange={e => handleRowChange(row.id, 'name', e.target.value)}
          label="Name"
          fullWidth
        />
      ),
    },
    {
      field: 'type',
      headerName: 'Type',
      width: 140,
      renderCell: ({ row }) => (
        <SelcetTable
          value={row.type}
          onChange={e => handleRowChange(row.id, 'type', e.target.value)}
          options={[
            { value: 'fixed', label: 'Fixed Rate' },
            { value: 'perUnit', label: 'Per Unit Rate' },
          ]}
          label="Type"
          fullWidth
        />
      ),
    },
    {
      field: 'rate',
      headerName: 'Rate',
      width: 100,
      renderCell: ({ row }) => (
        <InputTableIcon
          icon={MdCurrencyRupee}
          value={row.rate}
          onChange={e => handleRowChange(row.id, 'rate', e.target.value)}
          fullWidth
        />
      ),
    },
    {
      field: 'sameForHour',
      headerName: 'Same 24 Hr',
      width: 110,
      renderCell: ({ row }) => (
        <Checkbox
          checked={row.sameForHour}
          onChange={e => handleRowChange(row.id, 'sameForHour', e.target.checked)}
          color="success"
        />
      ),
    },
    {
      field: 'startHour',
      headerName: 'Start Hour',
      width: 120,
      renderCell: ({ row }) => (
        <IconTextField
          icon={MdOutlineWatchLater}
          value={row.startHour}
          onChange={e => handleRowChange(row.id, 'startHour', e.target.value)}
          disabled={!row.sameForHour}
          label="Start"
          fullWidth
        />
      ),
    },
    {
      field: 'endHour',
      headerName: 'End Hour',
      width: 120,
      renderCell: ({ row }) => (
        <IconTextField
          icon={MdOutlineWatchLater}
          value={row.endHour}
          onChange={e => handleRowChange(row.id, 'endHour', e.target.value)}
          disabled={!row.sameForHour}
          label="End"
          fullWidth
        />
      ),
    },
    {
      field: 'comment',
      headerName: 'Comment',
      width: 150,
      renderCell: ({ row }) => (
        <InputTable1
          value={row.comment}
          onChange={e => handleRowChange(row.id, 'comment', e.target.value)}
          label="Comment"
          fullWidth
        />
      ),
    },
    {
      field: 'action',
      headerName: '',
      width: 80,
      renderCell: ({ row }) =>
        isEditable && !row.isInitial && (
          <button
            onClick={() => handleDeleteRow(row.id)}
            className="text-red-600 hover:text-red-800 p-1"
            title="Delete"
          >
            <FiTrash2 size={16} />
          </button>
        ),
    },
  ];

  return (
    <div className="p-4 bg-white rounded-lg shadow w-full">
      <div className="flex items-center gap-2 text-green-600 mb-4">
        <PiMoneyFill className="text-xl" />
        <h2 className="font-semibold text-base sm:text-lg">Rate Entries</h2>
      </div>

      <Paper sx={{ height: 320, boxShadow: 'none', width: '100%' }}>
        <DataGrid
  rows={rows}
  columns={isEditMode ? columnsEditMode : columnsViewMode}
  hideFooter
  disableRowSelectionOnClick
  getRowHeight={() => 60}
  sx={{
    border: 'none',
    '& .MuiDataGrid-row': {
      maxHeight: '60px !important',
      minHeight: '60px !important',
      '&:hover': {
        backgroundColor: '#ecfdf5', // light green on hover
      },
    },
    '& .MuiDataGrid-cell': {
      py: '8px',
      maxHeight: '60px !important',
      display: 'flex',
      alignItems: 'center',
      '&:focus': { outline: 'none' },
    },
    '& .MuiDataGrid-columnHeaders': {
      backgroundColor: '#d1fae5', // green header background
      borderBottom: '1px solid #ccc',
    },
    '& .MuiDataGrid-columnHeaderTitle': {
      fontWeight: 500,
      textTransform: 'uppercase',
      color: '#0ab418', // dark green text
      fontSize: '0.75rem',
    },
  }}
/>

      </Paper>

      {isEditable && (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mt-4">
          <p className="text-xs sm:text-sm text-gray-700">
            <strong>*Note:</strong> Additional rate types may vary by location.
          </p>
          <div className="flex flex-wrap gap-2">
            <CustomButton
              variant="contained"
              color="success"
              startIcon={<PlusIcon size={16} />}
              onClick={() => handleAddRow('fixed')}
              className="normal-case font-medium rounded-[10px] bg-green-600 hover:bg-green-700 shadow-none"
            >
              Add Fixed Rate
            </CustomButton>
            <CustomButton
              variant="contained"
              color="success"
              startIcon={<PlusIcon size={16} />}
              onClick={() => handleAddRow('perUnit')}
              className="normal-case font-medium rounded-[10px] bg-green-600 hover:bg-green-700 shadow-none"
            >
              Add Per-Unit Rate
            </CustomButton>
          </div>
        </div>
      )}
    </div>
  );
};

export default UpdateRateEntries;
