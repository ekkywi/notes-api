const repo = require("../repositories/auth.repository");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET;

const register = async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    return res.status(400).json({ error: "Semua field diperlukan" });
  }
  try {
    const hash = await bcrypt.hash(password, 10);
    const newUser = await repo.createUser(username, email, hash);
    res.status(201).json({ message: "User dibuat", user: newUser });
  } catch (err) {
    if (err.code === "23505") {
      return res.status(400).json({ error: "Username atau email sudah ada" });
    }
    res.status(500).json({ error: "Gagal mendaftar", details: err.message });
  }
};

const login = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: "Username dan password diperlukan" });
  }
  try {
    const user = await repo.findUserByUsername(username);
    if (!user) {
      return res.status(401).json({ error: "Kredensial salah" });
    }
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ error: "Kredensial salah" });
    }
    const payload = { userId: user.id, username: user.username };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "1h" });
    res.status(200).json({ message: "Login berhasil", token: token });
  } catch (err) {
    res.status(500).json({ error: "Gagal login", details: err.message });
  }
};

module.exports = { register, login };
