// Simple User Authentication Logic (Demo Only)

const users = [
  { username: "admin", password: "12345" },
  { username: "chris", password: "12345" }
];

function login(username, password) {
  const user = users.find(
    u => u.username === username && u.password === password
  );
  return user ? "Login successful!" : "Invalid credentials!";
}

module.exports = { login };
