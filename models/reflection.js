class Reflection {
  constructor(goal, held, note) {
    this.goal = goal
    this.held = held
    this.note = note
    this.date = new Date().toISOString().slice(0, 10)
  }
}

module.exports = Reflection
