const { userDatabase } = require('./database')
const printPlans = require('./lib/print-day-plan')
const printGoals = require('./lib/print-goals')

async function main() {
  try {
    const ugur = await userDatabase.findByName('Ugur')

    const fullStack = ugur.findGoal('Finish Express video')
    const watch = ugur.findTask('Watch video 5')
    const routes = ugur.findTask('Write first GET route')

    ugur.complete('2026-12-02', watch)
    ugur.finishTask(watch)

    const commit = ugur.addTask(fullStack, 'Push Rota to GitHub')
    ugur.planDay('2026-12-03', [routes, commit])

    await userDatabase.update(ugur)

    printGoals(ugur)
    printPlans(ugur)

    console.log(await userDatabase.findBy('name', 'Ayse'))
  } catch (e) {
    return console.log(e)
  }
}

main()
