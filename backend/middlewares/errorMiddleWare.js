export const erorrHandler = (err, req, res, next) => {
  res.send(err.message);
};
