let yeet = (itemName) => {
    ServerEvents.recipes(event => {
        event.remove({ output: itemName })
    })

    ServerEvents.tags('item', event => {
        event.add('c:hidden_from_recipe_viewers', itemName)
    })
}

let yeet_f = (itemName) => {
    ServerEvents.recipes(event => {
        event.remove({ output: Fluid.of(itemName) })
    })
    ServerEvents.tags('fluid', event => {
        event.add('c:hidden_from_recipe_viewers', itemName)
    })
}

RecipeViewerEvents.removeCategories(event => {
    event.remove('create:fan_blasting')
    event.remove('create:fan_smoking')
    event.remove('enderio:alloy_smelting')
    event.remove('enderio:sag_milling')
    event.remove('enderio:soul_engine')
    event.remove('enderio:vat_fermenting')
    event.remove('extendedae:assembler')
    event.remove('extendedae:fixer')
    event.remove('extendedae:cutter')
    event.remove('ironfurnaces:generator_regular')
    event.remove('ironfurnaces:generator_blasting')
    event.remove('ironfurnaces:generator_smoking')
})

RecipeViewerEvents.removeEntries('item', event => {
    event.remove('enderio:conduit[enderio:conduit="enderio:energy"]')
    event.remove('enderio:conduit[enderio:conduit="enderio:enhanced_energy"]')
    event.remove('enderio:conduit[enderio:conduit="enderio:ender_energy"]')
})

// yeet('')

yeet('enderio:energetic_photovoltaic_module')
yeet('enderio:vibrant_photovoltaic_module')
yeet('enderio:pulsating_photovoltaic_module')
yeet('enderio:vibrant_capacitor_bank')
yeet('enderio:advanced_capacitor_bank')
yeet('enderio:basic_capacitor_bank')
yeet('enderio:soul_engine')
yeet('enderio:vat')
yeet('enderio:alloy_smelter')
yeet('enderio:wireless_charger')
yeet('enderio:wireless_charger_antenna')
yeet('enderio:wireless_charger_antenna_advanced')
yeet('enderio:wired_charger')
yeet('enderio:crafter')
yeet('enderio:farming_station')
yeet('enderio:energetic_alloy_grinding_ball')
yeet('enderio:vibrant_alloy_grinding_ball')
yeet('enderio:redstone_alloy_grinding_ball')
yeet('enderio:conductive_alloy_grinding_ball')
yeet('enderio:pulsating_alloy_grinding_ball')
yeet('enderio:dark_steel_grinding_ball')
yeet('enderio:soularium_grinding_ball')
yeet('enderio:end_steel_grinding_ball')
yeet('enderio:silicon')
yeet('enderio:iron_gear')
yeet('enderio:energized_gear')
yeet('enderio:vibrant_gear')
yeet('enderio:dark_bimetal_gear')

