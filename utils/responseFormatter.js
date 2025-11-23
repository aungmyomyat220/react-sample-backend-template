function successResponse(res, data, status = 200) {
  res.status(status).json({
    status: 'success',
    errorCode: null,
    data,
  });
}

function errorResponse(res, { status = 500, errorCode = 'INTERNAL_ERROR', message = 'Internal server error.' }) {
  res.status(status).json({
    status: 'error',
    errorCode,
    message,
  });
}

module.exports = {
  successResponse,
  errorResponse,
};
