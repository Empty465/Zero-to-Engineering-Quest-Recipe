ServerEvents.entityLootTables(event => {
    event.modifyEntity('ad_astra:martian_raptor', table => {

        // 에센스 주머니 - 60%
        table.addPool(pool => {
            pool.rolls = 1
            pool.randomChance(0.6)
            pool.addItem('kubejs:rap_ball_es', 1)
        })

        // 석유 주머니 - 20%
        table.addPool(pool => {
            pool.rolls = 1
            pool.randomChance(0.2)
            pool.addItem('kubejs:rap_ball_oil', 1)
        })

        // D-T 연료 주머니 - 1%
        table.addPool(pool => {
            pool.rolls = 1
            pool.randomChance(0.01)
            pool.addItem('kubejs:rap_ball_dt', 1)
        })

    })
})