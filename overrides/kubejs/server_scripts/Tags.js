ServerEvents.tags('item', event => {
    event.removeAll('frontiers:ordinary_coke_oven_logs')
    event.add('frontiers:ordinary_coke_oven_logs', event.get('minecraft:logs_that_burn').getObjectIds())
    event.remove('frontiers:ordinary_coke_oven_logs', event.get('malum:soulwood_logs').getObjectIds())
    event.remove('frontiers:ordinary_coke_oven_logs', event.get('malum:runewood_logs').getObjectIds())
    event.remove('frontiers:ordinary_coke_oven_logs', event.get('occultism:otherworld_logs').getObjectIds())
})

ServerEvents.tags('enchantment', event => {
    const acquisitionTags = [
        'minecraft:non_treasure',
        'minecraft:treasure',
        'minecraft:in_enchanting_table',
        'minecraft:on_random_loot',
        'minecraft:tradeable',
        'minecraft:on_mob_spawn_equipment',
        'minecraft:on_traded_equipment'
    ]
    acquisitionTags.forEach(tag => event.remove(tag, 'apothic_spawners:capturing'))
})

ServerEvents.tags('block', event => {
    event.add('cosmicfrontiers:runewood_ultimine_group', ['malum:runewood_log', 'malum:exposed_runewood_log'])
    event.add('cosmicfrontiers:soulwood_ultimine_group', ['malum:soulwood_log', 'malum:exposed_soulwood_log'])
})
