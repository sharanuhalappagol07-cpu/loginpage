const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { findUserByUsername, findUserByEmail, createUser, findUserById } = require('./storageService');

const generateToken = (user) => {
  return jwt.sign(
    { 
      userId: user._id, 
      username: user.username, 
      role: user.role 
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE }
  );
};

const registerUser = async (userData) => {
  const { username, email, mobile, password } = userData;

  // Check if user already exists
  const existingUserByEmail = findUserByEmail(email);
  const existingUserByUsername = findUserByUsername(username);

  if (existingUserByEmail || existingUserByUsername) {
    const error = new Error('User already exists with this email or username');
    error.statusCode = 400;
    throw error;
  }

  // Hash password
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  // Create new user
  const user = createUser({
    username,
    email,
    mobile,
    password: hashedPassword
  });

  const token = generateToken(user);

  return {
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
      mobile: user.mobile,
      role: user.role
    },
    token
  };
};

const loginUser = async (username, password) => {
  // Find user by username
  const user = findUserByUsername(username);

  if (!user) {
    const error = new Error('Invalid credentials');
    error.statusCode = 401;
    throw error;
  }

  // Check password
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    const error = new Error('Invalid credentials');
    error.statusCode = 401;
    throw error;
  }

  const token = generateToken(user);

  return {
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
      mobile: user.mobile,
      role: user.role
    },
    token
  };
};

const getUserById = async (userId) => {
  const user = findUserById(userId);
  
  if (!user) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }

  // Remove password from returned user object
  const { password, ...userWithoutPassword } = user;
  return userWithoutPassword;
};

module.exports = {
  registerUser,
  loginUser,
  getUserById,
  generateToken
};
