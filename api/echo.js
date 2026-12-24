module.exports = (req, res) => {
  res.setHeader("content-type", "application/json");
  res.end(JSON.stringify({ echo: true, headers: req.headers, rawHeaders: req.rawHeaders }));
};
