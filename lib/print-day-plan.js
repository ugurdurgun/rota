const colors = require('colors')

function printItem(item) {
  const mark = item.done ? colors.green('✔') : colors.gray('○')
  console.log(`  ${mark} ${item.task.title} ${colors.gray('(' + item.task.goal.title + ')')}`)
}

function printDayPlan(dayPlan) {
  console.log(`${colors.blue(dayPlan.user.name)} · ${colors.bgBlue.white(' ' + dayPlan.date + ' ')}`)

  if (dayPlan.items.length == 0)
    return console.log('  nothing planned for this day.')

  dayPlan.items.forEach(printItem)
}

function printPlans(user) {
  if (user.dayPlans.length == 0)
    return console.log(`${colors.blue(user.name)} has no plans yet.`)

  user.dayPlans.forEach(printDayPlan)
}

module.exports = printPlans
