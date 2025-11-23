const { verifyCredentials } = require('../services/authService');
const { sanitizeUser } = require('../logic/authLogic');
const { successResponse, errorResponse } = require('../utils/responseFormatter');

async function login(req, res, next) {
  const { username, password } = req.body || {};

  if (typeof username !== 'string' || typeof password !== 'string') {
    errorResponse(res, {
      status: 400,
      errorCode: 'VALIDATION_ERROR',
      message: 'Username and password are required.',
    });
    return;
  }

  try {
    const user = await verifyCredentials(username, password);
    if (!user) {
      errorResponse(res, {
        status: 401,
        errorCode: 'INVALID_CREDENTIALS',
        message: 'Invalid credentials.',
      });
      return;
    }

    const sanitized = sanitizeUser(user);
    successResponse(res, { user: sanitized });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  login,
};
