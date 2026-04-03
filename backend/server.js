require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Kết nối MongoDB
mongoose.connect(process.env.DB_URL)
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.log(err));

// Schema Todo
const Todo = mongoose.model('Todo', {
  title: String
});

// Lấy tất cả todos
app.get('/todos', async (req, res) => {
  const data = await Todo.find();
  res.json(data);
});

// Thêm todo mới
app.post('/todos', async (req, res) => {
  const newTodo = new Todo(req.body);
  await newTodo.save();
  res.json(newTodo);
});

// Sửa todo theo id
app.put('/todos/:id', async (req, res) => {
  const { id } = req.params;
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: "Title required" });

  const updated = await Todo.findByIdAndUpdate(id, { title }, { new: true });
  if (!updated) return res.status(404).json({ error: "Todo not found" });

  res.json(updated);
});

// Xóa todo theo id
app.delete('/todos/:id', async (req, res) => {
  const { id } = req.params;
  const deleted = await Todo.findByIdAndDelete(id);
  if (!deleted) return res.status(404).json({ error: "Todo not found" });

  res.json({ message: "Todo deleted" });
});

// Thông tin sinh viên
app.get('/about', (req, res) => {
  res.json({
    name: "Lê Vũ Hoàng",
    studentId: "2251220149",
    class: "22CT1",
    app: process.env.APP_NAME
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: "ok" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});