const PlanItem = require('./plan-item')

class DayPlan {
  constructor(date, user, items = []) {
    this.date = date
    this.user = user
    this.items = items
  }

  add(task) {
    const item = new PlanItem(this, task)

    this.items.push(item)

    return item
  }
}

module.exports = DayPlan
