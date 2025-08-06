
import React, { useState } from 'react';
import Accordion from '../../../components/Accordion/Accordion';
import { MdContacts } from 'react-icons/md';
import { DataGrid } from '@mui/x-data-grid';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
import { motion, AnimatePresence } from 'framer-motion';

const RateCalculationTable = () => {
    const theme = useTheme();
    const [isPersonAccordionOpen, setIsPersonAccordionOpen] = useState(false);
    const [selectedUnit, setSelectedUnit] = useState('1kwh');
    const [direction, setDirection] = useState(1); // 1 for right, -1 for left

    // Define the unit buttons
    const unitButtons = [
        { label: '1kWh', value: '1kwh' },
        { label: '5kWh', value: '5kwh' },
        { label: '30kWh', value: '30kwh' },
        { label: '60kWh', value: '60kwh' }
    ];
    const handleUnitChange = (newUnit) => {
        const currentIndex = unitButtons.findIndex(btn => btn.value === selectedUnit);
        const newIndex = unitButtons.findIndex(btn => btn.value === newUnit);
        setDirection(newIndex > currentIndex ? 1 : -1);
        setSelectedUnit(newUnit);
    };

    const formatCurrency = (value) => {
        if (typeof value !== 'number') return '0.00';
        return value.toFixed(2);
    };

    // Sample data for each unit type
    const unitData = {
        '1kwh': [
            { id: 1, timeSlot: '00:00-06:00', electricityCost: 5.00, perUnitCost: 5.50, totalUnitCost: 5.50, margin: 0.50, finalCost: 6.00, finalCostWithTax: 6.30 },
            { id: 2, timeSlot: '06:00-12:00', electricityCost: 6.00, perUnitCost: 6.50, totalUnitCost: 6.50, margin: 0.50, finalCost: 7.00, finalCostWithTax: 7.35 },
            { id: 3, timeSlot: '12:00-18:00', electricityCost: 7.00, perUnitCost: 7.50, totalUnitCost: 7.50, margin: 0.50, finalCost: 8.00, finalCostWithTax: 8.40 },
            { id: 4, timeSlot: '18:00-24:00', electricityCost: 6.50, perUnitCost: 7.00, totalUnitCost: 7.00, margin: 0.50, finalCost: 7.50, finalCostWithTax: 7.88 }
        ],
        '5kwh': [
            { id: 1, timeSlot: '00:00-06:00', electricityCost: 4.50, perUnitCost: 5.00, totalUnitCost: 25.00, margin: 2.50, finalCost: 27.50, finalCostWithTax: 28.88 },
            { id: 2, timeSlot: '06:00-12:00', electricityCost: 5.50, perUnitCost: 6.00, totalUnitCost: 30.00, margin: 2.50, finalCost: 32.50, finalCostWithTax: 34.13 },
            { id: 3, timeSlot: '12:00-18:00', electricityCost: 6.50, perUnitCost: 7.00, totalUnitCost: 35.00, margin: 2.50, finalCost: 37.50, finalCostWithTax: 39.38 },
            { id: 4, timeSlot: '18:00-24:00', electricityCost: 6.00, perUnitCost: 6.50, totalUnitCost: 32.50, margin: 2.50, finalCost: 35.00, finalCostWithTax: 36.75 }
        ],
        '30kwh': [
            { id: 1, timeSlot: '00:00-06:00', electricityCost: 4.00, perUnitCost: 4.50, totalUnitCost: 135.00, margin: 15.00, finalCost: 150.00, finalCostWithTax: 157.50 },
            { id: 2, timeSlot: '06:00-12:00', electricityCost: 5.00, perUnitCost: 5.50, totalUnitCost: 165.00, margin: 15.00, finalCost: 180.00, finalCostWithTax: 189.00 },
            { id: 3, timeSlot: '12:00-18:00', electricityCost: 6.00, perUnitCost: 6.50, totalUnitCost: 195.00, margin: 15.00, finalCost: 210.00, finalCostWithTax: 220.50 },
            { id: 4, timeSlot: '18:00-24:00', electricityCost: 5.50, perUnitCost: 6.00, totalUnitCost: 180.00, margin: 15.00, finalCost: 195.00, finalCostWithTax: 204.75 }
        ],
        '60kwh': [
            { id: 1, timeSlot: '00:00-06:00', electricityCost: 3.50, perUnitCost: 4.00, totalUnitCost: 240.00, margin: 30.00, finalCost: 270.00, finalCostWithTax: 283.50 },
            { id: 2, timeSlot: '06:00-12:00', electricityCost: 4.50, perUnitCost: 5.00, totalUnitCost: 300.00, margin: 30.00, finalCost: 330.00, finalCostWithTax: 346.50 },
            { id: 3, timeSlot: '12:00-18:00', electricityCost: 5.50, perUnitCost: 6.00, totalUnitCost: 360.00, margin: 30.00, finalCost: 390.00, finalCostWithTax: 409.50 },
            { id: 4, timeSlot: '18:00-24:00', electricityCost: 5.00, perUnitCost: 5.50, totalUnitCost: 330.00, margin: 30.00, finalCost: 360.00, finalCostWithTax: 378.00 }
        ]
    };

    const columns = [
        { field: 'timeSlot', headerName: 'Time Slot', width: 150 },
        { field: 'electricityCost', headerName: 'Electricity Cost (₹)', width: 150, type: 'number' },
        { field: 'perUnitCost', headerName: 'Per Unit Cost (₹)', width: 150, type: 'number' },
        { field: 'totalUnitCost', headerName: 'Total Unit Cost (₹)', width: 150, type: 'number' },
        { field: 'margin', headerName: 'Margin (₹)', width: 120, type: 'number' },
        { field: 'finalCost', headerName: 'Final Cost (₹)', width: 150, type: 'number' },
        {
            field: 'finalCostWithTax',
            headerName: 'Final Cost with Tax (5%) (₹)',
            width: 200,
            type: 'number',
            valueFormatter: (params) => params.value?.toFixed(2)
        }
    ];
    // Animation variants
    const variants = {
        enter: (direction) => ({
            x: direction > 0 ? 1000 : -1000,
            opacity: 0
        }),
        center: {
            x: 0,
            opacity: 1
        },
        exit: (direction) => ({
            x: direction < 0 ? 1000 : -1000,
            opacity: 0
        })
    };

    return (
        <div className="mb-4">
            <Accordion
                isOpen={isPersonAccordionOpen}
                toggle={() => setIsPersonAccordionOpen(!isPersonAccordionOpen)}
                icon={<MdContacts size={16} />}
                title="Example Rate Calculation Without (Connection Fee)"
            >
                <div className="space-y-4">
                    <div className="flex flex-wrap gap-5  bg-gray-100 p-4">
                        {unitButtons.map((btn) => (
                            <Button
                                key={btn.value}
                                variant={selectedUnit === btn.value ? 'contained' : 'outlined'}
                                size="small"
                                onClick={() => handleUnitChange(btn.value)}
                                sx={{
                                    color: selectedUnit === btn.value ? 'white' : 'rgb(35, 215, 35)',
                                    backgroundColor: selectedUnit === btn.value ? '#0ab418' : 'transparent',
                                    borderColor: '#0ab418)',
                                    '&:hover': {
                                        backgroundColor: selectedUnit === btn.value ? 'rgb(4, 120, 4)' : 'rgb(4, 120, 4)',
                                        borderColor: 'rgb(4, 120, 4)',
                                    },
                                    textTransform: 'none',
                                    fontWeight: 500,
                                    borderRadius: '8px',
                                    padding: '6px 12px',
                                    transition: 'all 0.3s ease',
                                }}
                            >
                                {btn.label}
                            </Button>
                        ))}
                    </div>

                    <div className="relative overflow-hidden" style={{ height: '400px' }}>
                        <AnimatePresence custom={direction} initial={false}>
                            <motion.div
                                key={selectedUnit}
                                custom={direction}
                                variants={variants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ type: 'tween', ease: 'easeInOut', duration: 0.3 }}
                                className="absolute w-full"
                            >
                                <Paper sx={{ height: 400, width: '100%' }}>
                                    <DataGrid
                                        rows={unitData[selectedUnit] || []}
                                        columns={columns}
                                        pageSizeOptions={[5, 10]}
                                        checkboxSelection={false}
                                        sx={{
                                            border: 0,
                                            '& .MuiDataGrid-cell': {
                                                fontWeight: 300,
                                                fontSize: '12px',
                                                py: 1,
                                            },
                                            '& .MuiDataGrid-columnHeaders': {
                                               
                                                fontWeight: 500,
                                                py: 1,
                                                textTransform: 'uppercase',
                                                color: 'gray'
                                            }
                                        }}
                                    />
                                </Paper>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </Accordion>
        </div>
    );
};

export default RateCalculationTable;