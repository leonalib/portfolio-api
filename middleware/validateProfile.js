function validateProfile(req, res, next) {
  const body = req.body || {};
  const fields = ["name", "email", "title", "bio"];

  for (const field of fields) {
    if (typeof body[field] !== "string" || body[field].trim() === "") {
      return res.status(400).json({ error: field + " is required and must be text" });
    }
  }

  if (!body.email.includes("@")) {
    return res.status(400).json({ error: "email is not valid" });
  }

  next();
}

module.exports = validateProfile;
