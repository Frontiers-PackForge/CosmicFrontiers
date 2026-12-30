ServerEvents.recipes(event => {
    const omniaTiers = [
        'lv',
        'mv',
        'hv',
        'ev',
        'iv',
        'luv',
        'zpm',
        'uv',
        'uhv',
        'uev',
        'uiv',
        'uxv',
        'opv'
    ]

    omniaTiers.forEach(tier => {
        event.recipes.gtceu.forming_press(`frontiers:omnia_circuit_${tier}`)
            .itemInputs(`#gtceu:circuits/${tier}`)
            .itemOutputs(`cosmiccore:omnia_circuit_${tier}`)
            .circuit(27)
            .duration(10)
            .EUt(GTValues.V[GTValues.LV], 1)
    })
    event.recipes.cosmiccore.aio_lithography_processor('frontiers:new_circuit_board')
        .itemInputs(['gtceu:4_4_oxydianiline_pyromellitimide_plate', 'gtceu:carbon_fibers'])
        .inputFluids('144x gtceu:fluorinated_ethylene_propylene')
        .itemOutputs('4x gtceu:fiber_reinforced_circuit_board')
        .duration(660)
        .EUt(GTValues.V[GTValues.HV])
    event.recipes.cosmiccore.aio_lithography_processor('frontiers:circuits/hex/runic_hex_cpu_wafer')
        .notConsumableItem('malum:prismatic_focus_lens')
        .itemInputs('cosmiccore:otherworldy_silicon_wafer', 'cosmiccore:energetic_aluminium_foil')
        .inputFluids('16x cosmiccore:nostium')
        .itemOutputs('cosmiccore:runic_hex_cpu_wafer')
        .cleanroom(CleanroomType.CLEANROOM)
        .duration(320)
        .EUt(GTValues.V[GTValues.HV], 4)

    event.recipes.gtceu.cutter('frontiers:runic_hex_cpu')
        .itemInputs('cosmiccore:runic_hex_cpu_wafer')
        .itemOutputs('4x cosmiccore:runic_hex_cpu')
        .cleanroom(CleanroomType.CLEANROOM)
        .duration(100)
        .EUt(GTValues.V[GTValues.LV], 1)

    event.recipes.cosmiccore.aio_lithography_processor('frontiers:circuits/hex/plastic_circuit_board')
        .itemInputs('4x ars_nouveau:magebloom_fiber', '2x gtceu:gold_foil')
        .inputFluids('144x gtceu:polyethylene')
        .itemOutputs('cosmiccore:plastic_circuit_board')
        .cleanroom(CleanroomType.CLEANROOM)
        .duration(120)
        .EUt(GTValues.V[GTValues.HV], 2)

    const etchants = [
        { fluid: 'iron_iii_chloride', amount: 250 },
        { fluid: 'sodium_persulfate', amount: 500 }
    ]

    etchants.forEach(etchant => {
        event.recipes.gtceu.large_chemical_reactor(`frontiers:runewoven_plastic_circuit_board/with_${etchant.fluid}`)
            .itemInputs('cosmiccore:plastic_circuit_board', '6x cosmiccore:energetic_aluminium_foil')
            .inputFluids(`${etchant.amount}x gtceu:${etchant.fluid}`)
            .itemOutputs('cosmiccore:runewoven_plastic_circuit_board')
            .cleanroom(CleanroomType.CLEANROOM)
            .duration(600)
            .EUt(GTValues.V[GTValues.LV], 4)
    })

    const removedHexRecipes = [
        'processor_mv',
        'processor_mv_soldering_alloy',
        'processor_mv_soc',
        'processor_mv_soc_soldering_alloy',
        'processor_assembly_hv',
        'processor_assembly_hv_soldering_alloy',
        'workstation_ev',
        'workstation_ev_soldering_alloy',
        'mainframe_iv',
        'mainframe_iv_soldering_alloy',
        'mainframe_iv_asmd',
        'mainframe_iv_asmd_soldering_alloy'
    ]

    removedHexRecipes.forEach(recipe => {
        event.remove({ id: `gtceu:circuit_assembler/${recipe}` })
    })

    const addCircuitRecipes = (name, inputs, output, duration, eut, tin, solderingAlloy) => {
        const solders = [
            ['tin', tin],
            ['soldering_alloy', solderingAlloy]
        ]

        solders.forEach(([solder, amount]) => {
            event.recipes.gtceu.circuit_assembler(`frontiers:${name}/with_${solder}`)
                .itemInputs(inputs)
                .inputFluids(`${amount}x gtceu:${solder}`)
                .itemOutputs(output)
                .cleanroom(CleanroomType.CLEANROOM)
                .duration(duration)
                .EUt(eut)
        })
    }

    addCircuitRecipes(
        'processor_mv',
        [
            'cosmiccore:runewoven_plastic_circuit_board',
            'cosmiccore:runic_hex_cpu',
            '4x gtceu:smd_resistor',
            '4x gtceu:smd_transistor',
            '4x gtceu:smd_capacitor',
            '4x gtceu:fine_red_alloy_wire'
        ],
        '2x cosmiccore:hex_processor',
        200,
        GTValues.V[GTValues.MV],
        144,
        72
    )

    addCircuitRecipes(
        'processor_assembly_hv',
        [
            'cosmiccore:runewoven_plastic_circuit_board',
            '2x cosmiccore:hex_processor',
            '4x gtceu:smd_inductor',
            '8x gtceu:smd_capacitor',
            '4x gtceu:ram_chip',
            '4x gtceu:fine_red_alloy_wire'
        ],
        'cosmiccore:hex_processor_assembly',
        200,
        GTValues.V[GTValues.MV],
        288,
        144
    )

    addCircuitRecipes(
        'workstation_ev',
        [
            'cosmiccore:runewoven_plastic_circuit_board',
            '4x cosmiccore:hex_processor_assembly',
            '4x gtceu:smd_diode',
            '4x gtceu:ram_chip',
            '16x gtceu:fine_electrum_wire',
            '16x gtceu:terrasteel_bolt'
        ],
        'cosmiccore:hex_processor_supercomputer',
        400,
        GTValues.V[GTValues.MV],
        288,
        144
    )

    addCircuitRecipes(
        'mainframe_iv',
        [
            '2x cosmiccore:galvanized_ethersteel_frame',
            '6x cosmiccore:hex_processor_supercomputer',
            '8x gtceu:smd_inductor',
            '16x gtceu:smd_capacitor',
            '16x gtceu:ram_chip',
            '64x gtceu:fine_soul_stained_steel_wire'
        ],
        'cosmiccore:hex_processor_mainframe',
        800,
        GTValues.V[GTValues.HV],
        576,
        288
    )

    event.recipes.cosmiccore.aio_lithography_processor('frontiers:circuits/enthel/multilayered_board')
        .itemInputs('4x cosmiccore:balanced_spirit_crystal', '4x cosmiccore:carbon_ethersteel_lattice', '6x cosmiccore:vibrant_alloy_foil')
        .inputFluids('144x gtceu:epoxy')
        .itemOutputs('cosmiccore:multilayered_enthel_circuit_board')
        .cleanroom(CleanroomType.CLEANROOM)
        .duration(120)
        .EUt(GTValues.V[GTValues.EV])

    event.recipes.cosmiccore.aio_lithography_processor('frontiers:circuits/enthel/blue_alloy_shape_memory_foil')
        .itemInputs('4x malum:living_flesh', 'ars_nouveau:manipulation_essence', 'gtceu:blue_alloy_plate')
        .itemOutputs('4x gtceu:blue_alloy_shape_memory_foil')
        .duration(240)
        .EUt(GTValues.V[GTValues.HV])

    etchants.forEach(etchant => {
        event.recipes.gtceu.large_chemical_reactor(`frontiers:circuits/enthel/engraved_board/with_${etchant.fluid}`)
            .itemInputs('cosmiccore:multilayered_enthel_circuit_board', '4x gtceu:blue_alloy_shape_memory_foil', '4x malum:infernal_spirit')
            .inputFluids(`${etchant.amount * 2}x gtceu:${etchant.fluid}`)
            .itemOutputs('cosmiccore:spirit_engraved_enthel_circuit_board')
            .cleanroom(CleanroomType.CLEANROOM)
            .duration(600)
            .EUt(GTValues.V[GTValues.MV])
    })

    event.recipes.cosmiccore.aio_lithography_processor('frontiers:circuits/enthel/cpu_wafer')
        .notConsumableItem('gtceu:light_gray_glass_lens')
        .itemInputs('cosmiccore:otherworldy_silicon_wafer', 'cosmiccore:balanced_spirit_crystal_cluster', '4x cosmiccore:vibrant_alloy_foil')
        .inputFluids('500x gtceu:potent_mana')
        .itemOutputs('cosmiccore:spirit_runed_enthel_cpu_wafer')
        .duration(320)
        .EUt(GTValues.V[GTValues.EV],4)

    event.recipes.gtceu.cutter('frontiers:circuits/enthel/cpu')
        .itemInputs('cosmiccore:spirit_runed_enthel_cpu_wafer')
        .itemOutputs('4x cosmiccore:spirit_runed_enthel_cpu')
        .cleanroom(CleanroomType.CLEANROOM)
        .duration(100)
        .EUt(GTValues.V[GTValues.EV], 2)

    const replacedNanoRecipes = [
        'nano_processor_hv', 'nano_processor_hv_asmd', 'nano_processor_hv_soc',
        'nano_processor_assembly_ev', 'nano_processor_assembly_ev_asmd',
        'nano_computer_iv', 'nano_computer_iv_asmd',
        'nano_mainframe_luv', 'nano_mainframe_luv_asmd'
    ]
    replacedNanoRecipes.forEach(name => {
        event.remove({ id: `gtceu:circuit_assembler/${name}` })
        event.remove({ id: `gtceu:circuit_assembler/${name}_soldering_alloy` })
    })

    addCircuitRecipes(
        'circuits/enthel/processor_hv',
        [
            'cosmiccore:spirit_engraved_enthel_circuit_board', 'cosmiccore:spirit_runed_enthel_cpu',
            '16x gtceu:smd_resistor', '8x gtceu:smd_capacitor',
            '8x gtceu:smd_transistor', '8x cosmiccore:fine_melodic_alloy_wire'
        ],
        '2x cosmiccore:enthelic_processor',
        200, GTValues.V[GTValues.EV], 144, 72
    )

    addCircuitRecipes(
        'circuits/enthel/assembly_ev',
        [
            'cosmiccore:spirit_engraved_enthel_circuit_board', '2x cosmiccore:enthelic_processor',
            '8x gtceu:smd_inductor', '8x gtceu:smd_capacitor',
            '16x gtceu:ram_chip', '16x cosmiccore:fine_melodic_alloy_wire'
        ],
        'cosmiccore:enthelic_processor_assembly',
        200, GTValues.V[GTValues.EV], 288, 144
    )

    addCircuitRecipes(
        'circuits/enthel/supercomputer_iv',
        [
            'cosmiccore:spirit_engraved_enthel_circuit_board', '4x cosmiccore:enthelic_processor_assembly',
            '8x gtceu:smd_diode', '4x gtceu:nor_memory_chip',
            '32x gtceu:ram_chip', '16x cosmiccore:fine_signalum_wire'
        ],
        'cosmiccore:enthelic_processor_supercomputer',
        200, GTValues.V[GTValues.EV], 288, 144
    )

    addCircuitRecipes(
        'circuits/enthel/mainframe_luv',
        [
            '2x gtceu:terrasteel_frame', '6x cosmiccore:enthelic_processor_supercomputer',
            '16x gtceu:smd_inductor', '32x gtceu:smd_capacitor',
            '64x gtceu:ram_chip', '32x cosmiccore:galvanized_ethersteel_single_wire'
        ],
        'cosmiccore:enthelic_processor_mainframe',
        400, GTValues.V[GTValues.EV], 576, 288
    )
})
