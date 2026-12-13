const publicUserFields = "name university bio skills avgRating ratingCount createdAt";
const personFields = "name university";

function publicUser(user) {
  const { name, university, bio, skills, avgRating, ratingCount, createdAt } = user;
  return { id: user.id, name, university, bio, skills, avgRating, ratingCount, createdAt };
}

function accountUser(user) {
  return { ...publicUser(user), email: user.email };
}

module.exports = { publicUser, accountUser, publicUserFields, personFields };
