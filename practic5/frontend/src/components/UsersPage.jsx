import React, { useState, useEffect } from 'react';
import { api } from '../api';
import UserItem from './UserItem';
import UserModal from './UserModal';

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const fetchUsers = async () => {
    try {
      const data = await api.getUsers();
      setUsers(data);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleCreate = () => {
    setEditingUser(null);
    setIsModalOpen(true);
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await api.deleteUser(id);
        fetchUsers();
      } catch (error) {
        console.error('Failed to delete user:', error);
      }
    }
  };

  const handleSave = async (user) => {
    try {
      if (editingUser) {
        await api.updateUser(editingUser.id, user);
      } else {
        await api.createUser(user);
      }
      setIsModalOpen(false);
      fetchUsers();
    } catch (error) {
      console.error('Failed to save user:', error);
    }
  };

  return (
    <div>
      <h1>User Management</h1>
      <button onClick={handleCreate}>Add User</button>
      <ul>
        {users.map((user) => (
          <UserItem key={user.id} user={user} onEdit={() => handleEdit(user)} onDelete={() => handleDelete(user.id)} />
        ))}
      </ul>
      {isModalOpen && <UserModal user={editingUser} onSave={handleSave} onClose={() => setIsModalOpen(false)} />}
    </div>
  );
};

export default UsersPage;