yeet('embers:dynamic_crystal_seed')
yeet('neovitae:array_imprisonment')
yeet('cosmiccore:netherite_travelers_boots')
yeet('cosmiccore:shadebloom_travelers_boots')
yeet('cosmiccore:nano_travelers_boots')
yeet('cosmiccore:quark_travelers_boots')
yeet('extendedae:crystal_assembler')
yeet('extendedae:ex_charger')
yeet('extendedae:crystal_fixer')
yeet('extendedae:caner')
yeet('extendedae:circuit_cutter')
yeet('occultism:miner_djinni_ores')
yeet('occultism:miner_afrit_deeps')
yeet('occultism:miner_marid_master')
yeet('occultism:miner_ancient_eldritch')
yeet('occultism:miner_debug_unspecialized')
yeet('occultism:ritual_dummy/craft_miner_afrit_deeps')
yeet('occultism:ritual_dummy/craft_miner_djinni_ores')
yeet('occultism:ritual_dummy/craft_miner_marid_master')
yeet('occultism:silver_ingot')
yeet('occultism:gold_dust')
yeet('occultism:copper_dust')
yeet('occultism:silver_dust')
yeet('occultism:obsidian_dust')
yeet('occultism:crushed_end_stone')
yeet('occultism:raw_silver_block')
yeet('occultism:silver_block')
yeet('occultism:silver_nugget')
yeet('occultism:raw_silver')
yeet('occultism:silver_ore')
yeet('occultism:silver_ore_deepslate')
yeet('occultism:dimensional_matrix')
yeet('occultism:storage_controller')
yeet('occultism:storage_controller_base')
yeet('occultism:storage_stabilizer_tier1')
yeet('occultism:storage_stabilizer_tier2')
yeet('occultism:storage_stabilizer_tier3')
yeet('occultism:storage_stabilizer_tier4')
yeet('occultism:storage_remote_inert')
yeet('occultism:storage_remote')
yeet('occultism:stable_wormhole')
yeet('occultism:iron_dust')
yeet('occultism:book_of_calling_djinni_manage_machine')
yeet('occultism:ritual_dummy/summon_foliot_crusher')
yeet('occultism:ritual_dummy/summon_djinni_crusher')
yeet('occultism:ritual_dummy/summon_afrit_crusher')
yeet('occultism:ritual_dummy/summon_marid_crusher')
yeet('gtceu:lp_steam_miner')
yeet('gtceu:hp_steam_miner')
yeet('gtceu:lv_miner')
yeet('gtceu:mv_miner')
yeet('gtceu:hv_miner')
yeet('gtceu:ev_large_miner')
yeet('gtceu:iv_large_miner')
yeet('gtceu:luv_large_miner')
yeet('gtceu:mv_bedrock_ore_miner')
yeet('gtceu:hv_bedrock_ore_miner')
yeet('gtceu:ev_bedrock_ore_miner')
yeet('gtceu:rotary_hearth_furnace')
yeet('gtceu:mega_vacuum_freezer')
yeet('gtceu:large_combustion_engine')
yeet('gtceu:power_substation')
yeet('gtceu:gas_large_turbine')
yeet('gtceu:steam_large_turbine')
yeet('gtceu:extreme_combustion_engine')
yeet('occultism:storage_controller_stabilized')
yeet('occultism:storage_controller_base_dark')
yeet('occultism:storage_controller_dark')
yeet('occultism:storage_stabilizer_tier0')
yeet('occultism:storage_stabilizer_tier0_dark')
yeet('occultism:storage_stabilizer_tier5')
yeet('occultism:storage_stabilizer_tier1_dark')
yeet('occultism:storage_stabilizer_tier2_dark')
yeet('occultism:storage_stabilizer_tier3_dark')
yeet('occultism:dimensional_extractor')
yeet('occultism:stable_wormhole_dark')
yeet('occultism:storage_stabilizer_tier5_dark')
yeet('occultism:storage_stabilizer_tier4_dark')
yeet('ars_nouveau:storage_lectern')
yeet('metalbarrels:wood_to_crystal')
yeet('metalbarrels:copper_to_crystal')
yeet('metalbarrels:iron_to_crystal')
yeet('metalbarrels:silver_to_crystal')
yeet('metalbarrels:gold_to_crystal')
yeet('metalbarrels:diamond_to_crystal')
yeet('metalbarrels:wood_to_obsidian')
yeet('metalbarrels:silver_to_diamond')
yeet('metalbarrels:wood_to_netherite')
yeet('metalbarrels:wood_to_diamond')
yeet('metalbarrels:crystal_barrel')
yeet('metalbarrels:iron_to_gold')
yeet('metalbarrels:copper_to_obsidian')
yeet('metalbarrels:copper_to_silver')
yeet('metalbarrels:iron_to_diamond')
yeet('metalbarrels:silver_to_obsidian')
yeet('metalbarrels:copper_to_netherite')
yeet('metalbarrels:gold_to_obsidian')
yeet('metalbarrels:wood_to_gold')
yeet('metalbarrels:gold_to_netherite')
yeet('metalbarrels:iron_to_obsidian')
yeet('metalbarrels:wood_to_silver')
yeet('metalbarrels:iron_to_netherite')
yeet('metalbarrels:wood_to_iron')
yeet('metalbarrels:copper_to_gold')
yeet('metalbarrels:copper_to_diamond')
yeet('metalbarrels:diamond_to_netherite')
yeet('metalbarrels:silver_to_netherite')
yeet('gtceu:me_input_bus')
yeet('gtceu:me_input_hatch')
yeet('extendedae:entro_crystal')
yeet('extendedae:entro_seed')
yeet('extendedae:entro_dust')
yeet('extendedae:entro_ingot')
yeet('extendedae:concurrent_processor')
yeet('extendedae:concurrent_processor_press')
yeet('extendedae:concurrent_processor_print')
yeet('extendedae:entro_shard')
yeet('extendedae:entro_cluster_small')
yeet('extendedae:entro_cluster_medium')
yeet('extendedae:entro_cluster_large')
yeet('extendedae:entro_cluster')
yeet('extendedae:entro_budding_fully')
yeet('extendedae:entro_budding_mostly')
yeet('extendedae:entro_budding_half')
yeet('extendedae:entro_budding_hardly')
yeet('extendedae:entro_block')
yeet('extendedae:machine_frame')
yeet('gtceu:auto_maintenance_hatch')


