const todoModel = require('../models/todoModel.js');

module.exports.listTodos = (req, res) => {
    res.send(todoModel.list());
};

module.exports.findTodo = (req, res) => {
    const { id } = req.params;

    const todo = todoModel.find(Number(id));

    if (!todo) {
        res.status(404).send({ message: `No todo found with the id ${id}` });
    }

    res.send(todo)
};

module.exports.createTodo = (req, res) => {
    const { task } = req.body;

    if (!task) {
        res.status(400).send({ message: 'Invalid task' });
    }

    const newTodo = todoModel.create(task);
    res.status(201).send(newTodo);
};

module.exports.updateTodo = (req, res) => {
    const { isDone } = req.body;
    const { id } = req.params;

    if (typeof isDone !== 'boolean') {
        res.status(400).send({ message: 'Invalid request body' });
    }

    const updatedTodo = todoModel.update(Number(id), isDone);

    if (!updatedTodo) {
        res.status(404).send({ message: `No todo found with the id ${id}` });
    }

    res.send(updatedTodo);
};

module.exports.deleteTodo = (req, res) => {
    const { id } = req.params;

    const isDeleted = todoModel.destroy(Number(id));

    if (!isDeleted) {
        res.status(404).send({ message: `No todo found with the id ${id}` });
    }

    res.sendStatus(204);
};

module.exports.fallback = (req, res) => {
    res.status(404).send({ message: 'Not a valid endpoint' });
}