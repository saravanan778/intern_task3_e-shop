// This is a wrapper function that will wrap our async route handlers
// to avoid repeating try/catch blocks in each route handler
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
