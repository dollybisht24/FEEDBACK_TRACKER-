/**
 * Logger Middleware
 * Logs incoming requests
 */

const loggerMiddleware = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.url;
  const userAgent = req.get('user-agent');

  console.log(`[${timestamp}] ${method} ${url} - ${userAgent}`);

  // Log response when it's finished
  res.on('finish', () => {
    const statusCode = res.statusCode;
    console.log(`[${timestamp}] Response Status: ${statusCode}`);
  });

  next();
};

module.exports = loggerMiddleware;
