import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchAllIdTags,
  fetchOcppTagOverview,
  fetchParentIdTags,
} from '../../hooks/csms/thunk/ocppTagThunk';

import {
  CardContent,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Divider,
} from '@mui/material';

const OverviewFilter = ({ setOverviewData }) => {

  const dispatch = useDispatch();

  const [searchTerm, setSearchTerm] = useState('');
  const [parentIdTag, setParentIdTag] = useState('');
  const [blocked, setBlocked] = useState('');
  const [inTransaction, setInTransaction] = useState('');
 

  const { tags = [], parents = [], loading, error } = useSelector(
    (state) => state.ocppTagId
  );

  const parentIdTagOptions = parents;
  const idTagOptions = tags;

  useEffect(() => {
    dispatch(fetchAllIdTags());
    dispatch(fetchParentIdTags());
  }, [dispatch]);

  useEffect(() => {
    const query = {
      idTag: searchTerm || null,
      parentIdTag: parentIdTag || null,
      blocked: blocked === '' ? 'ALL' : blocked === 'true' ? 'TRUE' : 'FALSE',
      inTransaction:
        inTransaction === ''
          ? 'ALL'
          : inTransaction === 'true'
          ? 'TRUE'
          : 'FALSE',
    };

    dispatch(fetchOcppTagOverview(query)).then((res) => {
      setOverviewData(res?.ocppTagList || []);
    });
  }, [searchTerm, parentIdTag, blocked, inTransaction, dispatch]);

  const selectStyle = {
    borderRadius: '50px',
    fontSize: '9px',
    fontFamily: 'monospace',
    //backgroundColor: '#f0fdf4',
    color: '#0ab418',
    border: '1px solid #0ab418',
  };

  const menuItemStyle = {
    fontSize: '9px',
    fontFamily: 'monospace',
    color: '#0ab418',
  };

  return (
    <div className="bg-white w-3xl">
      <CardContent>
        <div className="flex flex-wrap gap-4 mb-6">
          {/* ID Tag */}
          <FormControl fullWidth className="min-w-[120px] flex-1">
            <InputLabel sx={{ fontSize: '9px' }}>ID Tag</InputLabel>
            <Select
              value={searchTerm}
              label="ID Tag"
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={selectStyle}
            ><MenuItem value="" sx={menuItemStyle}>
  All
</MenuItem>
{idTagOptions.map((item, index) => (
  <MenuItem
    key={item.idTag || index}
    value={item.idTag}
    sx={menuItemStyle}
  >
    {item.idTag}
  </MenuItem>
))}

            </Select>
          </FormControl>

          {/* Parent ID Tag */}
          <FormControl fullWidth className="min-w-[180px] flex-1">
            <InputLabel sx={{ fontSize: '10px' }}>Parent ID Tag</InputLabel>
            <Select
              value={parentIdTag}
              label="Parent ID Tag"
              onChange={(e) => setParentIdTag(e.target.value)}
              sx={selectStyle}
            >
              <MenuItem value="" sx={menuItemStyle}>
                All
              </MenuItem>
              {parentIdTagOptions.map((tag) => (
                <MenuItem key={tag} value={tag} sx={menuItemStyle}>
                  {tag}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Blocked */}
          <FormControl fullWidth className="min-w-[180px] flex-1">
            <InputLabel sx={{ fontSize: '9px' }}>Blocked</InputLabel>
            <Select
              value={blocked}
              label="Blocked"
              onChange={(e) => setBlocked(e.target.value)}
              sx={selectStyle}
            >
              <MenuItem value="" sx={menuItemStyle}>
                All
              </MenuItem>
              <MenuItem value="true" sx={menuItemStyle}>
                Blocked
              </MenuItem>
              <MenuItem value="false" sx={menuItemStyle}>
                Not Blocked
              </MenuItem>
            </Select>
          </FormControl>

          {/* In Transaction */}
          <FormControl fullWidth className="min-w-[180px] flex-1">
            <InputLabel sx={{ fontSize: '9px' }}>In Transaction</InputLabel>
            <Select
              value={inTransaction}
              label="In Transaction"
              onChange={(e) => setInTransaction(e.target.value)}
              sx={selectStyle}
            >
              <MenuItem value="" sx={menuItemStyle}>
                All
              </MenuItem>
              <MenuItem value="true" sx={menuItemStyle}>
                In Transaction
              </MenuItem>
              <MenuItem value="false" sx={menuItemStyle}>
                Idle
              </MenuItem>
            </Select>
          </FormControl>
        </div>
{/*  */}
      </CardContent>
    </div>
  );
};

export default OverviewFilter;
