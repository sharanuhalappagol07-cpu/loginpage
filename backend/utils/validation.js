const validateRegistration = (data) => {
  const errors = {};

  // Username validation: 3-20 characters, alphanumeric
  if (!data.username) {
    errors.username = 'Username is required';
  } else if (!/^[a-zA-Z0-9]{3,20}$/.test(data.username)) {
    errors.username = 'Username must be 3-20 alphanumeric characters';
  }

  // Email validation
  if (!data.email) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Please enter a valid email address';
  }

  // Mobile validation: 10 digits
  if (!data.mobile) {
    errors.mobile = 'Mobile number is required';
  } else if (!/^\d{10}$/.test(data.mobile)) {
    errors.mobile = 'Mobile number must be exactly 10 digits';
  }

  // Password validation: Minimum 8 characters, at least one uppercase, one lowercase, one number
  if (!data.password) {
    errors.password = 'Password is required';
  } else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(data.password)) {
    errors.password = 'Password must be at least 8 characters with at least one uppercase letter, one lowercase letter, and one number';
  }

  // Confirm password validation
  if (!data.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password';
  } else if (data.password !== data.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

const validateLogin = (data) => {
  const errors = {};

  if (!data.username) {
    errors.username = 'Username is required';
  }

  if (!data.password) {
    errors.password = 'Password is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

module.exports = {
  validateRegistration,
  validateLogin
};
