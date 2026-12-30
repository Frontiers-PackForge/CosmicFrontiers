StartupEvents.registry('gtceu:material', event => {
    event.create('gtceu:soul_stained_steel')
        .color(0xdb3dff).secondaryColor(0xe683fc)
        .ingot()
        .liquid()
        .flags(
            GTMaterialFlags.GENERATE_PLATE,
            GTMaterialFlags.GENERATE_BOLT_SCREW,
            GTMaterialFlags.GENERATE_ROD,
            GTMaterialFlags.GENERATE_SPRING,
            GTMaterialFlags.GENERATE_SPRING_SMALL,
            GTMaterialFlags.GENERATE_FOIL,
            GTMaterialFlags.GENERATE_GEAR,
            GTMaterialFlags.GENERATE_SMALL_GEAR,
            GTMaterialFlags.NO_SMELTING,
            GTMaterialFlags.GENERATE_FINE_WIRE
        )
})

GTCEuStartupEvents.materialModification(event => {
    const soulStainedSteel = GTRegistries.MATERIALS.get(GTCEu.id('soul_stained_steel')).getRegistryHolder()
    TagPrefix.block.setIgnoredBlock(soulStainedSteel, 'malum:block_of_soul_stained_steel')
    TagPrefix.plate.setIgnored(soulStainedSteel, 'malum:soul_stained_steel_plating')
    TagPrefix.ingot.setIgnored(soulStainedSteel, 'malum:soul_stained_steel_ingot')
})
