import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok) {
          throw new Error("Failed to fetch users.");
        }
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return (
      <section className="panel state-panel" aria-live="polite">
        <div className="status-dot loading-dot" />
        <p>Loading users from API...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="panel state-panel" aria-live="assertive">
        <div className="status-dot error-dot" />
        <p className="error">Error: {error}</p>
      </section>
    );
  }

  return (
    <section className="panel">
      <div className="panel-top">
        <h2>Fetched Users</h2>
        <span className="badge">{users.length} Records</span>
      </div>

      <ul className="users-list">
        {users.map((user) => (
          <li key={user.id} className="user-card">
            <div className="avatar" aria-hidden="true">
              {user.name
                .split(" ")
                .map((part) => part[0])
                .join("")
                .slice(0, 2)
                .toUpperCase()}
            </div>
            <div className="user-meta">
              <strong>{user.name}</strong>
              <a href={`mailto:${user.email}`}>{user.email}</a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Users;
