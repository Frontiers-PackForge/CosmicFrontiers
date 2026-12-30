//This handles the occultism rituals that are apart of vanilla occultism, I didn't port some because they made no sense (I am NOT making a multi that summons mobs f-that), but i did make some of the essences direct crafts now.
//This was a rather standard copy/paste/uplift from the data folders of occultism, might have missed something, please report issues on github, thanks! <3
ServerEvents.recipes(event => {
    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/craft_dark_iesnium_sacrificial_bowl')
        .itemInputs(
            'occultism:dark_golden_sacrificial_bowl',
            'occultism:research_fragment_dust',
            'occultism:spirit_attuned_crystal',
            '#c:storage_blocks/iesnium',
            'occultism:afrit_essence',
            'occultism:book_of_binding_bound_afrit'
        )
        .itemOutputs('occultism:dark_iesnium_sacrificial_bowl')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/craft_dimensional_battlefield')
        .itemInputs(
            Ingredient.of(['occultism:otherstone', 'occultism:otherrock']).withCount(4),
            '#c:ingots/netherite',
            '#c:storage_blocks/iesnium',
            'occultism:spirit_attuned_crystal',
            'occultism:afrit_essence',
            'occultism:book_of_binding_bound_afrit'
        )
        .itemOutputs('occultism:dimensional_battlefield')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/craft_dimensional_mineshaft')
        .itemInputs(
            'occultism:spirit_attuned_crystal',
            '4x occultism:otherstone_pedestal',
            'occultism:iesnium_block',
            'gtceu:double_gold_plate',
            'occultism:book_of_binding_bound_djinni'
        )
        .itemOutputs('occultism:dimensional_mineshaft')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(150)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/craft_ender_satchel')
        .itemInputs(
            '#c:chests/ender',
            '2x #c:leathers',
            '#c:strings',
            '#c:ingots/silver',
            '#c:ingots/gold',
            'occultism:book_of_binding_bound_djinni'
        )
        .itemOutputs('occultism:ender_satchel')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/craft_entity_wormhole')
        .itemInputs(
            'occultism:otherstone_frame',
            '#c:ender_pearls',
            '#c:obsidians/crying',
            '#c:ingots/iesnium',
            'occultism:book_of_binding_bound_djinni'
        )
        .itemOutputs('occultism:entity_wormhole')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/craft_entity_wormhole_dark')
        .itemInputs(
            'occultism:otherrock_frame',
            '#c:ender_pearls',
            '#c:obsidians/crying',
            '#c:ingots/iesnium',
            'occultism:book_of_binding_bound_djinni'
        )
        .itemOutputs('occultism:entity_wormhole_dark')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/craft_familiar_ring')
        .itemInputs(
            'occultism:soul_gem',
            '2x #c:ingots/gold',
            '2x #c:ingots/silver',
            'occultism:book_of_binding_bound_djinni'
        )
        .itemOutputs('occultism:familiar_ring')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/craft_fragile_soul_gem')
        .itemInputs(
            '#c:ingots/iron',
            '#c:eggs',
            '#c:glass_blocks',
            'occultism:book_of_binding_bound_foliot'
        )
        .itemOutputs('occultism:fragile_soul_gem')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(150)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/craft_gray_paste')
        .itemInputs(
            '#c:gunpowders',
            'minecraft:clay_ball',
            'minecraft:phantom_membrane',
            '#c:dyes/gray',
            'occultism:book_of_binding_bound_djinni'
        )
        .itemOutputs('occultism:gray_paste')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/craft_iesnium_anvil')
        .itemInputs(
            'minecraft:anvil',
            '3x #c:storage_blocks/iesnium',
            'occultism:marid_essence',
            'occultism:book_of_binding_bound_marid'
        )
        .itemOutputs('occultism:iesnium_anvil')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/craft_iesnium_butcher_knife')
        .itemInputs(
            'occultism:butcher_knife',
            '2x #c:ingots/iesnium',
            'occultism:afrit_essence',
            '#c:dusts/netherite',
            'occultism:book_of_binding_bound_afrit'
        )
        .itemOutputs('occultism:iesnium_butcher_knife')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/craft_iesnium_sacrificial_bowl')
        .itemInputs(
            'occultism:golden_sacrificial_bowl',
            'occultism:research_fragment_dust',
            'occultism:spirit_attuned_crystal',
            '#c:storage_blocks/iesnium',
            'occultism:afrit_essence',
            'occultism:book_of_binding_bound_afrit'
        )
        .itemOutputs('occultism:iesnium_sacrificial_bowl')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/craft_infused_lenses')
        .itemInputs(
            'occultism:lenses',
            '2x #c:ingots/silver',
            '#c:ingots/gold',
            'occultism:book_of_binding_bound_foliot'
        )
        .itemOutputs('occultism:infused_lenses')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(300)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/craft_infused_pickaxe')
        .itemInputs(
            '2x #c:rods/wooden',
            'occultism:spirit_attuned_pickaxe_head',
            '2x #c:ingots/silver',
            'occultism:book_of_binding_bound_djinni'
        )
        .itemOutputs('occultism:infused_pickaxe')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/craft_knowledge_tablet')
        .itemInputs(
            'occultism:otherstone_tablet',
            '#c:dusts/research',
            'occultism:spirit_attuned_gem',
            '#c:ender_pearls',
            'occultism:book_of_binding_bound_foliot'
        )
        .itemOutputs('occultism:knowledge_tablet')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(300)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/craft_miner_foliot_unspecialized')
        .itemInputs(
            'occultism:spirit_attuned_crystal',
            'embers:eldritch_insignia',
            'occultism:magic_lamp_empty',
            'occultism:iesnium_pickaxe',
            'cosmiccore:raw_ferosine',
            'gtceu:double_gold_plate',
            'occultism:book_of_binding_bound_foliot'
        )
        .itemOutputs('occultism:miner_foliot_unspecialized')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(150)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/craft_nature_paste')
        .itemInputs(
            '3x #minecraft:leaves',
            '3x #minecraft:saplings',
            '3x #c:seeds',
            'occultism:book_of_binding_bound_foliot'
        )
        .itemOutputs('occultism:nature_paste')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(300)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/craft_nether_permit')
        .itemInputs(
            '4x embers:dawnstone_aspectus',
            '4x minecraft:echo_shard',
            'cosmiccore:seal_shards'
        )
        .itemOutputs('cosmiccore:nether_permit')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(150)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/craft_research_fragment_dust')
        .itemInputs(
            '2x mynethersdelight:pepper_powder',
            '2x minecraft:lime_dye',
            'minecraft:brush',
            'occultism:brush',
            'minecraft:writable_book',
            'minecraft:bookshelf',
            'occultism:book_of_binding_bound_foliot'
        )
        .itemOutputs('occultism:research_fragment_dust')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(150)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/craft_ritual_satchel_t1')
        .itemInputs(
            'minecraft:hopper',
            'minecraft:dispenser',
            '2x #minecraft:wool',
            '2x #c:leathers',
            '#c:strings',
            '#c:ingots/silver',
            'occultism:book_of_binding_bound_foliot'
        )
        .itemOutputs('occultism:ritual_satchel_t1')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(300)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/craft_ritual_satchel_t2')
        .itemInputs(
            'minecraft:hopper',
            'minecraft:dispenser',
            '#minecraft:wool',
            '#c:leathers',
            '#c:strings',
            '#c:ingots/silver',
            'occultism:afrit_essence',
            '4x #c:ender_pearls',
            'occultism:book_of_binding_bound_afrit'
        )
        .itemOutputs('occultism:ritual_satchel_t2')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/craft_satchel')
        .itemInputs(
            '2x legendarysurvivaloverhaul:cold_string',
            '4x cosmiccore:waxed_leather',
            '2x legendarysurvivaloverhaul:warm_string',
            'gtceu:steel_crate'
        )
        .itemOutputs('occultism:satchel')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(150)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/craft_soul_gem')
        .itemInputs(
            '#c:gems/diamond',
            '#c:ingots/copper',
            '#c:ingots/silver',
            '#c:ingots/gold',
            'occultism:fragile_soul_gem',
            '3x #minecraft:soul_fire_base_blocks',
            'occultism:book_of_binding_bound_djinni'
        )
        .itemOutputs('occultism:soul_gem')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/craft_spirit_grindstone')
        .itemInputs(
            'minecraft:grindstone',
            '#c:glass_blocks',
            'occultism:spirit_attuned_crystal',
            '#c:gems/prismarine',
            'occultism:book_of_binding_bound_djinni'
        )
        .itemOutputs('occultism:spirit_grindstone')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/craft_true_sight_staff')
        .itemInputs(
            '#c:ingots/netherite',
            'occultism:iesnium_pickaxe',
            '#occultism:otherworld_goggles',
            'occultism:divination_rod',
            'occultism:otherworld_essence',
            'occultism:marid_essence',
            'occultism:book_of_binding_bound_marid'
        )
        .itemOutputs('occultism:true_sight_staff')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/craft_vitality_compass')
        .itemInputs(
            '#c:gems/amethyst',
            '2x occultism:spirit_attuned_gem',
            'minecraft:compass',
            'occultism:book_of_binding_bound_foliot'
        )
        .itemOutputs('occultism:vitality_compass')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(300)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/craft_witherite_dust')
        .itemInputs(
            '#c:dusts/netherite',
            'minecraft:wither_skeleton_skull',
            '#c:dusts/blackstone',
            'minecraft:wither_rose',
            'occultism:book_of_binding_bound_afrit'
        )
        .itemOutputs('3x occultism:witherite_dust')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/misc_bee_nest')
        .itemInputs(
            '4x minecraft:honeycomb_block',
            'minecraft:beehive'
        )
        .itemOutputs('minecraft:bee_nest')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/misc_bell')
        .itemInputs(
            '#c:nuggets/gold',
            'minecraft:chain',
            '2x #c:stones',
            '#minecraft:logs',
            '#c:storage_blocks/gold'
        )
        .itemOutputs('minecraft:bell')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/misc_budding_amethyst')
        .itemInputs(
            '6x #c:dusts/amethyst',
            'minecraft:amethyst_block'
        )
        .itemOutputs('minecraft:budding_amethyst')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/misc_chalk_rainbow')
        .itemInputs(
            'occultism:chalk_red',
            'occultism:chalk_brown',
            'occultism:chalk_orange',
            'occultism:chalk_gold',
            'occultism:chalk_lime',
            'occultism:chalk_green',
            'occultism:chalk_cyan',
            'occultism:chalk_blue',
            'occultism:chalk_light_blue',
            'occultism:chalk_pink',
            'occultism:chalk_magenta',
            'occultism:chalk_purple'
        )
        .itemOutputs('occultism:chalk_rainbow')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/misc_chalk_void')
        .itemInputs(
            'occultism:chalk_white',
            'occultism:chalk_light_gray',
            'occultism:chalk_gray',
            'occultism:chalk_black',
            'occultism:brush'
        )
        .itemOutputs('occultism:chalk_void')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/misc_diamond_horse_armor')
        .itemInputs(
            '4x #c:gems/diamond',
            'minecraft:leather_horse_armor'
        )
        .itemOutputs('minecraft:diamond_horse_armor')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/misc_golden_horse_armor')
        .itemInputs(
            '4x #c:ingots/gold',
            'minecraft:leather_horse_armor'
        )
        .itemOutputs('minecraft:golden_horse_armor')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/misc_iron_horse_armor')
        .itemInputs(
            '4x #c:ingots/iron',
            'minecraft:leather_horse_armor'
        )
        .itemOutputs('minecraft:iron_horse_armor')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/misc_reinforced_deepslate')
        .itemInputs(
            '4x minecraft:iron_bars',
            '4x #c:obsidians',
            '#c:ingots/iesnium',
            'minecraft:deepslate'
        )
        .itemOutputs('minecraft:reinforced_deepslate')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/misc_trinity_gem')
        .itemInputs(
            'occultism:afrit_essence',
            'occultism:marid_essence',
            'occultism:cruelty_essence',
            '#c:dusts/echo',
            '#c:dusts/dragonyst',
            '#c:dusts/witherite',
            '3x #c:dusts/iesnium',
            'occultism:soul_gem'
        )
        .itemOutputs('occultism:trinity_gem')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/misc_wild_trim')
        .itemInputs(
            '3x minecraft:mossy_cobblestone',
            '3x minecraft:jungle_sapling',
            '3x minecraft:bamboo',
            '3x minecraft:glistering_melon_slice',
            'minecraft:diamond_block'
        )
        .itemOutputs('minecraft:wild_armor_trim_smithing_template')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/possess_goat')
        .itemInputs(
            '2x minecraft:pointed_dripstone',
            '4x minecraft:rabbit_foot',
            '4x minecraft:armadillo_scute',
            '2x #minecraft:wool',
            'occultism:book_of_binding_bound_marid'
        )
        .itemOutputs('occultism:cruelty_essence')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/summon_unbound_afrit')
        .itemInputs(
            '#c:netherracks',
            '#c:ingots/iesnium',
            'minecraft:flint_and_steel',
            '#c:gunpowders',
            'occultism:book_of_binding_bound_afrit'
        )
        .itemOutputs('occultism:afrit_essence')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)

    event.recipes.cosmiccore.automated_rituals('frontiers:occultism/summon_unbound_marid')
        .itemInputs(
            'minecraft:conduit',
            '#c:gems/prismarine',
            'minecraft:prismarine_shard',
            'minecraft:ghast_tear',
            'occultism:book_of_binding_bound_marid'
        )
        .notConsumableItem('minecraft:trident')
        .itemOutputs('occultism:marid_essence')
        .EUt(GTValues.VA[GTValues.EV], 1)
        .duration(600)
})
