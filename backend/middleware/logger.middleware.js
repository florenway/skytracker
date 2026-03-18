const loggerMiddleware = (req, res, next) => {
  const timestamp = new Date().toISOString();
  // eslint-disable-next-line no-console
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next();
};

export default loggerMiddleware;

