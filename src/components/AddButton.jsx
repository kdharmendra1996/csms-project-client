// import React from "react";
// import { Link } from "react-router-dom";
// import { IoAddCircle } from "react-icons/io5";

// const AddButton = ({ to = "/dashboard", label = "Add Location", className = "" }) => {
//   return (
//     <div className={`flex justify-end mb-4 ${className}`}>
//       <Link
//         to={to}
//         className="flex items-center gap-2 px-4 py-2 green-bg text-white rounded-xl shadow hover:bg-green-400 transition-all duration-200 text-xs font-semibold"
//       >
//         <IoAddCircle size={18} />
//         {label.toUpperCase()}
//       </Link>
//     </div>
//   );
// };

// export default AddButton;
import React from "react";
import { Link as RouterLink } from "react-router-dom";
import { Button, Box } from "@mui/material";
import { IoAddCircle } from "react-icons/io5";

const AddButton = ({ to = "/dashboard", label = "Add Location", className = "" }) => {
  return (
    <Box className={className} display="flex" justifyContent="flex-end" mb={2}>
      <Button
        component={RouterLink}
        to={to}
        variant="contained"
        startIcon={<IoAddCircle size={18} />}
        sx={{
          backgroundColor: "#0ab418",
          color: "white",
          borderRadius: 2,
          fontSize: "0.75rem",
          fontWeight: 600,
          textTransform: "uppercase",
          boxShadow: 2,
          "&:hover": {
            backgroundColor: "#089e14",
          },
        }}
      >
        {label}
      </Button>
    </Box>
  );
};

export default AddButton;
