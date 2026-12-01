const uuid = require('uuid')

class Goal {
  constructor(id = uuid.v4(), title, period = 'week', tasks = [], reflection = null) {
    this.id = id

    this.title = title
    this.period = period
    this.tasks = tasks
    this.reflection = reflection
  }

  static create({ id, title, period, tasks, reflection }) {
    return new Goal(id, title, period, tasks, reflection)
  }
}

module.exports = Goal
