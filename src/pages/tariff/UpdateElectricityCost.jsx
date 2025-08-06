import React, { useState } from 'react';
import Paper from '@mui/material/Paper';
import { DataGrid } from '@mui/x-data-grid';
import Checkbox from '@mui/material/Checkbox';
import Button from '@mui/material/Button';
import { PiMoneyFill } from 'react-icons/pi';
import { MdCurrencyRupee, MdOutlineWatchLater } from 'react-icons/md';
import { Edit, PlusIcon } from 'lucide-react';
import { FiTrash2 } from 'react-icons/fi';

import {
  IconTextField,
  InputTable1,
  InputTableIcon,
  SelcetTable1,
} from '../../components/inputs/MUI/TableInput';
import CustomButton from '../../components/CustomButton';

const UpdateElectricityCost = ({
  data = [],
  setData = () => {},
  isEditable = false,
}) => {
  const rows = data.map((item, index) => ({
    id: item.id ?? `${item.name || 'item'}-${index}`,
    ...item,
  }));

  const [isEditMode, setIsEditMode] = useState(false);

  const handleRowChange = (id, field, value) => {
    setData(prev =>
      prev.map(row => (row.id === id ? { ...row, [field]: value } : row))
    );
  };

  const handleAddNewEntries = () => {
    const newId =
      rows.length && typeof rows[0].id === 'number'
        ? Math.max(...rows.map(r => +r.id || 0)) + 1
        : Date.now();
    const newRow = {
      id: newId,
      name: 'Electricity',
      type: 'perKwh',
      rate: 0,
      sameForHour: false,
      startHour: '',
      endHour: '',
      comment: '',
      isNew: true,
    };
    setData(prev => [...prev, newRow]);
    setIsEditMode(true);
  };

  const handleDelete = id => {
    if (rows.length <= 1) return;
    setData(prev => prev.filter(row => row.id !== id));
  };

const getColumnsText = () => [
  {
    field: 'name',
    headerName: 'Name',
    width: 140,
    renderCell: ({ row }) => (
      <span className="text-xs font-medium capitalize text-gray-800">{row.name || '-'}</span>
    ),
  },
  {
    field: 'type',
    headerName: 'Type',
    width: 140,
    renderCell: ({ row }) => (
      <span className="text-xs font-medium text-gray-600">{row.type || '-'}</span>
    ),
  },
  {
    field: 'rate',
    headerName: 'Rate',
    width: 100,
    renderCell: ({ row }) => (
      <span className="text-[10px] font-semibold text-gray-700"> {row.rate != null ? `₹ ${row.rate}` : '-'}</span>
    ),
  },
  {
    field: 'sameForHour',
    headerName: 'Same 24 Hr',
    width: 120,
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
    width: 110,
    renderCell: ({ row }) => (
      <span className="text-xs font-medium text-gray-600">{row.startHour || '-'}</span>
    ),
  },
  {
    field: 'endHour',
    headerName: 'End Hour',
    width: 110,
    renderCell: ({ row }) => (
      <span className="text-xs font-medium text-gray-600">{row.endHour || '-'}</span>
    ),
  },
  {
    field: 'comment',
    headerName: 'Comment',
    width: 120,
    renderCell: ({ row }) => (
      <span className="text-xs font-light text-gray-500 italic">{row.comment || '-'}</span>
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
      isEditable && (
        <button
          className="text-green-600 hover:text-green-800 p-1 transition duration-200"
          title="Edit"
          onClick={() => setIsEditMode(true)}
        >
          <Edit size={16} />
        </button>
      ),
  },
];


  const getColumnsField = () => [
    {
      field: 'name',
      headerName: 'Name',
      width: 140,
      renderCell: ({ row }) => (
        <InputTable1
          label="Name"
          name="name"
          value={row.name}
          onChange={e => handleRowChange(row.id, 'name', e.target.value)}
          size="medium"
          fullWidth
        />
      ),
    },
    {
      field: 'type',
      headerName: 'Type',
      width: 140,
      renderCell: ({ row }) => (
        <SelcetTable1
          label="Type"
          name="type"
          value={row.type}
          onChange={e => handleRowChange(row.id, 'type', e.target.value)}
          options={[
            { value: 'perKwh', label: 'per Kwh' },
            { value: 'perMinute', label: 'per Minute' },
          ]}
          size="medium"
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
          name="rate"
          type="number"
          icon={MdCurrencyRupee}
          value={row.rate}
          onChange={e => handleRowChange(row.id, 'rate', e.target.value)}
          size="medium"
          fullWidth
        />
      ),
    },
    {
      field: 'sameForHour',
      headerName: 'Same 24 Hr',
      width: 120,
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
      width: 110,
      renderCell: ({ row }) => (
        <IconTextField
          label="Start"
          icon={MdOutlineWatchLater}
          name="startHour"
          value={row.startHour}
          disabled={!row.sameForHour}
          onChange={e =>
            handleRowChange(row.id, 'startHour', e.target.value)
          }
          size="medium"
          fullWidth
        />
      ),
    },
    {
      field: 'endHour',
      headerName: 'End Hour',
      width: 110,
      renderCell: ({ row }) => (
        <IconTextField
          label="End"
          icon={MdOutlineWatchLater}
          name="endHour"
          value={row.endHour}
          disabled={!row.sameForHour}
          onChange={e =>
            handleRowChange(row.id, 'endHour', e.target.value)
          }
          size="medium"
          fullWidth
        />
      ),
    },
    {
      field: 'comment',
      headerName: 'Comment',
      width: 120,
      renderCell: ({ row }) => (
        <InputTable1
          label="Comment"
          name="comment"
          value={row.comment}
          onChange={e =>
            handleRowChange(row.id, 'comment', e.target.value)
          }
          size="medium"
          fullWidth
        />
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
        isEditable && (
          <button
            className="text-red-600 hover:text-red-800 p-1"
            onClick={() => handleDelete(row.id)}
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
        <PiMoneyFill className="text-xl sm:text-2xl" />
        <h2 className="font-semibold text-lg sm:text-xl">
          Update Electricity Cost
        </h2>
      </div>

      <div className="overflow-x-auto w-full">
        <div className="min-w-[700px] w-full">
          <Paper sx={{ height: 320, width: '100%', boxShadow: 'none' }}>
           
            <DataGrid
  rows={rows}
  columns={isEditMode ? getColumnsField() : getColumnsText()}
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
        </div>
      </div>

      {isEditable && (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mt-4">
          <p className="text-sm text-gray-700">
            <strong>*Note:</strong> Electricity cost charged by the distributor.
          </p>
          <CustomButton
            variant="contained"
            onClick={handleAddNewEntries}
            color="success"
            startIcon={<PlusIcon size={16} />}
            className="normal-case font-medium rounded-[10px] bg-green-600 hover:bg-green-700 shadow-none"
            size="medium"
          >
            Add New Entry
          </CustomButton>
        </div>
      )}
    </div>
  );
};

export default UpdateElectricityCost;
