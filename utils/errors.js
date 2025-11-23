function createHttpError({ status = 500, errorCode = 'INTERNAL_ERROR', message = 'Internal server error.' } = {}) {
  const error = new Error(message);
  error.status = status;
  error.errorCode = errorCode;
  return error;
}

module.exports = {
  createHttpError,
};
