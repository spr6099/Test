src/
│
├── api/
│   ├── axiosInstance.js        # Axios base config + interceptors
│   └── taskApi.js              # Task CRUD API calls
│
├── app/
│   ├── store.js                # Global store (Context / Redux optional)
│
├── assets/
│   ├── images/
│   └── icons/
│
├── components/
│   ├── common/
│   │   ├── Button.jsx
│   │   ├── Modal.jsx
│   │   ├── Loader.jsx
│   │   ├── Skeleton.jsx
│   │   └── Toast.jsx
│   │
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   └── Layout.jsx
│   │
│   └── tasks/
│       ├── TaskCard.jsx
│       ├── TaskFilter.jsx
│       ├── TaskSearch.jsx
│       └── TaskPagination.jsx
│
├── contexts/
│   └── AuthContext.jsx         # JWT auth + user state
│
├── hooks/
│   ├── useAuth.js
│   ├── useDebounce.js
│   └── useFetch.js
│
├── pages/
│   ├── auth/
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   │
│   ├── dashboard/
│   │   └── Dashboard.jsx
│   │
│   └── tasks/
│       ├── TaskList.jsx
│       ├── CreateTask.jsx
│       └── EditTask.jsx
│
├── routes/
│   ├── AppRoutes.jsx
│   └── ProtectedRoute.jsx
│
├── services/
│   ├── authService.js
│   └── taskService.js
│
├── utils/
│   ├── constants.js
│   ├── helpers.js
│   └── storage.js              # LocalStorage helpers
│
├── styles/
│   ├── global.css
│   └── theme.js                # Material UI theme (optional)
│
├── App.jsx
├── main.jsx
└── index.css
