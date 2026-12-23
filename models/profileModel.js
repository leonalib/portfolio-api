let profiles = [
  {
    id: 1,
    name: "Alice Brown",
    email: "alice@example.com",
    title: "Web Developer",
    bio: "I make websites with JavaScript."
  },
  {
    id: 2,
    name: "John Smith",
    email: "john@example.com",
    title: "Designer",
    bio: "I design mobile apps."
  }
];

let nextId = 3;

function getAll() {
  return profiles;
}

function getById(id) {
  return profiles.find((profile) => profile.id === id);
}

function create(data) {
  const profile = {
    id: nextId,
    name: data.name,
    email: data.email,
    title: data.title,
    bio: data.bio
  };
  nextId++;
  profiles.push(profile);
  return profile;
}

function update(id, data) {
  const profile = getById(id);
  if (!profile) {
    return null;
  }
  profile.name = data.name;
  profile.email = data.email;
  profile.title = data.title;
  profile.bio = data.bio;
  return profile;
}

function remove(id) {
  const profile = getById(id);
  if (!profile) {
    return false;
  }
  profiles = profiles.filter((item) => item.id !== id);
  return true;
}

module.exports = { getAll, getById, create, update, remove };
