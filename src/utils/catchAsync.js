// wraps an async controller function so we don't repeat try/catch everywhere
// any error thrown inside just goes to next() and the error handler deals with it
const catchAsync = (fn) => {
  return (req, res, next) => {
    fn(req, res, next).catch(next);
  };
};

export default catchAsync;
