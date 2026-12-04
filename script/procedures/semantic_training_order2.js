
const semantic_training_procedure_base = {
    timeline: [semantic_training_trial]
};

let semantic_training_procedure1 = {
    ...semantic_training_procedure_base,

    timeline_variables: [
        {
            audio: 'wav/Tam_c_spots.wav',
            image: 'objectC.png'
        },
        {
            audio: 'wav/Tam_c_bell.wav',
            image: 'objectC.png'
        },
        {
            audio: 'wav/Tam_c_fuzzy.wav',
            image: 'objectC.png'
        },
        {
            audio: 'wav/Tam_c_warm.wav',
            image: 'objectC.png'
        }],
        randomize_order: false
};

let semantic_training_procedure2 = {
    ...semantic_training_procedure_base,

    timeline_variables: [
    { 
        audio: 'wav/Bim_a_feathers.wav',
        image: 'objectE.png'
    },
    {
        audio: 'wav/Bim_a_door.wav',
        image: 'objectE.png'
    },
    {
        audio: 'wav/Bim_a_happy.wav',
        image: 'objectE.png'
    },
    {
        audio: 'wav/Bim_a_bedtime.wav',
        image: 'objectE.png'
    }
],
        randomize_order: false
};
let semantic_training_procedure3 = {
    ...semantic_training_procedure_base,

    timeline_variables: [
         { 
            audio: 'wav/Dax_c_flat.wav',
            image: 'objectA.png'
        },
        {
            audio: 'wav/Dax_a_calm.wav',
            image: 'objectA.png'
        },
        {
            audio: 'wav/Dax_c_bird.wav',
            image: 'objectA.png'
        },
        {
            audio: 'wav/Dax_a_shared.wav',
            image: 'objectA.png'
        } 
    ],
        randomize_order: false
};

let semantic_training_procedure4 = {
    ...semantic_training_procedure_base,

    timeline_variables: [
        { 
            audio: 'wav/Vosh_a_puzzle.wav',
            image: 'objectF.png'
        },
        {
            audio: 'wav/Vosh_a_toys.wav',
            image: 'objectF.png'
        },
        {
            audio: 'wav/Vosh_a_surprised.wav',
            image: 'objectF.png'
        },
        {
            audio: 'wav/Vosh_a_school.wav',
            image: 'objectF.png'
        }
    ],
        randomize_order: false
};
        

let semantic_training_procedure5 = {
    ...semantic_training_procedure_base,

    timeline_variables: [
         {
            audio: 'wav/Zhav_c_stripes.wav',
            image: 'objectD.png'
        },
        {
            audio: 'wav/Zhav_c_bark.wav',
            image: 'objectD.png'
        },
        {
            audio: 'wav/Zhav_c_bumpy.wav',
            image: 'objectD.png'
        },
        {
            audio: 'wav/Zhav_c_cold.wav',
            image: 'objectD.png'
        }
    ],
        randomize_order: false
};       


let semantic_training_procedure6 = {
    ...semantic_training_procedure_base,

    timeline_variables: [
        { 
            audio: 'wav/Fehp_a_pages.wav',
            image: 'objectB.png'
        },
        {
            audio: 'wav/Fehp_c_fluffy.wav',
            image: 'objectB.png'
        },
        {
            audio: 'wav/Fehp_a_knots.wav',
            image: 'objectB.png'
        },
        {
            audio: 'wav/Fehp_c_sparkles.wav',
            image: 'objectB.png'
        } 
    ],
        randomize_order: false
};   

let semantic_training_procedure7 = {
    ...semantic_training_procedure_base,

    timeline_variables: [
        { 
            audio: 'wav/Dax_c_bird.wav',
            image: 'objectA.png'
        },
        {
            audio: 'wav/Dax_c_flat.wav',
            image: 'objectA.png'
        },
        {
            audio: 'wav/Dax_a_shared.wav',
            image: 'objectA.png'
        },
        {
            audio: 'wav/Dax_a_calm.wav',
            image: 'objectA.png'
        } 
    ],
        randomize_order: false
};   

let semantic_training_procedure8 = {
    ...semantic_training_procedure_base,

    timeline_variables: [
        {
            audio: 'wav/Tam_c_bell.wav',
            image: 'objectC.png'
        },
        {
            audio: 'wav/Tam_c_warm.wav',
            image: 'objectC.png'
        },
        {
            audio: 'wav/Tam_c_spots.wav',
            image: 'objectC.png'
        },
        {
            audio: 'wav/Tam_c_fuzzy.wav',
            image: 'objectC.png'
        }
    ],
        randomize_order: false
};   
let semantic_training_procedure9 = {
    ...semantic_training_procedure_base,

    timeline_variables: [
        { 
            audio: 'wav/Bim_a_bedtime.wav',
            image: 'objectE.png'
        },
        {
            audio: 'wav/Bim_a_happy.wav',
            image: 'objectE.png'
        },
        {
            audio: 'wav/Bim_a_door.wav',
            image: 'objectE.png'
        },
        {
            audio: 'wav/Bim_a_feathers.wav',
            image: 'objectE.png'
        }
    ],
        randomize_order: false
};

let semantic_training_procedure10 = {
    ...semantic_training_procedure_base,

    timeline_variables: [
        {
            audio: 'wav/Zhav_c_bumpy.wav',
            image: 'objectD.png'
        },
        {
            audio: 'wav/Zhav_c_stripes.wav',
            image: 'objectD.png'
        },
        {
            audio: 'wav/Zhav_c_cold.wav',
            image: 'objectD.png'
        },
        {
            audio: 'wav/Zhav_c_bark.wav',
            image: 'objectD.png'
        }
    ],
        randomize_order: false
};

let semantic_training_procedure11 = {
    ...semantic_training_procedure_base,

    timeline_variables: [
        { 
            audio: 'wav/Fehp_a_knots.wav',
            image: 'objectB.png'
        },
        {
            audio: 'wav/Fehp_a_pages.wav',
            image: 'objectB.png'
        },
        {
            audio: 'wav/Fehp_c_sparkles.wav',
            image: 'objectB.png'
        },
        {
            audio: 'wav/Fehp_c_fluffy.wav',
            image: 'objectB.png'
        } 
    ],
        randomize_order: false
};         
let semantic_training_procedure12 = {
    ...semantic_training_procedure_base,

    timeline_variables: [
        { 
            audio: 'wav/Vosh_a_puzzle.wav',
            image: 'objectF.png'
        },
        {
            audio: 'wav/Vosh_a_school.wav',
            image: 'objectF.png'
        },
        {
            audio: 'wav/Vosh_a_toys.wav',
            image: 'objectF.png'
        },
        {
            audio: 'wav/Vosh_a_surprised.wav',
            image: 'objectF.png'
        },
    ],
        randomize_order: false
}
