import { useMemo, useState, useEffect } from 'react';
import DashboardHeader from './components/DashboardHeader';
import UserForm from './components/UserForm';
import UserList from './components/UserList';
import { emptyForm, initialUsers } from './data/users';
import './App.css';
import axios from 'axios';

function App() {
  const [users, setUsers] = useState(initialUsers);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(()=>{
    const data = async () => {
      const response = await axios.get("http://localhost:8080/getAllUsers");
      console.log(response.data);
      setUsers(response.data);
    };
    data();
  }, []);

  const filteredUsers = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) {
      return users;
    }

    return users.filter((user) =>
      [user.name, user.email, user.role, user.status].some((value) =>
        value.toLowerCase().includes(query)
      )
    );
  }, [searchTerm, users]);

  const stats = useMemo(
    () => ({
      total: users.length,
      active: users.filter((user) => user.status === 'Active').length,
      admins: users.filter((user) => user.role === 'Admin').length,
    }),
    [users]
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextUser = {
      ...formData,
      name: formData.name.trim(),
      email: formData.email.trim(),
    };

    if (!nextUser.name || !nextUser.email) {
      return;
    } 

    if (editingId) {
      setUsers((currentUsers) =>
        currentUsers.map((user) =>
          user.id === editingId ? { ...nextUser, id: editingId } : user
        )
      );
      setEditingId(null);
    } else {
      setUsers((currentUsers) => [
        ...currentUsers,
        { ...nextUser, id: Date.now() },
      ]);
    }
    console.log("check"+JSON.stringify({...formData, id: editingId}));
    if(editingId!==null){
    await axios.put('http://localhost:8080/updateUser', {...formData, id: editingId}).catch((error) => {
      console.error('Error adding/updating user:', error);
    });
    }else{
      await axios.post('http://localhost:8080/userCreation', formData).catch((error) => {
        console.error('Error adding/updating user:', error);
      });
    }
    setFormData(emptyForm);
  };

  const handleEdit = (user) => {
    setEditingId(user.id);
    setFormData({
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
    });
  };

  const handleDelete = async (id) => {
    setUsers((currentUsers) => currentUsers.filter((user) => user.id !== id));
    await axios.delete(`http://localhost:8080/deleteUser/${id}`).catch((error) => {
      console.error('Error deleting user:', error);
    });
    if (editingId === id) {
      setEditingId(null);
      setFormData(emptyForm);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData(emptyForm);
  };

  return (
    <main className="app-shell">
      <DashboardHeader stats={stats} />

      <section className="workspace">
        <UserForm
          editingId={editingId}
          formData={formData}
          onCancel={handleCancel}
          onChange={handleChange}
          onSubmit={handleSubmit}
        />

        <UserList
          searchTerm={searchTerm}
          users={filteredUsers}
          onDelete={handleDelete}
          onEdit={handleEdit}
          onSearchChange={setSearchTerm}
        />
      </section>
    </main>
  );
}

export default App;
