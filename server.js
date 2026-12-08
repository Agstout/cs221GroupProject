// Backend function
// Run server.js


const express = require("express");
const session = require("express-session");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path")

const app = express();
const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, "data.json"); 

  //File storage (JSON)
function loadUsers() {
  if (!fs.existsSync(DB_FILE)) return [];
  return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
}

function saveUsers(users) {
  fs.writeFileSync(DB_FILE, JSON.stringify(users, null, 2));
}

app.use(express.json({ limit: "100kb" }));
app.use( session({ secret: process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex'),
resave: false, saveUninitialized: false, cookie: {httpOnly: true, sameSite: "lax", maxAge: 24 * 60 * 60 * 1000},
      })
   );

app.use(express.static(path.join(__dirname, "public")));

function requireLogin(req, res, next) {
  const user = loadUsers().find((u) => u.id === req.session.userId);
  if (!user) return res.status(401).json({ error: " User, Please log in."});
  req.user = user;
  next();
}

const sameID = (a, b) => a.toLowerCase() === b.toLowerCase();

function startSession(req, res, user, status = 200) {
  req.session.regenerate((err) => {
    if(err) return res.status(500).json({ error: " Session cannot start."});
    req.session.userId = user.id;
    res.status(status).json({ userID: user.userID});
  });
}

//  Account routes 
function readCredentials(body) {
  return {
    userID: String((body && body.userID) || "").trim(),
    password: String((body && body.password) || ""),
  };
}

app.post("/api/signup", async (req, res) => {
  const { userID, password } = readCredentials(req.body);
  if (!/^[A-Za-z0-9_]{3,20}$/.test(userID) || password.length < 6) {
    return res.status(400).json({ error: "UserID must be 3-20 letters, numbers, or underscores; password 6+ characters."});
  }

  const passwordHash = await bcrypt.hash(password, 10);

  // *After hash... sigunps cannot overwrite 

  const users = loadUsers();
  if (users.some((u) => sameID(u.userID, userID))) {
    return res.status(409).json({ error: " This account already exists in our system."});
  }

  const user = {id: crypto.randomUUID(), userID, passwordHash, colors: [] };
  users.push(user);
  saveUsers(users);
  startSession(req, res, user, 201);
});

app.post("/api/login", async (req, res) => {
  const { userID, password } = readCredentials(req.body);
  const user = loadUsers().find((u) => sameID(u.userID, userID));
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({ error: "Wrong UserID or password." });
  }
  startSession(req, res, user);
});

app.post("/api/logout", (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));
});

app.get("/api/me", requireLogin, (req, res) => {
  res.json({ userID: req.user.userID });
});

// Color Library
app.get("/api/colors", requireLogin, (req, res) => {
  res.json({ colors: req.user.colors });
});

function updateColors(userId, change) {
  const users = loadUsers();
  const user = users.find((u) => u.id === userId);
  user.colors = change(user.colors);
  saveUsers(users);
  return user.colors;
}

app.post("/api/colors", requireLogin, (req, res) => {
  const hex = String((req.body && req.body.hex) || "").toLowerCase();
  if(!/^#[0-9a-f]{6}$/.test(hex)) {
    return res.status(400).json({ error: "current hex must look like #34c6eb." });
  }
  const colors = updateColors(req.user.id, (list) => (list.includes(hex) ? list : [...list, hex]));
  res.status(201).json({ colors});
});

app.delete("/api/colors/:hex", requireLogin, (req, res) => {
    const hex = "#" + req.params.hex.toLowerCase();
const colors = updateColors(req.user.id, (list) => list.filter((c) => c !== hex));
res.json({ colors });
});

app.listen(PORT, () => console.log(`Color Picker currently running through http://localhost:${PORT}`));