import { useEffect,useState } from "react";
import axios from "axios";
function UserList({
  searchTerm,
  onDelete,
  onEdit,
  onSearchChange,
}) {
  const [users, setUsers] = useState([]);

  useEffect(()=>{
    const data = async () => {
      const response = await axios.get("http://localhost:8080/getAllUsers");
      console.log(response.data);
      setUsers(response.data);
    };
    data();
  }, []);
  return (
    <section className="user-list" aria-labelledby="users-title">
      <div className="list-toolbar">
        <div>
          <h2 id="users-title">Users</h2>
          {/* <p>{users.length} record(s) found</p> */}
        </div>
        <label className="search-field">
          <span>Search users</span>
          <input
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search name"
            type="search"
            value={searchTerm}
          />
        </label>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => 
            user.name.toLowerCase().includes(searchTerm.toLowerCase())?
            (
              <UserRow
                key={user.id}
                user={user}
                onDelete={onDelete}
                onEdit={onEdit}
              />
            ):null)}
          </tbody>
        </table>

        {/* {users.length === 0 && (
          <div className="empty-state">
            No users match your search. Try another keyword.
          </div>
        )} */}
      </div>
    </section>
  );
}

function UserRow({ user, onDelete, onEdit }) {
  return (
    <tr>
      <td data-label="Name">
        <strong>{user.name}</strong>
      </td>
      <td data-label="Email">{user.email}</td>
      <td data-label="Role">{user.role}</td>
      <td data-label="Actions">
        <div className="action-buttons">
          <button type="button" onClick={() => onEdit(user)}>
            Edit
          </button>
          <button
            className="danger-button"
            type="button"
            onClick={() => onDelete(user.id)}
          >
            Delete
          </button>
        </div>
      </td>
    </tr>
  );
}

export default UserList;
