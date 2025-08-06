import { Fragment, useContext, useState } from "react";
import {
  MdElectricCar,
  MdNotificationsActive,
  MdBuild,
  MdUpdate,
} from "react-icons/md";
import { BsClockHistory, BsTrash } from "react-icons/bs";
import { FaRegCheckCircle } from "react-icons/fa";
import { DarkModeContext } from "../theme/DarkModeContext";

const ocppMessages = [
  {
    id: 1,
    icon: <MdElectricCar className="text-green-600 text-xl" />,
    title: "New Charge Session Started",
    message: "Charger ID: #CHG-1023 started at 10:24 AM.",
    time: "2 mins ago",
    bg: "bg-green-50 dark:bg-blue-800",
  },
  {
    id: 2,
    icon: <BsClockHistory className="text-yellow-600 text-xl" />,
    title: "Charge Point Disconnected",
    message: "Charger #CHG-2014 lost connection. Last seen: 09:55 AM",
    time: "15 mins ago",
    bg: "bg-yellow-50 dark:bg-blue-800",
  },
  {
    id: 3,
    icon: <MdElectricCar className="text-red-600 text-xl" />,
    title: "Fault Detected",
    message: "Charger #CHG-2030 reported a Ground Fault.",
    time: "1 hour ago",
    bg: "bg-red-50 dark:bg-blue-800",
  },
  {
    id: 4,
    icon: <MdBuild className="text-blue-600 text-xl" />,
    title: "Maintenance Scheduled",
    message: "Charger #CHG-1050 scheduled for maintenance at 3:00 PM today.",
    time: "45 mins ago",
    bg: "bg-blue-50 dark:bg-blue-800",
  },
  {
    id: 5,
    icon: <FaRegCheckCircle className="text-green-600 text-xl" />,
    title: "Session Completed",
    message: "Charging session for #CHG-1122 ended successfully at 11:15 AM.",
    time: "30 mins ago",
    bg: "bg-green-50 dark:bg-blue-800",
  },
  {
    id: 6,
    icon: <MdUpdate className="text-purple-600 text-xl" />,
    title: "Software Update Available",
    message: "Charger #CHG-1088 has a new firmware update ready to install.",
    time: "5 mins ago",
    bg: "bg-purple-50 dark:bg-blue-800",
  },
];

const userMessages = [
  {
    id: 101,
    name: "John Doe",
    avatar: "https://i.pravatar.cc/150?img=3",
    message: "Hi, when will the charger be available?",
    time: "Just now",
  },
  {
    id: 102,
    name: "Jane Smith",
    avatar: "https://i.pravatar.cc/150?img=5",
    message: "Thanks for the quick maintenance update!",
    time: "5 mins ago",
  },
];

const NotificationPage = () => {
  const [activeTab, setActiveTab] = useState("user");
  const { darkMode } = useContext(DarkModeContext);

  return (
    <Fragment>
      <div
        className={`w-full min-h-screen p-0 ${
          darkMode ? "bg-blue-950 text-blue-100" : "bg-white text-gray-800"
        }`}
      >
        {/* Header */}
        <div
          className={`flex items-center gap-3 px-6 py-4 shadow ${
            darkMode ? "bg-blue-900" : "bg-green-100"
          }`}
        >
          <MdNotificationsActive size={20} className="icons-1" />
          <h2 className="title-1 t-1 ">All Notifications</h2>
        </div>

        {/* Tabs */}
        <div className="flex justify-start gap-3 px-6 mt-3 border-b border-green">
          {["user", "ocpp"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                activeTab === tab
                  ? "border-b-2 border-green t-1 dark:text-green-300"
                  : darkMode
                  ? "text-blue-300 hover:text-white"
                  : "text-gray-800 hover:t-1"
              }`}
            >
              {tab === "user" ? "User Messages" : "OCPP Messages"}
            </button>
          ))}
        </div>

        {/* Scrollable Message List */}
       <ul className={`h-64 overflow-y-auto px-4 py-4 space-y-3 ${darkMode?"d-scrollbar":"t-scrollbar"}`}>
          {activeTab === "user" &&
            userMessages.map((item) => (
           <li
  key={item.id}
  className={`group flex justify-between items-start gap-4 px-4 py-3 rounded-lg transition-all duration-200 shadow-sm ${
    darkMode
      ? "bg-blue-900 hover:bg-blue-800"
      : "bg-white hover:bg-green-50"
  }`}
>
  <div className="flex gap-4">
    <div className="relative">
      <img
        src={item.avatar}
        alt={item.name}
        className="w-11 h-11 rounded-full"
      />
      <span className="absolute top-0 right-0 w-3 h-3 bg-green-400 border-2 border-white dark:border-blue-900 rounded-full" />
    </div>
    <div>
      <h5 className="text-sm font-semibold">{item.name}</h5>
      <p className="text-sm text-gray-700 dark:text-blue-200">{item.message}</p>
      <p className="text-xs text-gray-500 dark:text-blue-400">{item.time}</p>
    </div>
  </div>
  <button
    title="Delete"
    className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-gray-400 hover:text-red-500"
  >
    <BsTrash />
  </button>
</li>

            ))}

          {activeTab === "ocpp" &&
            ocppMessages.map((item) => (
             <li
  key={item.id}
  className={`flex items-start gap-3 p-4 rounded-lg transition-all duration-200 shadow-sm ${item.bg} ${
    darkMode ? "hover:bg-blue-700" : "hover:bg-green-50"
  }`}
>
  {item.icon}
  <div>
    <p className="text-sm font-semibold">{item.title}</p>
    <p className="text-sm text-gray-700 dark:text-blue-200">{item.message}</p>
    <p className="text-xs text-gray-500 dark:text-blue-400">{item.time}</p>
  </div>
</li>

            ))}
        </ul>
      </div>
    </Fragment>
  );
};

export default NotificationPage;
