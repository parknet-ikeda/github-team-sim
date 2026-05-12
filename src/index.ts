import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

const todos: Todo[] = [];
let nextId = 1;

// 全TODO取得
app.get('/api/todos', (_req, res) => {
  res.json(todos);
});

// TODO追加
app.post('/api/todos', (req, res) => {
  const { title } = req.body;
  if (!title || typeof title !== 'string') {
    res.status(400).json({ error: 'title is required' });
    return;
  }
  const todo: Todo = { id: nextId++, title, completed: false };
  todos.push(todo);
  res.status(201).json(todo);
});

// TODO完了トグル
app.patch('/api/todos/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const todo = todos.find((t) => t.id === id);
  if (!todo) {
    res.status(404).json({ error: 'Todo not found' });
    return;
  }
  todo.completed = !todo.completed;
  res.json(todo);
});

// TODO削除
app.delete('/api/todos/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) {
    res.status(404).json({ error: 'Todo not found' });
    return;
  }
  const deleted = todos.splice(index, 1)[0];
  res.json(deleted);
});

export { app };

if (require.main === module) {
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Server running on port ${PORT}`);
  });
}
