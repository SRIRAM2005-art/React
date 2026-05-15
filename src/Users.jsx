import { useLoaderData } from "react-router-dom";

export default function Users () {
    const Users = useLoaderData();

    return (
        <>
        <h2>User List </h2>
        <ul>
            {Users.map((user) => (
            <li key = {user.id}>{user.name}</li>
            ))}
        </ul>
        </>
    )
}