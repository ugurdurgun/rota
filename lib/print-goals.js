const colors = require('colors')

function printGoal(goal) {
  const done = goal.tasks.filter(t => t.done).length
  console.log(`${colors.yellow(goal.title)} [${goal.period}] · tasks ${done}/${goal.tasks.length}`)

  if (!goal.reflection)
    return console.log(colors.gray('  not reflected yet'))

  const held = goal.reflection.held ? colors.green('held') : colors.red('did not hold')
  console.log(`  ${held}: ${goal.reflection.note}`)
}

function printGoals(user) {
  console.log(colors.blue(`${user.name}'s goals`))
  user.goals.forEach(printGoal)
}

module.exports = printGoals
