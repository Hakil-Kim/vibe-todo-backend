const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');

// Get all Todos
router.get('/', async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 }); // 최신순 정렬
    res.json(todos);
  } catch (error) {
    res.status(500).json({ error: '서버 에러가 발생했습니다.', message: error.message });
  }
});

// Create a new Todo
router.post('/', async (req, res) => {
  try {
    const { title } = req.body;
    if (!title) {
      return res.status(400).json({ error: 'title 파라미터가 필요합니다.' });
    }
    const todo = new Todo({ title });
    await todo.save();
    res.status(201).json(todo);
  } catch (error) {
    res.status(500).json({ error: '서버 에러가 발생했습니다.', message: error.message });
  }
});

// Update a Todo
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({ error: '수정할 title 파라미터가 필요합니다.' });
    }

    const updatedTodo = await Todo.findByIdAndUpdate(
      id,
      { title },
      { new: true, runValidators: true } // 수정된 문서를 반환하고 모델 유효성 검사 실행
    );

    if (!updatedTodo) {
      return res.status(404).json({ error: '해당 할 일을 찾을 수 없습니다.' });
    }

    res.json(updatedTodo);
  } catch (error) {
    res.status(500).json({ error: '서버 에러가 발생했습니다.', message: error.message });
  }
});

// Delete a Todo
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const deletedTodo = await Todo.findByIdAndDelete(id);

    if (!deletedTodo) {
      return res.status(404).json({ error: '해당 할 일을 찾을 수 없습니다.' });
    }

    res.json({ message: '할 일이 성공적으로 삭제되었습니다.', deletedTodo });
  } catch (error) {
    res.status(500).json({ error: '서버 에러가 발생했습니다.', message: error.message });
  }
});

// Update completed status
router.patch('/:id/complete', async (req, res) => {
  try {
    const { id } = req.params;
    const { completed } = req.body;

    if (typeof completed !== 'boolean') {
      return res.status(400).json({ error: 'completed 상태값(boolean)이 필요합니다.' });
    }

    const updatedTodo = await Todo.findByIdAndUpdate(
      id,
      { completed },
      { new: true, runValidators: true }
    );

    if (!updatedTodo) {
      return res.status(404).json({ error: '해당 할 일을 찾을 수 없습니다.' });
    }

    res.json(updatedTodo);
  } catch (error) {
    res.status(500).json({ error: '서버 에러가 발생했습니다.', message: error.message });
  }
});

module.exports = router;
