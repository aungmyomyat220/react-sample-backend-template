const { errorResponse } = require('../utils/responseFormatter');

function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  const status = typeof err.status === 'number' ? err.status : typeof err.statusCode === 'number' ? err.statusCode : 500;
  const errorCode = err.errorCode || 'INTERNAL_ERROR';
  const message = err.message || 'Internal server error.';

  if (status >= 500) {
    console.error('Unexpected error:', err);
  }

  errorResponse(res, { status, errorCode, message });
}

module.exports = errorHandler;
