// In-memory storage for users (in a real app, this would be a database)
const users = new Map();

// User model functions
const createUser = (name, email, password) => {
  // Check if user already exists
  if (users.has(email)) {
    return { success: false, message: 'User already exists' };
  }
  
  // In a real app, you would hash the password before storing
  const user = {
    id: Date.now().toString(),
    name,
    email,
    password, // In a real app, this would be hashed
    isConfirmed: false,
    createdAt: new Date()
  };
  
  users.set(email, user);
  
  return { success: true, user: { ...user, password: undefined } };
};

const getUserByEmail = (email) => {
  return users.get(email);
};

const confirmUser = (email) => {
  const user = users.get(email);
  if (!user) {
    return { success: false, message: 'User not found' };
  }
  
  user.isConfirmed = true;
  users.set(email, user);
  
  return { success: true, user: { ...user, password: undefined } };
};

const updatePassword = (email, newPassword) => {
  const user = users.get(email);
  if (!user) {
    return { success: false, message: 'User not found' };
  }
  
  // In a real app, you would hash the password before storing
  user.password = newPassword;
  users.set(email, user);
  
  return { success: true, message: 'Password updated successfully' };
};

module.exports = {
  createUser,
  getUserByEmail,
  confirmUser,
  updatePassword
};