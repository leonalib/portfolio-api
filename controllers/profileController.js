const profileModel = require("../models/profileModel");

function getProfiles(req, res) {
  const profiles = profileModel.getAll();
  res.status(200).json(profiles);
}

function getProfile(req, res) {
  const id = Number(req.params.id);
  const profile = profileModel.getById(id);

  if (!profile) {
    return res.status(404).json({ error: "Profile not found" });
  }
  res.status(200).json(profile);
}

function createProfile(req, res) {
  const profile = profileModel.create(req.body);
  res.status(201).json(profile);
}

function updateProfile(req, res) {
  const id = Number(req.params.id);
  const profile = profileModel.update(id, req.body);

  if (!profile) {
    return res.status(404).json({ error: "Profile not found" });
  }
  res.status(200).json(profile);
}

function deleteProfile(req, res) {
  const id = Number(req.params.id);
  const deleted = profileModel.remove(id);

  if (!deleted) {
    return res.status(404).json({ error: "Profile not found" });
  }
  res.status(200).json({ message: "Profile deleted" });
}

module.exports = {
  getProfiles,
  getProfile,
  createProfile,
  updateProfile,
  deleteProfile
};
