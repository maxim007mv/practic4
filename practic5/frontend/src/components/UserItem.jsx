import React from 'react';

const UserItem = ({ user, onEdit, onDelete }) => {
  return (
    <li>
      <span>{user.name} ({user.age} years old)</span>
      <button onClick={onEdit}>Edit</button>
      <button onClick={onDelete}>Delete</button>
    </li>
  );
};

export default UserItem;
