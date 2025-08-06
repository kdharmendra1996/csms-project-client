
// import { FaAward, FaUser } from "react-icons/fa";
// import { MdBarChart } from "react-icons/md";

// export  const dashboard= [
//     {
//       title: "Sales",
//       count: "+3,462",
//       date: "6 May - 7 May",
//       icon: {
//         color: "green",
//         component: <FaAward className="text-xl text-green-500" />,
//       },
//       percentage: {
//         color: "green",
//         text: "+12%",
//       },
//     },
//     {
//       title: "Customers",
//       count: "1,245",
//       date: "6 May - 7 May",
//       icon: {
//         color: "green",
//         component: <FaUser className="text-xl text-green-500" />,
//       },
//       percentage: {
//         color: "green",
//         text: "+8%",
//       },
//     },
//     {
//       title: "Avg. Revenue",
//       count: "$12,480",
//       date: "6 May - 7 May",
//       icon: {
//         color: "yellow",
//         component: <MdBarChart className="text-xl text-yellow-500" />,
//       },
//       percentage: {
//         color: "yellow",
//         text: "+12%",
//       },
//     },
//   ];


export const transactions = [
  {
    id: 1,
    name: 'Rohan Mehta',
    email: 'rohan.mehta@example.com',
    avatar: 'https://i.pravatar.cc/30?u=1',
    status: 'Coming',
    statusColor: 'bg-blue-100 text-blue-800',
    starter: 'Starter',
    date: 'Apr 1, Wed - 3:45 PM',
    paidAt: 'Apr 1, 2025 - 3:45 PM',
  },
  {
    id: 2,
    name: 'Anjali Sharma',
    email: 'anjali.sharma@example.com',
    avatar: 'https://i.pravatar.cc/30?u=2',
    status: 'Complete',
    statusColor: 'bg-green-100 text-green-800',
    starter: 'Pro',
    date: 'Apr 2, Thu - 11:15 AM',
    paidAt: 'Apr 2, 2025 - 11:15 AM',
  },
  {
    id: 3,
    name: 'Vikram Singh',
    email: 'vikram.singh@example.com',
    avatar: 'https://i.pravatar.cc/30?u=3',
    status: 'Pending',
    statusColor: 'bg-orange-100 text-orange-800',
    starter: 'Basic',
    date: 'Apr 3, Fri - 9:30 AM',
    paidAt: 'Apr 3, 2025 - 9:30 AM',
  },
];


  
 export  const users = [
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      avatar: "https://i.pravatar.cc/30?u=1",
      status: "Active",
      statusColor: "green",
      joinedDate: "1 April",
      joinedTime: "Wed, 3:45 PM",
      plan: "Plan A",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane.smith@example.com",
      avatar: "https://i.pravatar.cc/30?u=2",
      status: "Inactive",
      statusColor: "red",
      joinedDate: "2 April",
      joinedTime: "Thu, 11:00 AM",
      plan: "Plan B",
    },
    {
      id: 3,
      name: "Alice Johnson",
      email: "alice.johnson@example.com",
      avatar: "https://i.pravatar.cc/30?u=3",
      status: "Pending",
      statusColor: "orange",
      joinedDate: "3 April",
      joinedTime: "Fri, 9:30 AM",
      plan: "Plan C",
    },
  ];
  

   export  const data = [
    { id: 1, chargePoint: "CP-101", status: "Available", location: "New York", lastSeen: "2025-05-21 10:30" },
    { id: 2, chargePoint: "CP-102", status: "Charging", location: "San Francisco", lastSeen: "2025-05-21 09:45" },
    { id: 3, chargePoint: "CP-103", status: "Faulted", location: "Chicago", lastSeen: "2025-05-20 22:10" },
    { id: 4, chargePoint: "CP-104", status: "Available", location: "Miami", lastSeen: "2025-05-21 11:00" },
    { id: 5, chargePoint: "CP-105", status: "Maintenance", location: "Seattle", lastSeen: "2025-05-21 08:30" },
  ];

export const orgs = [
  {
    pesId: "IND123456",
    fullName: "Powerlogixtech",
    primaryContact: "Rajesh Kumar",
    phoneNumber: "+91-9876543210",
    status: "Active",
    uniqueShortName: "Power",
    uniqueShortCode: "Power001",
    email: "rajesh.kumar@example.in",
    city: "Luckhnow",
    state: "UP",
    updateDate: "2025-05-15",
    createDate: "2024-12-01",
  },
  {
    pesId: "IND654321",
    fullName: "Ambispine Technologies",
    primaryContact: "Priya Sharma",
    phoneNumber: "+91-9123456780",
    status: "Inactive",
    uniqueShortName: "ambi",
    uniqueShortCode: "ambi007",
    email: "priya.sharma@example.in",
    city: "Bangalore",
    state: "Karnataka",
    updateDate: "2025-03-22",
    createDate: "2024-10-10",
  }
];

