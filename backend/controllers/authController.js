const { validateRegistration, validateLogin } = require('../utils/validation');
const { registerUser, loginUser, getUserById } = require('../services/authService');

// @desc    Register new user
// @route   POST /api/auth/register
// @access  Public
const register = async (req, res, next) => {
  try {
    console.log('Registration request received:', req.body);
    
    // Validate input
    const { isValid, errors } = validateRegistration(req.body);
    
    if (!isValid) {
      console.log('Validation failed:', errors);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors
      });
    }

    // Register user
    const result = await registerUser(req.body);
    console.log('User registered successfully:', result.user);

    // Set token in HTTP-only cookie
    res.cookie('token', result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
      sameSite: 'strict'
    });

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        user: result.user,
        token: result.token
      }
    });
  } catch (error) {
    console.error('Registration error:', error.message);
    next(error);
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res, next) => {
  try {
    console.log('Login request received:', req.body);
    
    // Validate input
    const { isValid, errors } = validateLogin(req.body);
    
    if (!isValid) {
      console.log('Login validation failed:', errors);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors
      });
    }

    const { username, password } = req.body;
    console.log('Attempting login for username:', username);

    // Login user
    const result = await loginUser(username, password);
    console.log('Login successful for user:', result.user.username);

    // Set token in HTTP-only cookie
    res.cookie('token', result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
      sameSite: 'strict'
    });

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        user: result.user,
        token: result.token
      }
    });
  } catch (error) {
    console.error('Login error:', error.message);
    next(error);
  }
};

// @desc    Get user dashboard data
// @route   GET /api/auth/dashboard
// @access  Private
const getDashboard = async (req, res, next) => {
  try {
    const user = await getUserById(req.user.userId);

    res.status(200).json({
      success: true,
      data: {
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
          mobile: user.mobile,
          role: user.role,
          createdAt: user.createdAt
        },
        message: `Welcome to your dashboard, ${user.username}!`
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Logout user
// @route   POST /api/auth/logout
// @access  Private
const logout = async (req, res) => {
  res.cookie('token', '', {
    httpOnly: true,
    expires: new Date(0)
  });

  res.status(200).json({
    success: true,
    message: 'Logged out successfully'
  });
};

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res, next) => {
  try {
    const user = await getUserById(req.user.userId);

    res.status(200).json({
      success: true,
      data: {
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
          mobile: user.mobile,
          role: user.role
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  getDashboard,
  logout,
  getMe
};
