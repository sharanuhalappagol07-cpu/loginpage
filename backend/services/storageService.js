const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

// Ensure data directory and file exist
const initializeStorage = () => {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, JSON.stringify([], null, 2));
  }
};

// Read all users
const getAllUsers = () => {
  try {
    const data = fs.readFileSync(USERS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

// Write all users
const saveUsers = (users) => {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
};

// Find user by ID
const findUserById = (id) => {
  const users = getAllUsers();
  return users.find(user => user._id === id);
};

// Find user by username
const findUserByUsername = (username) => {
  const users = getAllUsers();
  return users.find(user => user.username.toLowerCase() === username.toLowerCase());
};

// Find user by email
const findUserByEmail = (email) => {
  const users = getAllUsers();
  return users.find(user => user.email.toLowerCase() === email.toLowerCase());
};

// Create new user
const createUser = (userData) => {
  const users = getAllUsers();
  
  const newUser = {
    _id: Date.now().toString(),
    ...userData,
    role: userData.role || 'user',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  users.push(newUser);
  saveUsers(users);
  
  return newUser;
};

// Update user
const updateUser = (id, updates) => {
  const users = getAllUsers();
  const index = users.findIndex(user => user._id === id);
  
  if (index === -1) return null;
  
  users[index] = {
    ...users[index],
    ...updates,
    updatedAt: new Date().toISOString()
  };
  
  saveUsers(users);
  return users[index];
};

// Delete user
const deleteUser = (id) => {
  const users = getAllUsers();
  const filteredUsers = users.filter(user => user._id !== id);
  
  if (filteredUsers.length === users.length) return false;
  
  saveUsers(filteredUsers);
  return true;
};

module.exports = {
  initializeStorage,
  getAllUsers,
  saveUsers,
  findUserById,
  findUserByUsername,
  findUserByEmail,
  createUser,
  updateUser,
  deleteUser
};
