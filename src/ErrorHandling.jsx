import { createBrowserRouter , Route, RouterProvider } from "react-router-dom";
import Users from "./Users";
import ErrorPage from "./ErrorPage";

const router = createBrowserRouter ([
    {
        path: "/users",
        element: <users />,
        loader: async () => {
            throw new Error("Failed to load users");   //this will display the error only for the /users
        },
        errorElement: <ErrorPage />, //to display it to the users as fallback UI
    },
]);

function ErrorHandling() {
    return <RouterProvider router={router} />
}

export default ErrorHandling;