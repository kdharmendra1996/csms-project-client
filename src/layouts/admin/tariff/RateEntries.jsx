import React, { useEffect } from 'react';
import Paper from '@mui/material/Paper';
import { DataGrid } from '@mui/x-data-grid';
import { PiMoneyFill } from 'react-icons/pi';
import {
  IconTextField,
  InputTable1,
  InputTableIcon,
  SelcetTable,
} from '../../../components/inputs/MUI/TableInput';
import Checkbox from '@mui/material/Checkbox';
import { MdOutlineWatchLater, MdCurrencyRupee } from 'react-icons/md';
import { PlusIcon } from 'lucide-react';
import { FiTrash2 } from 'react-icons/fi';
import CustomButton from '../../../components/CustomButton';



const RateEntries = ({ data = [], setData = () => {} }) => {
  const rows = data;

  // Add default rows on first load if empty
  useEffect(() => {
    if (rows.length === 0) {
      setData([
        {
          id: 1,
          name: "Fixed Rate",
          type: "fixed",
          rate: 0,
          sameForHour: false,
          startHour: "00",
          endHour: "00",
          comment: "",
          isInitial: true,
        },
        {
          id: 2,
          name: "Per-Unit Rate",
          type: "perUnit",
          rate: 0,
          sameForHour: false,
          startHour: "00",
          endHour: "00",
          comment: "",
          isInitial: true,
        },
      ]);
    }
  }, []);

  const handleRowChange = (id, field, value) => {
    setData((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
  };

  const handleAdd = (type) => {
    const newId = rows.length ? Math.max(...rows.map((r) => r.id)) + 1 : 1;
    setData([
      ...rows,
      {
        id: newId,
        name: type === "fixed" ? "Fixed Rate" : "Per-Unit Rate",
        type,
        rate: 0,
        sameForHour: false,
        startHour: "00",
        endHour: "00",
        comment: "",
        isInitial: false,
      },
    ]);
  };

  const handleDelete = (id) => {
    setData((prev) => prev.filter((row) => row.id !== id));
  };

  const getColumns = () => [
    {
      field: "name",
      headerName: "Name",
      width: 130,
      renderCell: ({ row }) => (
        <InputTable1
          label="Name"
          name="name"
          value={row.name}
          onChange={(e) => handleRowChange(row.id, "name", e.target.value)}
          size="medium"
          fullWidth
        />
      ),
    },
    {
      field: "type",
      headerName: "Type",
      width: 140,
    renderCell: ({ row }) => (
  <SelcetTable
    name="type"
    label="Type"
    value={row.type}
    onChange={(e) => handleRowChange(row.id, "type", e.target.value)}
    options={[
      { value: "fixed", label: "Fixed Rate" },
      { value: "perUnit", label: "Per Unit Rate" },
    ]}
    fullWidth
  />
)

    },
    {
      field: "rate",
      headerName: "Rate",
      width: 100,
      renderCell: ({ row }) => (
        <InputTableIcon
          name="rate"
          type="number"
          icon={MdCurrencyRupee}
          value={row.rate}
          onChange={(e) => handleRowChange(row.id, "rate", e.target.value)}
          size="medium"
          fullWidth
        />
      ),
    },
    {
      field: "sameForHour",
      headerName: "Same 24 Hr",
      width: 110,
      renderCell: ({ row }) => (
        <Checkbox
          checked={row.sameForHour}
          onChange={(e) =>
            handleRowChange(row.id, "sameForHour", e.target.checked)
          }
          size="medium"
          color="success"
        />
      ),
    },
    {
      field: "startHour",
      headerName: "Start Hour",
      width: 120,
      renderCell: ({ row }) => (
        <IconTextField
          label="Start"
          icon={MdOutlineWatchLater}
          name="startHour"
          value={row.startHour}
          disabled={!row.sameForHour}
          onChange={(e) =>
            handleRowChange(row.id, "startHour", e.target.value)
          }
          size="medium"
          fullWidth
        />
      ),
    },
    {
      field: "endHour",
      headerName: "End Hour",
      width: 120,
      renderCell: ({ row }) => (
        <IconTextField
          label="End"
          name="endHour"
          icon={MdOutlineWatchLater}
          value={row.endHour}
          disabled={!row.sameForHour}
          onChange={(e) => handleRowChange(row.id, "endHour", e.target.value)}
          size="medium"
          fullWidth
        />
      ),
    },
    {
      field: "comment",
      headerName: "Comment",
      width: 150,
      renderCell: ({ row }) => (
        <InputTable1
          label="Comment"
          name="comment"
          value={row.comment}
          onChange={(e) => handleRowChange(row.id, "comment", e.target.value)}
          size="medium"
          fullWidth
        />
      ),
    },
    {
      field: "action",
      headerName: "",
      width: 80,
      sortable: false,
      align: "center",
      headerAlign: "center",
      renderCell: ({ row }) =>
        !row.isInitial && (
          <button
            className="text-red-600 hover:text-red-800 p-1"
            onClick={() => handleDelete(row.id)}
            title="Delete"
            aria-label="Delete row"
          >
            <FiTrash2 size={16} />
          </button>
        ),
    },
  ];

  return (
    <div className="p-4 bg-white rounded-lg shadow w-full">
      <div className="flex items-center gap-2 text-green-600 mb-4">
        
        <div className="p-2 rounded-lg bg-green-50">
                      <PiMoneyFill className="text-xl" />
                            </div>
        <h2 className="font-semibold text-base text-black sm:text-lg">
          Electric Cost Entries
        </h2>
      </div>

      <div className="overflow-x-auto w-full">
        <div className="min-w-[700px] w-full">
          <Paper
            sx={{
              height: 320,
              width: "100%",
              boxShadow: "none",
              //border: "1px solid #e0e0e0",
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
                 //borderBottom: '1px solid #fff',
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
                 borderBottom: '1px solid #ccc',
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

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <p className="text-xs sm:text-sm text-gray-700">
          <strong>*Note:</strong> Electricity cost charged by the distributor.
        </p>
        <div className="flex flex-wrap gap-2">
          <CustomButton
            variant="contained"
            color="success"
            startIcon={<PlusIcon size={16} />}
            onClick={() => handleAdd("fixed")}
            className="normal-case font-medium rounded-[10px] bg-green-600 hover:bg-green-700 shadow-none"
          >
            Add Fixed Rate
          </CustomButton>
          <CustomButton
            variant="contained"
            color="success"
            startIcon={<PlusIcon size={16} />}
            onClick={() => handleAdd("perUnit")}
            className="normal-case font-medium rounded-[10px] bg-green-600 hover:bg-green-700 shadow-none"
          >
            Add Per-Unit Rate
          </CustomButton>
        </div>
      </div>
    </div>
  );
};

export default RateEntries;


