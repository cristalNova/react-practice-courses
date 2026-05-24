import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import LoginPage from "./pages/Login/LoginPage.jsx";
import AuthProvider from "./context/AuthContext.jsx";
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import ListCoursePage from "./pages/Course/ListCoursePage.jsx";
import AddCoursePage from "./pages/Course/AddCoursePage.jsx";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute.jsx";
import HomePage from "./pages/Home/HomePage.jsx";

const router = createBrowserRouter([
    {
        path: '/login',
        element: <LoginPage />,
    },
    {
        path:'/courses',
        element:
            <ProtectedRoute>
                <ListCoursePage permission="VIEW_COURSES"/>
            </ProtectedRoute>    },
    {
        path:'/create/course',
        element:
            <ProtectedRoute permission="CREATE_COURSE">
                <AddCoursePage />
            </ProtectedRoute>
    },
    {
        path: "/home",
        element: (
            <ProtectedRoute>
                <HomePage />
            </ProtectedRoute>
        ),
    },
])
createRoot(document.getElementById('root')).render(
    <StrictMode>
        <AuthProvider>
            <RouterProvider router={router} />
        </AuthProvider>
    </StrictMode>,
)
