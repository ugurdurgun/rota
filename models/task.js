const uuid = require('uuid')

class Task {
  constructor(id = uuid.v4(), title, goal, done = false) {
    this.id = id

    this.title = title
    this.goal = goal
    this.done = done
  }

  static create({ id, title, goal, done }) {
    return new Task(id, title, goal, done)
  }
}

module.exports = Task
