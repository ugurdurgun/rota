class PlanItem {
  constructor(dayPlan, task, done = false) {
    this.dayPlan = dayPlan
    this.task = task
    this.done = done
  }
}

module.exports = PlanItem
