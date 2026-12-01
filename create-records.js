const User = require('./models/user')
const userDatabase = require('./database/user-database')

const printPlans = require('./lib/print-day-plan')
const printGoals = require('./lib/print-goals')

const ugur = User.create({ name: 'Ugur' })
const ayse = User.create({ name: 'Ayse' })

const fullStack = ugur.addGoal('Finish Express video', 'week')
const happy = ugur.addGoal('Come home happy', 'day')

const watch = ugur.addTask(fullStack, 'Watch video 5')
const routes = ugur.addTask(fullStack, 'Write first GET route')
const walk = ugur.addTask(happy, 'Walk 30 minutes')

ugur.planDay('2026-12-01', [watch, walk])
ugur.planDay('2026-12-02', [watch, routes])

ugur.complete('2026-12-01', walk)
ugur.complete('2026-12-01', watch)
ugur.finishTask(walk)

ugur.reflect(happy, true, 'Video took longer than planned, still a good day')

const exam = ayse.addGoal('Prepare for probability exam', 'week')
ayse.planDay('2026-12-01', [ayse.addTask(exam, 'Solve chapter 3')])

async function main() {
  try {
    await userDatabase.save([ugur, ayse])

    const mehmet = User.create({ name: 'Mehmet' })
    await userDatabase.insert(mehmet)

    const users = await userDatabase.load()
    users.forEach(user => {
      printGoals(user)
      printPlans(user)
      console.log()
    })
  } catch (e) {
    return console.log(e)
  }
}

main()
