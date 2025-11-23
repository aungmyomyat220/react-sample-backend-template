const { getAllUsers, createUser } = require('../services/userService');
const { sanitizeUsers, sanitizeUser } = require('../logic/authLogic');
const { successResponse, errorResponse } = require('../utils/responseFormatter');

async function listUsers(req, res, next) {
  try {
    const users = await getAllUsers();
    successResponse(res, { users: sanitizeUsers(users) });
  } catch (err) {
    next(err);
  }
}

async function createUserHandler(req, res, next) {
  const { username, password } = req.body || {};

  if (typeof username !== 'string' || username.trim().length === 0) {
    errorResponse(res, {
      status: 400,
      errorCode: 'VALIDATION_ERROR',
      message: 'Username is required.',
    });
    return;
  }

  if (typeof password !== 'string' || password.trim().length === 0) {
    errorResponse(res, {
      status: 400,
      errorCode: 'VALIDATION_ERROR',
      message: 'Password is required.',
    });
    return;
  }

  try {
    const user = await createUser({
      username: username.trim(),
      password,
    });

    successResponse(res, { user: sanitizeUser(user) }, 201);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listUsers,
  createUser: createUserHandler,
};
