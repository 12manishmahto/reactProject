
import { useEffect, useState } from 'react';


export default function UsersTable() {
    const [rows, setRows] = useState([]);

    useEffect(() => {
        // One call is enough: JSONPlaceholder returns the user array directly
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(r => r.json())
            .then(setRows)                // same as data => setRows(data)
            .catch(console.error);
    }, []);

    return (
        <div className="table-wrapper">
            <table className="user-table">
                <caption>User List</caption>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map(u => (
                        <tr key={u.id}>
                            <td>{u.id}</td>
                            <td>{u.name}</td>
                            <td>{u.email}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}