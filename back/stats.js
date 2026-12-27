export const getStats = (actions) => {
    if (actions.length === 0) return null
    // Init
    let timePerPlace = {}
    actions.forEach(a => { timePerPlace[a.where_to.toLowerCase()] = 0 })
    // console.log("timePerPlace", timePerPlace)

    const midnight = new Date(actions[0].timestamp);
    midnight.setHours(0, 0);

    const firstAction = { where_from: null, where_to: actions[0].where_from, timestamp: midnight.toISOString() };
    actions = [firstAction, ...actions]

    // console.log(actions)

    // action list
    for (let i = 1; i < actions.length; i++) {
        const from = actions[i - 1];
        const to = actions[i];

        const fromDate = new Date(from.timestamp);
        const toDate = new Date(to.timestamp);

        const minutes = (toDate.getTime() - fromDate.getTime()) / (1000 * 60)

        const label = from.where_to.toLowerCase()

        // console.log(`Le chat a passé ${minutes} minutes à "${label}", entre ${fromDate.toLocaleTimeString()} et ${toDate.toLocaleTimeString()}`)
        timePerPlace[label] += minutes;
    }

    // Last one
    const lastAction = actions[actions.length - 1];
    const lastDate = new Date(lastAction.timestamp)
    const minutes = (new Date().getTime() - lastDate.getTime()) / (1000 * 60)
    timePerPlace[lastAction.where_to] += minutes;

    // console.log(`Le chat a passé ${minutes} minutes à "${lastAction.where_to}", entre ${lastDate.toLocaleTimeString()} et ${new Date().toLocaleTimeString()}`)

    return timePerPlace;
}