ServerEvents.recipes(event => {
    event.remove({ type: 'neovitae:meteor' })
    const unreplacedComponentTiers = ['iv', 'luv', 'zpm', 'uv', 'uhv']
    const unreplacedComponentTypes = ['electric_motor', 'electric_pump', 'fluid_regulator', 'conveyor_module', 'electric_piston', 'robot_arm', 'field_generator', 'emitter', 'sensor']
    unreplacedComponentTiers.forEach(tier => {
        unreplacedComponentTypes.forEach(component => event.remove({ output: `gtceu:${tier}_${component}` }))
    })
    event.remove({ output: 'gtceu:uv_voltage_coil' })
    const unreplacedMachineCasingTiers = ['iv', 'luv', 'zpm', 'uv', 'uhv']
    unreplacedMachineCasingTiers.forEach(tier => event.remove({ output: `gtceu:${tier}_machine_casing` }))

    event.remove({ type: 'extendedae:crystal_assembler' })
    event.remove({ type: 'extendedae:crystal_fixer' })
    event.remove({ type: 'extendedae:circuit_cutter' })
    event.remove({ output: 'extendedae:pattern_provider_upgrade' })
    event.remove({ output: 'extendedae:interface_upgrade' })
    event.remove({ output: 'extendedae:io_bus_upgrade' })
    event.remove({ output: 'enderio:conduit[enderio:conduit="enderio:energy"]' })
    event.remove({ output: 'enderio:conduit[enderio:conduit="enderio:enhanced_energy"]' })
    event.remove({ output: 'enderio:conduit[enderio:conduit="enderio:ender_energy"]' })
    event.remove({ output: 'enderio:conduit[enderio:conduit="enderio:fluid"]' })
    event.remove({ output: 'enderio:conduit[enderio:conduit="enderio:pressurized_fluid"]' })
    event.remove({ output: 'enderio:conduit[enderio:conduit="enderio:ender_fluid"]' })
    event.remove({ output: 'enderio:conduit[enderio:conduit="enderio:item"]' })
    event.remove({ output: 'enderio:conduit[enderio:conduit="enderio:enhanced_item"]' })
    event.remove({ output: 'enderio:conduit[enderio:conduit="enderio:ender_item"]' })
    event.remove({ output: 'cosmiccore:pressure_module_1' })
    event.remove({ output: 'cosmiccore:pressure_module_2' })
    event.remove({ output: 'cosmiccore:pressure_module_3' })
    event.remove({ output: 'cosmiccore:stealth_module_2' })
    event.remove({ output: 'cosmiccore:stealth_module_3' })
    event.remove({ id: 'gtceu:equipment_foundry/respiration' })
    event.remove({ id: 'gtceu:equipment_foundry/fluid_storage' })

    const removedNanoQuantumCircuitRecipes = [
        'nano_processor_hv_soc_soldering_alloy',
        'nano_processor_hv_soc',
        'nano_processor_hv_asmd',
        'nano_processor_hv_asmd_soldering_alloy',
        'nano_processor_hv',
        'nano_processor_hv_soldering_alloy',
        'nano_processor_assembly_ev_asmd_soldering_alloy',
        'nano_processor_assembly_ev_soldering_alloy',
        'nano_processor_assembly_ev_asmd',
        'nano_processor_assembly_ev',
        'nano_computer_iv_asmd',
        'nano_computer_iv_soldering_alloy',
        'nano_computer_iv_asmd_soldering_alloy',
        'nano_computer_iv',
        'nano_mainframe_luv',
        'nano_mainframe_luv_soldering_alloy',
        'nano_mainframe_luv_asmd',
        'nano_mainframe_luv_asmd_soldering_alloy',
        'quantum_processor_ev_soldering_alloy',
        'quantum_processor_ev',
        'quantum_processor_ev_asmd_soldering_alloy',
        'quantum_processor_ev_asmd',
        'quantum_processor_ev_soc',
        'quantum_processor_ev_soc_soldering_alloy',
        'quantum_assembly_iv',
        'quantum_assembly_iv_asmd_soldering_alloy',
        'quantum_assembly_iv_soldering_alloy',
        'quantum_assembly_iv_asmd',
        'quantum_computer_luv_asmd',
        'quantum_computer_luv_soldering_alloy',
        'quantum_computer_luv_asmd_soldering_alloy',
        'quantum_computer_luv',
        'quantum_mainframe_zpm',
        'quantum_mainframe_zpm_asmd',
        'quantum_mainframe_zpm_soldering_alloy',
        'quantum_mainframe_zpm_asmd_soldering_alloy'
    ]
    removedNanoQuantumCircuitRecipes.forEach(recipe => {
        event.remove({ id: `gtceu:circuit_assembler/${recipe}` })
    })

    event.remove({ id: 'extendedae:assembler/ex_pattern_access_terminal' })
    event.remove({ id: 'extendedae:assembler/caner' })
    event.remove({ id: 'extendedae:assembler/oversize_interface' })
    event.remove({ id: 'extendedae:assembler/crystal_fixer' })
    event.remove({ id: 'extendedae:assembler/smart_annihilation_plane' })
    event.remove({ id: 'extendedae:assembler/ex_import_bus' })
    event.remove({ id: 'extendedae:assembler/ex_drive' })
    event.remove({ id: 'extendedae:assembler/circuit_cutter' })
    event.remove({ id: 'extendedae:assembler/ex_export_bus' })
    event.remove({ id: 'extendedae:assembler/ex_pattern_provider' })
    event.remove({ id: 'extendedae:assembler/entro_ingot_transformation' })
    event.remove({ id: 'extendedae:assembler/ex_interface' })
    event.remove({ id: 'extendedae:assembler/wireless_kit' })
    event.remove({ id: 'extendedae:assembler/wireless_hub' })
    event.remove({ id: 'extendedae:assembler/budding' })
    event.remove({ id: 'extendedae:assembler/ex_io_port' })
    event.remove({ id: 'extendedae:assembler/active_formation_plane' })
    event.remove({ id: 'extendedae:assembler/concurrent_press' })
    event.remove({ id: 'extendedae:assembler/concurrent_processor' })
    event.remove({ id: 'extendedae:assembler/ex_molecular_assembler' })
    event.remove({ id: 'extendedae:assembler/ex_charger' })




    event.remove({ id: 'gtceu:assembly_line/me_pattern_buffer' })
    event.remove({ id: 'gtceu:assembly_line/me_pattern_buffer_proxy' })
    event.remove({ id: 'gtceu:assembler/me_export_bus' })
    event.remove({ id: 'gtceu:assembler/me_export_hatch' })
    event.remove({ id: 'gtceu:assembler/me_stocking_import_bus' })
    event.remove({ id: 'gtceu:assembler/me_stocking_import_hatch' })
    event.remove({ id: 'gtceu:centrifuge/rare_earth_separation' })

    event.remove({ id: 'occultism:ritual/craft_satchel' })
    event.remove({ id: 'occultism:ritual/craft_dimensional_mineshaft' })
    event.remove({ id: 'occultism:ritual/craft_miner_foliot_unspecialized' })
    event.remove({ id: 'occultism:crafting/lenses' })
    event.remove({ id: 'occultism:crafting/magic_lamp_empty' })
    event.remove({ id: 'occultism:ritual/summon_marid_crusher' })
    event.remove({ id: 'occultism:ritual/summon_djinni_crusher' })
    event.remove({ id: 'occultism:ritual/possess_shulker' })
    event.remove({ id: 'occultism:ritual/summon_foliot_crusher' })
    event.remove({ id: 'occultism:ritual/summon_afrit_crusher' })
    event.remove({ id: 'occultism:ritual/possess_weak_shulker' })
    event.remove({ id: 'occultism:ritual/craft_stable_wormhole' })
    event.remove({ id: 'occultism:crafting/storage_remote_inert' })
    event.remove({ id: 'occultism:ritual/craft_storage_remote' })
    event.remove({ mod: 'cognition' })
    event.remove({ mod: 'ae2' })
    event.custom({ type: 'ae2:facade' }).id('ae2:special/facade')
    event.remove({ id: 'occultism:crafting/lens_frame' })
    event.remove({ id: 'occultism:crafting/iesnium_pickaxe' })
    event.remove({ type: 'occultism:crushing' })
    event.remove({ type: 'occultism:miner' })
    event.remove({ id: 'occultism:spirit_fire/spirit_attuned_gem' })
    event.remove({ id: 'occultism:crafting/chalk_red_impure' })
    event.remove({ id: 'occultism:crafting/chalk_purple_impure' })
    event.remove({ id: 'create:pressing/brass_ingot' })
    event.remove({ id: 'embers:create:pressing/iron_plate' })
    event.remove({ id: 'embers:create:pressing/copper_plate' })
    event.remove({ id: 'createdeco:pressing/andesite_sheet' })
    event.remove({ id: 'createdeco:pressing/zinc_sheet' })
    event.remove({ id: 'embers:create/pressing/dawnstone_plate' })
    event.remove({ id: 'create:pressing/gold_ingot' })
    event.remove({ id: 'embers:create/pressing/silver_plate' })
    event.remove({ id: 'embers:create/pressing/lead_plate' })
    event.remove({ id: 'create:pressing/copper_ingot' })
    event.remove({ id: 'embers:create/pressing/dwarven_mithril_plate' })
    event.remove({ id: 'embers:create/pressing/copper_plate' })
    event.remove({ id: 'embers:create/pressing/iron_plate' })
    event.remove({ id: 'create:pressing/iron_ingot' })
    const createRawOreStones = ['ochrum', 'veridium', 'crimsite', 'asurine']
    createRawOreStones.forEach(stone => {
        event.remove({ id: `create:crushing/${stone}` })
        event.remove({ id: `create:crushing/${stone}_recycling` })
    })
    event.remove({ id: 'create:crushing/tuff' })
    event.remove({ id: 'gtceu:electrolyzer/butane_electrolysis' })
    event.remove({ id: 'gtceu:electrolyzer/butene_electrolysis' })
    event.remove({ id: 'occultism:ritual/misc_stabilized_storage_dark' })

    event.remove({ id: 'gtceu:industrial_chemvat/gasoline' })
    event.remove({ id: 'gtceu:large_chemical_reactor/gasoline' })
    event.remove({ id: 'gtceu:chemical_reactor/gasoline' })
    event.remove({ id: 'gtceu:electrolyzer/propane_electrolysis' })
    event.remove({ id: 'occultism:crafting/chalk_blue_impure' })
    event.remove({ id: 'gtceu:shaped/hv_machine_hull' })
    event.remove({ id: 'gtceu:vacuum_freezer/cool_hot_tenbrium_ingot' })
    event.remove({ id: 'gtceu:assembler/hull_hv' })
    event.remove({ output: 'gtceu:mv_field_generator' })
    event.remove({ id: 'occultism:ritual/summon_unbound_afrit' })
    event.remove({ id: 'simulated:physics_assembler' })
    event.remove({ id: 'create:crafting/kinetics/cart_assembler' })
    event.remove({ id: 'gtceu:circuit_assembler/data_stick_soldering_alloy' })
    event.remove({ id: 'gtceu:circuit_assembler/data_stick' })
    event.remove({ id: 'malum:spirit_altar' })
    event.remove({ id: 'gtceu:mixer/concrete_from_calcite' })
    event.remove({ id: 'gtceu:mixer/concrete_from_marble' })
    event.remove({ id: 'gtceu:shaped/bucket_of_concrete' })
    event.remove({ id: 'malum:arcane_charcoal_from_runewood' })
    event.remove({ id: 'malum:arcane_charcoal_from_soulwood' })
    event.remove({ id: 'occultism:crafting/chalk_lime_impure' })
    event.remove({ id: 'occultism:ritual/craft_research_fragment_dust' })
    event.remove({ id: 'create:crafting/logistics/package_frogport' })
    event.remove({ id: 'occultism:smelting/silver_ingot_from_dust' })
    event.remove({ id: 'minecraft:netherite_ingot' })
    event.remove({ id: 'embers:hearth_coil' })
    event.remove({ id: 'gtceu:shaped/compressed_coke_clay' })
    event.remove({ id: 'gtceu:compressor/coke_bricks' })
    event.remove({ id: 'gtceu:shaped/casing_coke_bricks' })
    event.remove({ id: 'gtceu:assembler/hull_lv' })
    event.remove({ id: 'occultism:crafting/chalk_white_impure' })
    event.remove({ id: 'occultism:crafting/chalk_white_impure2' })
    event.remove({ id: 'gtceu:shaped/basic_circuit_board' })
    event.remove({ id: 'gtceu:assembler/basic_circuit_board' })
    event.remove({ id: 'gtceu:shapeless/programmed_circuit' })
    event.remove({ id: 'gtceu:alloy_smelter/rubber_bar' })
    event.remove({ id: 'gtceu:shaped/implosion_compressor' })
    event.remove({ id: 'occultism:crafting/otherstone_tablet' })
    event.remove({ id: 'occultism:crafting/otherstone_tablet2' })
    event.remove({ type: 'gtceu:ore_washer' })
    event.remove({ type: 'gtceu:thermal_centrifuge' })
    event.remove({ type: 'embers:dawnstone_plate_hammering' })
    event.remove({ type: 'enderio:alloy_smelting' })
    event.remove({ type: 'enderio:smelting' })
    event.remove({ type: 'enderio:sag_milling' })
    event.remove({ type: 'enderio:vat_fermenting' })
    event.replaceInput({}, 'enderio:silicon', 'gtceu:silicon_plate')
    event.replaceInput({}, 'ae2:silicon', 'gtceu:silicon_plate')
    event.remove({ output: 'create:andesite_alloy' })
    event.remove({ id: 'gtceu:compressor/compress_plate_dust_wood' })
    event.remove({ id: 'gtceu:shaped/bronze_bricks_hull' })
    event.remove({ id: 'gtceu:centrifuge/air_separation' })
    event.remove({ output: 'gtceu:lv_field_generator' })
    event.remove({ output: 'neovitae:blood_orb_weak' })

    event.remove({ output: 'neovitae:tabula_rasa' })
    event.remove({ output: 'waystones:end_stone_waystone' })
    event.remove({ output: 'waystones:blackstone_waystone' })
    event.remove({ output: 'waystones:deepslate_waystone' })
    event.remove({ output: 'waystones:sandy_waystone' })
    event.remove({ output: 'waystones:mossy_waystone' })
    event.remove({ output: 'waystones:waystone' })

    event.remove({ id: 'occultism:crafting/chalk_yellow_impure' })
    event.remove({ id: 'occultism:crafting/chalk_purple_impure' })
    event.remove({ id: 'gtceu:shapeless/fireclay_dust' })
    event.remove({ id: 'gtceu:shaped/casing_primitive_bricks' })
    event.remove({ id: 'gtceu:smelting/fireclay_brick' })
    event.remove({ id: 'gtceu:shaped/lv_machine_hull' })

    // Embers: disable dynamic crystal seed auto-generation
    event.remove({ type: 'embers:dynamic_metal_seed_alchemy' })
    event.remove({ type: 'occultism:miner' })

    const malumNodeMetals = ['aluminum', 'cobalt', 'copper', 'gold', 'iron', 'lead', 'nickel', 'osmium', 'silver', 'tin', 'uranium', 'zinc']
    malumNodeMetals.forEach(metal => {
        event.remove({ id: 'malum:spirit_crucible/node_focusing_' + metal })
        event.remove({ id: 'malum:spirit_infusion/' + metal + '_impetus' })
        event.remove({ id: 'malum:spirit_repair/fractured_' + metal + '_impetus_restoration' })
        event.remove({ id: 'malum:' + metal + '_from_node_smelting' })
        event.remove({ id: 'malum:' + metal + '_from_node_blasting' })
    })
    event.remove({ id: 'malum:create/washing/copper_node' })
    event.remove({ id: 'malum:create/washing/gold_node' })
    event.remove({ id: 'malum:create/washing/iron_node' })
    event.remove({ id: 'malum:create/washing/zinc_node' })
    event.remove({ id: 'malum:create/crushing/impetus/crush_metal_impetus' })
    event.remove({ id: 'malum:create/crushing/impetus/crush_fractured_metal_impetus' })
    event.remove({ id: 'malum:create/crushing/impetus/crush_zephyr_impetus' })
    event.remove({ id: 'malum:create/crushing/impetus/crush_fractured_zephyr_impetus' })

    event.remove({ output: 'malum:soul_stained_steel_ingot', type: 'malum:spirit_infusion' })
    event.remove({ id: 'gtceu:macerator/macerate_raw_iesnium_ore_to_crushed_ore' })
    event.remove({ id: 'gtceu:shaped/steam_boiler_coal_steel' })

    event.remove({ id: 'gtceu:shaped/casing_hv' })
    event.remove({ id: 'gtceu:assembler/hull_mv_annealed' })
    event.remove({ id: 'gtceu:assembler/hull_mv' })
    event.remove({ id: 'gtceu:shaped/casing_hv' })
    event.remove({ id: 'gtceu:assembler/casing_hv' })
    event.remove({ id: 'gtceu:welder/casing_hv' })
    event.remove({ id: 'gtceu:electric_blast_furnace/blast_nostium_gas' })
    event.remove({ id: 'gtceu:electric_blast_furnace/blast_nostium' })
    event.remove({ id: 'occultism:crafting/chalk_black_impure' })
    event.remove({ id: 'aeronautics:mixing/levitite_blend' })
    event.remove({ id: 'neovitae:rune_blank' })
    event.remove({ id: 'neovitae:array/imprisonment' })
    event.remove({ id: 'occultism:crafting/chalk_orange_impure' })
    event.remove({ id: 'occultism:crafting/lens_frame_alt' })
    event.remove({ id: 'gtceu:shaped/electronic_circuit_mv' })
    event.remove({ id: 'gtceu:smelting/fireclay_brick' })
    event.remove({ id: 'gtceu:extractor/extract_primitive_bricks' })
    event.remove({ id: 'create:crafting/logistics/factory_gauge' })
    event.remove({ id: 'gtceu:shaped/casing_steel_firebox' })
    event.remove({ id: 'gtceu:welder/casing_steel_firebox' })
    event.remove({ output: 'occultism:iesnium_ingot' })
    event.remove({ output: 'gtceu:lv_machine_casing' })
    event.remove({ output: 'gtceu:resistor' })
    event.remove({ output: 'neovitae:ara_vitae' })
    event.remove({ output: 'enderio:dark_steel_ingot' })
    event.remove({ output: 'enderio:energetic_alloy_ingot' })
    event.remove({ output: 'enderio:vibrant_alloy_ingot' })
    event.remove({ type: 'gtceu:mixer', output: 'cosmiccore:vibrant_alloy_dust' })
    event.remove({ output: 'gtceu:hssg_coil_block' })
    event.remove({ output: 'gtceu:mv_machine_casing' })
    event.remove({ output: 'gtceu:naquadah_coil_block' })
    event.remove({ output: 'gtceu:trinium_coil_block' })
    event.remove({ output: 'gtceu:empty_mold' })
    event.remove({ id: 'embers:mixing/dwarven_oil' })
    event.remove({ id: 'embers:mixing/dwarven_oil_steam' })
    event.remove({ id: 'gtceu:autoclave/autoclave_dust_cinnabar_water' })
    event.remove({ type: 'embers:alchemy' })
    event.remove({ id: 'gtceu:shaped/coated_board' })
    event.remove({ id: 'gtceu:shaped/mv_machine_hull' })
    event.remove({ id: 'gtceu:shapeless/coated_board_1x' })
    event.remove({ id: 'gtceu:shaped/electronic_circuit_lv' })
    event.remove({ id: 'gtceu:electric_blast_furnace/blast_energetic_aluminium_gas' })
    event.remove({ id: 'gtceu:electric_blast_furnace/blast_energetic_aluminium' })

    event.remove({ id: 'embers:iron_plate_hammering' })
    event.remove({ id: 'embers:copper_plate_hammering' })
    event.remove({ id: 'embers:lead_plate_hammering' })
    event.remove({ id: 'embers:silver_plate_hammering' })
    event.remove({ id: 'undergarden:catalyst' })
    event.remove({ id: 'gtceu:forge_hammer/hammer_raw_redstona_to_crushed' })
    event.remove({ id: 'gtceu:forge_hammer/hammer_raw_lazuric_to_crushed' })
    event.remove({ id: 'gtceu:forge_hammer/hammer_raw_carbonic_to_crushed' })
    event.remove({ id: 'gtceu:forge_hammer/hammer_raw_earthen_salts_to_crushed' })
    event.remove({ id: 'gtceu:compressor/compress_plate_dust_treated_wood' })
    event.remove({ id: 'gtceu:shaped/shape_empty' })
    event.remove({ id: 'occultism:spirit_fire/spirit_attuned_gem' })
    event.remove({ id: 'occultism:crafting/chalk_purple_impure' })
    event.remove({ id: 'gtceu:autoclave/autoclave_dust_fluix_water' })
    event.remove({ id: 'gtceu:autoclave/silicon_dioxide_to_quartzite_gem' })
    event.remove({ id: 'gtceu:autoclave/autoclave_dust_quartzite_water' })
    event.remove({ id: 'gtceu:autoclave/autoclave_dust_certus_quartz_distilled' })
    event.remove({ id: 'gtceu:autoclave/autoclave_dust_lapis_water' })
    event.remove({ id: 'gtceu:autoclave/autoclave_dust_fluix_distilled' })
    event.remove({ id: 'gtceu:autoclave/autoclave_dust_monazite_distilled' })
    event.remove({ id: 'gtceu:autoclave/autoclave_dust_sodalite_water' })
    event.remove({ id: 'gtceu:autoclave/autoclave_dust_apatite_distilled' })
    event.remove({ id: 'gtceu:autoclave/autoclave_dust_quartzite_distilled' })
    event.remove({ id: 'gtceu:autoclave/autoclave_dust_lazurite_distilled' })
    event.remove({ id: 'gtceu:autoclave/autoclave_dust_apatite_water' })
    event.remove({ id: 'gtceu: autoclave/ autoclave_dust_cinnabar_water' })
    event.remove({ id: 'gtceu:autoclave/autoclave_dust_nether_quartz_water' })
    event.remove({ id: 'gtceu:autoclave/autoclave_dust_lapis_distilled' })
    event.remove({ id: 'gtceu:autoclave/autoclave_dust_cinnabar_distilled' })
    event.remove({ id: 'gtceu:autoclave/autoclave_dust_certus_quartz_water' })
    event.remove({ id: 'gtceu:autoclave/autoclave_dust_sodalite_distilled' })
    event.remove({ id: 'gtceu:autoclave/autoclave_dust_nether_quartz_distilled' })
    event.remove({ id: 'gtceu:autoclave/autoclave_dust_lazurite_water' })
    event.remove({ id: 'gtceu:autoclave/autoclave_dust_monazite_water' })
    event.remove({ id: 'gtceu:large_boiler/minecraft_lava' })
    event.remove({ id: 'gtceu:alloy_smelter/copper_ingot_and_tin_dust_into_bronze' })
    event.remove({ id: 'gtceu:alloy_smelter/copper_dust_and_tin_ingot_into_bronze' })
    event.remove({ id: 'gtceu:alloy_smelter/copper_ingot_and_tin_ingot_into_bronze' })
    event.remove({ id: 'gtceu:alloy_smelter/copper_dust_and_tin_dust_into_bronze' })
    event.remove({ id: 'gtceu:alloy_smelter/annealed_copper_ingot_and_tin_dust_into_bronze' })
    event.remove({ id: 'gtceu:alloy_smelter/annealed_copper_dust_and_tin_ingot_into_bronze' })
    event.remove({ id: 'gtceu:alloy_smelter/annealed_copper_ingot_and_tin_ingot_into_bronze' })
    event.remove({ id: 'gtceu:alloy_smelter/annealed_copper_dust_and_tin_dust_into_bronze' })
    event.remove({ output: 'metalbarrels:wood_to_copper' })
    event.remove({ output: 'metalbarrels:copper_to_iron' })
    event.remove({ output: 'metalbarrels:iron_to_silver' })
    event.remove({ output: 'metalbarrels:silver_to_gold' })
    event.remove({ output: 'metalbarrels:gold_to_diamond' })
    event.remove({ output: 'metalbarrels:diamond_to_obsidian' })
    event.remove({ output: 'metalbarrels:obsidian_to_netherite' })
    event.remove({ output: 'metalbarrels:copper_barrel' })
    event.remove({ output: 'metalbarrels:copper_barrel' })
    event.remove({ output: 'metalbarrels:iron_barrel' })
    event.remove({ output: 'metalbarrels:silver_barrel' })
    event.remove({ output: 'metalbarrels:gold_barrel' })
    event.remove({ output: 'metalbarrels:diamond_barrel' })
    event.remove({ output: 'metalbarrels:obsidian_barrel' })
    event.remove({ output: 'metalbarrels:netherite_barrel' })

    event.remove({ id: 'gtceu:mixer/fertilizer' })
    event.remove({ id: 'gtceu:electrolyzer/fertilizer_decomposition' })
    event.remove({ id: 'gtceu:chemical_reactor/fertilizer_c_s' })
    event.remove({ id: 'gtceu:chemical_reactor/fertilizer_c_t' })
    event.remove({ id: 'gtceu:chemical_reactor/fertilizer_c_p' })
    event.remove({ id: 'gtceu:chemical_reactor/fertilizer_c_a' })
    event.remove({ id: 'gtceu:chemical_reactor/fertilizer_c_d' })
    event.remove({ id: 'gtceu:chemical_reactor/fertilizer_ca_s' })
    event.remove({ id: 'gtceu:chemical_reactor/fertilizer_ca_t' })
    event.remove({ id: 'gtceu:chemical_reactor/fertilizer_ca_p' })
    event.remove({ id: 'gtceu:chemical_reactor/fertilizer_ca_a' })
    event.remove({ id: 'gtceu:chemical_reactor/fertilizer_ca_d' })
    event.remove({ id: 'gtceu:chemical_reactor/fertilizer_a_s' })
    event.remove({ id: 'gtceu:chemical_reactor/fertilizer_a_t' })
    event.remove({ id: 'gtceu:chemical_reactor/fertilizer_a_p' })
    event.remove({ id: 'gtceu:chemical_reactor/fertilizer_a_a' })
    event.remove({ id: 'gtceu:chemical_reactor/fertilizer_a_d' })
    event.remove({ id: 'gtceu:chemical_reactor/fertilizer_g_s' })
    event.remove({ id: 'gtceu:chemical_reactor/fertilizer_g_t' })
    event.remove({ id: 'gtceu:chemical_reactor/fertilizer_g_p' })
    event.remove({ id: 'gtceu:chemical_reactor/fertilizer_g_a' })
    event.remove({ id: 'gtceu:chemical_reactor/fertilizer_g_d' })
    event.remove({ id: 'gtceu:large_chemical_reactor/fertilizer_c_s' })
    event.remove({ id: 'gtceu:large_chemical_reactor/fertilizer_c_t' })
    event.remove({ id: 'gtceu:large_chemical_reactor/fertilizer_c_p' })
    event.remove({ id: 'gtceu:large_chemical_reactor/fertilizer_c_a' })
    event.remove({ id: 'gtceu:large_chemical_reactor/fertilizer_c_d' })
    event.remove({ id: 'gtceu:large_chemical_reactor/fertilizer_ca_s' })
    event.remove({ id: 'gtceu:large_chemical_reactor/fertilizer_ca_t' })
    event.remove({ id: 'gtceu:large_chemical_reactor/fertilizer_ca_p' })
    event.remove({ id: 'gtceu:large_chemical_reactor/fertilizer_ca_a' })
    event.remove({ id: 'gtceu:large_chemical_reactor/fertilizer_ca_d' })
    event.remove({ id: 'gtceu:large_chemical_reactor/fertilizer_a_s' })
    event.remove({ id: 'gtceu:large_chemical_reactor/fertilizer_a_t' })
    event.remove({ id: 'gtceu:large_chemical_reactor/fertilizer_a_p' })
    event.remove({ id: 'gtceu:large_chemical_reactor/fertilizer_a_a' })
    event.remove({ id: 'gtceu:large_chemical_reactor/fertilizer_a_d' })
    event.remove({ id: 'gtceu:large_chemical_reactor/fertilizer_g_s' })
    event.remove({ id: 'gtceu:large_chemical_reactor/fertilizer_g_t' })
    event.remove({ id: 'gtceu:large_chemical_reactor/fertilizer_g_p' })
    event.remove({ id: 'gtceu:large_chemical_reactor/fertilizer_g_a' })
    event.remove({ id: 'gtceu:large_chemical_reactor/fertilizer_g_d' })
    event.remove({ id: 'gtceu:distillation_tower/distill_fermented_biomass' })
    event.remove({ id: 'gtceu:distillery/distill_fermented_biomass_to_acetic_acid' })
    event.remove({ id: 'gtceu:distillery/distill_fermented_biomass_to_water' })
    event.remove({ id: 'gtceu:distillery/distill_fermented_biomass_to_ethanol' })
    event.remove({ id: 'gtceu:distillery/distill_fermented_biomass_to_methanol' })
    event.remove({ id: 'gtceu:distillery/distill_fermented_biomass_to_ammonia' })
    event.remove({ id: 'gtceu:distillery/distill_fermented_biomass_to_carbon_dioxide' })
    event.remove({ id: 'gtceu:distillery/distill_fermented_biomass_to_methane' })

    event.remove({ id: 'gtceu:distillery/distill_biomass_to_ethanol' })
    event.remove({ id: 'gtceu:distillery/distill_biomass_to_water' })
    event.remove({ id: 'gtceu:distillery/distill_water_small' })
    event.remove({ id: 'gtceu:distillery/distill_water_large_to_distilled_water' })
    event.remove({ id: 'gtceu:assembler/cover_infinite_water' })
    event.remove({ id: 'gtceu:distillation_tower/distill_water_large' })
    event.remove({ id: 'enderio:powered_spawner' })
    event.remove({ id: 'gtceu:distillery/distill_biomass_to_ethanol' })
    event.remove({ id: 'ars_nouveau:novice_spellbook_alt' })
    event.remove({ id: 'ars_nouveau:novice_spell_book' })
    event.remove({ id: 'gtceu:distillation_tower/distill_biomass' })
    event.remove({ id: 'gtceu:distillery/distill_acetone_to_methane' })
    event.remove({ id: 'gtceu:distillery/distill_acetone_to_ethenone' })
    event.remove({ id: 'gtceu:distillation_tower/distill_acetone' })
    event.remove({ id: 'gtceu:assembler/plascrete' })
    event.remove({ id: 'gtceu:assembler/cleanroom_glass' })
    event.remove({ id: 'gtceu:assembler/me_pattern_buffer' })
    
    event.remove({ id: 'gtceu:assembler/hull_ev' })
    event.remove({ id: 'gtceu:shaped/ev_machine_hull' })
    event.remove({ id: 'gtceu:shaped/casing_ev' })
    event.remove({ id: 'gtceu:welder/casing_ev' })
    event.remove({ id: 'gtceu:assembler/casing_high_temperature_smelting' })
    event.remove({ id: 'occultism:crafting/chalk_magenta_impure' })
    event.remove({ id: 'occultism:crafting/chalk_cyan_impure' })
    event.remove({ id: 'occultism:ritual/craft_dragonyst_dust' })
    event.remove({ id: 'gtceu:centrifuge/glowstone_separation' })
    event.remove({ id: 'gtceu:electric_blast_furnace/blast_ionized_fulgorinth' })
    event.remove({ id: 'gtceu:assembler/cover_ender_fluid_link' })
    event.remove({ id: 'gtceu:assembler/cover_ender_item_link' })



    event.remove({ id: 'create:crafting/kinetics/fluid_pipe_vertical' })
    event.remove({ id: 'create:crafting/kinetics/fluid_pipe' })





    event.remove({ id: 'bhc:enchanted_golden_apple' })

    //   event.remove({ id: '' })
    //   event.remove({ id: '' })
    //   event.remove({ id: '' })
    //   event.remove({ id: '' })


    //   event.remove({ id: '' })
    //   event.remove({ id: '' })
    //   event.remove({ id: '' })
    //   event.remove({ id: '' })
    //   event.remove({ id: '' })
    //   event.remove({ id: '' })
    //   event.remove({ id: '' })
    //   event.remove({ id: '' })
    //   event.remove({ id: '' })
    //   event.remove({ id: '' })
    //   event.remove({ id: '' })
    //   event.remove({ id: '' })
    //   event.remove({ id: '' })
    //   event.remove({ id: '' })
    //   event.remove({ id: '' })
    //   event.remove({ id: '' })
    //   event.remove({ id: '' })
    //   event.remove({ id: '' })
    //   event.remove({ id: '' })
    //   event.remove({ id: '' })
    //   event.remove({ id: '' })
    //   event.remove({ id: '' })
    //   event.remove({ id: '' })
    //   event.remove({ id: '' })

    event.replaceInput(
        { output: 'gtceu:steel_brick_casing' },
        'minecraft:bricks',
        "gtceu:coke_oven_bricks"
    )
    event.replaceInput(
        { output: 'gtceu:lp_steam_solid_boiler' },
        'minecraft:bricks',
        "gtceu:coke_oven_bricks"
    )

    event.replaceInput(
        { output: 'gtceu:lp_steam_liquid_boiler' },
        'minecraft:bricks',
        "gtceu:coke_oven_bricks"
    )

    event.replaceInput(
        { output: 'gtceu:lp_steam_solar_boiler' },
        'minecraft:bricks',
        "gtceu:coke_oven_bricks"
    )
    event.replaceInput(
        { output: 'gtceu:lp_steam_macerator' },
        'minecraft:diamond',
        "minecraft:flint"
    )
    const enderAlloys = [['energetic_alloy', 'energetic_aluminium'], ['vibrant_alloy', 'vibrant_alloy']]
    enderAlloys.forEach(([source, target]) => {
        ['ingot', 'nugget', 'block'].forEach(form => {
            event.replaceInput({}, 'enderio:' + source + '_' + form, 'cosmiccore:' + target + '_' + form)
            event.replaceOutput({}, 'enderio:' + source + '_' + form, 'cosmiccore:' + target + '_' + form)
        })
    })

    event.replaceInput(
        { output: 'gtceu:palladium_substation_casing' },
        '#c:frames/iridium',
        'cosmiccore:starstruck_halite_frame'
    )

    const sharestones = [
        'waystones:orange_sharestone',
        'waystones:magenta_sharestone',
        'waystones:light_blue_sharestone',
        'waystones:yellow_sharestone',
        'waystones:lime_sharestone',
        'waystones:pink_sharestone',
        'waystones:gray_sharestone',
        'waystones:light_gray_sharestone',
        'waystones:cyan_sharestone',
        'waystones:purple_sharestone',
        'waystones:blue_sharestone',
        'waystones:brown_sharestone',
        'waystones:green_sharestone',
        'waystones:red_sharestone',
        'waystones:black_sharestone'
    ]

    sharestones.forEach(item => {
        event.remove({ output: item })
    })
})

ServerEvents.tags('item', event => {
    const malumNodeMetals = ['aluminum', 'cobalt', 'copper', 'gold', 'iron', 'lead', 'nickel', 'osmium', 'silver', 'tin', 'uranium', 'zinc']
    malumNodeMetals.forEach(metal => {
        event.add('c:hidden_from_recipe_viewers', 'malum:' + metal + '_node')
        event.add('c:hidden_from_recipe_viewers', 'malum:' + metal + '_impetus')
        event.add('c:hidden_from_recipe_viewers', 'malum:fractured_' + metal + '_impetus')
    })
})
