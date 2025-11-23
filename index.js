const express = require('express');
const cors = require('cors');

require('./db');
const { login } = require('./controllers/authController');
const { listUsers, createUser } = require('./controllers/userController');
const errorHandler = require('./middlewares/errorHandler');
const { createHttpError } = require('./utils/errors');

const app = express();

app.use(cors());
app.use(express.json());

app.post('/api/login', login);
app.get('/api/users', listUsers);
app.post('/api/users', createUser);

app.use((req, res, next) => {
  next(
    createHttpError({
      status: 404,
      errorCode: 'ROUTE_NOT_FOUND',
      message: 'Route not found.',
    })
  );
});

app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
