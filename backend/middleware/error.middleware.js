const errorMiddleware = (err, req, res, next) => {
  // eslint-disable-next-line no-console
  console.error(err.stack);

  const status = err.status || 500;
  const message = err.message || 'Внутренняя ошибка сервера';

  res.status(status).json({
    success: false,
    status,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

export default errorMiddleware;

