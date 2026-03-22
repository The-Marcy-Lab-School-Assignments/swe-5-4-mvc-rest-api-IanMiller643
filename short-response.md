# Short Response Questions

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use exact terms and concepts from the lesson.

Your responses will each be evaluated out of 3 points for writing quality and 3 points for technical accuracy (6 points per question, 30 points total).

---

## Question 1 — REST Principles

The Todo Tracker API is a **RESTful** API. Identify at least **3 specific design decisions** in the API that make it RESTful, and explain what each one communicates to a client developer. Consider the URL structure, HTTP methods, and status codes used.

**Your answer here**:

Three different ways in which the Todo Tracker API is RESTFUL:

* Each endpoint describes a resource and not an action. For example, rather than the endpoint being named `/api/listTodos`, it's named `/api/todos` with the HTTP method `GET` describing the action.

* Proper status codes for each method are being used. Instead of the API's **POST** and **DELETE** requests responding with the same `200` status codes as the other HTTP methods, **POST** uses a `201` to represent successful content creation and **DELETE** uses a `204` for no content being sent back to the client. 

* Endpoints indicate a clear hierarchy of resources. In the endpoint `/api/todos/:id`, we see that `todos` is a resource, and can access each individual resource with its `id`.
---

## Question 2 — Separation of Concerns

What problem is caused by mixing data logic and request/response logic in a single file? What does separating them into a model and controller enable? Be specific about what gets harder and what gets easier.

**Your answer here**:

Mixing **data** logic and **request**/**response** logic into a single file results in *unorganized*, difficult to scale code. Each controller call-back function will have logic that handles the requests and responses as well as logic for manipulating our data. Separating these two functionalities into model and controller makes it easier to tell what part of our code does what in an organized way.

 One pitfall to this approach is that we have to write more code as we end up exporting and importing all of our functions. However, this trade off is worth it as our server gets larger, allowing us to keep track of what each part of our code is doing.

---

## Question 3 — Request Lifecycle

Walk through what happens, step by step, when the user clicks a checkbox to toggle a todo's `isDone` field. Name each file and function in your MVC structure that gets involved, in the order it runs, and describe what it does.

**Your answer here**:

1. When a user clicks a checkbox to toggle a todo's `isDone` field, the browser makes a `PATCH` request to the server. 

2. This request is then logged by the `logRoutes()` middleware inside of `index.js` which passes the request onto `todoControllers.updateTodo` controller inside of `app.patch()`. 

3. In the `todoControllers.js` file, `updateTodo()` is invoked and changes the `isDone` property of a todo to either `true` or `false` using the `update()` function inside of `toDoModel.js`. 

4. Once `todoModel.update()` gets invoked, it returns the `updatedTodo` which gets sent back as a **response** to the client with a `200` status code.
---

## Question 4 — Code Sorting

Below is a `createTodo` function that does everything in one place. For each numbered line, identify whether it belongs in the **model** or the **controller**, and explain why.

```js
const createTodo = (req, res) => {
  /* 1 */ const { task } = req.body;
  /* 2 */ if (!task) return res.status(400).send({ message: 'task is required' });
  /* 3 */ const newTodo = { id: getId(), task, isDone: false };
  /* 4 */ todos.push(newTodo);
  /* 5 */ res.status(201).send(newTodo);
};
```

**Your answer here**:
1. This line belongs in the **controller** because it's parsing the request body.

2. Line 2 belongs in the **controller** because it's sending out a `400` status code and a response to the client.

3. Line 3 should be in the **model** because it's creating a `newTodo` object that will be stored in our database.

4. Line 4 should be in the **model** because it's pushing the `newTodo` object into the `todos` array.

5. Line 5 will be in the **controller** because it's sending out a `201` status code and a response to the client.
  