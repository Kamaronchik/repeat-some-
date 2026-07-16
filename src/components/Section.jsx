import { useState, useEffect } from "react";

function App() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((res) => res.json())
            .then((data) => {
                setUsers(data);
            })
            .catch((error) => {
                console.log(error);
            });
    }, []);

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-4">
                Users
            </h1>

            {users.map((user) => (
                <div
                    key={user.id}
                    className="border p-4 rounded mb-3"
                >
                    <h2 className="font-bold">
                        {user.name}
                    </h2>

                    <p>{user.email}</p>
                </div>
            ))}
        </div>
    );
}

export default App;