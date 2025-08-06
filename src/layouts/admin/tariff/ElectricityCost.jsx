

import React from 'react';
import Paper from '@mui/material/Paper';
import { DataGrid } from '@mui/x-data-grid';
import Checkbox from '@mui/material/Checkbox';
import Button from '@mui/material/Button';
import { PiMoneyFill } from 'react-icons/pi';
import { MdCurrencyRupee, MdOutlineWatchLater } from 'react-icons/md';
import { PlusIcon } from 'lucide-react';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';

import {
  IconTextField,
  InputTable1,
  InputTableIcon,
  SelcetTable1,
} from '../../../components/inputs/MUI/TableInput';
import CustomButton from '../../../components/CustomButton';

const ElectricityCost = ({ data = [], setData = () => {} }) => {
  const rows = data;

  const handleRowChange = (id, field, value) => {
    setData(prev =>
      prev.map(row => (row.id === id ? { ...row, [field]: value } : row))
    );
  };

  const handleAddNewEntries = () => {
    const newId = rows.length ? Math.max(...rows.map(r => r.id)) + 1 : 1;
    setData([
      ...rows,
      {
        id: newId,
        name: 'Organizations',
        type: 'perKwh',
        rate: 0,
        sameForHour: false,
        startHour: '',
        endHour: '',
        comment: '',
        isNew: true,
      },
    ]);
  };

  const handleDelete = id => {
    if (rows.length <= 1) return;
    setData(prev => prev.filter(row => row.id !== id));
  };

  const handleEdit = id => {
    console.log('Edit row with id:', id);
  };

  const getColumns = () => [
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
          disabled={row.isNew}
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
          disabled={row.isNew}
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
          onChange={e => handleRowChange(row.id, 'sameForHour', e.target.checked)}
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
          onChange={e => handleRowChange(row.id, 'startHour', e.target.value)}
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
          name="endHour"
          icon={MdOutlineWatchLater}
          value={row.endHour}
          disabled={!row.sameForHour}
          onChange={e => handleRowChange(row.id, 'endHour', e.target.value)}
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
          label="comment"
          name="comment"
          value={row.comment}
          onChange={e => handleRowChange(row.id, 'comment', e.target.value)}
          size="medium"
          fullWidth
        />
      ),
    },
  {
  field: 'action',
  headerName: 'Action', // <-- Show column header
  width: 80,
  sortable: false,
  align: 'center',
  headerAlign: 'center',
  renderCell: ({ row }) => {
    const newRowsCount = rows.filter(r => r.isNew).length;

    return (
      <div className="flex justify-center items-center gap-1 w-full">
        {row.isNew && newRowsCount > 1 ? (
          <button
            className="text-red-600 hover:text-red-800 p-1"
            onClick={() => handleDelete(row.id)}
            title="Delete"
            aria-label="Delete row"
          >
            <FiTrash2 size={16} />
          </button>
        ) : (
          <span className="text-gray-300">
            {/* Empty space to keep column layout consistent */}
            <FiTrash2 size={16} style={{ visibility: 'hidden' }} />
          </span>
        )}
      </div>
    );
  },
}

  ];

  return (
    <div className="p-4 bg-white rounded-lg shadow w-full">
  <div className="flex items-center gap-2 text-green-600 mb-4">
    <div className="p-2 rounded-lg bg-green-50">
                          <PiMoneyFill className="text-xl" />
                                </div>
    
    <h2 className="font-semibold text-lg sm:text-xl text-black">Electricity Cost</h2>
  </div>

      <div className="overflow-x-auto w-full">
    <div className="min-w-[700px] w-full">
      <Paper
        sx={{
          height: 320,
          width: '100%',
          boxShadow: 'none',
         
        }}
      >
          <DataGrid
  rows={rows}
  columns={getColumns()}
  hideFooter
  disableRowSelectionOnClick
  getRowHeight={() => 60}
  sx={{
    border: 'none', // Removes outer border
    borderRadius: 0, //  No rounded corners

    '& .MuiDataGrid-row': {
      maxHeight: '60px !important',
      minHeight: '60px !important',
      '&:hover': {
        backgroundColor: '#d1fae5',
      },
    },

    '& .MuiDataGrid-cell': {
      py: '8px',
      //borderBottom: '1px solid #f3f4f6',
      //borderRight: '1px solid #f3f4f6', // ✅ Show column borders only
      maxHeight: '60px !important',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      '&:focus': {
        outline: 'none !important', // ✅ Remove cell focus
      },
    },

    '& .MuiDataGrid-columnHeaders': {
      backgroundColor: '#f9fafb',
      borderBottom: '1px solid #e5e7eb',
    },

    '& .MuiDataGrid-columnHeader': {
      //borderRight: '1px solid #e5e7eb', // ✅ Vertical divider between headers
      '&:focus': {
        outline: 'none !important', // ✅ Remove header focus
      },
    },

    '& .MuiDataGrid-columnHeaderTitleContainer': {
      overflow: 'hidden', // ✅ Prevents `|` separator
    },

    '& .MuiDataGrid-columnHeaderTitle': {
      fontWeight: 500,
      textTransform: 'uppercase',
      color: 'gray',
      fontSize: '0.875rem',
      whiteSpace: 'nowrap', // ✅ Prevents wrapping & removes "|"
      overflow: 'hidden',
      textOverflow: 'ellipsis',
    },
  }}
/>

        </Paper>
      </div>
      </div>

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
    </div>
  );
};

export default ElectricityCost;

