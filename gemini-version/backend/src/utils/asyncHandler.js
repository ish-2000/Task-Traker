/**
 * Small helper to reduce repetitive try/catch in routes.
 * Controllers STILL use try/catch per your requirement.
 */
function asyncHandler(fn) {
  return function wrapped(req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

module.exports = { asyncHandler };
