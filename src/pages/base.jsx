import React, { useContext } from 'react'
import { DarkModeContext } from '../theme/DarkModeContext'

const Charging = () => {
    const { darkMode } = useContext(DarkModeContext);
    
  return (
    <>
   <div className="relative min-h-screen overflow-hidden">
  {!darkMode && <div className="triangle-half absolute inset-0 z-0" />}

  <div
    className={`relative z-10 transition-colors duration-300 p-4 md:p-6 lg:p-8 ${
      darkMode
        ? "bg-gradient-to-br from-blue-950 to-blue-700 text-white"
        : ""
    }`}
  >
<div>

</div>
</div>
</div>
    </>
  )
}

export default Charging