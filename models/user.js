const Goal = require('./goal')
const Task = require('./task')
const DayPlan = require('./day-plan')
const Reflection = require('./reflection')
const uuid = require('uuid')

class User {
  constructor(id = uuid.v4(), name, goals = [], dayPlans = []) {
    this.id = id

    this.name = name
    this.goals = goals
    this.dayPlans = dayPlans
  }

  addGoal(title, period) {
    const goal = new Goal(undefined, title, period)

    this.goals.push(goal)

    return goal
  }

  addTask(goal, title) {
    const task = new Task(undefined, title, goal)

    goal.tasks.push(task)

    return task
  }

  planDay(date, tasks) {
    const dayPlan = new DayPlan(date, this)

    tasks.forEach(task => dayPlan.add(task))

    this.dayPlans.push(dayPlan)

    return dayPlan
  }

  complete(date, task) {
    const dayPlan = this.dayPlans.find(d => d.date == date)
    if (!dayPlan) throw new Error(`${this.name} has no plan for ${date}`)

    const item = dayPlan.items.find(i => i.task.id == task.id)
    if (!item) throw new Error(`${task.title} is not planned for ${date}`)

    item.done = true
  }

  finishTask(task) {
    task.done = true
  }

  reflect(goal, held, note) {
    const reflection = new Reflection(goal, held, note)

    goal.reflection = reflection

    return reflection
  }

  findGoal(title) {
    return this.goals.find(g => g.title == title)
  }

  findTask(title) {
    for (const goal of this.goals) {
      const task = goal.tasks.find(t => t.title == title)
      if (task) return task
    }
  }

  static create({ id, name, goals, dayPlans }) {
    return new User(id, name, goals, dayPlans)
  }
}

module.exports = User