export const chargePoint= [
  {
    id: "cp-001", // Unique ID
    locationName: "Main Street Station",
    pesId: "PES-0001",
    status: "Active",
    organisation: "ChargeX",
    orgPercentage: 60,
    lcpPercentage: 40,
    fullName: "John Doe",
    phoneNumber: "123-456-7890",
    shortCode: "MAIN001",
    email: "john@chargex.com",
    city: "New York",
    state: "NY",
    type: "Fast",
    createDate: "2025-01-01",
    updateDate: "2025-05-01"
  },
  {
    id: "cp-002",
    locationName: "Downtown Hub",
    pesId: "PES-0002",
    status: "Pending",
    organisation: "ElectraGo",
    orgPercentage: 70,
    lcpPercentage: 30,
    fullName: "Jane Smith",
    phoneNumber: "987-654-3210",
    shortCode: "DOWN001",
    email: "jane@electrago.com",
    city: "San Francisco",
    state: "CA",
    type: "Standard",
    createDate: "2025-03-12",
    updateDate: "2025-05-10"
  },
];

export const locs = [
  {
    pesId: "PES12345",
    locationName: "Mumbai HQ",
    status: "Active",
    organisation: "Tata Consultancy Services",
    orgPercentage: "80%",
    lcpPercentage: "90%",
    fullName: "Rahul Sharma",
    phoneNumber: "+91-9876543210",
    shortCode: "TCS01",
    email: "rahul.sharma@tcs.com",
    city: "Mumbai",
    state: "Maharashtra",
    type: "Corporate",
    createDate: "2023-07-15",
    updateDate: "2024-05-10",
  },
  {
    pesId: "PES67890",
    locationName: "Bangalore Branch",
    status: "Inactive",
    organisation: "Infosys Ltd.",
    orgPercentage: "75%",
    lcpPercentage: "85%",
    fullName: "Anita Mehra",
    phoneNumber: "+91-9123456780",
    shortCode: "INF02",
    email: "anita.mehra@infosys.com",
    city: "Bangalore",
    state: "Karnataka",
    type: "Branch",
    createDate: "2022-11-01",
    updateDate: "2023-12-20",
  },
];

export const chargePoints = [
  {
    id: "512704000000",
    chargePoint: "igv-up32-02-003",
    status: "Online",
    organisation: "Eldeco Elegance RWA",
    location: "Eldeco Elegance RWA",
    locationType: "Public",
    city: "Lucknow",
    state: "Uttar Pradesh",
    registrationStatus: "Active",
    connectorStatus: "0-Available,1-Available",
    model: "PES-T2-7KW-1G",
    offlineSince: null,
    creationDate: "2024-01-27 18:40",
    updationDate: "2025-04-29 12:58",
    statusUpdationDate: "2025-05-29 02:12"
  },
  {
    id: "512704000001",
    chargePoint: "igv-up32-02-004",
    status: "Online",
    organisation: "Eldeco Elegance RWA",
    location: "Eldeco Elegance RWA",
    locationType: "Public",
    city: "Lucknow",
    state: "Uttar Pradesh",
    registrationStatus: "Active",
    connectorStatus: "0-Available,1-Available",
    model: "PES-T2-7KW-1G",
    offlineSince: null,
    creationDate: "2024-01-27 18:41",
    updationDate: "2025-04-29 12:59",
    statusUpdationDate: "2025-05-29 02:13"
  },
  {
    id: "512704000002",
    chargePoint: "igv-up32-02-005",
    status: "Online",
    organisation: "Eldeco Elegance RWA",
    location: "Eldeco Elegance RWA",
    locationType: "Public",
    city: "Lucknow",
    state: "Uttar Pradesh",
    registrationStatus: "Active",
    connectorStatus: "0-Available,1-Available",
    model: "PES-T2-7KW-1G",
    offlineSince: null,
    creationDate: "2024-01-27 18:42",
    updationDate: "2025-04-29 13:00",
    statusUpdationDate: "2025-05-29 02:14"
  }
];



export const operators = [
  {
    "#": 1,
    pesId: "PES-1001",
    createDate: "2024-08-01",
    adminId: "ADM001",
    email: "raj.kumar@example.com",
    enabled: true,
    firstName: "Raj",
    lastName: "Kumar",
    orgId: "ORG123",
    password: "********",
    phoneNumber: "9876543210",
    roleName: "Admin",
    updateDate: "2025-05-20",
    avatar: "https://randomuser.me/api/portraits/men/1.jpg"
  },
  {
    "#": 2,
    pesId: "PES-1002",
    createDate: "2024-09-15",
    adminId: "ADM002",
    email: "priya.sharma@example.com",
    enabled: false,
    firstName: "Priya",
    lastName: "Sharma",
    orgId: "ORG456",
    password: "********",
    phoneNumber: "9123456789",
    roleName: "Operator",
    updateDate: "2025-04-12",
    avatar: "https://randomuser.me/api/portraits/women/2.jpg"
  },
  {
    "#": 3,
    pesId: "PES-1003",
    createDate: "2024-11-10",
    adminId: "ADM003",
    email: "arun.mehta@example.com",
    enabled: true,
    firstName: "Arun",
    lastName: "Mehta",
    orgId: "ORG789",
    password: "********",
    phoneNumber: "9988776655",
    roleName: "Supervisor",
    updateDate: "2025-05-10",
    avatar: "https://randomuser.me/api/portraits/men/3.jpg"
  }
];
