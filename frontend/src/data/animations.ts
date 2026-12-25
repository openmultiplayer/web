// Animation data extracted from the animations.md file
export interface Animation {
  index: number;
  library: string;
  name: string;
  /** 0 when unknown */
  frames: number;
  /** Seconds; 0 when unknown */
  duration: number;
  description: string;
  notes: string;
}

export const animations: Animation[] = [
  {
    index: 1,
    library: "AIRPORT",
    name: "thrw_barl_thrw",
    frames: 120,
    duration: 2,
    description: "Opening a door with two hands",
    notes: "",
  },
  {
    index: 2,
    library: "Attractors",
    name: "Stepsit_in",
    frames: 100,
    duration: 1.67,
    description: "Sitting on the ground",
    notes: "",
  },
  {
    index: 3,
    library: "Attractors",
    name: "Stepsit_loop",
    frames: 200,
    duration: 3.33,
    description: "Sitting on the ground loop",
    notes: "",
  },
  {
    index: 4,
    library: "Attractors",
    name: "Stepsit_out",
    frames: 100,
    duration: 1.67,
    description: "Standing up after sitting",
    notes: "",
  },
  {
    index: 5,
    library: "BAR",
    name: "Barcustom_get",
    frames: 180,
    duration: 3,
    description: "Receiving a drink",
    notes: "",
  },
  {
    index: 6,
    library: "BAR",
    name: "Barcustom_loop",
    frames: 120,
    duration: 2,
    description: "Waiting for a drink",
    notes: "",
  },
  {
    index: 7,
    library: "BAR",
    name: "Barcustom_order",
    frames: 220,
    duration: 3.67,
    description: "Ordering a drink",
    notes: "",
  },
  {
    index: 8,
    library: "BAR",
    name: "BARman_idle",
    frames: 500,
    duration: 8.33,
    description: "Male bartender idling",
    notes: "",
  },
  {
    index: 9,
    library: "BAR",
    name: "Barserve_bottle",
    frames: 180,
    duration: 3,
    description: "Grabbing a bottle from the bottom shelf",
    notes: "",
  },
  {
    index: 10,
    library: "BAR",
    name: "Barserve_give",
    frames: 140,
    duration: 2.33,
    description: "Serving a bottle",
    notes: "",
  },
  {
    index: 11,
    library: "BAR",
    name: "Barserve_glass",
    frames: 220,
    duration: 3.67,
    description: "Pouring liquid into a glass",
    notes: "",
  },
  {
    index: 12,
    library: "BAR",
    name: "Barserve_in",
    frames: 100,
    duration: 1.67,
    description: "Female bartender lean start",
    notes: "",
  },
  {
    index: 13,
    library: "BAR",
    name: "Barserve_loop",
    frames: 140,
    duration: 2.33,
    description: "Female bartender idling",
    notes: "",
  },
  {
    index: 14,
    library: "BAR",
    name: "Barserve_order",
    frames: 220,
    duration: 3.67,
    description: "Bartender taking order",
    notes: "",
  },
  {
    index: 15,
    library: "BAR",
    name: "dnk_stndF_loop",
    frames: 140,
    duration: 2.33,
    description: "Female drinking animation",
    notes: "",
  },
  {
    index: 16,
    library: "BAR",
    name: "dnk_stndM_loop",
    frames: 140,
    duration: 2.33,
    description: "Male drinking animation",
    notes: "",
  },
  {
    index: 17,
    library: "BASEBALL",
    name: "Bat_1",
    frames: 54,
    duration: 0.9,
    description: "First bat swing",
    notes: "",
  },
  {
    index: 18,
    library: "BASEBALL",
    name: "Bat_2",
    frames: 68,
    duration: 1.13,
    description: "Second bat swing",
    notes: "",
  },
  {
    index: 19,
    library: "BASEBALL",
    name: "Bat_3",
    frames: 72,
    duration: 1.2,
    description: "Third bat swing",
    notes: "",
  },
  {
    index: 20,
    library: "BASEBALL",
    name: "Bat_4",
    frames: 60,
    duration: 1,
    description: "Bat swing on downed enemy",
    notes: "",
  },
  {
    index: 21,
    library: "BASEBALL",
    name: "Bat_block",
    frames: 28,
    duration: 0.47,
    description: "Bat block",
    notes: "",
  },
  {
    index: 22,
    library: "BASEBALL",
    name: "Bat_Hit_1",
    frames: 50,
    duration: 0.83,
    description: "Getting hit by a baseball bat",
    notes: "",
  },
  {
    index: 23,
    library: "BASEBALL",
    name: "Bat_Hit_2",
    frames: 64,
    duration: 1.07,
    description: "Getting hit by a baseball bat",
    notes: "",
  },
  {
    index: 24,
    library: "BASEBALL",
    name: "Bat_Hit_3",
    frames: 68,
    duration: 1.13,
    description: "Getting hit by a baseball bat",
    notes: "",
  },
  {
    index: 25,
    library: "BASEBALL",
    name: "Bat_IDLE",
    frames: 56,
    duration: 0.93,
    description: "Baseball bat idle",
    notes: "",
  },
  {
    index: 26,
    library: "BASEBALL",
    name: "Bat_M",
    frames: 32,
    duration: 0.53,
    description: "Bat running attack",
    notes: "",
  },
  {
    index: 27,
    library: "BASEBALL",
    name: "BAT_PART",
    frames: 32,
    duration: 0.53,
    description: "Bat running attack",
    notes: "",
  },
  {
    index: 28,
    library: "BD_FIRE",
    name: "BD_Fire1",
    frames: 110,
    duration: 1.83,
    description: "[missing animation]",
    notes: "",
  },
  {
    index: 29,
    library: "BD_FIRE",
    name: "BD_Fire2",
    frames: 100,
    duration: 1.67,
    description: "[missing animation]",
    notes: "",
  },
  {
    index: 30,
    library: "BD_FIRE",
    name: "BD_Fire3",
    frames: 110,
    duration: 1.83,
    description: "[missing animation]",
    notes: "",
  },
  {
    index: 31,
    library: "BD_FIRE",
    name: "BD_GF_Wave",
    frames: 304,
    duration: 5.07,
    description: "Girlfriend wave",
    notes: "",
  },
  {
    index: 32,
    library: "BD_FIRE",
    name: "BD_Panic_01",
    frames: 200,
    duration: 3.33,
    description: "Window panic animation",
    notes: "",
  },
  {
    index: 33,
    library: "BD_FIRE",
    name: "BD_Panic_02",
    frames: 200,
    duration: 3.33,
    description: "Window panic animation",
    notes: "",
  },
  {
    index: 34,
    library: "BD_FIRE",
    name: "BD_Panic_03",
    frames: 200,
    duration: 3.33,
    description: "Window panic animation",
    notes: "",
  },
  {
    index: 35,
    library: "BD_FIRE",
    name: "BD_Panic_04",
    frames: 200,
    duration: 3.33,
    description: "Window panic animation",
    notes: "",
  },
  {
    index: 36,
    library: "BD_FIRE",
    name: "BD_Panic_Loop",
    frames: 200,
    duration: 3.33,
    description: "Window panic animation loop",
    notes: "",
  },
  {
    index: 37,
    library: "BD_FIRE",
    name: "Grlfrd_Kiss_03",
    frames: 420,
    duration: 7,
    description: "Girlfriend kiss",
    notes: "",
  },
  {
    index: 38,
    library: "BD_FIRE",
    name: "M_smklean_loop",
    frames: 300,
    duration: 5,
    description: "Male lean and smoking animation loop",
    notes: "",
  },
  {
    index: 39,
    library: "BD_FIRE",
    name: "Playa_Kiss_03",
    frames: 420,
    duration: 7,
    description: "Player kiss animation",
    notes: "",
  },
  {
    index: 40,
    library: "BD_FIRE",
    name: "wash_up",
    frames: 180,
    duration: 3,
    description: "Wash animation",
    notes: "",
  },
  {
    index: 41,
    library: "BEACH",
    name: "bather",
    frames: 252,
    duration: 4.2,
    description: "Female sunbathing animation",
    notes: "",
  },
  {
    index: 42,
    library: "BEACH",
    name: "Lay_Bac_Loop",
    frames: 160,
    duration: 2.67,
    description: "Male sunbathing animation",
    notes: "",
  },
  {
    index: 43,
    library: "BEACH",
    name: "ParkSit_M_loop",
    frames: 220,
    duration: 3.67,
    description: "Male beach sitting",
    notes: "",
  },
  {
    index: 44,
    library: "BEACH",
    name: "ParkSit_W_loop",
    frames: 200,
    duration: 3.33,
    description: "Female beach sitting",
    notes: "",
  },
  {
    index: 45,
    library: "BEACH",
    name: "SitnWait_loop_W",
    frames: 80,
    duration: 1.33,
    description: "Alternative male beach sitting",
    notes: "",
  },
  {
    index: 46,
    library: "benchpress",
    name: "gym_bp_celebrate",
    frames: 300,
    duration: 5,
    description: "Gym after workout animation",
    notes: "",
  },
  {
    index: 47,
    library: "benchpress",
    name: "gym_bp_down",
    frames: 60,
    duration: 1,
    description: "Benchpress lowering",
    notes: "",
  },
  {
    index: 48,
    library: "benchpress",
    name: "gym_bp_getoff",
    frames: 520,
    duration: 8.67,
    description: "Finishing benchpress workout",
    notes: "",
  },
  {
    index: 49,
    library: "benchpress",
    name: "gym_bp_geton",
    frames: 320,
    duration: 5.33,
    description: "Starting benchpress workout",
    notes: "",
  },
  {
    index: 50,
    library: "benchpress",
    name: "gym_bp_up_A",
    frames: 140,
    duration: 2.33,
    description: "Benchpress lifting",
    notes: "",
  },
  {
    index: 51,
    library: "benchpress",
    name: "gym_bp_up_B",
    frames: 160,
    duration: 2.67,
    description: "Benchpress lifting",
    notes: "",
  },
  {
    index: 52,
    library: "benchpress",
    name: "gym_bp_up_smooth",
    frames: 80,
    duration: 1.33,
    description: "Benchpress lifting",
    notes: "",
  },
  {
    index: 53,
    library: "BF_injection",
    name: "BF_getin_LHS",
    frames: 60,
    duration: 1,
    description: "Entering a bf injection from the left",
    notes: "",
  },
  {
    index: 54,
    library: "BF_injection",
    name: "BF_getin_RHS",
    frames: 60,
    duration: 1,
    description: "Entering a bf injection from the right",
    notes: "",
  },
  {
    index: 55,
    library: "BF_injection",
    name: "BF_getout_LHS",
    frames: 68,
    duration: 1.13,
    description: "Exiting a bf injection from the left",
    notes: "",
  },
  {
    index: 56,
    library: "BF_injection",
    name: "BF_getout_RHS",
    frames: 68,
    duration: 1.13,
    description: "Exiting a bf injection from the right",
    notes: "",
  },
  {
    index: 57,
    library: "BIKED",
    name: "BIKEd_Back",
    frames: 6,
    duration: 0.1,
    description: "Sanchez lean back",
    notes: "",
  },
  {
    index: 58,
    library: "BIKED",
    name: "BIKEd_drivebyFT",
    frames: 12,
    duration: 0.2,
    description: "Sanchez drive by front",
    notes: "",
  },
  {
    index: 59,
    library: "BIKED",
    name: "BIKEd_drivebyLHS",
    frames: 12,
    duration: 0.2,
    description: "Sanchez drive by left",
    notes: "",
  },
  {
    index: 60,
    library: "BIKED",
    name: "BIKEd_drivebyRHS",
    frames: 12,
    duration: 0.2,
    description: "Sanchez drive by right",
    notes: "",
  },
  {
    index: 61,
    library: "BIKED",
    name: "BIKEd_Fwd",
    frames: 12,
    duration: 0.2,
    description: "Sanchez lean front",
    notes: "",
  },
  {
    index: 62,
    library: "BIKED",
    name: "BIKEd_getoffBACK",
    frames: 88,
    duration: 1.47,
    description: "Jumping off a Sanchez at high speed",
    notes: "",
  },
  {
    index: 63,
    library: "BIKED",
    name: "BIKEd_getoffLHS",
    frames: 60,
    duration: 1,
    description: "Getting off a Sanchez from the left",
    notes: "",
  },
  {
    index: 64,
    library: "BIKED",
    name: "BIKEd_getoffRHS",
    frames: 60,
    duration: 1,
    description: "Getting off a Sanchez from the right",
    notes: "",
  },
  {
    index: 65,
    library: "BIKED",
    name: "BIKEd_hit",
    frames: 2,
    duration: 0.03,
    description: "Sanchez hit",
    notes: "",
  },
  {
    index: 66,
    library: "BIKED",
    name: "BIKEd_jumponL",
    frames: 58,
    duration: 0.97,
    description: "Sanchez enter from the left",
    notes: "",
  },
  {
    index: 67,
    library: "BIKED",
    name: "BIKEd_jumponR",
    frames: 58,
    duration: 0.97,
    description: "Sanchez enter from the right",
    notes: "",
  },
  {
    index: 68,
    library: "BIKED",
    name: "BIKEd_kick",
    frames: 64,
    duration: 1.07,
    description: "Sanchez kick from the front",
    notes: "",
  },
  {
    index: 69,
    library: "BIKED",
    name: "BIKEd_Left",
    frames: 6,
    duration: 0.1,
    description: "Sanchez sway left",
    notes: "",
  },
  {
    index: 70,
    library: "BIKED",
    name: "BIKEd_passenger",
    frames: 2,
    duration: 0.03,
    description: "Sanchez passenger flinch",
    notes: "",
  },
  {
    index: 71,
    library: "BIKED",
    name: "BIKEd_pushes",
    frames: 48,
    duration: 0.8,
    description: "Sanchez reverse",
    notes: "",
  },
  {
    index: 72,
    library: "BIKED",
    name: "BIKEd_Ride",
    frames: 2,
    duration: 0.03,
    description: "Sanchez riding",
    notes: "",
  },
  {
    index: 73,
    library: "BIKED",
    name: "BIKEd_Right",
    frames: 6,
    duration: 0.1,
    description: "Sanchez sway right",
    notes: "",
  },
  {
    index: 74,
    library: "BIKED",
    name: "BIKEd_shuffle",
    frames: 26,
    duration: 0.43,
    description: "Get on bike from back",
    notes: "",
  },
  {
    index: 75,
    library: "BIKED",
    name: "BIKEd_Still",
    frames: 2,
    duration: 0.03,
    description: "Sanchez still riding",
    notes: "",
  },
  {
    index: 76,
    library: "BIKEH",
    name: "BIKEh_Back",
    frames: 6,
    duration: 0.1,
    description: "Freeway lean back",
    notes: "",
  },
  {
    index: 77,
    library: "BIKEH",
    name: "BIKEh_drivebyFT",
    frames: 12,
    duration: 0.2,
    description: "Freeway lean back",
    notes: "",
  },
  {
    index: 78,
    library: "BIKEH",
    name: "BIKEh_drivebyLHS",
    frames: 12,
    duration: 0.2,
    description: "Freeway drive by left",
    notes: "",
  },
  {
    index: 79,
    library: "BIKEH",
    name: "BIKEh_drivebyRHS",
    frames: 12,
    duration: 0.2,
    description: "Freeway drive by right",
    notes: "",
  },
  {
    index: 80,
    library: "BIKEH",
    name: "BIKEh_Fwd",
    frames: 12,
    duration: 0.2,
    description: "Freeway lean front",
    notes: "",
  },
  {
    index: 81,
    library: "BIKEH",
    name: "BIKEh_getoffBACK",
    frames: 102,
    duration: 1.7,
    description: "Freeway bail at high speed",
    notes: "",
  },
  {
    index: 82,
    library: "BIKEH",
    name: "BIKEh_getoffLHS",
    frames: 46,
    duration: 0.77,
    description: "Getting off a Freeway from the left",
    notes: "",
  },
  {
    index: 83,
    library: "BIKEH",
    name: "BIKEh_getoffRHS",
    frames: 44,
    duration: 0.73,
    description: "Getting off a Freeway from the right",
    notes: "",
  },
  {
    index: 84,
    library: "BIKEH",
    name: "BIKEh_hit",
    frames: 2,
    duration: 0.03,
    description: "Freeway hit",
    notes: "",
  },
  {
    index: 85,
    library: "BIKEH",
    name: "BIKEh_jumponL",
    frames: 88,
    duration: 1.47,
    description: "Getting on a Freeway from the left",
    notes: "",
  },
  {
    index: 86,
    library: "BIKEH",
    name: "BIKEh_jumponR",
    frames: 90,
    duration: 1.5,
    description: "Getting on a Freeway from the right",
    notes: "",
  },
  {
    index: 87,
    library: "BIKEH",
    name: "BIKEh_kick",
    frames: 64,
    duration: 1.07,
    description: "Jumping on a Freeway from the front",
    notes: "",
  },
  {
    index: 88,
    library: "BIKEH",
    name: "BIKEh_Left",
    frames: 8,
    duration: 0.13,
    description: "Freeway sway left",
    notes: "",
  },
  {
    index: 89,
    library: "BIKEH",
    name: "BIKEh_passenger",
    frames: 2,
    duration: 0.03,
    description: "Freeway Passenger flinch",
    notes: "",
  },
  {
    index: 90,
    library: "BIKEH",
    name: "BIKEh_pushes",
    frames: 58,
    duration: 0.97,
    description: "Freeway reversing",
    notes: "",
  },
  {
    index: 91,
    library: "BIKEH",
    name: "BIKEh_Ride",
    frames: 2,
    duration: 0.03,
    description: "Freeway riding",
    notes: "",
  },
  {
    index: 92,
    library: "BIKEH",
    name: "BIKEh_Right",
    frames: 8,
    duration: 0.13,
    description: "Freeway sway right",
    notes: "",
  },
  {
    index: 93,
    library: "BIKEH",
    name: "BIKEh_Still",
    frames: 2,
    duration: 0.03,
    description: "Freeway still riding",
    notes: "",
  },
  {
    index: 94,
    library: "BIKELEAP",
    name: "bk_blnce_in",
    frames: 114,
    duration: 1.9,
    description: "Balance in while standing on a bike",
    notes: "",
  },
  {
    index: 95,
    library: "BIKELEAP",
    name: "bk_blnce_out",
    frames: 60,
    duration: 1,
    description: "Getting back to bike's seat after standing",
    notes: "",
  },
  {
    index: 96,
    library: "BIKELEAP",
    name: "bk_jmp",
    frames: 24,
    duration: 0.4,
    description: "Jumping from a bike",
    notes: "",
  },
  {
    index: 97,
    library: "BIKELEAP",
    name: "bk_rdy_in",
    frames: 30,
    duration: 0.5,
    description: "Getting ready to jump from a bike",
    notes: "",
  },
  {
    index: 98,
    library: "BIKELEAP",
    name: "bk_rdy_out",
    frames: 24,
    duration: 0.4,
    description: "Cancelling a jump from a bike",
    notes: "",
  },
  {
    index: 99,
    library: "BIKELEAP",
    name: "struggle_cesar",
    frames: 28,
    duration: 0.47,
    description: "Fighting a truck's driver",
    notes: "",
  },
  {
    index: 100,
    library: "BIKELEAP",
    name: "struggle_driver",
    frames: 28,
    duration: 0.47,
    description: "Truck driver struggling with an attacker",
    notes: "",
  },
  {
    index: 101,
    library: "BIKELEAP",
    name: "truck_driver",
    frames: 44,
    duration: 0.73,
    description: "Truck driver getting thrown out",
    notes: "",
  },
  {
    index: 102,
    library: "BIKELEAP",
    name: "truck_getin",
    frames: 150,
    duration: 2.5,
    description: "Truck hijacker steals a truck",
    notes: "",
  },
  {
    index: 103,
    library: "BIKES",
    name: "BIKEs_Back",
    frames: 6,
    duration: 0.1,
    description: "PCJ lean back",
    notes: "",
  },
  {
    index: 104,
    library: "BIKES",
    name: "BIKEs_drivebyFT",
    frames: 12,
    duration: 0.2,
    description: "PCJ drive by front",
    notes: "",
  },
  {
    index: 105,
    library: "BIKES",
    name: "BIKEs_drivebyLHS",
    frames: 12,
    duration: 0.2,
    description: "PCJ drive by left",
    notes: "",
  },
  {
    index: 106,
    library: "BIKES",
    name: "BIKEs_drivebyRHS",
    frames: 12,
    duration: 0.2,
    description: "PCJ drive by right",
    notes: "",
  },
  {
    index: 107,
    library: "BIKES",
    name: "BIKEs_Fwd",
    frames: 12,
    duration: 0.2,
    description: "PCJ lean front",
    notes: "",
  },
  {
    index: 108,
    library: "BIKES",
    name: "BIKEs_getoffBACK",
    frames: 146,
    duration: 2.43,
    description: "Bailing from a PCJ at high speed",
    notes: "",
  },
  {
    index: 109,
    library: "BIKES",
    name: "BIKEs_getoffLHS",
    frames: 66,
    duration: 1.1,
    description: "Getting off a PCJ from the left",
    notes: "",
  },
  {
    index: 110,
    library: "BIKES",
    name: "BIKEs_getoffRHS",
    frames: 66,
    duration: 1.1,
    description: "Getting off a PCJ from the right",
    notes: "",
  },
  {
    index: 111,
    library: "BIKES",
    name: "BIKEs_hit",
    frames: 2,
    duration: 0.03,
    description: "Getting hit on a PCJ",
    notes: "",
  },
  {
    index: 112,
    library: "BIKES",
    name: "BIKEs_jumponL",
    frames: 54,
    duration: 0.9,
    description: "Getting on a PCJ from the left",
    notes: "",
  },
  {
    index: 113,
    library: "BIKES",
    name: "BIKEs_jumponR",
    frames: 54,
    duration: 0.9,
    description: "Getting on a PCJ from the right",
    notes: "",
  },
  {
    index: 114,
    library: "BIKES",
    name: "BIKEs_kick",
    frames: 60,
    duration: 1,
    description: "Getting on a PCJ from the front",
    notes: "",
  },
  {
    index: 115,
    library: "BIKES",
    name: "BIKEs_Left",
    frames: 6,
    duration: 0.1,
    description: "PCJ sway left",
    notes: "",
  },
  {
    index: 116,
    library: "BIKES",
    name: "BIKEs_passenger",
    frames: 2,
    duration: 0.03,
    description: "PCJ passanger anim",
    notes: "",
  },
  {
    index: 117,
    library: "BIKES",
    name: "BIKEs_pushes",
    frames: 44,
    duration: 0.73,
    description: "PCJ reverse animation",
    notes: "",
  },
  {
    index: 118,
    library: "BIKES",
    name: "BIKEs_Ride",
    frames: 2,
    duration: 0.03,
    description: "PCJ riding",
    notes: "",
  },
  {
    index: 119,
    library: "BIKES",
    name: "BIKEs_Right",
    frames: 6,
    duration: 0.1,
    description: "PCJ sway right",
    notes: "",
  },
  {
    index: 120,
    library: "BIKES",
    name: "BIKEs_Snatch_L",
    frames: 26,
    duration: 0.43,
    description: "Snatching from the left while riding a PCJ",
    notes: "",
  },
  {
    index: 121,
    library: "BIKES",
    name: "BIKEs_Snatch_R",
    frames: 26,
    duration: 0.43,
    description: "Snatching from the right while riding a PCJ",
    notes: "",
  },
  {
    index: 122,
    library: "BIKES",
    name: "BIKEs_Still",
    frames: 2,
    duration: 0.03,
    description: "PCJ still riding",
    notes: "",
  },
  {
    index: 123,
    library: "BIKEV",
    name: "BIKEv_Back",
    frames: 10,
    duration: 0.17,
    description: "Faggio lean back",
    notes: "",
  },
  {
    index: 124,
    library: "BIKEV",
    name: "BIKEv_drivebyFT",
    frames: 10,
    duration: 0.17,
    description: "Faggio drive by front",
    notes: "",
  },
  {
    index: 125,
    library: "BIKEV",
    name: "BIKEv_drivebyLHS",
    frames: 14,
    duration: 0.23,
    description: "Faggio drive by left",
    notes: "",
  },
  {
    index: 126,
    library: "BIKEV",
    name: "BIKEv_drivebyRHS",
    frames: 12,
    duration: 0.2,
    description: "Faggio drive by right",
    notes: "",
  },
  {
    index: 127,
    library: "BIKEV",
    name: "BIKEv_Fwd",
    frames: 12,
    duration: 0.2,
    description: "Faggio lean front",
    notes: "",
  },
  {
    index: 128,
    library: "BIKEV",
    name: "BIKEv_getoffBACK",
    frames: 102,
    duration: 1.7,
    description: "Bailing from a Faggio at high speed",
    notes: "",
  },
  {
    index: 129,
    library: "BIKEV",
    name: "BIKEv_getoffLHS",
    frames: 40,
    duration: 0.67,
    description: "Getting off a Faggio from the left",
    notes: "",
  },
  {
    index: 130,
    library: "BIKEV",
    name: "BIKEv_getoffRHS",
    frames: 40,
    duration: 0.67,
    description: "Getting off a Faggio from the right",
    notes: "",
  },
  {
    index: 131,
    library: "BIKEV",
    name: "BIKEv_hit",
    frames: 2,
    duration: 0.03,
    description: "Getting hit on a Faggio",
    notes: "",
  },
  {
    index: 132,
    library: "BIKEV",
    name: "BIKEv_jumponL",
    frames: 40,
    duration: 0.67,
    description: "Getting on a Faggio from the left",
    notes: "",
  },
  {
    index: 133,
    library: "BIKEV",
    name: "BIKEv_jumponR",
    frames: 40,
    duration: 0.67,
    description: "Getting on a Faggio from the right",
    notes: "",
  },
  {
    index: 134,
    library: "BIKEV",
    name: "BIKEv_kick",
    frames: 60,
    duration: 1,
    description: "Getting on a Faggio from the front",
    notes: "",
  },
  {
    index: 135,
    library: "BIKEV",
    name: "BIKEv_Left",
    frames: 6,
    duration: 0.1,
    description: "Faggio sway left",
    notes: "",
  },
  {
    index: 136,
    library: "BIKEV",
    name: "BIKEv_passenger",
    frames: 2,
    duration: 0.03,
    description: "Faggio passanger anim",
    notes: "",
  },
  {
    index: 137,
    library: "BIKEV",
    name: "BIKEv_pushes",
    frames: 44,
    duration: 0.73,
    description: "Faggio reverse",
    notes: "",
  },
  {
    index: 138,
    library: "BIKEV",
    name: "BIKEv_Ride",
    frames: 2,
    duration: 0.03,
    description: "Faggio riding",
    notes: "",
  },
  {
    index: 139,
    library: "BIKEV",
    name: "BIKEv_Right",
    frames: 6,
    duration: 0.1,
    description: "Faggio sway right",
    notes: "",
  },
  {
    index: 140,
    library: "BIKEV",
    name: "BIKEv_Still",
    frames: 2,
    duration: 0.03,
    description: "Faggio still riding",
    notes: "",
  },
  {
    index: 141,
    library: "BIKE_DBZ",
    name: "Pass_Driveby_BWD",
    frames: 50,
    duration: 0.83,
    description: "Bike passanger drive bying back",
    notes: "",
  },
  {
    index: 142,
    library: "BIKE_DBZ",
    name: "Pass_Driveby_FWD",
    frames: 50,
    duration: 0.83,
    description: "Bike passanger drive bying front",
    notes: "",
  },
  {
    index: 143,
    library: "BIKE_DBZ",
    name: "Pass_Driveby_LHS",
    frames: 50,
    duration: 0.83,
    description: "Bike passanger drive bying left",
    notes: "",
  },
  {
    index: 144,
    library: "BIKE_DBZ",
    name: "Pass_Driveby_RHS",
    frames: 50,
    duration: 0.83,
    description: "Bike passanger drive bying right",
    notes: "",
  },
  {
    index: 145,
    library: "BMX",
    name: "BMX_back",
    frames: 6,
    duration: 0.1,
    description: "BMX lean back",
    notes: "",
  },
  {
    index: 146,
    library: "BMX",
    name: "BMX_bunnyhop",
    frames: 20,
    duration: 0.33,
    description: "BMX bunnyhop",
    notes: "",
  },
  {
    index: 147,
    library: "BMX",
    name: "BMX_drivebyFT",
    frames: 12,
    duration: 0.2,
    description: "BMX drive by front",
    notes: "",
  },
  {
    index: 148,
    library: "BMX",
    name: "BMX_driveby_LHS",
    frames: 12,
    duration: 0.2,
    description: "BMX drive by left",
    notes: "",
  },
  {
    index: 149,
    library: "BMX",
    name: "BMX_driveby_RHS",
    frames: 12,
    duration: 0.2,
    description: "BMX drive by right",
    notes: "",
  },
  {
    index: 150,
    library: "BMX",
    name: "BMX_fwd",
    frames: 8,
    duration: 0.13,
    description: "BMX lean front",
    notes: "",
  },
  {
    index: 151,
    library: "BMX",
    name: "BMX_getoffBACK",
    frames: 82,
    duration: 1.37,
    description: "BMX bail out at high speed",
    notes: "",
  },
  {
    index: 152,
    library: "BMX",
    name: "BMX_getoffLHS",
    frames: 44,
    duration: 0.73,
    description: "Getting off a BMX from the left",
    notes: "",
  },
  {
    index: 153,
    library: "BMX",
    name: "BMX_getoffRHS",
    frames: 38,
    duration: 0.63,
    description: "Getting off a BMX from the right",
    notes: "",
  },
  {
    index: 154,
    library: "BMX",
    name: "BMX_jumponL",
    frames: 54,
    duration: 0.9,
    description: "Getting on a BMX from the left",
    notes: "",
  },
  {
    index: 155,
    library: "BMX",
    name: "BMX_jumponR",
    frames: 54,
    duration: 0.9,
    description: "Getting on a BMX from the right",
    notes: "",
  },
  {
    index: 156,
    library: "BMX",
    name: "BMX_Left",
    frames: 8,
    duration: 0.13,
    description: "BMX sway left",
    notes: "",
  },
  {
    index: 157,
    library: "BMX",
    name: "BMX_pedal",
    frames: 44,
    duration: 0.73,
    description: "BMX pedal",
    notes: "",
  },
  {
    index: 158,
    library: "BMX",
    name: "BMX_pushes",
    frames: 48,
    duration: 0.8,
    description: "BMX reversing",
    notes: "",
  },
  {
    index: 159,
    library: "BMX",
    name: "BMX_Ride",
    frames: 2,
    duration: 0.03,
    description: "BMX riding",
    notes: "",
  },
  {
    index: 160,
    library: "BMX",
    name: "BMX_Right",
    frames: 8,
    duration: 0.13,
    description: "BMX sway right",
    notes: "",
  },
  {
    index: 161,
    library: "BMX",
    name: "BMX_sprint",
    frames: 40,
    duration: 0.67,
    description: "BMX sprinting",
    notes: "",
  },
  {
    index: 162,
    library: "BMX",
    name: "BMX_still",
    frames: 2,
    duration: 0.03,
    description: "BMX still riding",
    notes: "",
  },
  {
    index: 163,
    library: "BOMBER",
    name: "BOM_Plant",
    frames: 160,
    duration: 2.67,
    description: "Bomb planting",
    notes: "",
  },
  {
    index: 164,
    library: "BOMBER",
    name: "BOM_Plant_2Idle",
    frames: 60,
    duration: 1,
    description: "Bomb planting idle",
    notes: "",
  },
  {
    index: 165,
    library: "BOMBER",
    name: "BOM_Plant_Crouch_In",
    frames: 48,
    duration: 0.8,
    description: "Crouching to plant a bomb",
    notes: "",
  },
  {
    index: 166,
    library: "BOMBER",
    name: "BOM_Plant_Crouch_Out",
    frames: 48,
    duration: 0.8,
    description: "Standing up after planting a bomb",
    notes: "",
  },
  {
    index: 167,
    library: "BOMBER",
    name: "BOM_Plant_In",
    frames: 52,
    duration: 0.87,
    description: "Planting a bomb",
    notes: "",
  },
  {
    index: 168,
    library: "BOMBER",
    name: "BOM_Plant_Loop",
    frames: 48,
    duration: 0.8,
    description: "Bomb planting loop",
    notes: "",
  },
  {
    index: 169,
    library: "BOX",
    name: "boxhipin",
    frames: 392,
    duration: 6.53,
    description: "Putting a box down",
    notes: "",
  },
  {
    index: 170,
    library: "BOX",
    name: "boxhipup",
    frames: 300,
    duration: 5,
    description: "Putting a box down",
    notes: "",
  },
  {
    index: 171,
    library: "BOX",
    name: "boxshdwn",
    frames: 366,
    duration: 6.1,
    description: "Putting a box down",
    notes: "",
  },
  {
    index: 172,
    library: "BOX",
    name: "boxshup",
    frames: 312,
    duration: 5.2,
    description: "Putting a box up",
    notes: "",
  },
  {
    index: 173,
    library: "BOX",
    name: "bxhipwlk",
    frames: 90,
    duration: 1.5,
    description: "Walking with a box to the hip",
    notes: "",
  },
  {
    index: 174,
    library: "BOX",
    name: "bxhwlki",
    frames: 58,
    duration: 0.97,
    description: "Box walking",
    notes: "",
  },
  {
    index: 175,
    library: "BOX",
    name: "bxshwlk",
    frames: 150,
    duration: 2.5,
    description: "Box walking",
    notes: "",
  },
  {
    index: 176,
    library: "BOX",
    name: "bxshwlki",
    frames: 58,
    duration: 0.97,
    description: "Box walking",
    notes: "",
  },
  {
    index: 177,
    library: "BOX",
    name: "bxwlko",
    frames: 32,
    duration: 0.53,
    description: "Box walking",
    notes: "",
  },
  {
    index: 178,
    library: "BOX",
    name: "catch_box",
    frames: 90,
    duration: 1.5,
    description: "Catching a box",
    notes: "",
  },
  {
    index: 179,
    library: "BSKTBALL",
    name: "BBALL_def_jump_shot",
    frames: 70,
    duration: 1.17,
    description: "Basktball defense block shot while jumping",
    notes: "",
  },
  {
    index: 180,
    library: "BSKTBALL",
    name: "BBALL_def_loop",
    frames: 60,
    duration: 1,
    description: "Basketball defense loop",
    notes: "",
  },
  {
    index: 181,
    library: "BSKTBALL",
    name: "BBALL_def_stepL",
    frames: 36,
    duration: 0.6,
    description: "Basketball defense step left",
    notes: "",
  },
  {
    index: 182,
    library: "BSKTBALL",
    name: "BBALL_def_stepR",
    frames: 36,
    duration: 0.6,
    description: "Basketball defense step right",
    notes: "",
  },
  {
    index: 183,
    library: "BSKTBALL",
    name: "BBALL_Dnk",
    frames: 84,
    duration: 1.4,
    description: "Basketball dunking animation",
    notes: "",
  },
  {
    index: 184,
    library: "BSKTBALL",
    name: "BBALL_Dnk_Gli",
    frames: 22,
    duration: 0.37,
    description: "Basketball dunking animation",
    notes: "",
  },
  {
    index: 185,
    library: "BSKTBALL",
    name: "BBALL_Dnk_Gli_O",
    frames: 22,
    duration: 0.37,
    description: "Missing animation",
    notes: "",
  },
  {
    index: 186,
    library: "BSKTBALL",
    name: "BBALL_Dnk_Lnch",
    frames: 12,
    duration: 0.2,
    description: "Basketball dunking animation",
    notes: "",
  },
  {
    index: 187,
    library: "BSKTBALL",
    name: "BBALL_Dnk_Lnch_O",
    frames: 12,
    duration: 0.2,
    description: "Missing animation",
    notes: "",
  },
  {
    index: 188,
    library: "BSKTBALL",
    name: "BBALL_Dnk_Lnd",
    frames: 56,
    duration: 0.93,
    description: "Landing on the ground after dunking",
    notes: "",
  },
  {
    index: 189,
    library: "BSKTBALL",
    name: "BBALL_Dnk_O",
    frames: 6,
    duration: 0.1,
    description: "Missing animation",
    notes: "",
  },
  {
    index: 190,
    library: "BSKTBALL",
    name: "BBALL_idle",
    frames: 146,
    duration: 2.43,
    description: "Basketball trick animation",
    notes: "",
  },
  {
    index: 191,
    library: "BSKTBALL",
    name: "BBALL_idle2",
    frames: 160,
    duration: 2.67,
    description: "Basketball trick animation",
    notes: "",
  },
  {
    index: 192,
    library: "BSKTBALL",
    name: "BBALL_idle2_O",
    frames: 160,
    duration: 2.67,
    description: "Missing animation",
    notes: "",
  },
  {
    index: 193,
    library: "BSKTBALL",
    name: "BBALL_idleloop",
    frames: 40,
    duration: 0.67,
    description: "Basketball idle animation",
    notes: "",
  },
  {
    index: 194,
    library: "BSKTBALL",
    name: "BBALL_idleloop_O",
    frames: 40,
    duration: 0.67,
    description: "Missing animation",
    notes: "",
  },
  {
    index: 195,
    library: "BSKTBALL",
    name: "BBALL_idle_O",
    frames: 146,
    duration: 2.43,
    description: "Missing animation",
    notes: "",
  },
  {
    index: 196,
    library: "BSKTBALL",
    name: "BBALL_Jump_Cancel",
    frames: 64,
    duration: 1.07,
    description: "Basketball jump cancelling",
    notes: "",
  },
  {
    index: 197,
    library: "BSKTBALL",
    name: "BBALL_Jump_Cancel_O",
    frames: 64,
    duration: 1.07,
    description: "Missing animation",
    notes: "",
  },
  {
    index: 198,
    library: "BSKTBALL",
    name: "BBALL_Jump_End",
    frames: 56,
    duration: 0.93,
    description: "Landing on the ground after shooting",
    notes: "",
  },
  {
    index: 199,
    library: "BSKTBALL",
    name: "BBALL_Jump_Shot",
    frames: 100,
    duration: 1.67,
    description: "Basketball shooting",
    notes: "",
  },
  {
    index: 200,
    library: "BSKTBALL",
    name: "BBALL_Jump_Shot_O",
    frames: 40,
    duration: 0.67,
    description: "Missing animation",
    notes: "",
  },
  {
    index: 201,
    library: "BSKTBALL",
    name: "BBALL_Net_Dnk_O",
    frames: 110,
    duration: 1.83,
    description: "Missing animation",
    notes: "",
  },
  {
    index: 202,
    library: "BSKTBALL",
    name: "BBALL_pickup",
    frames: 110,
    duration: 1.83,
    description: "Picking up a basketball",
    notes: "",
  },
  {
    index: 203,
    library: "BSKTBALL",
    name: "BBALL_pickup_O",
    frames: 110,
    duration: 1.83,
    description: "Missing animation",
    notes: "",
  },
  {
    index: 204,
    library: "BSKTBALL",
    name: "BBALL_react_miss",
    frames: 48,
    duration: 0.8,
    description: "Basketball reaction to missing the shot",
    notes: "",
  },
  {
    index: 205,
    library: "BSKTBALL",
    name: "BBALL_react_score",
    frames: 66,
    duration: 1.1,
    description: "Basketball reaction to scoring the shot",
    notes: "",
  },
  {
    index: 206,
    library: "BSKTBALL",
    name: "BBALL_run",
    frames: 54,
    duration: 0.9,
    description: "Basketball run and dribble",
    notes: "",
  },
  {
    index: 207,
    library: "BSKTBALL",
    name: "BBALL_run_O",
    frames: 54,
    duration: 0.9,
    description: "Missing animation",
    notes: "",
  },
  {
    index: 208,
    library: "BSKTBALL",
    name: "BBALL_SkidStop_L",
    frames: 30,
    duration: 0.5,
    description: "Skid stop left",
    notes: "",
  },
  {
    index: 209,
    library: "BSKTBALL",
    name: "BBALL_SkidStop_L_O",
    frames: 30,
    duration: 0.5,
    description: "Missing animation",
    notes: "",
  },
  {
    index: 210,
    library: "BSKTBALL",
    name: "BBALL_SkidStop_R",
    frames: 30,
    duration: 0.5,
    description: "Skid stop right",
    notes: "",
  },
  {
    index: 211,
    library: "BSKTBALL",
    name: "BBALL_SkidStop_R_O",
    frames: 30,
    duration: 0.5,
    description: "Missing animation",
    notes: "",
  },
  {
    index: 212,
    library: "BSKTBALL",
    name: "BBALL_walk",
    frames: 64,
    duration: 1.07,
    description: "Walking with a basketball while dribbling",
    notes: "",
  },
  {
    index: 213,
    library: "BSKTBALL",
    name: "BBALL_WalkStop_L",
    frames: 30,
    duration: 0.5,
    description: "Walk stop left",
    notes: "",
  },
  {
    index: 214,
    library: "BSKTBALL",
    name: "BBALL_WalkStop_L_O",
    frames: 30,
    duration: 0.5,
    description: "Missing animation",
    notes: "",
  },
  {
    index: 215,
    library: "BSKTBALL",
    name: "BBALL_WalkStop_R",
    frames: 30,
    duration: 0.5,
    description: "Walk stop right",
    notes: "",
  },
  {
    index: 216,
    library: "BSKTBALL",
    name: "BBALL_WalkStop_R_O",
    frames: 30,
    duration: 0.5,
    description: "Missing animation",
    notes: "",
  },
  {
    index: 217,
    library: "BSKTBALL",
    name: "BBALL_walk_O",
    frames: 64,
    duration: 1.07,
    description: "Missing animation",
    notes: "",
  },
  {
    index: 218,
    library: "BSKTBALL",
    name: "BBALL_walk_start",
    frames: 12,
    duration: 0.2,
    description: "Basketball walk start",
    notes: "",
  },
  {
    index: 219,
    library: "BSKTBALL",
    name: "BBALL_walk_start_O",
    frames: 12,
    duration: 0.2,
    description: "Missing animation",
    notes: "",
  },
  {
    index: 220,
    library: "BUDDY",
    name: "buddy_crouchfire",
    frames: 52,
    duration: 0.87,
    description: "Combat shotgun crouch fire",
    notes: "",
  },
  {
    index: 221,
    library: "BUDDY",
    name: "buddy_crouchreload",
    frames: 66,
    duration: 1.1,
    description: "Combat shotgun crouch reload",
    notes: "",
  },
  {
    index: 222,
    library: "BUDDY",
    name: "buddy_fire",
    frames: 48,
    duration: 0.8,
    description: "Combat shotgun fire",
    notes: "",
  },
  {
    index: 223,
    library: "BUDDY",
    name: "buddy_fire_poor",
    frames: 80,
    duration: 1.33,
    description: "Combat shotgun fire with poor skills",
    notes: "",
  },
  {
    index: 224,
    library: "BUDDY",
    name: "buddy_reload",
    frames: 78,
    duration: 1.3,
    description: "Combat shotgun reload",
    notes: "",
  },
  {
    index: 225,
    library: "BUS",
    name: "BUS_close",
    frames: 24,
    duration: 0.4,
    description: "Bus door close",
    notes: "",
  },
  {
    index: 226,
    library: "BUS",
    name: "BUS_getin_LHS",
    frames: 20,
    duration: 0.33,
    description: "Getting into a bus from the left",
    notes: "",
  },
  {
    index: 227,
    library: "BUS",
    name: "BUS_getin_RHS",
    frames: 130,
    duration: 2.17,
    description: "Getting into a bus from the right",
    notes: "",
  },
  {
    index: 228,
    library: "BUS",
    name: "BUS_getout_LHS",
    frames: 48,
    duration: 0.8,
    description: "Getting out of a bus from the right",
    notes: "",
  },
  {
    index: 229,
    library: "BUS",
    name: "BUS_getout_RHS",
    frames: 112,
    duration: 1.87,
    description: "Getting out of a bus from the left",
    notes: "",
  },
  {
    index: 230,
    library: "BUS",
    name: "BUS_jacked_LHS",
    frames: 68,
    duration: 1.13,
    description: "Getting thrown off a bus",
    notes: "",
  },
  {
    index: 231,
    library: "BUS",
    name: "BUS_open",
    frames: 88,
    duration: 1.47,
    description: "Bus door opening",
    notes: "",
  },
  {
    index: 232,
    library: "BUS",
    name: "BUS_open_RHS",
    frames: 72,
    duration: 1.2,
    description: "Bus door opening from the right",
    notes: "",
  },
  {
    index: 233,
    library: "BUS",
    name: "BUS_pullout_LHS",
    frames: 48,
    duration: 0.8,
    description: "Pulling out a bus' driver",
    notes: "",
  },
  {
    index: 234,
    library: "CAMERA",
    name: "camcrch_cmon",
    frames: 140,
    duration: 2.33,
    description: "Crouching with a camera and signalling to move",
    notes: "",
  },
  {
    index: 235,
    library: "CAMERA",
    name: "camcrch_idleloop",
    frames: 120,
    duration: 2,
    description: "Crouching with a camera idle loop",
    notes: "",
  },
  {
    index: 236,
    library: "CAMERA",
    name: "camcrch_stay",
    frames: 120,
    duration: 2,
    description: "Signalling to stay with a camera",
    notes: "",
  },
  {
    index: 237,
    library: "CAMERA",
    name: "camcrch_to_camstnd",
    frames: 80,
    duration: 1.33,
    description: "Standing up with a camera",
    notes: "",
  },
  {
    index: 238,
    library: "CAMERA",
    name: "camstnd_cmon",
    frames: 180,
    duration: 3,
    description: "Signalling to move with a camera",
    notes: "",
  },
  {
    index: 239,
    library: "CAMERA",
    name: "camstnd_idleloop",
    frames: 120,
    duration: 2,
    description: "Standing with a camera",
    notes: "",
  },
  {
    index: 240,
    library: "CAMERA",
    name: "camstnd_lkabt",
    frames: 260,
    duration: 4.33,
    description: "Looking around with a camera",
    notes: "",
  },
  {
    index: 241,
    library: "CAMERA",
    name: "camstnd_to_camcrch",
    frames: 60,
    duration: 1,
    description: "Crouching with a camera",
    notes: "",
  },
  {
    index: 242,
    library: "CAMERA",
    name: "piccrch_in",
    frames: 80,
    duration: 1.33,
    description: "Priming camera to take a picture while crouching",
    notes: "",
  },
  {
    index: 243,
    library: "CAMERA",
    name: "piccrch_out",
    frames: 120,
    duration: 2,
    description: "After picture while crouched",
    notes: "",
  },
  {
    index: 244,
    library: "CAMERA",
    name: "piccrch_take",
    frames: 60,
    duration: 1,
    description: "Taking a picture while crouched",
    notes: "",
  },
  {
    index: 245,
    library: "CAMERA",
    name: "picstnd_in",
    frames: 60,
    duration: 1,
    description: "Priming camera to take picture while standing",
    notes: "",
  },
  {
    index: 246,
    library: "CAMERA",
    name: "picstnd_out",
    frames: 40,
    duration: 0.67,
    description: "After picture while standing",
    notes: "",
  },
  {
    index: 247,
    library: "CAMERA",
    name: "picstnd_take",
    frames: 60,
    duration: 1,
    description: "Taking a picture while standing",
    notes: "",
  },
  {
    index: 248,
    library: "CAR",
    name: "Fixn_Car_Loop",
    frames: 300,
    duration: 5,
    description: "Fixing a car loop",
    notes: "",
  },
  {
    index: 249,
    library: "CAR",
    name: "Fixn_Car_Out",
    frames: 140,
    duration: 2.33,
    description: "Standing up after fixing a car",
    notes: "",
  },
  {
    index: 250,
    library: "CAR",
    name: "flag_drop",
    frames: 270,
    duration: 4.5,
    description: "Race flag drop",
    notes: "",
  },
  {
    index: 251,
    library: "CAR",
    name: "Sit_relaxed",
    frames: 2,
    duration: 0.03,
    description: "Relaxed sitting in a car",
    notes: "",
  },
  {
    index: 252,
    library: "CAR",
    name: "Tap_hand",
    frames: 20,
    duration: 0.33,
    description: "Tapping hand on the window",
    notes: "",
  },
  {
    index: 253,
    library: "CAR",
    name: "Tyd2car_bump",
    frames: 50,
    duration: 0.83,
    description: "Tied to a car hood bump",
    notes: "",
  },
  {
    index: 254,
    library: "CAR",
    name: "Tyd2car_high",
    frames: 480,
    duration: 8,
    description: "Tied to a car hood with high stress",
    notes: "",
  },
  {
    index: 255,
    library: "CAR",
    name: "Tyd2car_low",
    frames: 400,
    duration: 6.67,
    description: "Tied to a car hood with low stress",
    notes: "",
  },
  {
    index: 256,
    library: "CAR",
    name: "Tyd2car_med",
    frames: 400,
    duration: 6.67,
    description: "Tied to a car hood with medium stress",
    notes: "",
  },
  {
    index: 257,
    library: "CAR",
    name: "Tyd2car_TurnL",
    frames: 60,
    duration: 1,
    description: "Tied to a car hood sway left",
    notes: "",
  },
  {
    index: 258,
    library: "CAR",
    name: "Tyd2car_TurnR",
    frames: 60,
    duration: 1,
    description: "Tied to a car hood sway right",
    notes: "",
  },
  {
    index: 259,
    library: "CARRY",
    name: "crry_prtial",
    frames: 2,
    duration: 0.03,
    description: "Start carry animation",
    notes: "",
  },
  {
    index: 260,
    library: "CARRY",
    name: "liftup",
    frames: 92,
    duration: 1.53,
    description: "Lift up item",
    notes: "",
  },
  {
    index: 261,
    library: "CARRY",
    name: "liftup05",
    frames: 38,
    duration: 0.63,
    description: "Lift up item from medium height",
    notes: "",
  },
  {
    index: 262,
    library: "CARRY",
    name: "liftup105",
    frames: 40,
    duration: 0.67,
    description: "Lift up item from high surface",
    notes: "",
  },
  {
    index: 263,
    library: "CARRY",
    name: "putdwn",
    frames: 68,
    duration: 1.13,
    description: "Put down item",
    notes: "",
  },
  {
    index: 264,
    library: "CARRY",
    name: "putdwn05",
    frames: 40,
    duration: 0.67,
    description: "Put down item on medium height surface",
    notes: "",
  },
  {
    index: 265,
    library: "CARRY",
    name: "putdwn105",
    frames: 32,
    duration: 0.53,
    description: "Put down item on high surface",
    notes: "",
  },
  {
    index: 266,
    library: "CAR_CHAT",
    name: "carfone_in",
    frames: 360,
    duration: 6,
    description: "Starting to talk on phone inside a car",
    notes: "",
  },
  {
    index: 267,
    library: "CAR_CHAT",
    name: "carfone_loopA",
    frames: 240,
    duration: 4,
    description: "Phone conversation inside a car loop",
    notes: "",
  },
  {
    index: 268,
    library: "CAR_CHAT",
    name: "carfone_loopA_to_B",
    frames: 60,
    duration: 1,
    description: "Phone conversation inside a car transition",
    notes: "",
  },
  {
    index: 269,
    library: "CAR_CHAT",
    name: "carfone_loopB",
    frames: 300,
    duration: 5,
    description: "Phone conversation inside a car loop",
    notes: "",
  },
  {
    index: 270,
    library: "CAR_CHAT",
    name: "carfone_loopB_to_A",
    frames: 40,
    duration: 0.67,
    description: "Phone conversation insie a car transition",
    notes: "",
  },
  {
    index: 271,
    library: "CAR_CHAT",
    name: "carfone_out",
    frames: 180,
    duration: 3,
    description: "Hanging up inside a car",
    notes: "",
  },
  {
    index: 272,
    library: "CAR_CHAT",
    name: "CAR_Sc1_BL",
    frames: 700,
    duration: 11.67,
    description: "Chatting inside a car",
    notes: "",
  },
  {
    index: 273,
    library: "CAR_CHAT",
    name: "CAR_Sc1_BR",
    frames: 700,
    duration: 11.67,
    description: "Chatting inside a car",
    notes: "",
  },
  {
    index: 274,
    library: "CAR_CHAT",
    name: "CAR_Sc1_FL",
    frames: 700,
    duration: 11.67,
    description: "Chatting inside a car",
    notes: "",
  },
  {
    index: 275,
    library: "CAR_CHAT",
    name: "CAR_Sc1_FR",
    frames: 700,
    duration: 11.67,
    description: "Chatting inside a car",
    notes: "",
  },
  {
    index: 276,
    library: "CAR_CHAT",
    name: "CAR_Sc2_FL",
    frames: 300,
    duration: 5,
    description: "Chatting inside a car",
    notes: "",
  },
  {
    index: 277,
    library: "CAR_CHAT",
    name: "CAR_Sc3_BR",
    frames: 650,
    duration: 10.83,
    description: "Chatting inside a car",
    notes: "",
  },
  {
    index: 278,
    library: "CAR_CHAT",
    name: "CAR_Sc3_FL",
    frames: 650,
    duration: 10.83,
    description: "Chatting inside a car",
    notes: "",
  },
  {
    index: 279,
    library: "CAR_CHAT",
    name: "CAR_Sc3_FR",
    frames: 650,
    duration: 10.83,
    description: "Chatting inside a car",
    notes: "",
  },
  {
    index: 280,
    library: "CAR_CHAT",
    name: "CAR_Sc4_BL",
    frames: 264,
    duration: 4.4,
    description: "Chatting inside a car",
    notes: "",
  },
  {
    index: 281,
    library: "CAR_CHAT",
    name: "CAR_Sc4_BR",
    frames: 392,
    duration: 6.53,
    description: "Chatting inside a car",
    notes: "",
  },
  {
    index: 282,
    library: "CAR_CHAT",
    name: "CAR_Sc4_FL",
    frames: 600,
    duration: 10,
    description: "Chatting inside a car",
    notes: "",
  },
  {
    index: 283,
    library: "CAR_CHAT",
    name: "CAR_Sc4_FR",
    frames: 600,
    duration: 10,
    description: "Chatting inside a car",
    notes: "",
  },
  {
    index: 284,
    library: "CAR_CHAT",
    name: "car_talkm_in",
    frames: 100,
    duration: 1.67,
    description: "Starting a chat inside a car",
    notes: "",
  },
  {
    index: 285,
    library: "CAR_CHAT",
    name: "car_talkm_loop",
    frames: 260,
    duration: 4.33,
    description: "Chatting inside a car loop",
    notes: "",
  },
  {
    index: 286,
    library: "CAR_CHAT",
    name: "car_talkm_out",
    frames: 440,
    duration: 7.33,
    description: "Ending a chat inside a car",
    notes: "",
  },
  {
    index: 287,
    library: "CASINO",
    name: "cards_in",
    frames: 40,
    duration: 0.67,
    description: "Entering a game of cards",
    notes: "",
  },
  {
    index: 288,
    library: "CASINO",
    name: "cards_loop",
    frames: 200,
    duration: 3.33,
    description: "Card table game loop animation",
    notes: "",
  },
  {
    index: 289,
    library: "CASINO",
    name: "cards_lose",
    frames: 200,
    duration: 3.33,
    description: "Losing at cards",
    notes: "",
  },
  {
    index: 290,
    library: "CASINO",
    name: "cards_out",
    frames: 40,
    duration: 0.67,
    description: "Exiting a game of cards",
    notes: "",
  },
  {
    index: 291,
    library: "CASINO",
    name: "cards_pick_01",
    frames: 280,
    duration: 4.67,
    description: "Picking a card",
    notes: "",
  },
  {
    index: 292,
    library: "CASINO",
    name: "cards_pick_02",
    frames: 320,
    duration: 5.33,
    description: "Picking a card",
    notes: "",
  },
  {
    index: 293,
    library: "CASINO",
    name: "cards_raise",
    frames: 100,
    duration: 1.67,
    description: "Raising the stakes at cards",
    notes: "",
  },
  {
    index: 294,
    library: "CASINO",
    name: "cards_win",
    frames: 180,
    duration: 3,
    description: "Winning at cards",
    notes: "",
  },
  {
    index: 295,
    library: "CASINO",
    name: "dealone",
    frames: 48,
    duration: 0.8,
    description: "Dealer deals one card",
    notes: "",
  },
  {
    index: 296,
    library: "CASINO",
    name: "manwinb",
    frames: 90,
    duration: 1.5,
    description: "Male winning animation",
    notes: "",
  },
  {
    index: 297,
    library: "CASINO",
    name: "manwind",
    frames: 100,
    duration: 1.67,
    description: "Male winning animation",
    notes: "",
  },
  {
    index: 298,
    library: "CASINO",
    name: "Roulette_bet",
    frames: 140,
    duration: 2.33,
    description: "Betting on roulette table",
    notes: "",
  },
  {
    index: 299,
    library: "CASINO",
    name: "Roulette_in",
    frames: 40,
    duration: 0.67,
    description: "Entering a game of roulette",
    notes: "",
  },
  {
    index: 300,
    library: "CASINO",
    name: "Roulette_loop",
    frames: 220,
    duration: 3.67,
    description: "Waiting for roulette to stop loop",
    notes: "",
  },
  {
    index: 301,
    library: "CASINO",
    name: "Roulette_lose",
    frames: 160,
    duration: 2.67,
    description: "Lose at a roulette table",
    notes: "",
  },
  {
    index: 302,
    library: "CASINO",
    name: "Roulette_out",
    frames: 40,
    duration: 0.67,
    description: "Leaving roulette table",
    notes: "",
  },
  {
    index: 303,
    library: "CASINO",
    name: "Roulette_win",
    frames: 140,
    duration: 2.33,
    description: "Roulette winning animation",
    notes: "",
  },
  {
    index: 304,
    library: "CASINO",
    name: "Slot_bet_01",
    frames: 280,
    duration: 4.67,
    description: "Slot betting animation",
    notes: "",
  },
  {
    index: 305,
    library: "CASINO",
    name: "Slot_bet_02",
    frames: 120,
    duration: 2,
    description: "Slot betting animation",
    notes: "",
  },
  {
    index: 306,
    library: "CASINO",
    name: "Slot_in",
    frames: 220,
    duration: 3.67,
    description: "Slot machine start animation",
    notes: "",
  },
  {
    index: 307,
    library: "CASINO",
    name: "Slot_lose_out",
    frames: 240,
    duration: 4,
    description: "End of Slot machine lose",
    notes: "",
  },
  {
    index: 308,
    library: "CASINO",
    name: "Slot_Plyr",
    frames: 80,
    duration: 1.33,
    description: "Using a slot machine",
    notes: "",
  },
  {
    index: 309,
    library: "CASINO",
    name: "Slot_wait",
    frames: 220,
    duration: 3.67,
    description: "Waiting for a slot machine to stop",
    notes: "",
  },
  {
    index: 310,
    library: "CASINO",
    name: "Slot_win_out",
    frames: 560,
    duration: 9.33,
    description: "End of slot machine win",
    notes: "",
  },
  {
    index: 311,
    library: "CASINO",
    name: "wof",
    frames: 88,
    duration: 1.47,
    description: "Wheel of fortune spin",
    notes: "",
  },
  {
    index: 312,
    library: "CHAINSAW",
    name: "CSAW_1",
    frames: 60,
    duration: 1,
    description: "Chainsaw swing",
    notes: "",
  },
  {
    index: 313,
    library: "CHAINSAW",
    name: "CSAW_2",
    frames: 62,
    duration: 1.03,
    description: "Chainsaw swing",
    notes: "",
  },
  {
    index: 314,
    library: "CHAINSAW",
    name: "CSAW_3",
    frames: 52,
    duration: 0.87,
    description: "Chainsaw swing",
    notes: "",
  },
  {
    index: 315,
    library: "CHAINSAW",
    name: "CSAW_G",
    frames: 70,
    duration: 1.17,
    description: "Chainsaw hit on the ground",
    notes: "",
  },
  {
    index: 316,
    library: "CHAINSAW",
    name: "CSAW_Hit_1",
    frames: 50,
    duration: 0.83,
    description: "Getting hit by a chainsaw",
    notes: "",
  },
  {
    index: 317,
    library: "CHAINSAW",
    name: "CSAW_Hit_2",
    frames: 64,
    duration: 1.07,
    description: "Getting hit by a chainsaw",
    notes: "",
  },
  {
    index: 318,
    library: "CHAINSAW",
    name: "CSAW_Hit_3",
    frames: 68,
    duration: 1.13,
    description: "Getting hit by a chainsaw",
    notes: "",
  },
  {
    index: 319,
    library: "CHAINSAW",
    name: "csaw_part",
    frames: 8,
    duration: 0.13,
    description: "Chainsaw holding",
    notes: "",
  },
  {
    index: 320,
    library: "CHAINSAW",
    name: "IDLE_csaw",
    frames: 90,
    duration: 1.5,
    description: "Idle with a chainsaw",
    notes: "",
  },
  {
    index: 321,
    library: "CHAINSAW",
    name: "WEAPON_csaw",
    frames: 80,
    duration: 1.33,
    description: "VC chainsaw swing animation",
    notes: "",
  },
  {
    index: 322,
    library: "CHAINSAW",
    name: "WEAPON_csawlo",
    frames: 114,
    duration: 1.9,
    description: "VC chainsaw ground swing animation",
    notes: "",
  },
  {
    index: 323,
    library: "CHOPPA",
    name: "CHOPPA_back",
    frames: 6,
    duration: 0.1,
    description: "Chopper bicycle lean back",
    notes: "",
  },
  {
    index: 324,
    library: "CHOPPA",
    name: "CHOPPA_bunnyhop",
    frames: 20,
    duration: 0.33,
    description: "Chopper bicycle bunny hop",
    notes: "",
  },
  {
    index: 325,
    library: "CHOPPA",
    name: "CHOPPA_drivebyFT",
    frames: 12,
    duration: 0.2,
    description: "Chopper bicycle drive by front",
    notes: "",
  },
  {
    index: 326,
    library: "CHOPPA",
    name: "CHOPPA_driveby_LHS",
    frames: 12,
    duration: 0.2,
    description: "Chopper bicycle drive by left",
    notes: "",
  },
  {
    index: 327,
    library: "CHOPPA",
    name: "CHOPPA_driveby_RHS",
    frames: 12,
    duration: 0.2,
    description: "Chopper bicycle drive by right",
    notes: "",
  },
  {
    index: 328,
    library: "CHOPPA",
    name: "CHOPPA_fwd",
    frames: 12,
    duration: 0.2,
    description: "Chopper bicycle lean front",
    notes: "",
  },
  {
    index: 329,
    library: "CHOPPA",
    name: "CHOPPA_getoffBACK",
    frames: 76,
    duration: 1.27,
    description: "Bailing from a Chopper bicycle at high speed",
    notes: "",
  },
  {
    index: 330,
    library: "CHOPPA",
    name: "CHOPPA_getoffLHS",
    frames: 44,
    duration: 0.73,
    description: "Getting off a Chopper bicycle from the left",
    notes: "",
  },
  {
    index: 331,
    library: "CHOPPA",
    name: "CHOPPA_getoffRHS",
    frames: 38,
    duration: 0.63,
    description: "Getting off a Chopper bicycle from the right",
    notes: "",
  },
  {
    index: 332,
    library: "CHOPPA",
    name: "CHOPPA_jumponL",
    frames: 42,
    duration: 0.7,
    description: "Getting on a Chopper bicycle from the left",
    notes: "",
  },
  {
    index: 333,
    library: "CHOPPA",
    name: "CHOPPA_jumponR",
    frames: 48,
    duration: 0.8,
    description: "Getting on a Chopper bicycle from the right",
    notes: "",
  },
  {
    index: 334,
    library: "CHOPPA",
    name: "CHOPPA_Left",
    frames: 8,
    duration: 0.13,
    description: "Chopper bicycle sway left",
    notes: "",
  },
  {
    index: 335,
    library: "CHOPPA",
    name: "CHOPPA_pedal",
    frames: 44,
    duration: 0.73,
    description: "Chopper bicycle pedal",
    notes: "",
  },
  {
    index: 336,
    library: "CHOPPA",
    name: "CHOPPA_Pushes",
    frames: 48,
    duration: 0.8,
    description: "Chopper bicycle reverse",
    notes: "",
  },
  {
    index: 337,
    library: "CHOPPA",
    name: "CHOPPA_ride",
    frames: 2,
    duration: 0.03,
    description: "Chopper bicycle riding",
    notes: "",
  },
  {
    index: 338,
    library: "CHOPPA",
    name: "CHOPPA_Right",
    frames: 8,
    duration: 0.13,
    description: "Chopper bicycle sway right",
    notes: "",
  },
  {
    index: 339,
    library: "CHOPPA",
    name: "CHOPPA_sprint",
    frames: 40,
    duration: 0.67,
    description: "Chopper bicycle sprint",
    notes: "",
  },
  {
    index: 340,
    library: "CHOPPA",
    name: "CHOPPA_Still",
    frames: 2,
    duration: 0.03,
    description: "Chopper bicycle riding still",
    notes: "",
  },
  {
    index: 341,
    library: "CLOTHES",
    name: "CLO_Buy",
    frames: 124,
    duration: 2.07,
    description: "Buying clothes pose",
    notes: "",
  },
  {
    index: 342,
    library: "CLOTHES",
    name: "CLO_In",
    frames: 240,
    duration: 4,
    description: "Walking into the wardrobe",
    notes: "",
  },
  {
    index: 343,
    library: "CLOTHES",
    name: "CLO_Out",
    frames: 160,
    duration: 2.67,
    description: "Walking out of the wardrobe",
    notes: "",
  },
  {
    index: 344,
    library: "CLOTHES",
    name: "CLO_Pose_Hat",
    frames: 200,
    duration: 3.33,
    description: "Posing with a hat",
    notes: "",
  },
  {
    index: 345,
    library: "CLOTHES",
    name: "CLO_Pose_In",
    frames: 188,
    duration: 3.13,
    description: "Start of clothes pose",
    notes: "",
  },
  {
    index: 346,
    library: "CLOTHES",
    name: "CLO_Pose_In_O",
    frames: 240,
    duration: 4,
    description: "Start of clothes pose",
    notes: "",
  },
  {
    index: 347,
    library: "CLOTHES",
    name: "CLO_Pose_Legs",
    frames: 200,
    duration: 3.33,
    description: "Posing with new pants",
    notes: "",
  },
  {
    index: 348,
    library: "CLOTHES",
    name: "CLO_Pose_Loop",
    frames: 360,
    duration: 6,
    description: "Posing loop",
    notes: "",
  },
  {
    index: 349,
    library: "CLOTHES",
    name: "CLO_Pose_Out",
    frames: 240,
    duration: 4,
    description: "End of clothes pose",
    notes: "",
  },
  {
    index: 350,
    library: "CLOTHES",
    name: "CLO_Pose_Out_O",
    frames: 240,
    duration: 4,
    description: "End of clothes pose",
    notes: "",
  },
  {
    index: 351,
    library: "CLOTHES",
    name: "CLO_Pose_Shoes",
    frames: 200,
    duration: 3.33,
    description: "Posing with new shoes",
    notes: "",
  },
  {
    index: 352,
    library: "CLOTHES",
    name: "CLO_Pose_Torso",
    frames: 200,
    duration: 3.33,
    description: "Posing with new torso",
    notes: "",
  },
  {
    index: 353,
    library: "CLOTHES",
    name: "CLO_Pose_Watch",
    frames: 200,
    duration: 3.33,
    description: "Posing with a new watch",
    notes: "",
  },
  {
    index: 354,
    library: "COACH",
    name: "COACH_inL",
    frames: 130,
    duration: 2.17,
    description: "Entering a Coach from the left",
    notes: "",
  },
  {
    index: 355,
    library: "COACH",
    name: "COACH_inR",
    frames: 132,
    duration: 2.2,
    description: "Entering a Coach from the right",
    notes: "",
  },
  {
    index: 356,
    library: "COACH",
    name: "COACH_opnL",
    frames: 72,
    duration: 1.2,
    description: "Opening a Coach's door from the left",
    notes: "",
  },
  {
    index: 357,
    library: "COACH",
    name: "COACH_opnR",
    frames: 72,
    duration: 1.2,
    description: "Opening a Coach's door from the right",
    notes: "",
  },
  {
    index: 358,
    library: "COACH",
    name: "COACH_outL",
    frames: 104,
    duration: 1.73,
    description: "Exiting a Coach from the left",
    notes: "",
  },
  {
    index: 359,
    library: "COACH",
    name: "COACH_outR",
    frames: 110,
    duration: 1.83,
    description: "Exiting a Coach from the right",
    notes: "",
  },
  {
    index: 360,
    library: "COLT45",
    name: "2guns_crouchfire",
    frames: 48,
    duration: 0.8,
    description: "Crouch fire with two guns",
    notes: "",
  },
  {
    index: 361,
    library: "COLT45",
    name: "colt45_crouchfire",
    frames: 48,
    duration: 0.8,
    description: "Crouch fire with a Colt45",
    notes: "",
  },
  {
    index: 362,
    library: "COLT45",
    name: "colt45_crouchreload",
    frames: 60,
    duration: 1,
    description: "Reload a Colt45 while crouching",
    notes: "",
  },
  {
    index: 363,
    library: "COLT45",
    name: "colt45_fire",
    frames: 44,
    duration: 0.73,
    description: "Colt45 fire",
    notes: "",
  },
  {
    index: 364,
    library: "COLT45",
    name: "colt45_fire_2hands",
    frames: 52,
    duration: 0.87,
    description: "Duel Colt45 firing",
    notes: "",
  },
  {
    index: 365,
    library: "COLT45",
    name: "colt45_reload",
    frames: 56,
    duration: 0.93,
    description: "Colt45 reload",
    notes: "",
  },
  {
    index: 366,
    library: "COLT45",
    name: "sawnoff_reload",
    frames: 56,
    duration: 0.93,
    description: "Sawnoff reload",
    notes: "",
  },
  {
    index: 367,
    library: "COP_AMBIENT",
    name: "Copbrowse_in",
    frames: 300,
    duration: 5,
    description: "Cop kneeling and checking tire",
    notes: "",
  },
  {
    index: 368,
    library: "COP_AMBIENT",
    name: "Copbrowse_loop",
    frames: 140,
    duration: 2.33,
    description: "Cop kneeling and fixing tire loop",
    notes: "",
  },
  {
    index: 369,
    library: "COP_AMBIENT",
    name: "Copbrowse_nod",
    frames: 240,
    duration: 4,
    description: "Cop kneeling and nodding",
    notes: "",
  },
  {
    index: 370,
    library: "COP_AMBIENT",
    name: "Copbrowse_out",
    frames: 160,
    duration: 2.67,
    description: "Cop stands up after kneeling",
    notes: "",
  },
  {
    index: 371,
    library: "COP_AMBIENT",
    name: "Copbrowse_shake",
    frames: 110,
    duration: 1.83,
    description: "Cop kneeling and shakes something",
    notes: "",
  },
  {
    index: 372,
    library: "COP_AMBIENT",
    name: "Coplook_in",
    frames: 80,
    duration: 1.33,
    description: "Cop crossing his arms",
    notes: "",
  },
  {
    index: 373,
    library: "COP_AMBIENT",
    name: "Coplook_loop",
    frames: 160,
    duration: 2.67,
    description: "Cop crossing his arms loop",
    notes: "",
  },
  {
    index: 374,
    library: "COP_AMBIENT",
    name: "Coplook_nod",
    frames: 320,
    duration: 5.33,
    description: "Cop nodding",
    notes: "",
  },
  {
    index: 375,
    library: "COP_AMBIENT",
    name: "Coplook_out",
    frames: 40,
    duration: 0.67,
    description: "Cop waiting animation",
    notes: "",
  },
  {
    index: 376,
    library: "COP_AMBIENT",
    name: "Coplook_shake",
    frames: 240,
    duration: 4,
    description: "Cop waiting animation",
    notes: "",
  },
  {
    index: 377,
    library: "COP_AMBIENT",
    name: "Coplook_think",
    frames: 200,
    duration: 3.33,
    description: "Cop thinking animation",
    notes: "",
  },
  {
    index: 378,
    library: "COP_AMBIENT",
    name: "Coplook_watch",
    frames: 120,
    duration: 2,
    description: "Cop checking watch while crossing arms",
    notes: "",
  },
  {
    index: 379,
    library: "COP_DVBYZ",
    name: "COP_Dvby_B",
    frames: 50,
    duration: 0.83,
    description: "Copbike drive by back",
    notes: "",
  },
  {
    index: 380,
    library: "COP_DVBYZ",
    name: "COP_Dvby_FT",
    frames: 50,
    duration: 0.83,
    description: "Copbike drive by front",
    notes: "",
  },
  {
    index: 381,
    library: "COP_DVBYZ",
    name: "COP_Dvby_L",
    frames: 50,
    duration: 0.83,
    description: "Copbike drive by left",
    notes: "",
  },
  {
    index: 382,
    library: "COP_DVBYZ",
    name: "COP_Dvby_R",
    frames: 50,
    duration: 0.83,
    description: "Copbike drive by right",
    notes: "",
  },
  {
    index: 383,
    library: "CRACK",
    name: "Bbalbat_Idle_01",
    frames: 400,
    duration: 6.67,
    description: "Crackhead baseball bat idle",
    notes: "",
  },
  {
    index: 384,
    library: "CRACK",
    name: "Bbalbat_Idle_02",
    frames: 600,
    duration: 10,
    description: "Crackhead baseball bat idle",
    notes: "",
  },
  {
    index: 385,
    library: "CRACK",
    name: "crckdeth1",
    frames: 130,
    duration: 2.17,
    description: "Crackhead dying animation",
    notes: "",
  },
  {
    index: 386,
    library: "CRACK",
    name: "crckdeth2",
    frames: 180,
    duration: 3,
    description: "Crackhead dying animation",
    notes: "",
  },
  {
    index: 387,
    library: "CRACK",
    name: "crckdeth3",
    frames: 130,
    duration: 2.17,
    description: "Crackhead dying animation",
    notes: "",
  },
  {
    index: 388,
    library: "CRACK",
    name: "crckdeth4",
    frames: 100,
    duration: 1.67,
    description: "Crackhead dying animation",
    notes: "",
  },
  {
    index: 389,
    library: "CRACK",
    name: "crckidle1",
    frames: 210,
    duration: 3.5,
    description: "Crackhead idle",
    notes: "",
  },
  {
    index: 390,
    library: "CRACK",
    name: "crckidle2",
    frames: 200,
    duration: 3.33,
    description: "Crackhead idle",
    notes: "",
  },
  {
    index: 391,
    library: "CRACK",
    name: "crckidle3",
    frames: 200,
    duration: 3.33,
    description: "Crackhead idle",
    notes: "",
  },
  {
    index: 392,
    library: "CRACK",
    name: "crckidle4",
    frames: 160,
    duration: 2.67,
    description: "Crackhead idle",
    notes: "",
  },
  {
    index: 393,
    library: "CRIB",
    name: "CRIB_Console_Loop",
    frames: 180,
    duration: 3,
    description: "Game console loop",
    notes: "",
  },
  {
    index: 394,
    library: "CRIB",
    name: "CRIB_Use_Switch",
    frames: 70,
    duration: 1.17,
    description: "Game console switch",
    notes: "",
  },
  {
    index: 395,
    library: "CRIB",
    name: "PED_Console_Loop",
    frames: 180,
    duration: 3,
    description: "Game console loop",
    notes: "",
  },
  {
    index: 396,
    library: "CRIB",
    name: "PED_Console_Loose",
    frames: 210,
    duration: 3.5,
    description: "Game console losing",
    notes: "",
  },
  {
    index: 397,
    library: "CRIB",
    name: "PED_Console_Win",
    frames: 210,
    duration: 3.5,
    description: "Game console winning",
    notes: "",
  },
  {
    index: 398,
    library: "DAM_JUMP",
    name: "DAM_Dive_Loop",
    frames: 80,
    duration: 1.33,
    description: "Diving loop",
    notes: "",
  },
  {
    index: 399,
    library: "DAM_JUMP",
    name: "DAM_Land",
    frames: 156,
    duration: 2.6,
    description: "Diving land in water",
    notes: "",
  },
  {
    index: 400,
    library: "DAM_JUMP",
    name: "DAM_Launch",
    frames: 144,
    duration: 2.4,
    description: "Running to dive",
    notes: "",
  },
  {
    index: 401,
    library: "DAM_JUMP",
    name: "Jump_Roll",
    frames: 190,
    duration: 3.17,
    description: "End of the line jump and roll",
    notes: "",
  },
  {
    index: 402,
    library: "DAM_JUMP",
    name: "SF_JumpWall",
    frames: 180,
    duration: 3,
    description: "Rail jump into a body of water",
    notes: "",
  },
  {
    index: 403,
    library: "DANCING",
    name: "bd_clap",
    frames: 192,
    duration: 3.2,
    description: "Clapping dance",
    notes: "",
  },
  {
    index: 404,
    library: "DANCING",
    name: "bd_clap1",
    frames: 158,
    duration: 2.63,
    description: "Clapping dance",
    notes: "",
  },
  {
    index: 405,
    library: "DANCING",
    name: "dance_loop",
    frames: 70,
    duration: 1.17,
    description: "Dancing loop",
    notes: "",
  },
  {
    index: 406,
    library: "DANCING",
    name: "DAN_Down_A",
    frames: 60,
    duration: 1,
    description: "Dance animation",
    notes: "",
  },
  {
    index: 407,
    library: "DANCING",
    name: "DAN_Left_A",
    frames: 60,
    duration: 1,
    description: "Dance animation",
    notes: "",
  },
  {
    index: 408,
    library: "DANCING",
    name: "DAN_Loop_A",
    frames: 120,
    duration: 2,
    description: "Dance animation",
    notes: "",
  },
  {
    index: 409,
    library: "DANCING",
    name: "DAN_Right_A",
    frames: 60,
    duration: 1,
    description: "Dance animation",
    notes: "",
  },
  {
    index: 410,
    library: "DANCING",
    name: "DAN_Up_A",
    frames: 60,
    duration: 1,
    description: "Dance animation",
    notes: "",
  },
  {
    index: 411,
    library: "DANCING",
    name: "dnce_M_a",
    frames: 128,
    duration: 2.13,
    description: "Dance animation",
    notes: "",
  },
  {
    index: 412,
    library: "DANCING",
    name: "dnce_M_b",
    frames: 116,
    duration: 1.93,
    description: "Dance animation",
    notes: "",
  },
  {
    index: 413,
    library: "DANCING",
    name: "dnce_M_c",
    frames: 116,
    duration: 1.93,
    description: "Dance animation",
    notes: "",
  },
  {
    index: 414,
    library: "DANCING",
    name: "dnce_M_d",
    frames: 146,
    duration: 2.43,
    description: "Dance animation",
    notes: "",
  },
  {
    index: 415,
    library: "DANCING",
    name: "dnce_M_e",
    frames: 54,
    duration: 0.9,
    description: "Dance animation",
    notes: "",
  },
  {
    index: 416,
    library: "DEALER",
    name: "DEALER_DEAL",
    frames: 190,
    duration: 3.17,
    description: "Drug dealer dealing",
    notes: "",
  },
  {
    index: 417,
    library: "DEALER",
    name: "DEALER_IDLE",
    frames: 400,
    duration: 6.67,
    description: "Drug dealer idle",
    notes: "",
  },
  {
    index: 418,
    library: "DEALER",
    name: "DEALER_IDLE_01",
    frames: 300,
    duration: 5,
    description: "Drug dealer idle",
    notes: "",
  },
  {
    index: 419,
    library: "DEALER",
    name: "DEALER_IDLE_02",
    frames: 240,
    duration: 4,
    description: "Drug dealer idle",
    notes: "",
  },
  {
    index: 420,
    library: "DEALER",
    name: "DEALER_IDLE_03",
    frames: 280,
    duration: 4.67,
    description: "Drug dealer idle",
    notes: "",
  },
  {
    index: 421,
    library: "DEALER",
    name: "DRUGS_BUY",
    frames: 190,
    duration: 3.17,
    description: "Buying drugs from a dealer",
    notes: "",
  },
  {
    index: 422,
    library: "DEALER",
    name: "shop_pay",
    frames: 280,
    duration: 4.67,
    description: "Paying money at a shop",
    notes: "",
  },
  {
    index: 423,
    library: "DILDO",
    name: "DILDO_1",
    frames: 58,
    duration: 0.97,
    description: "Dildo swing",
    notes: "",
  },
  {
    index: 424,
    library: "DILDO",
    name: "DILDO_2",
    frames: 66,
    duration: 1.1,
    description: "Dildo swing",
    notes: "",
  },
  {
    index: 425,
    library: "DILDO",
    name: "DILDO_3",
    frames: 70,
    duration: 1.17,
    description: "Dildo swing",
    notes: "",
  },
  {
    index: 426,
    library: "DILDO",
    name: "DILDO_block",
    frames: 28,
    duration: 0.47,
    description: "Dildo block",
    notes: "",
  },
  {
    index: 427,
    library: "DILDO",
    name: "DILDO_G",
    frames: 88,
    duration: 1.47,
    description: "Dildo swing on ground",
    notes: "",
  },
  {
    index: 428,
    library: "DILDO",
    name: "DILDO_Hit_1",
    frames: 46,
    duration: 0.77,
    description: "Getting hit by a dildo",
    notes: "",
  },
  {
    index: 429,
    library: "DILDO",
    name: "DILDO_Hit_2",
    frames: 62,
    duration: 1.03,
    description: "Getting hit by a dildo",
    notes: "",
  },
  {
    index: 430,
    library: "DILDO",
    name: "DILDO_Hit_3",
    frames: 54,
    duration: 0.9,
    description: "Getting hit by a dildo",
    notes: "",
  },
  {
    index: 431,
    library: "DILDO",
    name: "DILDO_IDLE",
    frames: 52,
    duration: 0.87,
    description: "Dildo idle",
    notes: "",
  },
  {
    index: 432,
    library: "DODGE",
    name: "Cover_Dive_01",
    frames: 360,
    duration: 6,
    description: "Run and dive",
    notes: "",
  },
  {
    index: 433,
    library: "DODGE",
    name: "Cover_Dive_02",
    frames: 360,
    duration: 6,
    description: "Run and dive",
    notes: "",
  },
  {
    index: 434,
    library: "DODGE",
    name: "Crushed",
    frames: 56,
    duration: 0.93,
    description: "Getting ready to dodge",
    notes: "",
  },
  {
    index: 435,
    library: "DODGE",
    name: "Crush_Jump",
    frames: 190,
    duration: 3.17,
    description: "Jumping and rolling to the side",
    notes: "",
  },
  {
    index: 436,
    library: "DOZER",
    name: "DOZER_Align_LHS",
    frames: 58,
    duration: 0.97,
    description: "Climbing a dozer from the left",
    notes: "",
  },
  {
    index: 437,
    library: "DOZER",
    name: "DOZER_Align_RHS",
    frames: 56,
    duration: 0.93,
    description: "Climbing a dozer from the right",
    notes: "",
  },
  {
    index: 438,
    library: "DOZER",
    name: "DOZER_getin_LHS",
    frames: 26,
    duration: 0.43,
    description: "Getting into a dozer from the left",
    notes: "",
  },
  {
    index: 439,
    library: "DOZER",
    name: "DOZER_getin_RHS",
    frames: 26,
    duration: 0.43,
    description: "Getting into a dozer from the right",
    notes: "",
  },
  {
    index: 440,
    library: "DOZER",
    name: "DOZER_getout_LHS",
    frames: 64,
    duration: 1.07,
    description: "Getting out of a dozer from the left",
    notes: "",
  },
  {
    index: 441,
    library: "DOZER",
    name: "DOZER_getout_RHS",
    frames: 46,
    duration: 0.77,
    description: "Getting out of a dozer from the right",
    notes: "",
  },
  {
    index: 442,
    library: "DOZER",
    name: "DOZER_Jacked_LHS",
    frames: 76,
    duration: 1.27,
    description: "Getting jacked out of a dozer from the left",
    notes: "",
  },
  {
    index: 443,
    library: "DOZER",
    name: "DOZER_Jacked_RHS",
    frames: 64,
    duration: 1.07,
    description: "Getting jacked out of a dozer from the right",
    notes: "",
  },
  {
    index: 444,
    library: "DOZER",
    name: "DOZER_pullout_LHS",
    frames: 44,
    duration: 0.73,
    description: "Pulling a dozer driver from the left",
    notes: "",
  },
  {
    index: 445,
    library: "DOZER",
    name: "DOZER_pullout_RHS",
    frames: 42,
    duration: 0.7,
    description: "Pulling a dozer driver from the right",
    notes: "",
  },
  {
    index: 446,
    library: "DRIVEBYS",
    name: "Gang_DrivebyLHS",
    frames: 50,
    duration: 0.83,
    description: "Gang drive by left",
    notes: "",
  },
  {
    index: 447,
    library: "DRIVEBYS",
    name: "Gang_DrivebyLHS_Bwd",
    frames: 50,
    duration: 0.83,
    description: "Gang drive by back",
    notes: "",
  },
  {
    index: 448,
    library: "DRIVEBYS",
    name: "Gang_DrivebyLHS_Fwd",
    frames: 50,
    duration: 0.83,
    description: "Gang drive by front",
    notes: "",
  },
  {
    index: 449,
    library: "DRIVEBYS",
    name: "Gang_DrivebyRHS",
    frames: 50,
    duration: 0.83,
    description: "Gang drive by right",
    notes: "",
  },
  {
    index: 450,
    library: "DRIVEBYS",
    name: "Gang_DrivebyRHS_Bwd",
    frames: 50,
    duration: 0.83,
    description: "Right seat drive by back",
    notes: "",
  },
  {
    index: 451,
    library: "DRIVEBYS",
    name: "Gang_DrivebyRHS_Fwd",
    frames: 50,
    duration: 0.83,
    description: "Right seat drive by front",
    notes: "",
  },
  {
    index: 452,
    library: "DRIVEBYS",
    name: "Gang_DrivebyTop_LHS",
    frames: 50,
    duration: 0.83,
    description: "Gang drive by top left",
    notes: "",
  },
  {
    index: 453,
    library: "DRIVEBYS",
    name: "Gang_DrivebyTop_RHS",
    frames: 50,
    duration: 0.83,
    description: "Gang drive by top right",
    notes: "",
  },
  {
    index: 454,
    library: "FAT",
    name: "FatIdle",
    frames: 90,
    duration: 1.5,
    description: "Fat CJ idle",
    notes: "",
  },
  {
    index: 455,
    library: "FAT",
    name: "FatIdle_armed",
    frames: 92,
    duration: 1.53,
    description: "Fat CJ armed stance",
    notes: "",
  },
  {
    index: 456,
    library: "FAT",
    name: "FatIdle_Csaw",
    frames: 90,
    duration: 1.5,
    description: "Fat CJ with a chainsaw",
    notes: "",
  },
  {
    index: 457,
    library: "FAT",
    name: "FatIdle_Rocket",
    frames: 96,
    duration: 1.6,
    description: "Fat CJ with a rocket launcher",
    notes: "",
  },
  {
    index: 458,
    library: "FAT",
    name: "FatRun",
    frames: 46,
    duration: 0.77,
    description: "Fat CJ run",
    notes: "",
  },
  {
    index: 459,
    library: "FAT",
    name: "FatRun_armed",
    frames: 46,
    duration: 0.77,
    description: "Fat CJ run with a weapon",
    notes: "",
  },
  {
    index: 460,
    library: "FAT",
    name: "FatRun_Csaw",
    frames: 46,
    duration: 0.77,
    description: "Fat CJ run with a chainsaw",
    notes: "",
  },
  {
    index: 461,
    library: "FAT",
    name: "FatRun_Rocket",
    frames: 46,
    duration: 0.77,
    description: "Fat CJ run with a rocket launcher",
    notes: "",
  },
  {
    index: 462,
    library: "FAT",
    name: "FatSprint",
    frames: 36,
    duration: 0.6,
    description: "Fat CJ sprint",
    notes: "",
  },
  {
    index: 463,
    library: "FAT",
    name: "FatWalk",
    frames: 70,
    duration: 1.17,
    description: "Fat CJ walk",
    notes: "",
  },
  {
    index: 464,
    library: "FAT",
    name: "FatWalkstart",
    frames: 12,
    duration: 0.2,
    description: "Fat CJ walk start",
    notes: "",
  },
  {
    index: 465,
    library: "FAT",
    name: "FatWalkstart_Csaw",
    frames: 12,
    duration: 0.2,
    description: "Fat CJ walk start with a chainsaw",
    notes: "",
  },
  {
    index: 466,
    library: "FAT",
    name: "FatWalkSt_armed",
    frames: 12,
    duration: 0.2,
    description: "Fat CJ walk start with a weapon",
    notes: "",
  },
  {
    index: 467,
    library: "FAT",
    name: "FatWalkSt_Rocket",
    frames: 12,
    duration: 0.2,
    description: "Fat CJ walk start with a rocket launcher",
    notes: "",
  },
  {
    index: 468,
    library: "FAT",
    name: "FatWalk_armed",
    frames: 70,
    duration: 1.17,
    description: "Fat CJ walk with a weapon",
    notes: "",
  },
  {
    index: 469,
    library: "FAT",
    name: "FatWalk_Csaw",
    frames: 70,
    duration: 1.17,
    description: "Fat CJ walk with a chainsaw",
    notes: "",
  },
  {
    index: 470,
    library: "FAT",
    name: "FatWalk_Rocket",
    frames: 70,
    duration: 1.17,
    description: "Fat CJ walk with a rocket launcher",
    notes: "",
  },
  {
    index: 471,
    library: "FAT",
    name: "IDLE_tired",
    frames: 64,
    duration: 1.07,
    description: "Fat CJ tired idle",
    notes: "",
  },
  {
    index: 472,
    library: "FIGHT_B",
    name: "FightB_1",
    frames: 44,
    duration: 0.73,
    description: "Boxing fighting style combo 1",
    notes: "",
  },
  {
    index: 473,
    library: "FIGHT_B",
    name: "FightB_2",
    frames: 66,
    duration: 1.1,
    description: "Boxing fighting style combo 2",
    notes: "",
  },
  {
    index: 474,
    library: "FIGHT_B",
    name: "FightB_3",
    frames: 72,
    duration: 1.2,
    description: "Boxing fighting style finisher",
    notes: "",
  },
  {
    index: 475,
    library: "FIGHT_B",
    name: "FightB_block",
    frames: 28,
    duration: 0.47,
    description: "Boxing fighting style block",
    notes: "",
  },
  {
    index: 476,
    library: "FIGHT_B",
    name: "FightB_G",
    frames: 64,
    duration: 1.07,
    description: "Boxing fighting style ground attack",
    notes: "",
  },
  {
    index: 477,
    library: "FIGHT_B",
    name: "FightB_IDLE",
    frames: 48,
    duration: 0.8,
    description: "Boxing fighting style idle",
    notes: "",
  },
  {
    index: 478,
    library: "FIGHT_B",
    name: "FightB_M",
    frames: 30,
    duration: 0.5,
    description: "Boxing fighting style running attack",
    notes: "",
  },
  {
    index: 479,
    library: "FIGHT_B",
    name: "HitB_1",
    frames: 44,
    duration: 0.73,
    description: "Hit by boxing style",
    notes: "",
  },
  {
    index: 480,
    library: "FIGHT_B",
    name: "HitB_2",
    frames: 50,
    duration: 0.83,
    description: "Hit by boxing style",
    notes: "",
  },
  {
    index: 481,
    library: "FIGHT_B",
    name: "HitB_3",
    frames: 86,
    duration: 1.43,
    description: "Hit by boxing style",
    notes: "",
  },
  {
    index: 482,
    library: "FIGHT_C",
    name: "FightC_1",
    frames: 50,
    duration: 0.83,
    description: "Kung Fu kick 1",
    notes: "",
  },
  {
    index: 483,
    library: "FIGHT_C",
    name: "FightC_2",
    frames: 62,
    duration: 1.03,
    description: "Kung Fu kick 2",
    notes: "",
  },
  {
    index: 484,
    library: "FIGHT_C",
    name: "FightC_3",
    frames: 60,
    duration: 1,
    description: "Kung Fu finisher",
    notes: "",
  },
  {
    index: 485,
    library: "FIGHT_C",
    name: "FightC_block",
    frames: 28,
    duration: 0.47,
    description: "Kung Fu block",
    notes: "",
  },
  {
    index: 486,
    library: "FIGHT_C",
    name: "FightC_blocking",
    frames: 192,
    duration: 3.2,
    description: "Kung Fu sparring and blocking",
    notes: "",
  },
  {
    index: 487,
    library: "FIGHT_C",
    name: "FightC_G",
    frames: 46,
    duration: 0.77,
    description: "Kung Fu ground attack",
    notes: "",
  },
  {
    index: 488,
    library: "FIGHT_C",
    name: "FightC_IDLE",
    frames: 60,
    duration: 1,
    description: "Kung Fu idle",
    notes: "",
  },
  {
    index: 489,
    library: "FIGHT_C",
    name: "FightC_M",
    frames: 54,
    duration: 0.9,
    description: "Kung Fu running attack",
    notes: "",
  },
  {
    index: 490,
    library: "FIGHT_C",
    name: "FightC_Spar",
    frames: 192,
    duration: 3.2,
    description: "Kung Fu sparring",
    notes: "",
  },
  {
    index: 491,
    library: "FIGHT_C",
    name: "HitC_1",
    frames: 18,
    duration: 0.3,
    description: "Hit by Kung fu",
    notes: "",
  },
  {
    index: 492,
    library: "FIGHT_C",
    name: "HitC_2",
    frames: 40,
    duration: 0.67,
    description: "Hit by Kung fu",
    notes: "",
  },
  {
    index: 493,
    library: "FIGHT_C",
    name: "HitC_3",
    frames: 50,
    duration: 0.83,
    description: "Hit by Kung fu",
    notes: "",
  },
  {
    index: 494,
    library: "FIGHT_D",
    name: "FightD_1",
    frames: 56,
    duration: 0.93,
    description: "Muay Thai kick",
    notes: "",
  },
  {
    index: 495,
    library: "FIGHT_D",
    name: "FightD_2",
    frames: 112,
    duration: 1.87,
    description: "Muay Thai combo",
    notes: "",
  },
  {
    index: 496,
    library: "FIGHT_D",
    name: "FightD_3",
    frames: 54,
    duration: 0.9,
    description: "Muay Thai finisher",
    notes: "",
  },
  {
    index: 497,
    library: "FIGHT_D",
    name: "FightD_block",
    frames: 28,
    duration: 0.47,
    description: "Muay Thai block",
    notes: "",
  },
  {
    index: 498,
    library: "FIGHT_D",
    name: "FightD_G",
    frames: 50,
    duration: 0.83,
    description: "Muay Thai ground attack",
    notes: "",
  },
  {
    index: 499,
    library: "FIGHT_D",
    name: "FightD_IDLE",
    frames: 92,
    duration: 1.53,
    description: "Muay Thai idle",
    notes: "",
  },
  {
    index: 500,
    library: "FIGHT_D",
    name: "FightD_M",
    frames: 64,
    duration: 1.07,
    description: "Muay Thai running attack",
    notes: "",
  },
  {
    index: 501,
    library: "FIGHT_D",
    name: "HitD_1",
    frames: 40,
    duration: 0.67,
    description: "Hit by Muay Thai",
    notes: "",
  },
  {
    index: 502,
    library: "FIGHT_D",
    name: "HitD_2",
    frames: 110,
    duration: 1.83,
    description: "Hit by Muay Thai",
    notes: "",
  },
  {
    index: 503,
    library: "FIGHT_D",
    name: "HitD_3",
    frames: 58,
    duration: 0.97,
    description: "Hit by Muay Thai",
    notes: "",
  },
  {
    index: 504,
    library: "FIGHT_E",
    name: "FightKick",
    frames: 46,
    duration: 0.77,
    description: "CJ's default fighting style punch",
    notes: "",
  },
  {
    index: 505,
    library: "FIGHT_E",
    name: "FightKick_B",
    frames: 62,
    duration: 1.03,
    description: "CJ's default fighting style kick",
    notes: "",
  },
  {
    index: 506,
    library: "FIGHT_E",
    name: "Hit_fightkick",
    frames: 30,
    duration: 0.5,
    description: "Hit by default fighting style",
    notes: "",
  },
  {
    index: 507,
    library: "FIGHT_E",
    name: "Hit_fightkick_B",
    frames: 68,
    duration: 1.13,
    description: "Kicked by default fighting style",
    notes: "",
  },
  {
    index: 508,
    library: "FINALE",
    name: "FIN_Climb_In",
    frames: 174,
    duration: 2.9,
    description: "Sweet climbs into a car",
    notes: "",
  },
  {
    index: 509,
    library: "FINALE",
    name: "FIN_Cop1_ClimbOut2",
    frames: 360,
    duration: 6,
    description: "Cop walks on Firetrack's ladder",
    notes: "",
  },
  {
    index: 510,
    library: "FINALE",
    name: "FIN_Cop1_Loop",
    frames: 120,
    duration: 2,
    description: "Cop standing on Firetrack's ladder",
    notes: "",
  },
  {
    index: 511,
    library: "FINALE",
    name: "FIN_Cop1_Stomp",
    frames: 60,
    duration: 1,
    description: "Cop stomping on Sweet's fingers",
    notes: "",
  },
  {
    index: 512,
    library: "FINALE",
    name: "FIN_Hang_L",
    frames: 34,
    duration: 0.57,
    description: "Sweet sways left while holding the ladder",
    notes: "",
  },
  {
    index: 513,
    library: "FINALE",
    name: "FIN_Hang_Loop",
    frames: 240,
    duration: 4,
    description: "Sweet hangs onto the ladder loop",
    notes: "",
  },
  {
    index: 514,
    library: "FINALE",
    name: "FIN_Hang_R",
    frames: 34,
    duration: 0.57,
    description: "Sweet sways right while holding the ladder",
    notes: "",
  },
  {
    index: 515,
    library: "FINALE",
    name: "FIN_Hang_Slip",
    frames: 200,
    duration: 3.33,
    description: "Sweet slips while hanging onto the ladder",
    notes: "",
  },
  {
    index: 516,
    library: "FINALE",
    name: "FIN_Jump_On",
    frames: 336,
    duration: 5.6,
    description: "Sweet jumps on CJ's car",
    notes: "",
  },
  {
    index: 517,
    library: "FINALE",
    name: "FIN_Land_Car",
    frames: 40,
    duration: 0.67,
    description: "Sweet lands on CJ's car",
    notes: "",
  },
  {
    index: 518,
    library: "FINALE",
    name: "FIN_Land_Die",
    frames: 142,
    duration: 2.37,
    description: "Sweet lands in traffic and dies",
    notes: "",
  },
  {
    index: 519,
    library: "FINALE",
    name: "FIN_LegsUp",
    frames: 60,
    duration: 1,
    description: "Sweet pulls his legs while hanging on",
    notes: "",
  },
  {
    index: 520,
    library: "FINALE",
    name: "FIN_LegsUp_L",
    frames: 30,
    duration: 0.5,
    description: "Sweet sways left while pulling his legs",
    notes: "",
  },
  {
    index: 521,
    library: "FINALE",
    name: "FIN_LegsUp_Loop",
    frames: 80,
    duration: 1.33,
    description: "Sweet pulls his legs while hanging on loop",
    notes: "",
  },
  {
    index: 522,
    library: "FINALE",
    name: "FIN_LegsUp_R",
    frames: 30,
    duration: 0.5,
    description: "Sweet sways right while pulling his legs",
    notes: "",
  },
  {
    index: 523,
    library: "FINALE",
    name: "FIN_Let_Go",
    frames: 10,
    duration: 0.17,
    description: "Sweet lets go of the ladder",
    notes: "",
  },
  {
    index: 524,
    library: "FINALE2",
    name: "FIN_Cop1_ClimbOut",
    frames: 240,
    duration: 4,
    description: "Cop climbs out of the firetrack",
    notes: "",
  },
  {
    index: 525,
    library: "FINALE2",
    name: "FIN_Cop1_Fall",
    frames: 26,
    duration: 0.43,
    description: "Cop falls off the firetrack ladder",
    notes: "",
  },
  {
    index: 526,
    library: "FINALE2",
    name: "FIN_Cop1_Loop",
    frames: 120,
    duration: 2,
    description: "Cop hangs onto the ladder",
    notes: "",
  },
  {
    index: 527,
    library: "FINALE2",
    name: "FIN_Cop1_Shot",
    frames: 124,
    duration: 2.07,
    description: "Cop is shot while on the ladder",
    notes: "",
  },
  {
    index: 528,
    library: "FINALE2",
    name: "FIN_Cop1_Swing",
    frames: 70,
    duration: 1.17,
    description: "Cop swings while dead",
    notes: "",
  },
  {
    index: 529,
    library: "FINALE2",
    name: "FIN_Cop2_ClimbOut",
    frames: 320,
    duration: 5.33,
    description: "Cop 2 climbs out of the firetrack",
    notes: "",
  },
  {
    index: 530,
    library: "FINALE2",
    name: "FIN_Switch_P",
    frames: 238,
    duration: 3.97,
    description: "Driver switches with passanger",
    notes: "",
  },
  {
    index: 531,
    library: "FINALE2",
    name: "FIN_Switch_S",
    frames: 130,
    duration: 2.17,
    description: "Passanger switches with driver",
    notes: "",
  },
  {
    index: 532,
    library: "FLAME",
    name: "FLAME_fire",
    frames: 48,
    duration: 0.8,
    description: "Flamethrower firing animation",
    notes: "",
  },
  {
    index: 533,
    library: "Flowers",
    name: "Flower_attack",
    frames: 48,
    duration: 0.8,
    description: "Attacking with flowers",
    notes: "",
  },
  {
    index: 534,
    library: "Flowers",
    name: "Flower_attack_M",
    frames: 74,
    duration: 1.23,
    description: "Attacking with flowers",
    notes: "",
  },
  {
    index: 535,
    library: "Flowers",
    name: "Flower_Hit",
    frames: 50,
    duration: 0.83,
    description: "Getting hit with flowers",
    notes: "",
  },
  {
    index: 536,
    library: "FOOD",
    name: "EAT_Burger",
    frames: 300,
    duration: 5,
    description: "Eating a burger",
    notes: "",
  },
  {
    index: 537,
    library: "FOOD",
    name: "EAT_Chicken",
    frames: 300,
    duration: 5,
    description: "Eating chicken",
    notes: "",
  },
  {
    index: 538,
    library: "FOOD",
    name: "EAT_Pizza",
    frames: 300,
    duration: 5,
    description: "Eating pizza",
    notes: "",
  },
  {
    index: 539,
    library: "FOOD",
    name: "EAT_Vomit_P",
    frames: 480,
    duration: 8,
    description: "Vomiting",
    notes: "",
  },
  {
    index: 540,
    library: "FOOD",
    name: "EAT_Vomit_SK",
    frames: 480,
    duration: 8,
    description: "Vomiting",
    notes: "",
  },
  {
    index: 541,
    library: "FOOD",
    name: "FF_Dam_Bkw",
    frames: 40,
    duration: 0.67,
    description: "Getting hit from the back while sitting",
    notes: "",
  },
  {
    index: 542,
    library: "FOOD",
    name: "FF_Dam_Fwd",
    frames: 40,
    duration: 0.67,
    description: "Getting hit from the front while sitting",
    notes: "",
  },
  {
    index: 543,
    library: "FOOD",
    name: "FF_Dam_Left",
    frames: 40,
    duration: 0.67,
    description: "Getting hit from the left while sitting",
    notes: "",
  },
  {
    index: 544,
    library: "FOOD",
    name: "FF_Dam_Right",
    frames: 40,
    duration: 0.67,
    description: "Getting hit from the right while sitting",
    notes: "",
  },
  {
    index: 545,
    library: "FOOD",
    name: "FF_Die_Bkw",
    frames: 40,
    duration: 0.67,
    description: "Dying while sitting down from the back",
    notes: "",
  },
  {
    index: 546,
    library: "FOOD",
    name: "FF_Die_Fwd",
    frames: 40,
    duration: 0.67,
    description: "Dying while sitting down from the front",
    notes: "",
  },
  {
    index: 547,
    library: "FOOD",
    name: "FF_Die_Left",
    frames: 40,
    duration: 0.67,
    description: "Dying while sitting down fron the left",
    notes: "",
  },
  {
    index: 548,
    library: "FOOD",
    name: "FF_Die_Right",
    frames: 40,
    duration: 0.67,
    description: "Dying while sitting down from the right",
    notes: "",
  },
  {
    index: 549,
    library: "FOOD",
    name: "FF_Sit_Eat1",
    frames: 170,
    duration: 2.83,
    description: "Eating food while sitting down",
    notes: "",
  },
  {
    index: 550,
    library: "FOOD",
    name: "FF_Sit_Eat2",
    frames: 160,
    duration: 2.67,
    description: "Eating food while sitting down",
    notes: "",
  },
  {
    index: 551,
    library: "FOOD",
    name: "FF_Sit_Eat3",
    frames: 160,
    duration: 2.67,
    description: "Eating food while sitting down",
    notes: "",
  },
  {
    index: 552,
    library: "FOOD",
    name: "FF_Sit_In",
    frames: 180,
    duration: 3,
    description: "Sitting down at a table",
    notes: "",
  },
  {
    index: 553,
    library: "FOOD",
    name: "FF_Sit_In_L",
    frames: 120,
    duration: 2,
    description: "Taking a seat from the left",
    notes: "",
  },
  {
    index: 554,
    library: "FOOD",
    name: "FF_Sit_In_R",
    frames: 120,
    duration: 2,
    description: "Taking a seat from the right",
    notes: "",
  },
  {
    index: 555,
    library: "FOOD",
    name: "FF_Sit_Look",
    frames: 480,
    duration: 8,
    description: "Looking while sitting down",
    notes: "",
  },
  {
    index: 556,
    library: "FOOD",
    name: "FF_Sit_Loop",
    frames: 160,
    duration: 2.67,
    description: "Looking while sitting down loop",
    notes: "",
  },
  {
    index: 557,
    library: "FOOD",
    name: "FF_Sit_Out_180",
    frames: 170,
    duration: 2.83,
    description: "Standing up while doing a 180",
    notes: "",
  },
  {
    index: 558,
    library: "FOOD",
    name: "FF_Sit_Out_L_180",
    frames: 80,
    duration: 1.33,
    description: "Standing up from the left and doing a 180",
    notes: "",
  },
  {
    index: 559,
    library: "FOOD",
    name: "FF_Sit_Out_R_180",
    frames: 80,
    duration: 1.33,
    description: "Standing up from the right and doing a 180",
    notes: "",
  },
  {
    index: 560,
    library: "FOOD",
    name: "SHP_Thank",
    frames: 70,
    duration: 1.17,
    description: "Shop clerk thanks customer",
    notes: "",
  },
  {
    index: 561,
    library: "FOOD",
    name: "SHP_Tray_In",
    frames: 40,
    duration: 0.67,
    description: "Shop clerk inserts tray in",
    notes: "",
  },
  {
    index: 562,
    library: "FOOD",
    name: "SHP_Tray_Lift",
    frames: 100,
    duration: 1.67,
    description: "Shop clerk lifts a tray up a counter",
    notes: "",
  },
  {
    index: 563,
    library: "FOOD",
    name: "SHP_Tray_Lift_In",
    frames: 30,
    duration: 0.5,
    description: "Shop clerk lifts a tray up a counter",
    notes: "",
  },
  {
    index: 564,
    library: "FOOD",
    name: "SHP_Tray_Lift_Loop",
    frames: 480,
    duration: 8,
    description: "Shop clerk with a tray loop",
    notes: "",
  },
  {
    index: 565,
    library: "FOOD",
    name: "SHP_Tray_Lift_Out",
    frames: 30,
    duration: 0.5,
    description: "Shop clerk lifts down a tray",
    notes: "",
  },
  {
    index: 566,
    library: "FOOD",
    name: "SHP_Tray_Out",
    frames: 40,
    duration: 0.67,
    description: "Shop clerk pulls a tray out",
    notes: "",
  },
  {
    index: 567,
    library: "FOOD",
    name: "SHP_Tray_Pose",
    frames: 40,
    duration: 0.67,
    description: "Shop clerk idles with the tray",
    notes: "",
  },
  {
    index: 568,
    library: "FOOD",
    name: "SHP_Tray_Return",
    frames: 80,
    duration: 1.33,
    description: "Shop clerk returns tray",
    notes: "",
  },
  {
    index: 569,
    library: "Freeweights",
    name: "gym_barbell",
    frames: 142,
    duration: 2.37,
    description: "Sitting down while lifting a dumbell",
    notes: "",
  },
  {
    index: 570,
    library: "Freeweights",
    name: "gym_free_A",
    frames: 116,
    duration: 1.93,
    description: "Standing while lifting up dumbells",
    notes: "",
  },
  {
    index: 571,
    library: "Freeweights",
    name: "gym_free_B",
    frames: 140,
    duration: 2.33,
    description: "Standing while lifting up dumbells",
    notes: "",
  },
  {
    index: 572,
    library: "Freeweights",
    name: "gym_free_celebrate",
    frames: 200,
    duration: 3.33,
    description: "Flexing muscles animation",
    notes: "",
  },
  {
    index: 573,
    library: "Freeweights",
    name: "gym_free_down",
    frames: 34,
    duration: 0.57,
    description: "Standing while lifting down dumbells",
    notes: "",
  },
  {
    index: 574,
    library: "Freeweights",
    name: "gym_free_loop",
    frames: 40,
    duration: 0.67,
    description: "Holding dumbells",
    notes: "",
  },
  {
    index: 575,
    library: "Freeweights",
    name: "gym_free_pickup",
    frames: 190,
    duration: 3.17,
    description: "Wiping hands then picking up dumbells",
    notes: "",
  },
  {
    index: 576,
    library: "Freeweights",
    name: "gym_free_putdown",
    frames: 190,
    duration: 3.17,
    description: "Putting down dumbells",
    notes: "",
  },
  {
    index: 577,
    library: "Freeweights",
    name: "gym_free_up_smooth",
    frames: 60,
    duration: 1,
    description: "Smooth dumbell lift animation",
    notes: "",
  },
  {
    index: 578,
    library: "GANGS",
    name: "DEALER_DEAL",
    frames: 70,
    duration: 1.17,
    description: "Drug dealer dealing drugs animation",
    notes: "",
  },
  {
    index: 579,
    library: "GANGS",
    name: "DEALER_IDLE",
    frames: 120,
    duration: 2,
    description: "Drug dealer idle",
    notes: "",
  },
  {
    index: 580,
    library: "GANGS",
    name: "drnkbr_prtl",
    frames: 160,
    duration: 2.67,
    description: "Gang drink bottle",
    notes: "",
  },
  {
    index: 581,
    library: "GANGS",
    name: "drnkbr_prtl_F",
    frames: 160,
    duration: 2.67,
    description: "Gang drink bottle",
    notes: "",
  },
  {
    index: 582,
    library: "GANGS",
    name: "DRUGS_BUY",
    frames: 70,
    duration: 1.17,
    description: "Buying drugs from a dealer",
    notes: "",
  },
  {
    index: 583,
    library: "GANGS",
    name: "hndshkaa",
    frames: 240,
    duration: 4,
    description: "Gang handshake",
    notes: "",
  },
  {
    index: 584,
    library: "GANGS",
    name: "hndshkba",
    frames: 140,
    duration: 2.33,
    description: "Gang handshake",
    notes: "",
  },
  {
    index: 585,
    library: "GANGS",
    name: "hndshkca",
    frames: 200,
    duration: 3.33,
    description: "Gang handshake",
    notes: "",
  },
  {
    index: 586,
    library: "GANGS",
    name: "hndshkcb",
    frames: 200,
    duration: 3.33,
    description: "Gang handshake",
    notes: "",
  },
  {
    index: 587,
    library: "GANGS",
    name: "hndshkda",
    frames: 120,
    duration: 2,
    description: "Gang handshake",
    notes: "",
  },
  {
    index: 588,
    library: "GANGS",
    name: "hndshkea",
    frames: 60,
    duration: 1,
    description: "Gang handshake",
    notes: "",
  },
  {
    index: 589,
    library: "GANGS",
    name: "hndshkfa",
    frames: 250,
    duration: 4.17,
    description: "Gang handshake",
    notes: "",
  },
  {
    index: 590,
    library: "GANGS",
    name: "hndshkfa_swt",
    frames: 250,
    duration: 4.17,
    description: "Gang handshake",
    notes: "",
  },
  {
    index: 591,
    library: "GANGS",
    name: "Invite_No",
    frames: 200,
    duration: 3.33,
    description: "Gang refusing recruitment",
    notes: "",
  },
  {
    index: 592,
    library: "GANGS",
    name: "Invite_Yes",
    frames: 260,
    duration: 4.33,
    description: "Gang accepting recruitment",
    notes: "",
  },
  {
    index: 593,
    library: "GANGS",
    name: "leanIDLE",
    frames: 60,
    duration: 1,
    description: "Leaning idle",
    notes: "",
  },
  {
    index: 594,
    library: "GANGS",
    name: "leanIN",
    frames: 60,
    duration: 1,
    description: "Leaning",
    notes: "",
  },
  {
    index: 595,
    library: "GANGS",
    name: "leanOUT",
    frames: 60,
    duration: 1,
    description: "Leaning end animation",
    notes: "",
  },
  {
    index: 596,
    library: "GANGS",
    name: "prtial_gngtlkA",
    frames: 240,
    duration: 4,
    description: "Gang talk",
    notes: "",
  },
  {
    index: 597,
    library: "GANGS",
    name: "prtial_gngtlkB",
    frames: 370,
    duration: 6.17,
    description: "Gang talk",
    notes: "",
  },
  {
    index: 598,
    library: "GANGS",
    name: "prtial_gngtlkC",
    frames: 440,
    duration: 7.33,
    description: "Gang talk",
    notes: "",
  },
  {
    index: 599,
    library: "GANGS",
    name: "prtial_gngtlkD",
    frames: 180,
    duration: 3,
    description: "Gang talk",
    notes: "",
  },
  {
    index: 600,
    library: "GANGS",
    name: "prtial_gngtlkE",
    frames: 170,
    duration: 2.83,
    description: "Gang talk",
    notes: "",
  },
  {
    index: 601,
    library: "GANGS",
    name: "prtial_gngtlkF",
    frames: 310,
    duration: 5.17,
    description: "Gang talk",
    notes: "",
  },
  {
    index: 602,
    library: "GANGS",
    name: "prtial_gngtlkG",
    frames: 420,
    duration: 7,
    description: "Gang talk",
    notes: "",
  },
  {
    index: 603,
    library: "GANGS",
    name: "prtial_gngtlkH",
    frames: 360,
    duration: 6,
    description: "Gang talk",
    notes: "",
  },
  {
    index: 604,
    library: "GANGS",
    name: "prtial_hndshk_01",
    frames: 100,
    duration: 1.67,
    description: "Gang handshake",
    notes: "",
  },
  {
    index: 605,
    library: "GANGS",
    name: "prtial_hndshk_biz_01",
    frames: 140,
    duration: 2.33,
    description: "Gang handshake",
    notes: "",
  },
  {
    index: 606,
    library: "GANGS",
    name: "shake_cara",
    frames: 100,
    duration: 1.67,
    description: "Shoving a car",
    notes: "",
  },
  {
    index: 607,
    library: "GANGS",
    name: "shake_carK",
    frames: 76,
    duration: 1.27,
    description: "Kicking a car",
    notes: "",
  },
  {
    index: 608,
    library: "GANGS",
    name: "shake_carSH",
    frames: 90,
    duration: 1.5,
    description: "Full body slam against a car",
    notes: "",
  },
  {
    index: 609,
    library: "GANGS",
    name: "smkcig_prtl",
    frames: 450,
    duration: 7.5,
    description: "Smoking animation",
    notes: "",
  },
  {
    index: 610,
    library: "GANGS",
    name: "smkcig_prtl_F",
    frames: 450,
    duration: 7.5,
    description: "Smoking animation",
    notes: "",
  },
  {
    index: 1762,
    library: "GFUNK",
    name: "Dance_B1",
    frames: 76,
    duration: 1.27,
    description: 'Bad "G Thang" dance',
    notes: "",
  },
  {
    index: 1763,
    library: "GFUNK",
    name: "Dance_B2",
    frames: 76,
    duration: 1.27,
    description: 'Bad "G Thang" dance',
    notes: "",
  },
  {
    index: 1764,
    library: "GFUNK",
    name: "Dance_B3",
    frames: 76,
    duration: 1.27,
    description: 'Bad "G Thang" dance',
    notes: "",
  },
  {
    index: 1765,
    library: "GFUNK",
    name: "Dance_B4",
    frames: 76,
    duration: 1.27,
    description: 'Bad "G Thang" dance',
    notes: "",
  },
  {
    index: 1766,
    library: "GFUNK",
    name: "Dance_B5",
    frames: 76,
    duration: 1.27,
    description: 'Bad "G Thang" dance',
    notes: "",
  },
  {
    index: 1767,
    library: "GFUNK",
    name: "Dance_B6",
    frames: 76,
    duration: 1.27,
    description: 'Bad "G Thang" dance',
    notes: "",
  },
  {
    index: 1768,
    library: "GFUNK",
    name: "Dance_B7",
    frames: 76,
    duration: 1.27,
    description: 'Bad "G Thang" dance',
    notes: "",
  },
  {
    index: 1769,
    library: "GFUNK",
    name: "Dance_B8",
    frames: 76,
    duration: 1.27,
    description: 'Bad "G Thang" dance',
    notes: "",
  },
  {
    index: 1770,
    library: "GFUNK",
    name: "Dance_B9",
    frames: 76,
    duration: 1.27,
    description: 'Bad "G Thang" dance',
    notes: "",
  },
  {
    index: 1771,
    library: "GFUNK",
    name: "Dance_B10",
    frames: 76,
    duration: 1.27,
    description: 'Bad "G Thang" dance',
    notes: "",
  },
  {
    index: 1772,
    library: "GFUNK",
    name: "Dance_B11",
    frames: 76,
    duration: 1.27,
    description: 'Bad "G Thang" dance',
    notes: "",
  },
  {
    index: 1773,
    library: "GFUNK",
    name: "Dance_B12",
    frames: 76,
    duration: 1.27,
    description: 'Bad "G Thang" dance',
    notes: "",
  },
  {
    index: 1774,
    library: "GFUNK",
    name: "Dance_B13",
    frames: 76,
    duration: 1.27,
    description: 'Bad "G Thang" dance',
    notes: "",
  },
  {
    index: 1775,
    library: "GFUNK",
    name: "Dance_B14",
    frames: 76,
    duration: 1.27,
    description: 'Bad "G Thang" dance',
    notes: "",
  },
  {
    index: 1776,
    library: "GFUNK",
    name: "Dance_B15",
    frames: 76,
    duration: 1.27,
    description: 'Bad "G Thang" dance',
    notes: "",
  },
  {
    index: 1777,
    library: "GFUNK",
    name: "Dance_B16",
    frames: 76,
    duration: 1.27,
    description: 'Bad "G Thang" dance',
    notes: "",
  },
  {
    index: 1746,
    library: "GFUNK",
    name: "Dance_G1",
    frames: 76,
    duration: 1.27,
    description: 'Good "G Thang" dance',
    notes: "",
  },
  {
    index: 1747,
    library: "GFUNK",
    name: "Dance_G2",
    frames: 76,
    duration: 1.27,
    description: 'Good "G Thang" dance',
    notes: "",
  },
  {
    index: 1748,
    library: "GFUNK",
    name: "Dance_G3",
    frames: 76,
    duration: 1.27,
    description: 'Good "G Thang" dance',
    notes: "",
  },
  {
    index: 1749,
    library: "GFUNK",
    name: "Dance_G4",
    frames: 76,
    duration: 1.27,
    description: 'Good "G Thang" dance',
    notes: "",
  },
  {
    index: 1750,
    library: "GFUNK",
    name: "Dance_G5",
    frames: 76,
    duration: 1.27,
    description: 'Good "G Thang" dance',
    notes: "",
  },
  {
    index: 1751,
    library: "GFUNK",
    name: "Dance_G6",
    frames: 76,
    duration: 1.27,
    description: 'Good "G Thang" dance',
    notes: "",
  },
  {
    index: 1752,
    library: "GFUNK",
    name: "Dance_G7",
    frames: 76,
    duration: 1.27,
    description: 'Good "G Thang" dance',
    notes: "",
  },
  {
    index: 1753,
    library: "GFUNK",
    name: "Dance_G8",
    frames: 76,
    duration: 1.27,
    description: 'Good "G Thang" dance',
    notes: "",
  },
  {
    index: 1754,
    library: "GFUNK",
    name: "Dance_G9",
    frames: 76,
    duration: 1.27,
    description: 'Good "G Thang" dance',
    notes: "",
  },
  {
    index: 1755,
    library: "GFUNK",
    name: "Dance_G10",
    frames: 76,
    duration: 1.27,
    description: 'Good "G Thang" dance',
    notes: "",
  },
  {
    index: 1756,
    library: "GFUNK",
    name: "Dance_G11",
    frames: 76,
    duration: 1.27,
    description: 'Good "G Thang" dance',
    notes: "",
  },
  {
    index: 1757,
    library: "GFUNK",
    name: "Dance_G12",
    frames: 76,
    duration: 1.27,
    description: 'Good "G Thang" dance',
    notes: "",
  },
  {
    index: 1758,
    library: "GFUNK",
    name: "Dance_G13",
    frames: 76,
    duration: 1.27,
    description: 'Good "G Thang" dance',
    notes: "",
  },
  {
    index: 1759,
    library: "GFUNK",
    name: "Dance_G14",
    frames: 76,
    duration: 1.27,
    description: 'Good "G Thang" dance',
    notes: "",
  },
  {
    index: 1760,
    library: "GFUNK",
    name: "Dance_G15",
    frames: 76,
    duration: 1.27,
    description: 'Good "G Thang" dance',
    notes: "",
  },
  {
    index: 1761,
    library: "GFUNK",
    name: "Dance_G16",
    frames: 76,
    duration: 1.27,
    description: 'Good "G Thang" dance',
    notes: "",
  },
  {
    index: 1778,
    library: "GFUNK",
    name: "dance_loop",
    frames: 70,
    duration: 1.17,
    description: "Dancing loop",
    notes: "",
  },
  {
    index: 611,
    library: "GHANDS",
    name: "gsign1",
    frames: 286,
    duration: 4.77,
    description: "Gang sign",
    notes: "",
  },
  {
    index: 612,
    library: "GHANDS",
    name: "gsign1LH",
    frames: 164,
    duration: 2.73,
    description: "High gang sign",
    notes: "",
  },
  {
    index: 613,
    library: "GHANDS",
    name: "gsign2",
    frames: 128,
    duration: 2.13,
    description: "Gang sign",
    notes: "",
  },
  {
    index: 614,
    library: "GHANDS",
    name: "gsign2LH",
    frames: 140,
    duration: 2.33,
    description: "High gang sign",
    notes: "",
  },
  {
    index: 615,
    library: "GHANDS",
    name: "gsign3",
    frames: 280,
    duration: 4.67,
    description: "Gang sign",
    notes: "",
  },
  {
    index: 616,
    library: "GHANDS",
    name: "gsign3LH",
    frames: 120,
    duration: 2,
    description: "High gang sign",
    notes: "",
  },
  {
    index: 617,
    library: "GHANDS",
    name: "gsign4",
    frames: 250,
    duration: 4.17,
    description: "Gang sign",
    notes: "",
  },
  {
    index: 618,
    library: "GHANDS",
    name: "gsign4LH",
    frames: 280,
    duration: 4.67,
    description: "High gang sign",
    notes: "",
  },
  {
    index: 619,
    library: "GHANDS",
    name: "gsign5",
    frames: 372,
    duration: 6.2,
    description: "Gang sign",
    notes: "",
  },
  {
    index: 620,
    library: "GHANDS",
    name: "gsign5LH",
    frames: 120,
    duration: 2,
    description: "High gang sign",
    notes: "",
  },
  {
    index: 621,
    library: "GHANDS",
    name: "LHGsign1",
    frames: 120,
    duration: 2,
    description: "Gang sign",
    notes: "",
  },
  {
    index: 622,
    library: "GHANDS",
    name: "LHGsign2",
    frames: 120,
    duration: 2,
    description: "Gang sign",
    notes: "",
  },
  {
    index: 623,
    library: "GHANDS",
    name: "LHGsign3",
    frames: 120,
    duration: 2,
    description: "Gang sign",
    notes: "",
  },
  {
    index: 624,
    library: "GHANDS",
    name: "LHGsign4",
    frames: 120,
    duration: 2,
    description: "Gang sign",
    notes: "",
  },
  {
    index: 625,
    library: "GHANDS",
    name: "LHGsign5",
    frames: 120,
    duration: 2,
    description: "Gang sign",
    notes: "",
  },
  {
    index: 626,
    library: "GHANDS",
    name: "RHGsign1",
    frames: 120,
    duration: 2,
    description: "Gang sign",
    notes: "",
  },
  {
    index: 627,
    library: "GHANDS",
    name: "RHGsign2",
    frames: 120,
    duration: 2,
    description: "Gang sign",
    notes: "",
  },
  {
    index: 628,
    library: "GHANDS",
    name: "RHGsign3",
    frames: 120,
    duration: 2,
    description: "Gang sign",
    notes: "",
  },
  {
    index: 629,
    library: "GHANDS",
    name: "RHGsign4",
    frames: 120,
    duration: 2,
    description: "Gang sign",
    notes: "",
  },
  {
    index: 630,
    library: "GHANDS",
    name: "RHGsign5",
    frames: 120,
    duration: 2,
    description: "Gang sign",
    notes: "",
  },
  {
    index: 631,
    library: "GHETTO_DB",
    name: "GDB_Car2_PLY",
    frames: 570,
    duration: 9.5,
    description: "CJ's animation inside the car",
    notes: "",
  },
  {
    index: 632,
    library: "GHETTO_DB",
    name: "GDB_Car2_SMO",
    frames: 570,
    duration: 9.5,
    description: "Big Smoke's animation inside the car",
    notes: "",
  },
  {
    index: 633,
    library: "GHETTO_DB",
    name: "GDB_Car2_SWE",
    frames: 570,
    duration: 9.5,
    description: "Sweet's animation inside the car",
    notes: "",
  },
  {
    index: 634,
    library: "GHETTO_DB",
    name: "GDB_Car_PLY",
    frames: 800,
    duration: 13.33,
    description: "CJ's animation inside the car",
    notes: "",
  },
  {
    index: 635,
    library: "GHETTO_DB",
    name: "GDB_Car_RYD",
    frames: 800,
    duration: 13.33,
    description: "Ryder's animation inside the car",
    notes: "",
  },
  {
    index: 636,
    library: "GHETTO_DB",
    name: "GDB_Car_SMO",
    frames: 800,
    duration: 13.33,
    description: "Big Smoke's animation inside the car",
    notes: "",
  },
  {
    index: 637,
    library: "GHETTO_DB",
    name: "GDB_Car_SWE",
    frames: 800,
    duration: 13.33,
    description: "Sweet's animation inside the car",
    notes: "",
  },
  {
    index: 638,
    library: "goggles",
    name: "goggles_put_on",
    frames: 48,
    duration: 0.8,
    description: "Putting on/off NVG goggles",
    notes: "",
  },
  {
    index: 639,
    library: "GRAFFITI",
    name: "graffiti_Chkout",
    frames: 280,
    duration: 4.67,
    description: "Putting away a graffiti can",
    notes: "",
  },
  {
    index: 640,
    library: "GRAFFITI",
    name: "spraycan_fire",
    frames: 140,
    duration: 2.33,
    description: "Spraying with graffiti",
    notes: "",
  },
  {
    index: 641,
    library: "GRAVEYARD",
    name: "mrnF_loop",
    frames: 280,
    duration: 4.67,
    description: "Female mourner loop",
    notes: "",
  },
  {
    index: 642,
    library: "GRAVEYARD",
    name: "mrnM_loop",
    frames: 160,
    duration: 2.67,
    description: "Male mourner loop",
    notes: "",
  },
  {
    index: 643,
    library: "GRAVEYARD",
    name: "prst_loopa",
    frames: 240,
    duration: 4,
    description: "Graveyard priest loop",
    notes: "",
  },
  {
    index: 644,
    library: "GRENADE",
    name: "WEAPON_start_throw",
    frames: 12,
    duration: 0.2,
    description: "Start throw animation",
    notes: "",
  },
  {
    index: 645,
    library: "GRENADE",
    name: "WEAPON_throw",
    frames: 52,
    duration: 0.87,
    description: "Grenade/Molotov high throw",
    notes: "",
  },
  {
    index: 646,
    library: "GRENADE",
    name: "WEAPON_throwu",
    frames: 40,
    duration: 0.67,
    description: "Grenade/Moltotov toss",
    notes: "",
  },
  {
    index: 647,
    library: "GYMNASIUM",
    name: "GYMshadowbox",
    frames: 306,
    duration: 5.1,
    description: "Boxing animation",
    notes: "",
  },
  {
    index: 648,
    library: "GYMNASIUM",
    name: "gym_bike_celebrate",
    frames: 116,
    duration: 1.93,
    description: "Celebrating after finishing bike workout",
    notes: "",
  },
  {
    index: 649,
    library: "GYMNASIUM",
    name: "gym_bike_fast",
    frames: 24,
    duration: 0.4,
    description: "Peddling fast on a gym bike",
    notes: "",
  },
  {
    index: 650,
    library: "GYMNASIUM",
    name: "gym_bike_faster",
    frames: 24,
    duration: 0.4,
    description: "Peddling faster on a gym bike",
    notes: "",
  },
  {
    index: 651,
    library: "GYMNASIUM",
    name: "gym_bike_getoff",
    frames: 100,
    duration: 1.67,
    description: "Getting off a gym bike",
    notes: "",
  },
  {
    index: 652,
    library: "GYMNASIUM",
    name: "gym_bike_geton",
    frames: 100,
    duration: 1.67,
    description: "Getting on a gym bike",
    notes: "",
  },
  {
    index: 653,
    library: "GYMNASIUM",
    name: "gym_bike_pedal",
    frames: 24,
    duration: 0.4,
    description: "Peddling on a gym bike",
    notes: "",
  },
  {
    index: 654,
    library: "GYMNASIUM",
    name: "gym_bike_slow",
    frames: 26,
    duration: 0.43,
    description: "Peddling on a gym bike slowly",
    notes: "",
  },
  {
    index: 655,
    library: "GYMNASIUM",
    name: "gym_bike_still",
    frames: 100,
    duration: 1.67,
    description: "Staying still on a gym bike",
    notes: "",
  },
  {
    index: 656,
    library: "GYMNASIUM",
    name: "gym_jog_falloff",
    frames: 130,
    duration: 2.17,
    description: "Falling off a treadmill",
    notes: "",
  },
  {
    index: 657,
    library: "GYMNASIUM",
    name: "gym_shadowbox",
    frames: 306,
    duration: 5.1,
    description: "Boxing animation",
    notes: "",
  },
  {
    index: 658,
    library: "GYMNASIUM",
    name: "gym_tread_celebrate",
    frames: 150,
    duration: 2.5,
    description: "Celebrating after finishing treadmill workout",
    notes: "",
  },
  {
    index: 659,
    library: "GYMNASIUM",
    name: "gym_tread_falloff",
    frames: 120,
    duration: 2,
    description: "Falling off a treadmill",
    notes: "",
  },
  {
    index: 660,
    library: "GYMNASIUM",
    name: "gym_tread_getoff",
    frames: 200,
    duration: 3.33,
    description: "Getting off a treadmill",
    notes: "",
  },
  {
    index: 661,
    library: "GYMNASIUM",
    name: "gym_tread_geton",
    frames: 150,
    duration: 2.5,
    description: "Getting on a treadmill",
    notes: "",
  },
  {
    index: 662,
    library: "GYMNASIUM",
    name: "gym_tread_jog",
    frames: 46,
    duration: 0.77,
    description: "Jogging on a treadmill",
    notes: "",
  },
  {
    index: 663,
    library: "GYMNASIUM",
    name: "gym_tread_sprint",
    frames: 40,
    duration: 0.67,
    description: "Sprinting on a treadmill",
    notes: "",
  },
  {
    index: 664,
    library: "GYMNASIUM",
    name: "gym_tread_tired",
    frames: 80,
    duration: 1.33,
    description: "Tired while on a treadmill",
    notes: "",
  },
  {
    index: 665,
    library: "GYMNASIUM",
    name: "gym_tread_walk",
    frames: 64,
    duration: 1.07,
    description: "Walking on a treadmill",
    notes: "",
  },
  {
    index: 666,
    library: "GYMNASIUM",
    name: "gym_walk_falloff",
    frames: 200,
    duration: 3.33,
    description: "Falling off a treadmill",
    notes: "",
  },
  {
    index: 667,
    library: "GYMNASIUM",
    name: "Pedals_fast",
    frames: 24,
    duration: 0.4,
    description: "Peddling fast on a gym bike",
    notes: "",
  },
  {
    index: 668,
    library: "GYMNASIUM",
    name: "Pedals_med",
    frames: 24,
    duration: 0.4,
    description: "Peddling in medium speed on a gym bike",
    notes: "",
  },
  {
    index: 669,
    library: "GYMNASIUM",
    name: "Pedals_slow",
    frames: 26,
    duration: 0.43,
    description: "Peddling slow on a gym bike",
    notes: "",
  },
  {
    index: 670,
    library: "GYMNASIUM",
    name: "Pedals_still",
    frames: 26,
    duration: 0.43,
    description: "Stay still on a gym bike",
    notes: "",
  },
  {
    index: 671,
    library: "HAIRCUTS",
    name: "BRB_Beard_01",
    frames: 270,
    duration: 4.5,
    description: "Barber beard animation",
    notes: "",
  },
  {
    index: 672,
    library: "HAIRCUTS",
    name: "BRB_Buy",
    frames: 250,
    duration: 4.17,
    description: "Buying haircut animation",
    notes: "",
  },
  {
    index: 673,
    library: "HAIRCUTS",
    name: "BRB_Cut",
    frames: 102,
    duration: 1.7,
    description: "Barber cutting hair animation",
    notes: "",
  },
  {
    index: 674,
    library: "HAIRCUTS",
    name: "BRB_Cut_In",
    frames: 50,
    duration: 0.83,
    description: "Start of barber cutting hair animation",
    notes: "",
  },
  {
    index: 675,
    library: "HAIRCUTS",
    name: "BRB_Cut_Out",
    frames: 80,
    duration: 1.33,
    description: "Barber showing off hair animation",
    notes: "",
  },
  {
    index: 676,
    library: "HAIRCUTS",
    name: "BRB_Hair_01",
    frames: 230,
    duration: 3.83,
    description: "Admiring haircut",
    notes: "",
  },
  {
    index: 677,
    library: "HAIRCUTS",
    name: "BRB_Hair_02",
    frames: 270,
    duration: 4.5,
    description: "Admiring haircut",
    notes: "",
  },
  {
    index: 678,
    library: "HAIRCUTS",
    name: "BRB_In",
    frames: 80,
    duration: 1.33,
    description: "Barber start animation",
    notes: "",
  },
  {
    index: 679,
    library: "HAIRCUTS",
    name: "BRB_Loop",
    frames: 160,
    duration: 2.67,
    description: "Barber loop animation",
    notes: "",
  },
  {
    index: 680,
    library: "HAIRCUTS",
    name: "BRB_Out",
    frames: 40,
    duration: 0.67,
    description: "Barber end animation",
    notes: "",
  },
  {
    index: 681,
    library: "HAIRCUTS",
    name: "BRB_Sit_In",
    frames: 124,
    duration: 2.07,
    description: "Sitting on barber's chair",
    notes: "",
  },
  {
    index: 682,
    library: "HAIRCUTS",
    name: "BRB_Sit_Loop",
    frames: 420,
    duration: 7,
    description: "Sitting on barber's chair loop",
    notes: "",
  },
  {
    index: 683,
    library: "HAIRCUTS",
    name: "BRB_Sit_Out",
    frames: 180,
    duration: 3,
    description: "Getting off the barber's chair",
    notes: "",
  },
  {
    index: 684,
    library: "HEIST9",
    name: "CAS_G2_GasKO",
    frames: 200,
    duration: 3.33,
    description: "Choking on gas animation",
    notes: "",
  },
  {
    index: 685,
    library: "HEIST9",
    name: "swt_wllpk_L",
    frames: 160,
    duration: 2.67,
    description: "Taking cover behind a left wall",
    notes: "",
  },
  {
    index: 686,
    library: "HEIST9",
    name: "swt_wllpk_L_back",
    frames: 30,
    duration: 0.5,
    description: "Taking cover behind a left wall",
    notes: "",
  },
  {
    index: 687,
    library: "HEIST9",
    name: "swt_wllpk_R",
    frames: 220,
    duration: 3.67,
    description: "Taking cover behind a right wall",
    notes: "",
  },
  {
    index: 688,
    library: "HEIST9",
    name: "swt_wllpk_R_back",
    frames: 26,
    duration: 0.43,
    description: "Taking cover behind a right wall",
    notes: "",
  },
  {
    index: 689,
    library: "HEIST9",
    name: "swt_wllshoot_in_L",
    frames: 60,
    duration: 1,
    description: "Out of left cover with a gun",
    notes: "",
  },
  {
    index: 690,
    library: "HEIST9",
    name: "swt_wllshoot_in_R",
    frames: 78,
    duration: 1.3,
    description: "Out of right cover with a gun",
    notes: "",
  },
  {
    index: 691,
    library: "HEIST9",
    name: "swt_wllshoot_out_L",
    frames: 120,
    duration: 2,
    description: "Going back to cover on the left",
    notes: "",
  },
  {
    index: 692,
    library: "HEIST9",
    name: "swt_wllshoot_out_R",
    frames: 86,
    duration: 1.43,
    description: "Going back to cover on the right",
    notes: "",
  },
  {
    index: 693,
    library: "HEIST9",
    name: "Use_SwipeCard",
    frames: 70,
    duration: 1.17,
    description: "Swiping access card",
    notes: "",
  },
  {
    index: 694,
    library: "INT_HOUSE",
    name: "BED_In_L",
    frames: 200,
    duration: 3.33,
    description: "Getting into bed on the left",
    notes: "",
  },
  {
    index: 695,
    library: "INT_HOUSE",
    name: "BED_In_R",
    frames: 200,
    duration: 3.33,
    description: "Getting into bed on the right",
    notes: "",
  },
  {
    index: 696,
    library: "INT_HOUSE",
    name: "BED_Loop_L",
    frames: 200,
    duration: 3.33,
    description: "Sleeping on the left side of the bed loop",
    notes: "",
  },
  {
    index: 697,
    library: "INT_HOUSE",
    name: "BED_Loop_R",
    frames: 200,
    duration: 3.33,
    description: "Sleeping on the right side of the bed loop",
    notes: "",
  },
  {
    index: 698,
    library: "INT_HOUSE",
    name: "BED_Out_L",
    frames: 200,
    duration: 3.33,
    description: "Getting out of bed on the left",
    notes: "",
  },
  {
    index: 699,
    library: "INT_HOUSE",
    name: "BED_Out_R",
    frames: 200,
    duration: 3.33,
    description: "Getting out of bed on the right",
    notes: "",
  },
  {
    index: 700,
    library: "INT_HOUSE",
    name: "LOU_In",
    frames: 110,
    duration: 1.83,
    description: "Sitting down on a sofa",
    notes: "",
  },
  {
    index: 701,
    library: "INT_HOUSE",
    name: "LOU_Loop",
    frames: 200,
    duration: 3.33,
    description: "Sitting loop",
    notes: "",
  },
  {
    index: 702,
    library: "INT_HOUSE",
    name: "LOU_Out",
    frames: 120,
    duration: 2,
    description: "Getting up from a sofa",
    notes: "",
  },
  {
    index: 703,
    library: "INT_HOUSE",
    name: "wash_up",
    frames: 180,
    duration: 3,
    description: "Washing hands at the sink",
    notes: "",
  },
  {
    index: 704,
    library: "INT_OFFICE",
    name: "FF_Dam_Fwd",
    frames: 40,
    duration: 0.67,
    description: "Getting hit from the front while sitting down",
    notes: "",
  },
  {
    index: 705,
    library: "INT_OFFICE",
    name: "OFF_Sit_2Idle_180",
    frames: 170,
    duration: 2.83,
    description: "Getting up and doing a 180",
    notes: "",
  },
  {
    index: 706,
    library: "INT_OFFICE",
    name: "OFF_Sit_Bored_Loop",
    frames: 170,
    duration: 2.83,
    description: "Sitting while bored on a chair",
    notes: "",
  },
  {
    index: 707,
    library: "INT_OFFICE",
    name: "OFF_Sit_Crash",
    frames: 200,
    duration: 3.33,
    description: "Slamming keyboard while sitting",
    notes: "",
  },
  {
    index: 708,
    library: "INT_OFFICE",
    name: "OFF_Sit_Drink",
    frames: 250,
    duration: 4.17,
    description: "Drinking while sitting down",
    notes: "",
  },
  {
    index: 709,
    library: "INT_OFFICE",
    name: "OFF_Sit_Idle_Loop",
    frames: 124,
    duration: 2.07,
    description: "Sitting down loop",
    notes: "",
  },
  {
    index: 710,
    library: "INT_OFFICE",
    name: "OFF_Sit_In",
    frames: 166,
    duration: 2.77,
    description: "Taking a sit",
    notes: "",
  },
  {
    index: 711,
    library: "INT_OFFICE",
    name: "OFF_Sit_Read",
    frames: 200,
    duration: 3.33,
    description: "Reading while sitting",
    notes: "",
  },
  {
    index: 712,
    library: "INT_OFFICE",
    name: "OFF_Sit_Type_Loop",
    frames: 200,
    duration: 3.33,
    description: "Typing on a keyboard while sitting loop",
    notes: "",
  },
  {
    index: 713,
    library: "INT_OFFICE",
    name: "OFF_Sit_Watch",
    frames: 120,
    duration: 2,
    description: "Checking your watch while sitting",
    notes: "",
  },
  {
    index: 714,
    library: "INT_SHOP",
    name: "shop_cashier",
    frames: 400,
    duration: 6.67,
    description: "Opening up the register",
    notes: "",
  },
  {
    index: 715,
    library: "INT_SHOP",
    name: "shop_in",
    frames: 60,
    duration: 1,
    description: "Start of opening up register animation",
    notes: "",
  },
  {
    index: 716,
    library: "INT_SHOP",
    name: "shop_lookA",
    frames: 120,
    duration: 2,
    description: "Looking at an item in register",
    notes: "",
  },
  {
    index: 717,
    library: "INT_SHOP",
    name: "shop_lookB",
    frames: 180,
    duration: 3,
    description: "Looking at an item in register",
    notes: "",
  },
  {
    index: 718,
    library: "INT_SHOP",
    name: "shop_loop",
    frames: 120,
    duration: 2,
    description: "Handling the register",
    notes: "",
  },
  {
    index: 719,
    library: "INT_SHOP",
    name: "shop_out",
    frames: 80,
    duration: 1.33,
    description: "End animation for register handling",
    notes: "",
  },
  {
    index: 720,
    library: "INT_SHOP",
    name: "shop_pay",
    frames: 400,
    duration: 6.67,
    description: "Taking out money and putting on the counter",
    notes: "",
  },
  {
    index: 721,
    library: "INT_SHOP",
    name: "shop_shelf",
    frames: 140,
    duration: 2.33,
    description: "Taking out an item from a shelf",
    notes: "",
  },
  {
    index: 722,
    library: "JST_BUISNESS",
    name: "girl_01",
    frames: 200,
    duration: 3.33,
    description: "Girl sitting animation",
    notes: "",
  },
  {
    index: 723,
    library: "JST_BUISNESS",
    name: "girl_02",
    frames: 680,
    duration: 11.33,
    description: "Girl sitting animation",
    notes: "",
  },
  {
    index: 724,
    library: "JST_BUISNESS",
    name: "player_01",
    frames: 1490,
    duration: 24.83,
    description: 'CJ\'s animation from "Just Business"',
    notes: "",
  },
  {
    index: 725,
    library: "JST_BUISNESS",
    name: "smoke_01",
    frames: 1500,
    duration: 25,
    description: 'Big smoke\'s anim from "Just Business"',
    notes: "",
  },
  {
    index: 726,
    library: "KART",
    name: "KART_getin_LHS",
    frames: 50,
    duration: 0.83,
    description: "Getting into a kart from the left",
    notes: "",
  },
  {
    index: 727,
    library: "KART",
    name: "KART_getin_RHS",
    frames: 50,
    duration: 0.83,
    description: "Getting into a kart from the right",
    notes: "",
  },
  {
    index: 728,
    library: "KART",
    name: "KART_getout_LHS",
    frames: 50,
    duration: 0.83,
    description: "Getting out of a kart from the left",
    notes: "",
  },
  {
    index: 729,
    library: "KART",
    name: "KART_getout_RHS",
    frames: 50,
    duration: 0.83,
    description: "Getting out of a kart from the right",
    notes: "",
  },
  {
    index: 730,
    library: "KISSING",
    name: "BD_GF_Wave",
    frames: 304,
    duration: 5.07,
    description: "Girlfriend wave",
    notes: "",
  },
  {
    index: 731,
    library: "KISSING",
    name: "gfwave2",
    frames: 160,
    duration: 2.67,
    description: "Girlfriend wave",
    notes: "",
  },
  {
    index: 732,
    library: "KISSING",
    name: "GF_CarArgue_01",
    frames: 300,
    duration: 5,
    description: "Arguing inside a car",
    notes: "",
  },
  {
    index: 733,
    library: "KISSING",
    name: "GF_CarArgue_02",
    frames: 300,
    duration: 5,
    description: "Arguing inside a car",
    notes: "",
  },
  {
    index: 734,
    library: "KISSING",
    name: "GF_CarSpot",
    frames: 300,
    duration: 5,
    description: "Spotting someone while sitting in a car",
    notes: "",
  },
  {
    index: 735,
    library: "KISSING",
    name: "GF_StreetArgue_01",
    frames: 300,
    duration: 5,
    description: "Arguing in the street",
    notes: "",
  },
  {
    index: 736,
    library: "KISSING",
    name: "GF_StreetArgue_02",
    frames: 300,
    duration: 5,
    description: "Arguing in the street",
    notes: "",
  },
  {
    index: 737,
    library: "KISSING",
    name: "gift_get",
    frames: 320,
    duration: 5.33,
    description: "Receiving a gift",
    notes: "",
  },
  {
    index: 738,
    library: "KISSING",
    name: "gift_give",
    frames: 320,
    duration: 5.33,
    description: "Giving a gift",
    notes: "",
  },
  {
    index: 739,
    library: "KISSING",
    name: "Grlfrd_Kiss_01",
    frames: 250,
    duration: 4.17,
    description: "Girlfriend kissing animation",
    notes: "",
  },
  {
    index: 740,
    library: "KISSING",
    name: "Grlfrd_Kiss_02",
    frames: 346,
    duration: 5.77,
    description: "Girlfriend kissing animation",
    notes: "",
  },
  {
    index: 741,
    library: "KISSING",
    name: "Grlfrd_Kiss_03",
    frames: 420,
    duration: 7,
    description: "Girlfriend kissing animation",
    notes: "",
  },
  {
    index: 742,
    library: "KISSING",
    name: "Playa_Kiss_01",
    frames: 300,
    duration: 5,
    description: "Player kissing animation",
    notes: "",
  },
  {
    index: 743,
    library: "KISSING",
    name: "Playa_Kiss_02",
    frames: 346,
    duration: 5.77,
    description: "Player kissing animation",
    notes: "",
  },
  {
    index: 744,
    library: "KISSING",
    name: "Playa_Kiss_03",
    frames: 420,
    duration: 7,
    description: "Player kissing animation",
    notes: "",
  },
  {
    index: 745,
    library: "KNIFE",
    name: "KILL_Knife_Ped_Damage",
    frames: 134,
    duration: 2.23,
    description: "Getting throat slit from behind",
    notes: "",
  },
  {
    index: 746,
    library: "KNIFE",
    name: "KILL_Knife_Ped_Die",
    frames: 116,
    duration: 1.93,
    description: "Dying from a stealth kill",
    notes: "",
  },
  {
    index: 747,
    library: "KNIFE",
    name: "KILL_Knife_Player",
    frames: 160,
    duration: 2.67,
    description: "Slitting throat from behind",
    notes: "",
  },
  {
    index: 748,
    library: "KNIFE",
    name: "KILL_Partial",
    frames: 2,
    duration: 0.03,
    description: "Killing with a knife from behind",
    notes: "",
  },
  {
    index: 749,
    library: "KNIFE",
    name: "knife_1",
    frames: 60,
    duration: 1,
    description: "Knife swing",
    notes: "",
  },
  {
    index: 750,
    library: "KNIFE",
    name: "knife_2",
    frames: 56,
    duration: 0.93,
    description: "Knife swing",
    notes: "",
  },
  {
    index: 751,
    library: "KNIFE",
    name: "knife_3",
    frames: 52,
    duration: 0.87,
    description: "Knife swing",
    notes: "",
  },
  {
    index: 752,
    library: "KNIFE",
    name: "Knife_4",
    frames: 54,
    duration: 0.9,
    description: "Knife swing",
    notes: "",
  },
  {
    index: 753,
    library: "KNIFE",
    name: "knife_block",
    frames: 28,
    duration: 0.47,
    description: "Knife block",
    notes: "",
  },
  {
    index: 754,
    library: "KNIFE",
    name: "Knife_G",
    frames: 54,
    duration: 0.9,
    description: "Stabbing downed opponent with a knife",
    notes: "",
  },
  {
    index: 755,
    library: "KNIFE",
    name: "knife_hit_1",
    frames: 34,
    duration: 0.57,
    description: "Getting hit by a knife",
    notes: "",
  },
  {
    index: 756,
    library: "KNIFE",
    name: "knife_hit_2",
    frames: 38,
    duration: 0.63,
    description: "Getting hit by a knife",
    notes: "",
  },
  {
    index: 757,
    library: "KNIFE",
    name: "knife_hit_3",
    frames: 96,
    duration: 1.6,
    description: "Getting hit by a knife",
    notes: "",
  },
  {
    index: 758,
    library: "KNIFE",
    name: "knife_IDLE",
    frames: 78,
    duration: 1.3,
    description: "Knife idle",
    notes: "",
  },
  {
    index: 759,
    library: "KNIFE",
    name: "knife_part",
    frames: 32,
    duration: 0.53,
    description: "Knife parting animation",
    notes: "",
  },
  {
    index: 760,
    library: "KNIFE",
    name: "WEAPON_knifeidle",
    frames: 78,
    duration: 1.3,
    description: "Knife idle",
    notes: "",
  },
  {
    index: 761,
    library: "LAPDAN1",
    name: "LAPDAN_D",
    frames: 2264,
    duration: 37.73,
    description: "Stripper lapdance",
    notes: "",
  },
  {
    index: 762,
    library: "LAPDAN1",
    name: "LAPDAN_P",
    frames: 2264,
    duration: 37.73,
    description: "Stripper lapdance",
    notes: "",
  },
  {
    index: 763,
    library: "LAPDAN2",
    name: "LAPDAN_D",
    frames: 2810,
    duration: 46.83,
    description: "Stripper lapdance",
    notes: "",
  },
  {
    index: 764,
    library: "LAPDAN2",
    name: "LAPDAN_P",
    frames: 2810,
    duration: 46.83,
    description: "Stripper lapdance",
    notes: "",
  },
  {
    index: 765,
    library: "LAPDAN3",
    name: "LAPDAN_D",
    frames: 3088,
    duration: 51.47,
    description: "Stripper lapdance",
    notes: "",
  },
  {
    index: 766,
    library: "LAPDAN3",
    name: "LAPDAN_P",
    frames: 3088,
    duration: 51.47,
    description: "Stripper lapdance",
    notes: "",
  },
  {
    index: 767,
    library: "LOWRIDER",
    name: "F_smklean_loop",
    frames: 240,
    duration: 4,
    description: "Smoking while leaning loop",
    notes: "",
  },
  {
    index: 768,
    library: "LOWRIDER",
    name: "lrgirl_bdbnce",
    frames: 160,
    duration: 2.67,
    description: "Bounching while sitting on top of a car seat",
    notes: "",
  },
  {
    index: 769,
    library: "LOWRIDER",
    name: "lrgirl_hair",
    frames: 140,
    duration: 2.33,
    description: "Stroking hair while sitting on top of a car seat",
    notes: "",
  },
  {
    index: 770,
    library: "LOWRIDER",
    name: "lrgirl_hurry",
    frames: 170,
    duration: 2.83,
    description: "Sitting in a car and signalling to hurry up",
    notes: "",
  },
  {
    index: 771,
    library: "LOWRIDER",
    name: "lrgirl_idleloop",
    frames: 130,
    duration: 2.17,
    description: "Sitting in a car loop",
    notes: "",
  },
  {
    index: 772,
    library: "LOWRIDER",
    name: "lrgirl_idle_to_l0",
    frames: 130,
    duration: 2.17,
    description: "Sitting in a lowrider",
    notes: "",
  },
  {
    index: 773,
    library: "LOWRIDER",
    name: "lrgirl_l0_bnce",
    frames: 40,
    duration: 0.67,
    description: "Bounching while sitting in a lowrider",
    notes: "",
  },
  {
    index: 774,
    library: "LOWRIDER",
    name: "lrgirl_l0_loop",
    frames: 120,
    duration: 2,
    description: "Sitting in a lowrider loop",
    notes: "",
  },
  {
    index: 775,
    library: "LOWRIDER",
    name: "lrgirl_l0_to_l1",
    frames: 220,
    duration: 3.67,
    description: "Getting up and sitting on top of the car seat",
    notes: "",
  },
  {
    index: 776,
    library: "LOWRIDER",
    name: "lrgirl_l12_to_l0",
    frames: 120,
    duration: 2,
    description: "Sitting back down on the car's seat",
    notes: "",
  },
  {
    index: 777,
    library: "LOWRIDER",
    name: "lrgirl_l1_bnce",
    frames: 40,
    duration: 0.67,
    description: "Bounching while sitting on top of a car seat",
    notes: "",
  },
  {
    index: 778,
    library: "LOWRIDER",
    name: "lrgirl_l1_loop",
    frames: 120,
    duration: 2,
    description: "Sitting on top of the car's seat loop",
    notes: "",
  },
  {
    index: 779,
    library: "LOWRIDER",
    name: "lrgirl_l1_to_l2",
    frames: 80,
    duration: 1.33,
    description: "Sitting on top of a car's seat while cheering",
    notes: "",
  },
  {
    index: 780,
    library: "LOWRIDER",
    name: "lrgirl_l2_bnce",
    frames: 40,
    duration: 0.67,
    description: "Bounching on top of a car's seat",
    notes: "",
  },
  {
    index: 781,
    library: "LOWRIDER",
    name: "lrgirl_l2_loop",
    frames: 90,
    duration: 1.5,
    description: "Sitting on top of a car's seat loop",
    notes: "",
  },
  {
    index: 782,
    library: "LOWRIDER",
    name: "lrgirl_l2_to_l3",
    frames: 90,
    duration: 1.5,
    description: "Leaning on a lowrider's windshield",
    notes: "",
  },
  {
    index: 783,
    library: "LOWRIDER",
    name: "lrgirl_l345_to_l1",
    frames: 60,
    duration: 1,
    description: "Going back on top of a car's seat",
    notes: "",
  },
  {
    index: 784,
    library: "LOWRIDER",
    name: "lrgirl_l3_bnce",
    frames: 40,
    duration: 0.67,
    description: "Bounching on a lowrider while holding the windshield",
    notes: "",
  },
  {
    index: 785,
    library: "LOWRIDER",
    name: "lrgirl_l3_loop",
    frames: 120,
    duration: 2,
    description: "Holding a lowrider's windshield loop",
    notes: "",
  },
  {
    index: 786,
    library: "LOWRIDER",
    name: "lrgirl_l3_to_l4",
    frames: 40,
    duration: 0.67,
    description: "Holding a lowrider's windshield while cheering",
    notes: "",
  },
  {
    index: 787,
    library: "LOWRIDER",
    name: "lrgirl_l4_bnce",
    frames: 40,
    duration: 0.67,
    description: "Bounching while holding a lowrider's windshield",
    notes: "",
  },
  {
    index: 788,
    library: "LOWRIDER",
    name: "lrgirl_l4_loop",
    frames: 140,
    duration: 2.33,
    description: "Holding a lowrider's windshield loop",
    notes: "",
  },
  {
    index: 789,
    library: "LOWRIDER",
    name: "lrgirl_l4_to_l5",
    frames: 60,
    duration: 1,
    description: "Holding a lowrider's windshield with one hand",
    notes: "",
  },
  {
    index: 790,
    library: "LOWRIDER",
    name: "lrgirl_l5_bnce",
    frames: 50,
    duration: 0.83,
    description:
      "Bounching while holding a lowrider's windshield with one hand",
    notes: "",
  },
  {
    index: 791,
    library: "LOWRIDER",
    name: "lrgirl_l5_loop",
    frames: 100,
    duration: 1.67,
    description: "Holding a lowrider's windshield with one hand loop",
    notes: "",
  },
  {
    index: 792,
    library: "LOWRIDER",
    name: "M_smklean_loop",
    frames: 300,
    duration: 5,
    description: "Smoking animation loop",
    notes: "",
  },
  {
    index: 793,
    library: "LOWRIDER",
    name: "M_smkstnd_loop",
    frames: 320,
    duration: 5.33,
    description: "Smoking animation loop",
    notes: "",
  },
  {
    index: 794,
    library: "LOWRIDER",
    name: "prtial_gngtlkB",
    frames: 88,
    duration: 1.47,
    description: "Lowrider gang talk",
    notes: "",
  },
  {
    index: 795,
    library: "LOWRIDER",
    name: "prtial_gngtlkC",
    frames: 90,
    duration: 1.5,
    description: "Lowrider gang talk",
    notes: "",
  },
  {
    index: 796,
    library: "LOWRIDER",
    name: "prtial_gngtlkD",
    frames: 148,
    duration: 2.47,
    description: "Lowrider gang talk",
    notes: "",
  },
  {
    index: 797,
    library: "LOWRIDER",
    name: "prtial_gngtlkE",
    frames: 180,
    duration: 3,
    description: "Lowrider gang talk",
    notes: "",
  },
  {
    index: 798,
    library: "LOWRIDER",
    name: "prtial_gngtlkF",
    frames: 160,
    duration: 2.67,
    description: "Lowrider gang talk",
    notes: "",
  },
  {
    index: 799,
    library: "LOWRIDER",
    name: "prtial_gngtlkG",
    frames: 160,
    duration: 2.67,
    description: "Lowrider gang talk",
    notes: "",
  },
  {
    index: 800,
    library: "LOWRIDER",
    name: "prtial_gngtlkH",
    frames: 200,
    duration: 3.33,
    description: "Lowrider gang talk",
    notes: "",
  },
  {
    index: 801,
    library: "LOWRIDER",
    name: "RAP_A_Loop",
    frames: 160,
    duration: 2.67,
    description: "Lowrider rapping",
    notes: "",
  },
  {
    index: 802,
    library: "LOWRIDER",
    name: "RAP_B_Loop",
    frames: 160,
    duration: 2.67,
    description: "Lowrider rapping",
    notes: "",
  },
  {
    index: 803,
    library: "LOWRIDER",
    name: "RAP_C_Loop",
    frames: 180,
    duration: 3,
    description: "Lowrider rapping",
    notes: "",
  },
  {
    index: 804,
    library: "LOWRIDER",
    name: "Sit_relaxed",
    frames: 2,
    duration: 0.03,
    description: "Relaxing while sitting in car",
    notes: "",
  },
  {
    index: 805,
    library: "LOWRIDER",
    name: "Tap_hand",
    frames: 20,
    duration: 0.33,
    description: "Tapping hand on the window of a car",
    notes: "",
  },
  {
    index: 806,
    library: "MD_CHASE",
    name: "Carhit_Hangon",
    frames: 92,
    duration: 1.53,
    description: "Cop hanging on a windshield",
    notes: "",
  },
  {
    index: 807,
    library: "MD_CHASE",
    name: "Carhit_Tumble",
    frames: 122,
    duration: 2.03,
    description: "Cop hanging on a windshield",
    notes: "",
  },
  {
    index: 808,
    library: "MD_CHASE",
    name: "donutdrop",
    frames: 90,
    duration: 1.5,
    description: "Blank animation",
    notes: "",
  },
  {
    index: 809,
    library: "MD_CHASE",
    name: "Fen_Choppa_L1",
    frames: 86,
    duration: 1.43,
    description: "Blank animation",
    notes: "",
  },
  {
    index: 810,
    library: "MD_CHASE",
    name: "Fen_Choppa_L2",
    frames: 78,
    duration: 1.3,
    description: "Blank animation",
    notes: "",
  },
  {
    index: 811,
    library: "MD_CHASE",
    name: "Fen_Choppa_L3",
    frames: 78,
    duration: 1.3,
    description: "Blank animation",
    notes: "",
  },
  {
    index: 812,
    library: "MD_CHASE",
    name: "Fen_Choppa_R1",
    frames: 78,
    duration: 1.3,
    description: "Blank animation",
    notes: "",
  },
  {
    index: 813,
    library: "MD_CHASE",
    name: "Fen_Choppa_R2",
    frames: 78,
    duration: 1.3,
    description: "Blank animation",
    notes: "",
  },
  {
    index: 814,
    library: "MD_CHASE",
    name: "Fen_Choppa_R3",
    frames: 78,
    duration: 1.3,
    description: "Blank animation",
    notes: "",
  },
  {
    index: 815,
    library: "MD_CHASE",
    name: "Hangon_Stun_loop",
    frames: 280,
    duration: 4.67,
    description: "Stunned while hanging on a windshield",
    notes: "",
  },
  {
    index: 816,
    library: "MD_CHASE",
    name: "Hangon_Stun_Turn",
    frames: 240,
    duration: 4,
    description: "Turning while hanging on a windshield",
    notes: "",
  },
  {
    index: 817,
    library: "MD_CHASE",
    name: "MD_BIKE_2_HANG",
    frames: 82,
    duration: 1.37,
    description: "Tumbling and hanging on a car's bumper",
    notes: "",
  },
  {
    index: 818,
    library: "MD_CHASE",
    name: "MD_BIKE_Jmp_BL",
    frames: 66,
    duration: 1.1,
    description: "Jumping from a bike onto a car from the left",
    notes: "",
  },
  {
    index: 819,
    library: "MD_CHASE",
    name: "MD_BIKE_Jmp_F",
    frames: 60,
    duration: 1,
    description: "Jumping from a bike onto a car from the right",
    notes: "",
  },
  {
    index: 820,
    library: "MD_CHASE",
    name: "MD_BIKE_Lnd_BL",
    frames: 54,
    duration: 0.9,
    description: "Landing on top of a car from the left",
    notes: "",
  },
  {
    index: 821,
    library: "MD_CHASE",
    name: "MD_BIKE_Lnd_Die_BL",
    frames: 92,
    duration: 1.53,
    description: "Dying on top of a car from the left",
    notes: "",
  },
  {
    index: 822,
    library: "MD_CHASE",
    name: "MD_BIKE_Lnd_Die_F",
    frames: 48,
    duration: 0.8,
    description: "Dying on top of a car from the right",
    notes: "",
  },
  {
    index: 823,
    library: "MD_CHASE",
    name: "MD_BIKE_Lnd_F",
    frames: 70,
    duration: 1.17,
    description: "Landing on top of a car from the right",
    notes: "",
  },
  {
    index: 824,
    library: "MD_CHASE",
    name: "MD_BIKE_Lnd_Roll",
    frames: 162,
    duration: 2.7,
    description: "Rolling into traffic from the left",
    notes: "",
  },
  {
    index: 825,
    library: "MD_CHASE",
    name: "MD_BIKE_Lnd_Roll_F",
    frames: 62,
    duration: 1.03,
    description: "Rolling into traffic from the right",
    notes: "",
  },
  {
    index: 826,
    library: "MD_CHASE",
    name: "MD_BIKE_Punch",
    frames: 110,
    duration: 1.83,
    description: "Punching the player while on the roof",
    notes: "",
  },
  {
    index: 827,
    library: "MD_CHASE",
    name: "MD_BIKE_Punch_F",
    frames: 110,
    duration: 1.83,
    description: "Punching the player while on the roof",
    notes: "",
  },
  {
    index: 828,
    library: "MD_CHASE",
    name: "MD_BIKE_Shot_F",
    frames: 80,
    duration: 1.33,
    description: "Getting shot off a car's roof",
    notes: "",
  },
  {
    index: 829,
    library: "MD_CHASE",
    name: "MD_HANG_Lnd_Roll",
    frames: 162,
    duration: 2.7,
    description: "Rolling into traffic death animation",
    notes: "",
  },
  {
    index: 830,
    library: "MD_CHASE",
    name: "MD_HANG_Loop",
    frames: 60,
    duration: 1,
    description: "Hanging at the back of a car loop",
    notes: "",
  },
  {
    index: 831,
    library: "MD_END",
    name: "END_SC1_PLY",
    frames: 300,
    duration: 5,
    description: "CJ's relief animation",
    notes: "",
  },
  {
    index: 832,
    library: "MD_END",
    name: "END_SC1_RYD",
    frames: 300,
    duration: 5,
    description: "Ryder's relief animation",
    notes: "",
  },
  {
    index: 833,
    library: "MD_END",
    name: "END_SC1_SMO",
    frames: 300,
    duration: 5,
    description: "Big Smoke's relief animation",
    notes: "",
  },
  {
    index: 834,
    library: "MD_END",
    name: "END_SC1_SWE",
    frames: 300,
    duration: 5,
    description: "Sweet's relief animation",
    notes: "",
  },
  {
    index: 835,
    library: "MD_END",
    name: "END_SC2_PLY",
    frames: 540,
    duration: 9,
    description: "CJ's end animation",
    notes: "",
  },
  {
    index: 836,
    library: "MD_END",
    name: "END_SC2_RYD",
    frames: 540,
    duration: 9,
    description: "Ryder's end animation",
    notes: "",
  },
  {
    index: 837,
    library: "MD_END",
    name: "END_SC2_SMO",
    frames: 540,
    duration: 9,
    description: "Big Smoke's end animation",
    notes: "",
  },
  {
    index: 838,
    library: "MD_END",
    name: "END_SC2_SWE",
    frames: 540,
    duration: 9,
    description: "Sweet's end animation",
    notes: "",
  },
  {
    index: 839,
    library: "MEDIC",
    name: "CPR",
    frames: 500,
    duration: 8.33,
    description: "Medic performing CPR",
    notes: "",
  },
  {
    index: 840,
    library: "MISC",
    name: "bitchslap",
    frames: 70,
    duration: 1.17,
    description: "Bitch slapping animation",
    notes: "",
  },
  {
    index: 841,
    library: "MISC",
    name: "BMX_celebrate",
    frames: 94,
    duration: 1.57,
    description: "BMX celebrate animation",
    notes: "",
  },
  {
    index: 842,
    library: "MISC",
    name: "BMX_comeon",
    frames: 46,
    duration: 0.77,
    description: "Signalling to come on on BMX",
    notes: "",
  },
  {
    index: 843,
    library: "MISC",
    name: "bmx_idleloop_01",
    frames: 200,
    duration: 3.33,
    description: "BMX idle",
    notes: "",
  },
  {
    index: 844,
    library: "MISC",
    name: "bmx_idleloop_02",
    frames: 400,
    duration: 6.67,
    description: "BMX idle",
    notes: "",
  },
  {
    index: 845,
    library: "MISC",
    name: "bmx_talkleft_in",
    frames: 40,
    duration: 0.67,
    description: "BMX talk",
    notes: "",
  },
  {
    index: 846,
    library: "MISC",
    name: "bmx_talkleft_loop",
    frames: 400,
    duration: 6.67,
    description: "BMX talking loop",
    notes: "",
  },
  {
    index: 847,
    library: "MISC",
    name: "bmx_talkleft_out",
    frames: 40,
    duration: 0.67,
    description: "BMX talk end",
    notes: "",
  },
  {
    index: 848,
    library: "MISC",
    name: "bmx_talkright_in",
    frames: 40,
    duration: 0.67,
    description: "BMX talk",
    notes: "",
  },
  {
    index: 849,
    library: "MISC",
    name: "bmx_talkright_loop",
    frames: 440,
    duration: 7.33,
    description: "BMX talking loop",
    notes: "",
  },
  {
    index: 850,
    library: "MISC",
    name: "bmx_talkright_out",
    frames: 40,
    duration: 0.67,
    description: "BMX talk end",
    notes: "",
  },
  {
    index: 851,
    library: "MISC",
    name: "bng_wndw",
    frames: 440,
    duration: 7.33,
    description: "Banging on a window",
    notes: "",
  },
  {
    index: 852,
    library: "MISC",
    name: "bng_wndw_02",
    frames: 440,
    duration: 7.33,
    description: "Talking through a window",
    notes: "",
  },
  {
    index: 853,
    library: "MISC",
    name: "Case_pickup",
    frames: 60,
    duration: 1,
    description: "Picking up a case",
    notes: "",
  },
  {
    index: 854,
    library: "MISC",
    name: "door_jet",
    frames: 320,
    duration: 5.33,
    description: "Blank animation",
    notes: "",
  },
  {
    index: 855,
    library: "MISC",
    name: "GRAB_L",
    frames: 24,
    duration: 0.4,
    description: "Grabbing from the left",
    notes: "",
  },
  {
    index: 856,
    library: "MISC",
    name: "GRAB_R",
    frames: 24,
    duration: 0.4,
    description: "Grabbing from the right",
    notes: "",
  },
  {
    index: 857,
    library: "MISC",
    name: "Hiker_Pose",
    frames: 20,
    duration: 0.33,
    description: "Signalling for a taxi from the right",
    notes: "",
  },
  {
    index: 858,
    library: "MISC",
    name: "Hiker_Pose_L",
    frames: 20,
    duration: 0.33,
    description: "Signalling for a taxi from the left",
    notes: "",
  },
  {
    index: 859,
    library: "MISC",
    name: "Idle_Chat_02",
    frames: 434,
    duration: 7.23,
    description: "Idle chat",
    notes: "",
  },
  {
    index: 860,
    library: "MISC",
    name: "KAT_Throw_K",
    frames: 200,
    duration: 3.33,
    description: "Throwing a katana and challenging to a fight",
    notes: "",
  },
  {
    index: 861,
    library: "MISC",
    name: "KAT_Throw_O",
    frames: 200,
    duration: 3.33,
    description: "Blank animation",
    notes: "",
  },
  {
    index: 862,
    library: "MISC",
    name: "KAT_Throw_P",
    frames: 200,
    duration: 3.33,
    description: "Getting a katana and preparing for a fight",
    notes: "",
  },
  {
    index: 863,
    library: "MISC",
    name: "PASS_Rifle_O",
    frames: 80,
    duration: 1.33,
    description: "Blank animation",
    notes: "",
  },
  {
    index: 864,
    library: "MISC",
    name: "PASS_Rifle_Ped",
    frames: 80,
    duration: 1.33,
    description: "Passing a rifle",
    notes: "",
  },
  {
    index: 865,
    library: "MISC",
    name: "PASS_Rifle_Ply",
    frames: 80,
    duration: 1.33,
    description: "Receiving a rifle",
    notes: "",
  },
  {
    index: 866,
    library: "MISC",
    name: "pickup_box",
    frames: 24,
    duration: 0.4,
    description: "Picking up a box",
    notes: "",
  },
  {
    index: 867,
    library: "MISC",
    name: "Plane_door",
    frames: 320,
    duration: 5.33,
    description: "Blank animation",
    notes: "",
  },
  {
    index: 868,
    library: "MISC",
    name: "Plane_exit",
    frames: 320,
    duration: 5.33,
    description: "CJ's plane exit animation",
    notes: "",
  },
  {
    index: 869,
    library: "MISC",
    name: "Plane_hijack",
    frames: 320,
    duration: 5.33,
    description: "Hijacking a plane",
    notes: "",
  },
  {
    index: 870,
    library: "MISC",
    name: "Plunger_01",
    frames: 200,
    duration: 3.33,
    description: "Detonating a bomb with a plunger",
    notes: "",
  },
  {
    index: 871,
    library: "MISC",
    name: "Plyrlean_loop",
    frames: 160,
    duration: 2.67,
    description: "Leaning loop",
    notes: "",
  },
  {
    index: 872,
    library: "MISC",
    name: "plyr_shkhead",
    frames: 100,
    duration: 1.67,
    description: "Facepalm animation",
    notes: "",
  },
  {
    index: 873,
    library: "MISC",
    name: "Run_Dive",
    frames: 496,
    duration: 8.27,
    description: "Ryder's diving animation",
    notes: "",
  },
  {
    index: 874,
    library: "MISC",
    name: "Scratchballs_01",
    frames: 500,
    duration: 8.33,
    description: "Scratching crotch",
    notes: "",
  },
  {
    index: 875,
    library: "MISC",
    name: "SEAT_LR",
    frames: 220,
    duration: 3.67,
    description: "Sitting and looking back",
    notes: "",
  },
  {
    index: 876,
    library: "MISC",
    name: "Seat_talk_01",
    frames: 220,
    duration: 3.67,
    description: "Talking while sitting down",
    notes: "",
  },
  {
    index: 877,
    library: "MISC",
    name: "Seat_talk_02",
    frames: 200,
    duration: 3.33,
    description: "Talking while sitting down",
    notes: "",
  },
  {
    index: 878,
    library: "MISC",
    name: "SEAT_watch",
    frames: 140,
    duration: 2.33,
    description: "Checking watch while sitting down",
    notes: "",
  },
  {
    index: 879,
    library: "MISC",
    name: "smalplane_door",
    frames: 380,
    duration: 6.33,
    description: "Blank animation",
    notes: "",
  },
  {
    index: 880,
    library: "MISC",
    name: "smlplane_door",
    frames: 320,
    duration: 5.33,
    description: "Blank animation",
    notes: "",
  },
  {
    index: 881,
    library: "MTB",
    name: "MTB_back",
    frames: 6,
    duration: 0.1,
    description: "mtn, mountain, bike, bicycle",
    notes: "",
  },
  {
    index: 882,
    library: "MTB",
    name: "MTB_bunnyhop",
    frames: 20,
    duration: 0.33,
    description: "Muntain bike bunny hop",
    notes: "",
  },
  {
    index: 883,
    library: "MTB",
    name: "MTB_drivebyFT",
    frames: 12,
    duration: 0.2,
    description: "Mountain bike drive by front",
    notes: "",
  },
  {
    index: 884,
    library: "MTB",
    name: "MTB_driveby_LHS",
    frames: 12,
    duration: 0.2,
    description: "Mountain bike drive by left",
    notes: "",
  },
  {
    index: 885,
    library: "MTB",
    name: "MTB_driveby_RHS",
    frames: 12,
    duration: 0.2,
    description: "Mountain bike drive by right",
    notes: "",
  },
  {
    index: 886,
    library: "MTB",
    name: "MTB_fwd",
    frames: 12,
    duration: 0.2,
    description: "Mountain bike lean front",
    notes: "",
  },
  {
    index: 887,
    library: "MTB",
    name: "MTB_getoffBACK",
    frames: 92,
    duration: 1.53,
    description: "Bailing from a Mountain bike at high speed",
    notes: "",
  },
  {
    index: 888,
    library: "MTB",
    name: "MTB_getoffLHS",
    frames: 44,
    duration: 0.73,
    description: "Getting off a Mountain bike from the left",
    notes: "",
  },
  {
    index: 889,
    library: "MTB",
    name: "MTB_getoffRHS",
    frames: 44,
    duration: 0.73,
    description: "Getting off a Mountain bike from the right",
    notes: "",
  },
  {
    index: 890,
    library: "MTB",
    name: "MTB_jumponL",
    frames: 48,
    duration: 0.8,
    description: "Getting on a Mountain bike from the left",
    notes: "",
  },
  {
    index: 891,
    library: "MTB",
    name: "MTB_jumponR",
    frames: 50,
    duration: 0.83,
    description: "Getting on a Mountain bike from the right",
    notes: "",
  },
  {
    index: 892,
    library: "MTB",
    name: "MTB_Left",
    frames: 8,
    duration: 0.13,
    description: "Mountain bike sway left",
    notes: "",
  },
  {
    index: 893,
    library: "MTB",
    name: "MTB_pedal",
    frames: 40,
    duration: 0.67,
    description: "Mountain bike pedal",
    notes: "",
  },
  {
    index: 894,
    library: "MTB",
    name: "MTB_pushes",
    frames: 48,
    duration: 0.8,
    description: "Mountain bike reverse",
    notes: "",
  },
  {
    index: 895,
    library: "MTB",
    name: "MTB_Ride",
    frames: 2,
    duration: 0.03,
    description: "Mountain bike riding",
    notes: "",
  },
  {
    index: 896,
    library: "MTB",
    name: "MTB_Right",
    frames: 8,
    duration: 0.13,
    description: "Mountain bike sway right",
    notes: "",
  },
  {
    index: 897,
    library: "MTB",
    name: "MTB_sprint",
    frames: 48,
    duration: 0.8,
    description: "Mountain bike sprint",
    notes: "",
  },
  {
    index: 898,
    library: "MTB",
    name: "MTB_still",
    frames: 2,
    duration: 0.03,
    description: "Mountain bike still riding",
    notes: "",
  },
  {
    index: 899,
    library: "MUSCULAR",
    name: "MscleWalkst_armed",
    frames: 12,
    duration: 0.2,
    description: "Muscle CJ walk start with a weapon",
    notes: "",
  },
  {
    index: 900,
    library: "MUSCULAR",
    name: "MscleWalkst_Csaw",
    frames: 12,
    duration: 0.2,
    description: "Muscle CJ walk start with a chainsaw",
    notes: "",
  },
  {
    index: 901,
    library: "MUSCULAR",
    name: "Mscle_rckt_run",
    frames: 48,
    duration: 0.8,
    description: "Muscle CJ rocket run",
    notes: "",
  },
  {
    index: 902,
    library: "MUSCULAR",
    name: "Mscle_rckt_walkst",
    frames: 12,
    duration: 0.2,
    description: "Muscle CJ rocket walk start",
    notes: "",
  },
  {
    index: 903,
    library: "MUSCULAR",
    name: "Mscle_run_Csaw",
    frames: 48,
    duration: 0.8,
    description: "Muscle CJ run with a chainsaw",
    notes: "",
  },
  {
    index: 904,
    library: "MUSCULAR",
    name: "MuscleIdle",
    frames: 90,
    duration: 1.5,
    description: "Muscle CJ idle",
    notes: "",
  },
  {
    index: 905,
    library: "MUSCULAR",
    name: "MuscleIdle_armed",
    frames: 90,
    duration: 1.5,
    description: "Muscle CJ idle with a weapon",
    notes: "",
  },
  {
    index: 906,
    library: "MUSCULAR",
    name: "MuscleIdle_Csaw",
    frames: 90,
    duration: 1.5,
    description: "Muscle CJ idle with a chainsaw",
    notes: "",
  },
  {
    index: 907,
    library: "MUSCULAR",
    name: "MuscleIdle_rocket",
    frames: 90,
    duration: 1.5,
    description: "Muscle CJ idle with a rocket launcher",
    notes: "",
  },
  {
    index: 908,
    library: "MUSCULAR",
    name: "MuscleRun",
    frames: 48,
    duration: 0.8,
    description: "Muscle CJ run",
    notes: "",
  },
  {
    index: 909,
    library: "MUSCULAR",
    name: "MuscleRun_armed",
    frames: 48,
    duration: 0.8,
    description: "Muscle CJ run with a weapon",
    notes: "",
  },
  {
    index: 910,
    library: "MUSCULAR",
    name: "MuscleSprint",
    frames: 34,
    duration: 0.57,
    description: "Muscle CJ sprint",
    notes: "",
  },
  {
    index: 911,
    library: "MUSCULAR",
    name: "MuscleWalk",
    frames: 64,
    duration: 1.07,
    description: "Muscle CJ walk",
    notes: "",
  },
  {
    index: 912,
    library: "MUSCULAR",
    name: "MuscleWalkstart",
    frames: 16,
    duration: 0.27,
    description: "Muscle CJ start walk",
    notes: "",
  },
  {
    index: 913,
    library: "MUSCULAR",
    name: "MuscleWalk_armed",
    frames: 64,
    duration: 1.07,
    description: "Muscle CJ walk with a weapon",
    notes: "",
  },
  {
    index: 914,
    library: "MUSCULAR",
    name: "Musclewalk_Csaw",
    frames: 64,
    duration: 1.07,
    description: "Muscle CJ walk with a chainsaw",
    notes: "",
  },
  {
    index: 915,
    library: "MUSCULAR",
    name: "Musclewalk_rocket",
    frames: 64,
    duration: 1.07,
    description: "Muscle CJ walk with a rocket launcher",
    notes: "",
  },
  {
    index: 916,
    library: "NEVADA",
    name: "NEVADA_getin",
    frames: 112,
    duration: 1.87,
    description: "Getting into a Nevada plane anim",
    notes: "",
  },
  {
    index: 917,
    library: "NEVADA",
    name: "NEVADA_getout",
    frames: 56,
    duration: 0.93,
    description: "Getting out of a Nevada plane anim",
    notes: "",
  },
  {
    index: 918,
    library: "ON_LOOKERS",
    name: "lkaround_in",
    frames: 20,
    duration: 0.33,
    description: "Looking around animation",
    notes: "",
  },
  {
    index: 919,
    library: "ON_LOOKERS",
    name: "lkaround_loop",
    frames: 420,
    duration: 7,
    description: "Looking around loop",
    notes: "",
  },
  {
    index: 920,
    library: "ON_LOOKERS",
    name: "lkaround_out",
    frames: 20,
    duration: 0.33,
    description: "End of looking around animation",
    notes: "",
  },
  {
    index: 921,
    library: "ON_LOOKERS",
    name: "lkup_in",
    frames: 100,
    duration: 1.67,
    description: "Looking up animation",
    notes: "",
  },
  {
    index: 922,
    library: "ON_LOOKERS",
    name: "lkup_loop",
    frames: 320,
    duration: 5.33,
    description: "Looking up loop",
    notes: "",
  },
  {
    index: 923,
    library: "ON_LOOKERS",
    name: "lkup_out",
    frames: 60,
    duration: 1,
    description: "End of looking up animation",
    notes: "",
  },
  {
    index: 924,
    library: "ON_LOOKERS",
    name: "lkup_point",
    frames: 200,
    duration: 3.33,
    description: "Looking and pointing up",
    notes: "",
  },
  {
    index: 925,
    library: "ON_LOOKERS",
    name: "panic_cower",
    frames: 400,
    duration: 6.67,
    description: "Cowering in fear",
    notes: "",
  },
  {
    index: 926,
    library: "ON_LOOKERS",
    name: "panic_hide",
    frames: 380,
    duration: 6.33,
    description: "Panicking and hiding",
    notes: "",
  },
  {
    index: 927,
    library: "ON_LOOKERS",
    name: "panic_in",
    frames: 50,
    duration: 0.83,
    description: "Start of panicking animation",
    notes: "",
  },
  {
    index: 928,
    library: "ON_LOOKERS",
    name: "panic_loop",
    frames: 100,
    duration: 1.67,
    description: "Panicking loop",
    notes: "",
  },
  {
    index: 929,
    library: "ON_LOOKERS",
    name: "panic_out",
    frames: 40,
    duration: 0.67,
    description: "End of panicking animation",
    notes: "",
  },
  {
    index: 930,
    library: "ON_LOOKERS",
    name: "panic_point",
    frames: 360,
    duration: 6,
    description: "Pointing forward while panicking",
    notes: "",
  },
  {
    index: 931,
    library: "ON_LOOKERS",
    name: "panic_shout",
    frames: 520,
    duration: 8.67,
    description: "Shouting while panicking",
    notes: "",
  },
  {
    index: 932,
    library: "ON_LOOKERS",
    name: "Pointup_in",
    frames: 60,
    duration: 1,
    description: "Start of pointing animation",
    notes: "",
  },
  {
    index: 933,
    library: "ON_LOOKERS",
    name: "Pointup_loop",
    frames: 160,
    duration: 2.67,
    description: "Pointing up animation loop",
    notes: "",
  },
  {
    index: 934,
    library: "ON_LOOKERS",
    name: "Pointup_out",
    frames: 60,
    duration: 1,
    description: "End of pointing animation",
    notes: "",
  },
  {
    index: 935,
    library: "ON_LOOKERS",
    name: "Pointup_shout",
    frames: 180,
    duration: 3,
    description: "Shouting while looking up",
    notes: "",
  },
  {
    index: 936,
    library: "ON_LOOKERS",
    name: "point_in",
    frames: 30,
    duration: 0.5,
    description: "Start of pointing animation",
    notes: "",
  },
  {
    index: 937,
    library: "ON_LOOKERS",
    name: "point_loop",
    frames: 180,
    duration: 3,
    description: "Pointing forward loop",
    notes: "",
  },
  {
    index: 938,
    library: "ON_LOOKERS",
    name: "point_out",
    frames: 20,
    duration: 0.33,
    description: "End of pointing animation",
    notes: "",
  },
  {
    index: 939,
    library: "ON_LOOKERS",
    name: "shout_01",
    frames: 160,
    duration: 2.67,
    description: "Cheering animation",
    notes: "",
  },
  {
    index: 940,
    library: "ON_LOOKERS",
    name: "shout_02",
    frames: 240,
    duration: 4,
    description: "Cheering animation",
    notes: "",
  },
  {
    index: 941,
    library: "ON_LOOKERS",
    name: "shout_in",
    frames: 100,
    duration: 1.67,
    description: "Start of shouting animation",
    notes: "",
  },
  {
    index: 942,
    library: "ON_LOOKERS",
    name: "shout_loop",
    frames: 120,
    duration: 2,
    description: "Shouting loop",
    notes: "",
  },
  {
    index: 943,
    library: "ON_LOOKERS",
    name: "shout_out",
    frames: 20,
    duration: 0.33,
    description: "End of shouting animation",
    notes: "",
  },
  {
    index: 944,
    library: "ON_LOOKERS",
    name: "wave_in",
    frames: 50,
    duration: 0.83,
    description: "Start of wave animation",
    notes: "",
  },
  {
    index: 945,
    library: "ON_LOOKERS",
    name: "wave_loop",
    frames: 90,
    duration: 1.5,
    description: "Waving loop",
    notes: "",
  },
  {
    index: 946,
    library: "ON_LOOKERS",
    name: "wave_out",
    frames: 50,
    duration: 0.83,
    description: "End of wave animation",
    notes: "",
  },
  {
    index: 947,
    library: "OTB",
    name: "betslp_in",
    frames: 80,
    duration: 1.33,
    description: "Start of writing on table animation",
    notes: "",
  },
  {
    index: 948,
    library: "OTB",
    name: "betslp_lkabt",
    frames: 160,
    duration: 2.67,
    description: "Writing on a table",
    notes: "",
  },
  {
    index: 949,
    library: "OTB",
    name: "betslp_loop",
    frames: 160,
    duration: 2.67,
    description: "Writing on a table",
    notes: "",
  },
  {
    index: 950,
    library: "OTB",
    name: "betslp_out",
    frames: 60,
    duration: 1,
    description: "End of writing on table animation",
    notes: "",
  },
  {
    index: 951,
    library: "OTB",
    name: "betslp_tnk",
    frames: 336,
    duration: 5.6,
    description: "Writing on a table and thinking",
    notes: "",
  },
  {
    index: 952,
    library: "OTB",
    name: "wtchrace_cmon",
    frames: 300,
    duration: 5,
    description: "Watching a horse race while cheering",
    notes: "",
  },
  {
    index: 953,
    library: "OTB",
    name: "wtchrace_in",
    frames: 100,
    duration: 1.67,
    description: "Start of watching a horse race animation",
    notes: "",
  },
  {
    index: 954,
    library: "OTB",
    name: "wtchrace_loop",
    frames: 160,
    duration: 2.67,
    description: "Watching a horse race loop",
    notes: "",
  },
  {
    index: 955,
    library: "OTB",
    name: "wtchrace_lose",
    frames: 240,
    duration: 4,
    description: "Losing at a horse race bet",
    notes: "",
  },
  {
    index: 956,
    library: "OTB",
    name: "wtchrace_out",
    frames: 60,
    duration: 1,
    description: "End of watching a horse race animation",
    notes: "",
  },
  {
    index: 957,
    library: "OTB",
    name: "wtchrace_win",
    frames: 260,
    duration: 4.33,
    description: "Winning a horse race bet",
    notes: "",
  },
  {
    index: 958,
    library: "PARACHUTE",
    name: "FALL_skyDive",
    frames: 80,
    duration: 1.33,
    description: "Skydiving aniamtion",
    notes: "",
  },
  {
    index: 959,
    library: "PARACHUTE",
    name: "FALL_SkyDive_Accel",
    frames: 80,
    duration: 1.33,
    description: "Skydiving acceleration",
    notes: "",
  },
  {
    index: 960,
    library: "PARACHUTE",
    name: "FALL_skyDive_DIE",
    frames: 60,
    duration: 1,
    description: "Skydiving fall death animation",
    notes: "",
  },
  {
    index: 961,
    library: "PARACHUTE",
    name: "FALL_SkyDive_L",
    frames: 80,
    duration: 1.33,
    description: "Skydiving sway left",
    notes: "",
  },
  {
    index: 962,
    library: "PARACHUTE",
    name: "FALL_SkyDive_R",
    frames: 80,
    duration: 1.33,
    description: "Skydiving sway right",
    notes: "",
  },
  {
    index: 963,
    library: "PARACHUTE",
    name: "PARA_decel",
    frames: 120,
    duration: 2,
    description: "Parachute gliding with knees up",
    notes: "",
  },
  {
    index: 964,
    library: "PARACHUTE",
    name: "PARA_decel_O",
    frames: 120,
    duration: 2,
    description: "Turn yourself into a buggy mess",
    notes: "",
  },
  {
    index: 965,
    library: "PARACHUTE",
    name: "PARA_float",
    frames: 120,
    duration: 2,
    description: "Parachute gliding with knees down",
    notes: "",
  },
  {
    index: 966,
    library: "PARACHUTE",
    name: "PARA_float_O",
    frames: 120,
    duration: 2,
    description: "Turn yourself into a buggy mess",
    notes: "",
  },
  {
    index: 967,
    library: "PARACHUTE",
    name: "PARA_Land",
    frames: 100,
    duration: 1.67,
    description: "Landing with a parchute",
    notes: "",
  },
  {
    index: 968,
    library: "PARACHUTE",
    name: "PARA_Land_O",
    frames: 130,
    duration: 2.17,
    description: "Turn yourself into a buggy mess",
    notes: "",
  },
  {
    index: 969,
    library: "PARACHUTE",
    name: "PARA_Land_Water",
    frames: 140,
    duration: 2.33,
    description: "Landing with a parachute in water",
    notes: "",
  },
  {
    index: 970,
    library: "PARACHUTE",
    name: "PARA_Land_Water_O",
    frames: 130,
    duration: 2.17,
    description: "Turn yourself into a buggy mess",
    notes: "",
  },
  {
    index: 971,
    library: "PARACHUTE",
    name: "PARA_open",
    frames: 170,
    duration: 2.83,
    description: "Opening parachute animation",
    notes: "",
  },
  {
    index: 972,
    library: "PARACHUTE",
    name: "PARA_open_O",
    frames: 140,
    duration: 2.33,
    description: "Turn yourself into a buggy mess",
    notes: "",
  },
  {
    index: 973,
    library: "PARACHUTE",
    name: "PARA_Rip_Land_O",
    frames: 54,
    duration: 0.9,
    description: "Turn yourself into a buggy mess",
    notes: "",
  },
  {
    index: 974,
    library: "PARACHUTE",
    name: "PARA_Rip_Loop_O",
    frames: 60,
    duration: 1,
    description: "Turn yourself into a buggy mess",
    notes: "",
  },
  {
    index: 975,
    library: "PARACHUTE",
    name: "PARA_Rip_O",
    frames: 14,
    duration: 0.23,
    description: "Turn yourself into a buggy mess",
    notes: "",
  },
  {
    index: 976,
    library: "PARACHUTE",
    name: "PARA_steerL",
    frames: 120,
    duration: 2,
    description: "Parachute steer left",
    notes: "",
  },
  {
    index: 977,
    library: "PARACHUTE",
    name: "PARA_steerL_O",
    frames: 120,
    duration: 2,
    description: "Turn yourself into a buggy mess",
    notes: "",
  },
  {
    index: 978,
    library: "PARACHUTE",
    name: "PARA_steerR",
    frames: 120,
    duration: 2,
    description: "Parachute steer right",
    notes: "",
  },
  {
    index: 979,
    library: "PARACHUTE",
    name: "PARA_steerR_O",
    frames: 120,
    duration: 2,
    description: "Turn yourself into a buggy mess",
    notes: "",
  },
  {
    index: 980,
    library: "PARK",
    name: "Tai_Chi_in",
    frames: 130,
    duration: 2.17,
    description: "Starting tai-chi",
    notes: "",
  },
  {
    index: 981,
    library: "PARK",
    name: "Tai_Chi_Loop",
    frames: 720,
    duration: 12,
    description: "Tai-chi loop",
    notes: "",
  },
  {
    index: 982,
    library: "PARK",
    name: "Tai_Chi_Out",
    frames: 50,
    duration: 0.83,
    description: "Finishing tai-chi",
    notes: "",
  },
  {
    index: 983,
    library: "PAULNMAC",
    name: "Piss_in",
    frames: 540,
    duration: 9,
    description: "Pissing animation start",
    notes: "",
  },
  {
    index: 984,
    library: "PAULNMAC",
    name: "Piss_loop",
    frames: 400,
    duration: 6.67,
    description: "Pissing loop",
    notes: "",
  },
  {
    index: 985,
    library: "PAULNMAC",
    name: "Piss_out",
    frames: 660,
    duration: 11,
    description: "Finish pissing animation",
    notes: "",
  },
  {
    index: 986,
    library: "PAULNMAC",
    name: "PnM_Argue1_A",
    frames: 260,
    duration: 4.33,
    description: "Paul and Maccer arguing",
    notes: "",
  },
  {
    index: 987,
    library: "PAULNMAC",
    name: "PnM_Argue1_B",
    frames: 260,
    duration: 4.33,
    description: "Paul and Maccer arguing",
    notes: "",
  },
  {
    index: 988,
    library: "PAULNMAC",
    name: "PnM_Argue2_A",
    frames: 260,
    duration: 4.33,
    description: "Paul and Maccer arguing",
    notes: "",
  },
  {
    index: 989,
    library: "PAULNMAC",
    name: "PnM_Argue2_B",
    frames: 260,
    duration: 4.33,
    description: "Paul and Maccer arguing",
    notes: "",
  },
  {
    index: 990,
    library: "PAULNMAC",
    name: "PnM_Loop_A",
    frames: 320,
    duration: 5.33,
    description: "Paul and Maccer loop animation",
    notes: "",
  },
  {
    index: 991,
    library: "PAULNMAC",
    name: "PnM_Loop_B",
    frames: 320,
    duration: 5.33,
    description: "Paul and Maccer loop animation",
    notes: "",
  },
  {
    index: 992,
    library: "PAULNMAC",
    name: "wank_in",
    frames: 440,
    duration: 7.33,
    description: "Maccer touching himself",
    notes: "",
  },
  {
    index: 993,
    library: "PAULNMAC",
    name: "wank_loop",
    frames: 160,
    duration: 2.67,
    description: "Maccer wanking loop",
    notes: "",
  },
  {
    index: 994,
    library: "PAULNMAC",
    name: "wank_out",
    frames: 700,
    duration: 11.67,
    description: "Maccer finishing up",
    notes: "",
  },
  {
    index: 995,
    library: "ped",
    name: "abseil",
    frames: 2,
    duration: 0.03,
    description: "Abseiling down a rope",
    notes: "",
  },
  {
    index: 996,
    library: "ped",
    name: "ARRESTgun",
    frames: 40,
    duration: 0.67,
    description: "Arresting with a gun animation",
    notes: "",
  },
  {
    index: 997,
    library: "ped",
    name: "ATM",
    frames: 730,
    duration: 12.17,
    description: "Using an ATM",
    notes: "",
  },
  {
    index: 998,
    library: "ped",
    name: "BIKE_elbowL",
    frames: 58,
    duration: 0.97,
    description: "Bike elbow left",
    notes: "",
  },
  {
    index: 999,
    library: "ped",
    name: "BIKE_elbowR",
    frames: 58,
    duration: 0.97,
    description: "Bike elbow right",
    notes: "",
  },
  {
    index: 1000,
    library: "ped",
    name: "BIKE_fallR",
    frames: 98,
    duration: 1.63,
    description: "Falling off a bike",
    notes: "",
  },
  {
    index: 1001,
    library: "ped",
    name: "BIKE_fall_off",
    frames: 64,
    duration: 1.07,
    description: "Falling off a bike",
    notes: "",
  },
  {
    index: 1002,
    library: "ped",
    name: "BIKE_pickupL",
    frames: 64,
    duration: 1.07,
    description: "Picking up a bike from the left",
    notes: "",
  },
  {
    index: 1003,
    library: "ped",
    name: "BIKE_pickupR",
    frames: 64,
    duration: 1.07,
    description: "Picking up a bike from the right",
    notes: "",
  },
  {
    index: 1004,
    library: "ped",
    name: "BIKE_pullupL",
    frames: 60,
    duration: 1,
    description: "Pulling a bike from the left",
    notes: "",
  },
  {
    index: 1005,
    library: "ped",
    name: "BIKE_pullupR",
    frames: 60,
    duration: 1,
    description: "Pulling a bike from the right",
    notes: "",
  },
  {
    index: 1006,
    library: "ped",
    name: "bomber",
    frames: 36,
    duration: 0.6,
    description: "Bomber animation",
    notes: "",
  },
  {
    index: 1007,
    library: "ped",
    name: "CAR_alignHI_LHS",
    frames: 44,
    duration: 0.73,
    description: "Jumping and aligning from the left",
    notes: "",
  },
  {
    index: 1008,
    library: "ped",
    name: "CAR_alignHI_RHS",
    frames: 44,
    duration: 0.73,
    description: "Jumping and aligning from the right",
    notes: "",
  },
  {
    index: 1009,
    library: "ped",
    name: "CAR_align_LHS",
    frames: 8,
    duration: 0.13,
    description: "Aligning to car on the left",
    notes: "",
  },
  {
    index: 1010,
    library: "ped",
    name: "CAR_align_RHS",
    frames: 8,
    duration: 0.13,
    description: "Aligning to car on the right",
    notes: "",
  },
  {
    index: 1011,
    library: "ped",
    name: "CAR_closedoorL_LHS",
    frames: 36,
    duration: 0.6,
    description: "Closing a car's door from the left",
    notes: "",
  },
  {
    index: 1012,
    library: "ped",
    name: "CAR_closedoorL_RHS",
    frames: 24,
    duration: 0.4,
    description: "Closing a car's door from the right",
    notes: "",
  },
  {
    index: 1013,
    library: "ped",
    name: "CAR_closedoor_LHS",
    frames: 36,
    duration: 0.6,
    description: "Closing a car's door from the left",
    notes: "",
  },
  {
    index: 1014,
    library: "ped",
    name: "CAR_closedoor_RHS",
    frames: 24,
    duration: 0.4,
    description: "Closing a car's door from the right",
    notes: "",
  },
  {
    index: 1015,
    library: "ped",
    name: "CAR_close_LHS",
    frames: 44,
    duration: 0.73,
    description: "Close car door on the left",
    notes: "",
  },
  {
    index: 1016,
    library: "ped",
    name: "CAR_close_RHS",
    frames: 44,
    duration: 0.73,
    description: "Close car door on the right",
    notes: "",
  },
  {
    index: 1017,
    library: "ped",
    name: "CAR_crawloutRHS",
    frames: 130,
    duration: 2.17,
    description: "Crawl outside of a flipped car",
    notes: "",
  },
  {
    index: 1018,
    library: "ped",
    name: "CAR_dead_LHS",
    frames: 2,
    duration: 0.03,
    description: "Dead inside a car on the left",
    notes: "",
  },
  {
    index: 1019,
    library: "ped",
    name: "CAR_dead_RHS",
    frames: 2,
    duration: 0.03,
    description: "Dead inside a car on the right",
    notes: "",
  },
  {
    index: 1020,
    library: "ped",
    name: "CAR_doorlocked_LHS",
    frames: 80,
    duration: 1.33,
    description: "Car door locked on the left",
    notes: "",
  },
  {
    index: 1021,
    library: "ped",
    name: "CAR_doorlocked_RHS",
    frames: 76,
    duration: 1.27,
    description: "Car door locked on the right",
    notes: "",
  },
  {
    index: 1022,
    library: "ped",
    name: "CAR_fallout_LHS",
    frames: 34,
    duration: 0.57,
    description: "Bail from a car on the left",
    notes: "",
  },
  {
    index: 1023,
    library: "ped",
    name: "CAR_fallout_RHS",
    frames: 34,
    duration: 0.57,
    description: "Bail from a car on the right",
    notes: "",
  },
  {
    index: 1024,
    library: "ped",
    name: "CAR_getinL_LHS",
    frames: 60,
    duration: 1,
    description: "Get into a car from the left",
    notes: "",
  },
  {
    index: 1025,
    library: "ped",
    name: "CAR_getinL_RHS",
    frames: 60,
    duration: 1,
    description: "Get into a car from the right",
    notes: "",
  },
  {
    index: 1026,
    library: "ped",
    name: "CAR_getin_LHS",
    frames: 60,
    duration: 1,
    description: "Get into a car from the left",
    notes: "",
  },
  {
    index: 1027,
    library: "ped",
    name: "CAR_getin_RHS",
    frames: 60,
    duration: 1,
    description: "Get into a car from the right",
    notes: "",
  },
  {
    index: 1028,
    library: "ped",
    name: "CAR_getoutL_LHS",
    frames: 56,
    duration: 0.93,
    description: "Getting out of a car from the left",
    notes: "",
  },
  {
    index: 1029,
    library: "ped",
    name: "CAR_getoutL_RHS",
    frames: 60,
    duration: 1,
    description: "Getting out of a car from the right",
    notes: "",
  },
  {
    index: 1030,
    library: "ped",
    name: "CAR_getout_LHS",
    frames: 68,
    duration: 1.13,
    description: "Getting out of a car from the left",
    notes: "",
  },
  {
    index: 1031,
    library: "ped",
    name: "CAR_getout_RHS",
    frames: 48,
    duration: 0.8,
    description: "Getting out of a car from the left",
    notes: "",
  },
  {
    index: 1032,
    library: "ped",
    name: "car_hookertalk",
    frames: 258,
    duration: 4.3,
    description: "Hooker talk in car",
    notes: "",
  },
  {
    index: 1033,
    library: "ped",
    name: "CAR_jackedLHS",
    frames: 174,
    duration: 2.9,
    description: "Jacking a car from the left",
    notes: "",
  },
  {
    index: 1034,
    library: "ped",
    name: "CAR_jackedRHS",
    frames: 206,
    duration: 3.43,
    description: "Jacking a car from the right",
    notes: "",
  },
  {
    index: 1035,
    library: "ped",
    name: "CAR_jumpin_LHS",
    frames: 60,
    duration: 1,
    description: "Jumping into a car from the left",
    notes: "",
  },
  {
    index: 1036,
    library: "ped",
    name: "CAR_LB",
    frames: 14,
    duration: 0.23,
    description: "Car driveby on the left",
    notes: "",
  },
  {
    index: 1037,
    library: "ped",
    name: "CAR_LB_pro",
    frames: 6,
    duration: 0.1,
    description: "Car driveby on the left",
    notes: "",
  },
  {
    index: 1038,
    library: "ped",
    name: "CAR_LB_weak",
    frames: 14,
    duration: 0.23,
    description: "Car driveby on the left",
    notes: "",
  },
  {
    index: 1039,
    library: "ped",
    name: "CAR_LjackedLHS",
    frames: 214,
    duration: 3.57,
    description: "Getting jacked from the left",
    notes: "",
  },
  {
    index: 1040,
    library: "ped",
    name: "CAR_LjackedRHS",
    frames: 208,
    duration: 3.47,
    description: "Getting jacked from the right",
    notes: "",
  },
  {
    index: 1041,
    library: "ped",
    name: "CAR_Lshuffle_RHS",
    frames: 24,
    duration: 0.4,
    description: "Shuffling to the driver's sit",
    notes: "",
  },
  {
    index: 1042,
    library: "ped",
    name: "CAR_Lsit",
    frames: 2,
    duration: 0.03,
    description: "Sitting in a car",
    notes: "",
  },
  {
    index: 1043,
    library: "ped",
    name: "CAR_open_LHS",
    frames: 66,
    duration: 1.1,
    description: "Opening door from the left",
    notes: "",
  },
  {
    index: 1044,
    library: "ped",
    name: "CAR_open_RHS",
    frames: 66,
    duration: 1.1,
    description: "Opening door from the right",
    notes: "",
  },
  {
    index: 1045,
    library: "ped",
    name: "CAR_pulloutL_LHS",
    frames: 176,
    duration: 2.93,
    description: "Pulling out a passanger from the left",
    notes: "",
  },
  {
    index: 1046,
    library: "ped",
    name: "CAR_pulloutL_RHS",
    frames: 176,
    duration: 2.93,
    description: "Pulling out the driver on the right",
    notes: "",
  },
  {
    index: 1047,
    library: "ped",
    name: "CAR_pullout_LHS",
    frames: 138,
    duration: 2.3,
    description: "Pulling out a passanger from the left",
    notes: "",
  },
  {
    index: 1048,
    library: "ped",
    name: "CAR_pullout_RHS",
    frames: 168,
    duration: 2.8,
    description: "Pulling out a passanger from the right",
    notes: "",
  },
  {
    index: 1049,
    library: "ped",
    name: "CAR_Qjacked",
    frames: 198,
    duration: 3.3,
    description: "Getting jacked from the left",
    notes: "",
  },
  {
    index: 1050,
    library: "ped",
    name: "CAR_rolldoor",
    frames: 36,
    duration: 0.6,
    description: "Closing car door animation",
    notes: "",
  },
  {
    index: 1051,
    library: "ped",
    name: "CAR_rolldoorLO",
    frames: 36,
    duration: 0.6,
    description: "Closing car door animation",
    notes: "",
  },
  {
    index: 1052,
    library: "ped",
    name: "CAR_rollout_LHS",
    frames: 98,
    duration: 1.63,
    description: "Bailing out of a car from the left",
    notes: "",
  },
  {
    index: 1053,
    library: "ped",
    name: "CAR_rollout_RHS",
    frames: 76,
    duration: 1.27,
    description: "Bailing out of a car from the right",
    notes: "",
  },
  {
    index: 1054,
    library: "ped",
    name: "CAR_shuffle_RHS",
    frames: 24,
    duration: 0.4,
    description: "Shuffling to the right side",
    notes: "",
  },
  {
    index: 1055,
    library: "ped",
    name: "CAR_sit",
    frames: 2,
    duration: 0.03,
    description: "Sitting inside a car",
    notes: "",
  },
  {
    index: 1056,
    library: "ped",
    name: "CAR_sitp",
    frames: 2,
    duration: 0.03,
    description: "Sitting inside a car",
    notes: "",
  },
  {
    index: 1057,
    library: "ped",
    name: "CAR_sitpLO",
    frames: 2,
    duration: 0.03,
    description: "Sitting inside a car",
    notes: "",
  },
  {
    index: 1058,
    library: "ped",
    name: "CAR_sit_pro",
    frames: 2,
    duration: 0.03,
    description: "Sitting inside a car",
    notes: "",
  },
  {
    index: 1059,
    library: "ped",
    name: "CAR_sit_weak",
    frames: 2,
    duration: 0.03,
    description: "Sitting inside a car",
    notes: "",
  },
  {
    index: 1060,
    library: "ped",
    name: "CAR_tune_radio",
    frames: 38,
    duration: 0.63,
    description: "Changing radio station in a car",
    notes: "",
  },
  {
    index: 1061,
    library: "ped",
    name: "CLIMB_idle",
    frames: 48,
    duration: 0.8,
    description: "Hanging onto a wall idle",
    notes: "",
  },
  {
    index: 1062,
    library: "ped",
    name: "CLIMB_jump",
    frames: 34,
    duration: 0.57,
    description: "Jumping and hanging onto a wall",
    notes: "",
  },
  {
    index: 1063,
    library: "ped",
    name: "CLIMB_jump2fall",
    frames: 2,
    duration: 0.03,
    description: "Letting go after hanging",
    notes: "",
  },
  {
    index: 1064,
    library: "ped",
    name: "CLIMB_jump_B",
    frames: 58,
    duration: 0.97,
    description: "Vaulting over a wall",
    notes: "",
  },
  {
    index: 1065,
    library: "ped",
    name: "CLIMB_Pull",
    frames: 52,
    duration: 0.87,
    description: "Pulling self over object",
    notes: "",
  },
  {
    index: 1066,
    library: "ped",
    name: "CLIMB_Stand",
    frames: 48,
    duration: 0.8,
    description: "Standing after pulling",
    notes: "",
  },
  {
    index: 1067,
    library: "ped",
    name: "CLIMB_Stand_finish",
    frames: 12,
    duration: 0.2,
    description: "Standing after pulling",
    notes: "",
  },
  {
    index: 1068,
    library: "ped",
    name: "cower",
    frames: 48,
    duration: 0.8,
    description: "Cowering in fear animation",
    notes: "",
  },
  {
    index: 1069,
    library: "ped",
    name: "Crouch_Roll_L",
    frames: 56,
    duration: 0.93,
    description: "Left crouch roll",
    notes: "",
  },
  {
    index: 1070,
    library: "ped",
    name: "Crouch_Roll_R",
    frames: 56,
    duration: 0.93,
    description: "Right crouch roll",
    notes: "",
  },
  {
    index: 1071,
    library: "ped",
    name: "DAM_armL_frmBK",
    frames: 50,
    duration: 0.83,
    description: "Getting shot in the left arm",
    notes: "",
  },
  {
    index: 1072,
    library: "ped",
    name: "DAM_armL_frmFT",
    frames: 50,
    duration: 0.83,
    description: "Getting shot in the left arm",
    notes: "",
  },
  {
    index: 1073,
    library: "ped",
    name: "DAM_armL_frmLT",
    frames: 40,
    duration: 0.67,
    description: "Getting shot in the left arm",
    notes: "",
  },
  {
    index: 1074,
    library: "ped",
    name: "DAM_armR_frmBK",
    frames: 50,
    duration: 0.83,
    description: "Getting shot in the right arm",
    notes: "",
  },
  {
    index: 1075,
    library: "ped",
    name: "DAM_armR_frmFT",
    frames: 30,
    duration: 0.5,
    description: "Getting shot in the right arm",
    notes: "",
  },
  {
    index: 1076,
    library: "ped",
    name: "DAM_armR_frmRT",
    frames: 16,
    duration: 0.27,
    description: "Getting shot in the right arm",
    notes: "",
  },
  {
    index: 1077,
    library: "ped",
    name: "DAM_LegL_frmBK",
    frames: 50,
    duration: 0.83,
    description: "Getting shot in the left leg",
    notes: "",
  },
  {
    index: 1078,
    library: "ped",
    name: "DAM_LegL_frmFT",
    frames: 50,
    duration: 0.83,
    description: "Getting shot in the left leg",
    notes: "",
  },
  {
    index: 1079,
    library: "ped",
    name: "DAM_LegL_frmLT",
    frames: 50,
    duration: 0.83,
    description: "Getting shot in the left leg",
    notes: "",
  },
  {
    index: 1080,
    library: "ped",
    name: "DAM_LegR_frmBK",
    frames: 50,
    duration: 0.83,
    description: "Getting shot in the right leg",
    notes: "",
  },
  {
    index: 1081,
    library: "ped",
    name: "DAM_LegR_frmFT",
    frames: 50,
    duration: 0.83,
    description: "Getting shot in the right leg",
    notes: "",
  },
  {
    index: 1082,
    library: "ped",
    name: "DAM_LegR_frmRT",
    frames: 50,
    duration: 0.83,
    description: "Getting shot in the right leg",
    notes: "",
  },
  {
    index: 1083,
    library: "ped",
    name: "DAM_stomach_frmBK",
    frames: 50,
    duration: 0.83,
    description: "Getting shot in the stomach",
    notes: "",
  },
  {
    index: 1084,
    library: "ped",
    name: "DAM_stomach_frmFT",
    frames: 50,
    duration: 0.83,
    description: "Getting shot in the stomach",
    notes: "",
  },
  {
    index: 1085,
    library: "ped",
    name: "DAM_stomach_frmLT",
    frames: 50,
    duration: 0.83,
    description: "Getting shot in the stomach",
    notes: "",
  },
  {
    index: 1086,
    library: "ped",
    name: "DAM_stomach_frmRT",
    frames: 50,
    duration: 0.83,
    description: "Getting shot in the stomach",
    notes: "",
  },
  {
    index: 1087,
    library: "ped",
    name: "DOOR_LHinge_O",
    frames: 64,
    duration: 1.07,
    description: "Buggy animation",
    notes: "",
  },
  {
    index: 1088,
    library: "ped",
    name: "DOOR_RHinge_O",
    frames: 64,
    duration: 1.07,
    description: "Buggy animation",
    notes: "",
  },
  {
    index: 1089,
    library: "ped",
    name: "DrivebyL_L",
    frames: 12,
    duration: 0.2,
    description: "Drive by left",
    notes: "",
  },
  {
    index: 1090,
    library: "ped",
    name: "DrivebyL_R",
    frames: 12,
    duration: 0.2,
    description: "Drive by right",
    notes: "",
  },
  {
    index: 1091,
    library: "ped",
    name: "Driveby_L",
    frames: 12,
    duration: 0.2,
    description: "Drive by left",
    notes: "",
  },
  {
    index: 1092,
    library: "ped",
    name: "Driveby_R",
    frames: 12,
    duration: 0.2,
    description: "Drive by right",
    notes: "",
  },
  {
    index: 1093,
    library: "ped",
    name: "DRIVE_BOAT",
    frames: 2,
    duration: 0.03,
    description: "Boat driving",
    notes: "",
  },
  {
    index: 1094,
    library: "ped",
    name: "DRIVE_BOAT_back",
    frames: 6,
    duration: 0.1,
    description: "Reversing with a boat",
    notes: "",
  },
  {
    index: 1095,
    library: "ped",
    name: "DRIVE_BOAT_L",
    frames: 6,
    duration: 0.1,
    description: "Steering boat left",
    notes: "",
  },
  {
    index: 1096,
    library: "ped",
    name: "DRIVE_BOAT_R",
    frames: 6,
    duration: 0.1,
    description: "Steering boat right",
    notes: "",
  },
  {
    index: 1097,
    library: "ped",
    name: "Drive_L",
    frames: 8,
    duration: 0.13,
    description: "Steering left",
    notes: "",
  },
  {
    index: 1098,
    library: "ped",
    name: "Drive_LO_l",
    frames: 8,
    duration: 0.13,
    description: "Steering left",
    notes: "",
  },
  {
    index: 1099,
    library: "ped",
    name: "Drive_LO_R",
    frames: 8,
    duration: 0.13,
    description: "Steering right",
    notes: "",
  },
  {
    index: 1100,
    library: "ped",
    name: "Drive_L_pro",
    frames: 8,
    duration: 0.13,
    description: "Steering left with high skill",
    notes: "",
  },
  {
    index: 1101,
    library: "ped",
    name: "Drive_L_pro_slow",
    frames: 8,
    duration: 0.13,
    description: "Steering left with high skill",
    notes: "",
  },
  {
    index: 1102,
    library: "ped",
    name: "Drive_L_slow",
    frames: 8,
    duration: 0.13,
    description: "Steering left",
    notes: "",
  },
  {
    index: 1103,
    library: "ped",
    name: "Drive_L_weak",
    frames: 8,
    duration: 0.13,
    description: "Steering left with low skill",
    notes: "",
  },
  {
    index: 1104,
    library: "ped",
    name: "Drive_L_weak_slow",
    frames: 8,
    duration: 0.13,
    description: "Steering left with low skill",
    notes: "",
  },
  {
    index: 1105,
    library: "ped",
    name: "Drive_R",
    frames: 8,
    duration: 0.13,
    description: "Steering right",
    notes: "",
  },
  {
    index: 1106,
    library: "ped",
    name: "Drive_R_pro",
    frames: 8,
    duration: 0.13,
    description: "Steering right with high skill",
    notes: "",
  },
  {
    index: 1107,
    library: "ped",
    name: "Drive_R_pro_slow",
    frames: 8,
    duration: 0.13,
    description: "Steering right with high skill",
    notes: "",
  },
  {
    index: 1108,
    library: "ped",
    name: "Drive_R_slow",
    frames: 8,
    duration: 0.13,
    description: "Steering right",
    notes: "",
  },
  {
    index: 1109,
    library: "ped",
    name: "Drive_R_weak",
    frames: 8,
    duration: 0.13,
    description: "Steering right with low skill",
    notes: "",
  },
  {
    index: 1110,
    library: "ped",
    name: "Drive_R_weak_slow",
    frames: 8,
    duration: 0.13,
    description: "Steering right with low skill",
    notes: "",
  },
  {
    index: 1111,
    library: "ped",
    name: "Drive_truck",
    frames: 2,
    duration: 0.03,
    description: "Truck driving animation",
    notes: "",
  },
  {
    index: 1112,
    library: "ped",
    name: "DRIVE_truck_back",
    frames: 6,
    duration: 0.1,
    description: "Reversing with a truck",
    notes: "",
  },
  {
    index: 1113,
    library: "ped",
    name: "DRIVE_truck_L",
    frames: 8,
    duration: 0.13,
    description: "Steering left with a truck",
    notes: "",
  },
  {
    index: 1114,
    library: "ped",
    name: "DRIVE_truck_R",
    frames: 8,
    duration: 0.13,
    description: "Steering right with a truck",
    notes: "",
  },
  {
    index: 1115,
    library: "ped",
    name: "Drown",
    frames: 150,
    duration: 2.5,
    description: "Drowning animation",
    notes: "",
  },
  {
    index: 1116,
    library: "ped",
    name: "DUCK_cower",
    frames: 48,
    duration: 0.8,
    description: "Cowering animation",
    notes: "",
  },
  {
    index: 1117,
    library: "ped",
    name: "endchat_01",
    frames: 120,
    duration: 2,
    description: "End of chatting animation",
    notes: "",
  },
  {
    index: 1118,
    library: "ped",
    name: "endchat_02",
    frames: 120,
    duration: 2,
    description: "End of chatting animation",
    notes: "",
  },
  {
    index: 1119,
    library: "ped",
    name: "endchat_03",
    frames: 140,
    duration: 2.33,
    description: "Wave animation",
    notes: "",
  },
  {
    index: 1120,
    library: "ped",
    name: "EV_dive",
    frames: 140,
    duration: 2.33,
    description: "Dive away from danger",
    notes: "",
  },
  {
    index: 1121,
    library: "ped",
    name: "EV_step",
    frames: 64,
    duration: 1.07,
    description: "Stepping away from danger",
    notes: "",
  },
  {
    index: 1122,
    library: "ped",
    name: "facanger",
    frames: 8,
    duration: 0.13,
    description: "Anger face animation",
    notes: "",
  },
  {
    index: 1123,
    library: "ped",
    name: "facgum",
    frames: 62,
    duration: 1.03,
    description: "Chewing gum animation",
    notes: "",
  },
  {
    index: 1124,
    library: "ped",
    name: "facsurp",
    frames: 8,
    duration: 0.13,
    description: "Face talk animation",
    notes: "",
  },
  {
    index: 1125,
    library: "ped",
    name: "facsurpm",
    frames: 8,
    duration: 0.13,
    description: "Face talk animation",
    notes: "",
  },
  {
    index: 1126,
    library: "ped",
    name: "factalk",
    frames: 140,
    duration: 2.33,
    description: "Face talk animation",
    notes: "",
  },
  {
    index: 1127,
    library: "ped",
    name: "facurios",
    frames: 8,
    duration: 0.13,
    description: "Curious face animation",
    notes: "",
  },
  {
    index: 1128,
    library: "ped",
    name: "FALL_back",
    frames: 44,
    duration: 0.73,
    description: "Falling while facing up",
    notes: "",
  },
  {
    index: 1129,
    library: "ped",
    name: "FALL_collapse",
    frames: 60,
    duration: 1,
    description: "Absorbing damage from low fall",
    notes: "",
  },
  {
    index: 1130,
    library: "ped",
    name: "FALL_fall",
    frames: 44,
    duration: 0.73,
    description: "Falling animation",
    notes: "",
  },
  {
    index: 1131,
    library: "ped",
    name: "FALL_front",
    frames: 44,
    duration: 0.73,
    description: "Falling while facing down",
    notes: "",
  },
  {
    index: 1132,
    library: "ped",
    name: "FALL_glide",
    frames: 48,
    duration: 0.8,
    description: "Fall gliding",
    notes: "",
  },
  {
    index: 1133,
    library: "ped",
    name: "FALL_land",
    frames: 28,
    duration: 0.47,
    description: "Soft impack from fall",
    notes: "",
  },
  {
    index: 1134,
    library: "ped",
    name: "FALL_skyDive",
    frames: 80,
    duration: 1.33,
    description: "Skydiving animation",
    notes: "",
  },
  {
    index: 1135,
    library: "ped",
    name: "Fight2Idle",
    frames: 20,
    duration: 0.33,
    description: "Fighting idle",
    notes: "",
  },
  {
    index: 1136,
    library: "ped",
    name: "FightA_1",
    frames: 26,
    duration: 0.43,
    description: "Punch animation",
    notes: "",
  },
  {
    index: 1137,
    library: "ped",
    name: "FightA_2",
    frames: 46,
    duration: 0.77,
    description: "Punch animation",
    notes: "",
  },
  {
    index: 1138,
    library: "ped",
    name: "FightA_3",
    frames: 52,
    duration: 0.87,
    description: "Punch animation",
    notes: "",
  },
  {
    index: 1139,
    library: "ped",
    name: "FightA_block",
    frames: 28,
    duration: 0.47,
    description: "Punch block",
    notes: "",
  },
  {
    index: 1140,
    library: "ped",
    name: "FightA_G",
    frames: 56,
    duration: 0.93,
    description: "Kicking downed opponent",
    notes: "",
  },
  {
    index: 1141,
    library: "ped",
    name: "FightA_M",
    frames: 24,
    duration: 0.4,
    description: "Running attack",
    notes: "",
  },
  {
    index: 1142,
    library: "ped",
    name: "FIGHTIDLE",
    frames: 78,
    duration: 1.3,
    description: "Fighting idle",
    notes: "",
  },
  {
    index: 1143,
    library: "ped",
    name: "FightShB",
    frames: 28,
    duration: 0.47,
    description: "Pulling back while fighting",
    notes: "",
  },
  {
    index: 1144,
    library: "ped",
    name: "FightShF",
    frames: 32,
    duration: 0.53,
    description: "Going forward while fighting",
    notes: "",
  },
  {
    index: 1145,
    library: "ped",
    name: "FightSh_BWD",
    frames: 40,
    duration: 0.67,
    description: "Going backwards while fighting",
    notes: "",
  },
  {
    index: 1146,
    library: "ped",
    name: "FightSh_FWD",
    frames: 40,
    duration: 0.67,
    description: "Going forward while fighting",
    notes: "",
  },
  {
    index: 1147,
    library: "ped",
    name: "FightSh_Left",
    frames: 40,
    duration: 0.67,
    description: "Going left while fighting",
    notes: "",
  },
  {
    index: 1148,
    library: "ped",
    name: "FightSh_Right",
    frames: 40,
    duration: 0.67,
    description: "Going right while fighting",
    notes: "",
  },
  {
    index: 1149,
    library: "ped",
    name: "flee_lkaround_01",
    frames: 120,
    duration: 2,
    description: "Looking around while fleeing",
    notes: "",
  },
  {
    index: 1150,
    library: "ped",
    name: "FLOOR_hit",
    frames: 22,
    duration: 0.37,
    description: "Getting hit on the floor while lying on back",
    notes: "",
  },
  {
    index: 1151,
    library: "ped",
    name: "FLOOR_hit_f",
    frames: 24,
    duration: 0.4,
    description: "Getting hit on the floor while lying on stomach",
    notes: "",
  },
  {
    index: 1152,
    library: "ped",
    name: "fucku",
    frames: 80,
    duration: 1.33,
    description: "Giving the finger animation",
    notes: "",
  },
  {
    index: 1153,
    library: "ped",
    name: "gang_gunstand",
    frames: 2,
    duration: 0.03,
    description: "Aiming a gun",
    notes: "",
  },
  {
    index: 1154,
    library: "ped",
    name: "gas_cwr",
    frames: 60,
    duration: 1,
    description: "Choking on spray/tear gas",
    notes: "",
  },
  {
    index: 1155,
    library: "ped",
    name: "getup",
    frames: 82,
    duration: 1.37,
    description: "Getting up",
    notes: "",
  },
  {
    index: 1156,
    library: "ped",
    name: "getup_front",
    frames: 82,
    duration: 1.37,
    description: "Getting up from the front",
    notes: "",
  },
  {
    index: 1157,
    library: "ped",
    name: "gum_eat",
    frames: 320,
    duration: 5.33,
    description: "Eating a gum",
    notes: "",
  },
  {
    index: 1158,
    library: "ped",
    name: "GunCrouchBwd",
    frames: 60,
    duration: 1,
    description: "Crouching backwards with a gun",
    notes: "",
  },
  {
    index: 1159,
    library: "ped",
    name: "GunCrouchFwd",
    frames: 44,
    duration: 0.73,
    description: "Crouching forward with a gun",
    notes: "",
  },
  {
    index: 1160,
    library: "ped",
    name: "GunMove_BWD",
    frames: 62,
    duration: 1.03,
    description: "Moving backwards with a gun",
    notes: "",
  },
  {
    index: 1161,
    library: "ped",
    name: "GunMove_FWD",
    frames: 60,
    duration: 1,
    description: "Moving forward with a gun",
    notes: "",
  },
  {
    index: 1162,
    library: "ped",
    name: "GunMove_L",
    frames: 60,
    duration: 1,
    description: "Moving left with a gun",
    notes: "",
  },
  {
    index: 1163,
    library: "ped",
    name: "GunMove_R",
    frames: 60,
    duration: 1,
    description: "Moving right with a gun",
    notes: "",
  },
  {
    index: 1164,
    library: "ped",
    name: "Gun_2_IDLE",
    frames: 16,
    duration: 0.27,
    description: "Holding rifle",
    notes: "",
  },
  {
    index: 1165,
    library: "ped",
    name: "GUN_BUTT",
    frames: 26,
    duration: 0.43,
    description: "Gun whip",
    notes: "",
  },
  {
    index: 1166,
    library: "ped",
    name: "GUN_BUTT_crouch",
    frames: 26,
    duration: 0.43,
    description: "Gun whip",
    notes: "",
  },
  {
    index: 1167,
    library: "ped",
    name: "Gun_stand",
    frames: 2,
    duration: 0.03,
    description: "Holding rifle",
    notes: "",
  },
  {
    index: 1168,
    library: "ped",
    name: "handscower",
    frames: 116,
    duration: 1.93,
    description: "Scared and moving backwards",
    notes: "",
  },
  {
    index: 1169,
    library: "ped",
    name: "handsup",
    frames: 36,
    duration: 0.6,
    description: "Putting your hands up",
    notes: "",
  },
  {
    index: 1170,
    library: "ped",
    name: "HitA_1",
    frames: 18,
    duration: 0.3,
    description: "Getting hit",
    notes: "",
  },
  {
    index: 1171,
    library: "ped",
    name: "HitA_2",
    frames: 32,
    duration: 0.53,
    description: "Getting hit",
    notes: "",
  },
  {
    index: 1172,
    library: "ped",
    name: "HitA_3",
    frames: 34,
    duration: 0.57,
    description: "Getting hit",
    notes: "",
  },
  {
    index: 1173,
    library: "ped",
    name: "HIT_back",
    frames: 30,
    duration: 0.5,
    description: "Getting hit from the back",
    notes: "",
  },
  {
    index: 1174,
    library: "ped",
    name: "HIT_behind",
    frames: 40,
    duration: 0.67,
    description: "Getting hit from behind",
    notes: "",
  },
  {
    index: 1175,
    library: "ped",
    name: "HIT_front",
    frames: 36,
    duration: 0.6,
    description: "Getting hit from the front",
    notes: "",
  },
  {
    index: 1176,
    library: "ped",
    name: "HIT_GUN_BUTT",
    frames: 30,
    duration: 0.5,
    description: "Getting hit by a gun",
    notes: "",
  },
  {
    index: 1177,
    library: "ped",
    name: "HIT_L",
    frames: 42,
    duration: 0.7,
    description: "Getting hit from the left",
    notes: "",
  },
  {
    index: 1178,
    library: "ped",
    name: "HIT_R",
    frames: 36,
    duration: 0.6,
    description: "Getting hit from the right",
    notes: "",
  },
  {
    index: 1179,
    library: "ped",
    name: "HIT_walk",
    frames: 20,
    duration: 0.33,
    description: "Getting hit while walking",
    notes: "",
  },
  {
    index: 1180,
    library: "ped",
    name: "HIT_wall",
    frames: 42,
    duration: 0.7,
    description: "Hitting a wall",
    notes: "",
  },
  {
    index: 1181,
    library: "ped",
    name: "Idlestance_fat",
    frames: 100,
    duration: 1.67,
    description: "Idle while fat",
    notes: "",
  },
  {
    index: 1182,
    library: "ped",
    name: "idlestance_old",
    frames: 120,
    duration: 2,
    description: "Idle while old",
    notes: "",
  },
  {
    index: 1183,
    library: "ped",
    name: "IDLE_armed",
    frames: 88,
    duration: 1.47,
    description: "Idle while holding a rifle",
    notes: "",
  },
  {
    index: 1184,
    library: "ped",
    name: "IDLE_chat",
    frames: 400,
    duration: 6.67,
    description: "Moving hands while chatting",
    notes: "",
  },
  {
    index: 1185,
    library: "ped",
    name: "IDLE_csaw",
    frames: 92,
    duration: 1.53,
    description: "Holding a chainsaw",
    notes: "",
  },
  {
    index: 1186,
    library: "ped",
    name: "Idle_Gang1",
    frames: 100,
    duration: 1.67,
    description: "Idle of gangmembers",
    notes: "",
  },
  {
    index: 1187,
    library: "ped",
    name: "IDLE_HBHB",
    frames: 160,
    duration: 2.67,
    description: "Idle when examining",
    notes: "",
  },
  {
    index: 1188,
    library: "ped",
    name: "IDLE_ROCKET",
    frames: 94,
    duration: 1.57,
    description: "Holding a rocket launcher",
    notes: "",
  },
  {
    index: 1189,
    library: "ped",
    name: "IDLE_stance",
    frames: 90,
    duration: 1.5,
    description: "Normal idle standing animation",
    notes: "",
  },
  {
    index: 1190,
    library: "ped",
    name: "IDLE_taxi",
    frames: 52,
    duration: 0.87,
    description: "Calling for a cab",
    notes: "",
  },
  {
    index: 1191,
    library: "ped",
    name: "IDLE_tired",
    frames: 60,
    duration: 1,
    description: "Exhausted out of breath animation",
    notes: "",
  },
  {
    index: 1192,
    library: "ped",
    name: "Jetpack_Idle",
    frames: 2,
    duration: 0.03,
    description: "Holding a jetpack",
    notes: "",
  },
  {
    index: 1193,
    library: "ped",
    name: "JOG_femaleA",
    frames: 46,
    duration: 0.77,
    description: "Female jogging",
    notes: "",
  },
  {
    index: 1194,
    library: "ped",
    name: "JOG_maleA",
    frames: 46,
    duration: 0.77,
    description: "Male jogging",
    notes: "",
  },
  {
    index: 1195,
    library: "ped",
    name: "JUMP_glide",
    frames: 30,
    duration: 0.5,
    description: "Mid-air after jumping",
    notes: "",
  },
  {
    index: 1196,
    library: "ped",
    name: "JUMP_land",
    frames: 14,
    duration: 0.23,
    description: "Landing after a jump",
    notes: "",
  },
  {
    index: 1197,
    library: "ped",
    name: "JUMP_launch",
    frames: 12,
    duration: 0.2,
    description: "Start of jump (left leg)",
    notes: "",
  },
  {
    index: 1198,
    library: "ped",
    name: "JUMP_launch_R",
    frames: 12,
    duration: 0.2,
    description: "Start of jump (right leg)",
    notes: "",
  },
  {
    index: 1199,
    library: "ped",
    name: "KART_drive",
    frames: 2,
    duration: 0.03,
    description: "Go-Kart-driving-animation",
    notes: "",
  },
  {
    index: 1200,
    library: "ped",
    name: "KART_L",
    frames: 8,
    duration: 0.13,
    description: "Leaning left while driving a Go-Kart",
    notes: "",
  },
  {
    index: 1201,
    library: "ped",
    name: "KART_LB",
    frames: 2,
    duration: 0.03,
    description: "Go-Kart-driving-animation",
    notes: "",
  },
  {
    index: 1202,
    library: "ped",
    name: "KART_R",
    frames: 8,
    duration: 0.13,
    description: "Leaning right while driving a Go-Kart",
    notes: "",
  },
  {
    index: 1203,
    library: "ped",
    name: "KD_left",
    frames: 54,
    duration: 0.9,
    description: "Dying during an explosion",
    notes: "",
  },
  {
    index: 1204,
    library: "ped",
    name: "KD_right",
    frames: 54,
    duration: 0.9,
    description: "Dying during an explosion",
    notes: "",
  },
  {
    index: 1205,
    library: "ped",
    name: "KO_shot_face",
    frames: 126,
    duration: 2.1,
    description: "Holding face while dying",
    notes: "",
  },
  {
    index: 1206,
    library: "ped",
    name: "KO_shot_front",
    frames: 34,
    duration: 0.57,
    description: "Falling forward and dying",
    notes: "",
  },
  {
    index: 1207,
    library: "ped",
    name: "KO_shot_stom",
    frames: 190,
    duration: 3.17,
    description: "Holding stomach while dying",
    notes: "",
  },
  {
    index: 1208,
    library: "ped",
    name: "KO_skid_back",
    frames: 58,
    duration: 0.97,
    description: "Falling forward and dying",
    notes: "",
  },
  {
    index: 1209,
    library: "ped",
    name: "KO_skid_front",
    frames: 68,
    duration: 1.13,
    description: "Falling backward and dying",
    notes: "",
  },
  {
    index: 1210,
    library: "ped",
    name: "KO_spin_L",
    frames: 52,
    duration: 0.87,
    description: "Spinning left and dying",
    notes: "",
  },
  {
    index: 1211,
    library: "ped",
    name: "KO_spin_R",
    frames: 56,
    duration: 0.93,
    description: "Spinning right and dying",
    notes: "",
  },
  {
    index: 1212,
    library: "ped",
    name: "pass_Smoke_in_car",
    frames: 104,
    duration: 1.73,
    description: "Smoking in a car",
    notes: "",
  },
  {
    index: 1213,
    library: "ped",
    name: "phone_in",
    frames: 140,
    duration: 2.33,
    description: "Picking up the phone",
    notes: "",
  },
  {
    index: 1214,
    library: "ped",
    name: "phone_out",
    frames: 120,
    duration: 2,
    description: "Hanging up the phone",
    notes: "",
  },
  {
    index: 1215,
    library: "ped",
    name: "phone_talk",
    frames: 120,
    duration: 2,
    description: "Talking on phone",
    notes: "",
  },
  {
    index: 1216,
    library: "ped",
    name: "Player_Sneak",
    frames: 80,
    duration: 1.33,
    description: "Standing sneak animation",
    notes: "",
  },
  {
    index: 1217,
    library: "ped",
    name: "Player_Sneak_walkstart",
    frames: 18,
    duration: 0.3,
    description: "Start of standing sneak animation",
    notes: "",
  },
  {
    index: 1218,
    library: "ped",
    name: "roadcross",
    frames: 120,
    duration: 2,
    description: "Looking right and left before crossing road",
    notes: "",
  },
  {
    index: 1219,
    library: "ped",
    name: "roadcross_female",
    frames: 240,
    duration: 4,
    description: "Looking right and left before crossing road",
    notes: "",
  },
  {
    index: 1220,
    library: "ped",
    name: "roadcross_gang",
    frames: 120,
    duration: 2,
    description: "Looking right and left before crossing road",
    notes: "",
  },
  {
    index: 1221,
    library: "ped",
    name: "roadcross_old",
    frames: 240,
    duration: 4,
    description: "Looking right and left before crossing road",
    notes: "",
  },
  {
    index: 1222,
    library: "ped",
    name: "run_1armed",
    frames: 46,
    duration: 0.77,
    description: "Player jog",
    notes: "",
  },
  {
    index: 1223,
    library: "ped",
    name: "run_armed",
    frames: 42,
    duration: 0.7,
    description: "Jog with assault rifle",
    notes: "",
  },
  {
    index: 1224,
    library: "ped",
    name: "run_civi",
    frames: 44,
    duration: 0.73,
    description: "Ped jog",
    notes: "",
  },
  {
    index: 1225,
    library: "ped",
    name: "run_csaw",
    frames: 42,
    duration: 0.7,
    description: "Jogging with chainsaw",
    notes: "",
  },
  {
    index: 1226,
    library: "ped",
    name: "run_fat",
    frames: 48,
    duration: 0.8,
    description: "Fat jog",
    notes: "",
  },
  {
    index: 1227,
    library: "ped",
    name: "run_fatold",
    frames: 48,
    duration: 0.8,
    description: "Old fat jog",
    notes: "",
  },
  {
    index: 1228,
    library: "ped",
    name: "run_gang1",
    frames: 50,
    duration: 0.83,
    description: "Gang jog",
    notes: "",
  },
  {
    index: 1229,
    library: "ped",
    name: "run_left",
    frames: 40,
    duration: 0.67,
    description: "Jog to the left",
    notes: "",
  },
  {
    index: 1230,
    library: "ped",
    name: "run_old",
    frames: 48,
    duration: 0.8,
    description: "Old man jog",
    notes: "",
  },
  {
    index: 1231,
    library: "ped",
    name: "run_player",
    frames: 44,
    duration: 0.73,
    description: "Player jog",
    notes: "",
  },
  {
    index: 1232,
    library: "ped",
    name: "run_right",
    frames: 40,
    duration: 0.67,
    description: "Jog to the right",
    notes: "",
  },
  {
    index: 1233,
    library: "ped",
    name: "run_rocket",
    frames: 46,
    duration: 0.77,
    description: "Jog with rocket launcher",
    notes: "",
  },
  {
    index: 1234,
    library: "ped",
    name: "Run_stop",
    frames: 52,
    duration: 0.87,
    description: "Stop jogging",
    notes: "",
  },
  {
    index: 1235,
    library: "ped",
    name: "Run_stopR",
    frames: 48,
    duration: 0.8,
    description: "Stop jogging",
    notes: "",
  },
  {
    index: 1236,
    library: "ped",
    name: "Run_Wuzi",
    frames: 46,
    duration: 0.77,
    description: "Jog with hand placed out in front",
    notes: "",
  },
  {
    index: 1237,
    library: "ped",
    name: "SEAT_down",
    frames: 90,
    duration: 1.5,
    description: "Sitting down",
    notes: "",
  },
  {
    index: 1238,
    library: "ped",
    name: "SEAT_idle",
    frames: 120,
    duration: 2,
    description: "Sitting down",
    notes: "",
  },
  {
    index: 1239,
    library: "ped",
    name: "SEAT_up",
    frames: 70,
    duration: 1.17,
    description: "Standing up",
    notes: "",
  },
  {
    index: 1240,
    library: "ped",
    name: "SHOT_leftP",
    frames: 18,
    duration: 0.3,
    description: "Getting shot from the left",
    notes: "",
  },
  {
    index: 1241,
    library: "ped",
    name: "SHOT_partial",
    frames: 22,
    duration: 0.37,
    description: "Getting shot from the front",
    notes: "",
  },
  {
    index: 1242,
    library: "ped",
    name: "SHOT_partial_B",
    frames: 20,
    duration: 0.33,
    description: "Getting shot from behind",
    notes: "",
  },
  {
    index: 1243,
    library: "ped",
    name: "SHOT_rightP",
    frames: 20,
    duration: 0.33,
    description: "Getting shot from the right",
    notes: "",
  },
  {
    index: 1244,
    library: "ped",
    name: "Shove_Partial",
    frames: 32,
    duration: 0.53,
    description: "Shoving someone away",
    notes: "",
  },
  {
    index: 1245,
    library: "ped",
    name: "Smoke_in_car",
    frames: 104,
    duration: 1.73,
    description: "Smoking in a car",
    notes: "",
  },
  {
    index: 1246,
    library: "ped",
    name: "sprint_civi",
    frames: 32,
    duration: 0.53,
    description: "Player sprint",
    notes: "",
  },
  {
    index: 1247,
    library: "ped",
    name: "sprint_panic",
    frames: 36,
    duration: 0.6,
    description: "NPC sprint",
    notes: "",
  },
  {
    index: 1248,
    library: "ped",
    name: "Sprint_Wuzi",
    frames: 40,
    duration: 0.67,
    description: "Sprinting while holding hand forward",
    notes: "",
  },
  {
    index: 1249,
    library: "ped",
    name: "swat_run",
    frames: 40,
    duration: 0.67,
    description: "Police jog",
    notes: "",
  },
  {
    index: 1250,
    library: "ped",
    name: "Swim_Tread",
    frames: 78,
    duration: 1.3,
    description: "Idle swimming animation",
    notes: "",
  },
  {
    index: 1251,
    library: "ped",
    name: "Tap_hand",
    frames: 2,
    duration: 0.03,
    description: "Tapping hand on window (left side)",
    notes: "",
  },
  {
    index: 1252,
    library: "ped",
    name: "Tap_handP",
    frames: 2,
    duration: 0.03,
    description: "Tapping hand on window (right side)",
    notes: "",
  },
  {
    index: 1253,
    library: "ped",
    name: "turn_180",
    frames: 38,
    duration: 0.63,
    description: "Turning around",
    notes: "",
  },
  {
    index: 1254,
    library: "ped",
    name: "Turn_L",
    frames: 48,
    duration: 0.8,
    description: "Turning left",
    notes: "",
  },
  {
    index: 1255,
    library: "ped",
    name: "Turn_R",
    frames: 48,
    duration: 0.8,
    description: "Turning right",
    notes: "",
  },
  {
    index: 1256,
    library: "ped",
    name: "WALK_armed",
    frames: 64,
    duration: 1.07,
    description: "Slow walking with a weapon",
    notes: "",
  },
  {
    index: 1257,
    library: "ped",
    name: "WALK_civi",
    frames: 68,
    duration: 1.13,
    description: "NPC slow walk",
    notes: "",
  },
  {
    index: 1258,
    library: "ped",
    name: "WALK_csaw",
    frames: 64,
    duration: 1.07,
    description: "Slow walk with chainsaw",
    notes: "",
  },
  {
    index: 1259,
    library: "ped",
    name: "Walk_DoorPartial",
    frames: 48,
    duration: 0.8,
    description: "Opening a door",
    notes: "",
  },
  {
    index: 1260,
    library: "ped",
    name: "WALK_drunk",
    frames: 236,
    duration: 3.93,
    description: "Drunk walk",
    notes: "",
  },
  {
    index: 1261,
    library: "ped",
    name: "WALK_fat",
    frames: 80,
    duration: 1.33,
    description: "Fat walk",
    notes: "",
  },
  {
    index: 1262,
    library: "ped",
    name: "WALK_fatold",
    frames: 70,
    duration: 1.17,
    description: "Fat and old walk",
    notes: "",
  },
  {
    index: 1263,
    library: "ped",
    name: "WALK_gang1",
    frames: 84,
    duration: 1.4,
    description: "Gang walk",
    notes: "",
  },
  {
    index: 1264,
    library: "ped",
    name: "WALK_gang2",
    frames: 84,
    duration: 1.4,
    description: "Gang walk",
    notes: "",
  },
  {
    index: 1265,
    library: "ped",
    name: "WALK_old",
    frames: 84,
    duration: 1.4,
    description: "Old walk",
    notes: "",
  },
  {
    index: 1266,
    library: "ped",
    name: "WALK_player",
    frames: 72,
    duration: 1.2,
    description: "Player walk",
    notes: "",
  },
  {
    index: 1267,
    library: "ped",
    name: "WALK_rocket",
    frames: 64,
    duration: 1.07,
    description: "Walking with a rocket",
    notes: "",
  },
  {
    index: 1268,
    library: "ped",
    name: "WALK_shuffle",
    frames: 72,
    duration: 1.2,
    description: "Walking with a buckle",
    notes: "",
  },
  {
    index: 1269,
    library: "ped",
    name: "WALK_start",
    frames: 16,
    duration: 0.27,
    description: "Start of walk",
    notes: "",
  },
  {
    index: 1270,
    library: "ped",
    name: "WALK_start_armed",
    frames: 12,
    duration: 0.2,
    description: "Start of walk with weapon",
    notes: "",
  },
  {
    index: 1271,
    library: "ped",
    name: "WALK_start_csaw",
    frames: 12,
    duration: 0.2,
    description: "Start of walk with chainsaw",
    notes: "",
  },
  {
    index: 1272,
    library: "ped",
    name: "WALK_start_rocket",
    frames: 12,
    duration: 0.2,
    description: "Start of walk with rocket launcher",
    notes: "",
  },
  {
    index: 1273,
    library: "ped",
    name: "Walk_Wuzi",
    frames: 70,
    duration: 1.17,
    description: "Start of walk with hand forward",
    notes: "",
  },
  {
    index: 1274,
    library: "ped",
    name: "WEAPON_crouch",
    frames: 48,
    duration: 0.8,
    description: "Crouching with a weapon",
    notes: "",
  },
  {
    index: 1275,
    library: "ped",
    name: "woman_idlestance",
    frames: 320,
    duration: 5.33,
    description: "Woman's idle stance",
    notes: "",
  },
  {
    index: 1276,
    library: "ped",
    name: "woman_run",
    frames: 46,
    duration: 0.77,
    description: "Woman run animation",
    notes: "",
  },
  {
    index: 1277,
    library: "ped",
    name: "WOMAN_runbusy",
    frames: 40,
    duration: 0.67,
    description: "Busy woman run animation",
    notes: "",
  },
  {
    index: 1278,
    library: "ped",
    name: "WOMAN_runfatold",
    frames: 72,
    duration: 1.2,
    description: "Fat and old woman run animation",
    notes: "",
  },
  {
    index: 1279,
    library: "ped",
    name: "woman_runpanic",
    frames: 36,
    duration: 0.6,
    description: "Woman panic run",
    notes: "",
  },
  {
    index: 1280,
    library: "ped",
    name: "WOMAN_runsexy",
    frames: 42,
    duration: 0.7,
    description: "Sexy woman run",
    notes: "",
  },
  {
    index: 1281,
    library: "ped",
    name: "WOMAN_walkbusy",
    frames: 60,
    duration: 1,
    description: "Busy woman walk",
    notes: "",
  },
  {
    index: 1282,
    library: "ped",
    name: "WOMAN_walkfatold",
    frames: 72,
    duration: 1.2,
    description: "Fat and old woman walk",
    notes: "",
  },
  {
    index: 1283,
    library: "ped",
    name: "WOMAN_walknorm",
    frames: 68,
    duration: 1.13,
    description: "Normal woman walk",
    notes: "",
  },
  {
    index: 1284,
    library: "ped",
    name: "WOMAN_walkold",
    frames: 72,
    duration: 1.2,
    description: "Old woman walk",
    notes: "",
  },
  {
    index: 1285,
    library: "ped",
    name: "WOMAN_walkpro",
    frames: 80,
    duration: 1.33,
    description: "Prostitute walk",
    notes: "",
  },
  {
    index: 1286,
    library: "ped",
    name: "WOMAN_walksexy",
    frames: 70,
    duration: 1.17,
    description: "Sexy woman walk",
    notes: "",
  },
  {
    index: 1287,
    library: "ped",
    name: "WOMAN_walkshop",
    frames: 58,
    duration: 0.97,
    description: "Woman shop walk",
    notes: "",
  },
  {
    index: 1288,
    library: "ped",
    name: "XPRESSscratch",
    frames: 238,
    duration: 3.97,
    description: "Looking around idle animation",
    notes: "",
  },
  {
    index: 1289,
    library: "PLAYER_DVBYS",
    name: "Plyr_DrivebyBwd",
    frames: 50,
    duration: 0.83,
    description: "Drive-by backward",
    notes: "",
  },
  {
    index: 1290,
    library: "PLAYER_DVBYS",
    name: "Plyr_DrivebyFwd",
    frames: 50,
    duration: 0.83,
    description: "Drive-by forward",
    notes: "",
  },
  {
    index: 1291,
    library: "PLAYER_DVBYS",
    name: "Plyr_DrivebyLHS",
    frames: 50,
    duration: 0.83,
    description: "Drive-by left",
    notes: "",
  },
  {
    index: 1292,
    library: "PLAYER_DVBYS",
    name: "Plyr_DrivebyRHS",
    frames: 50,
    duration: 0.83,
    description: "Drive-by right",
    notes: "",
  },
  {
    index: 1293,
    library: "PLAYIDLES",
    name: "shift",
    frames: 216,
    duration: 3.6,
    description: "One of CJ's idle animations",
    notes: "",
  },
  {
    index: 1294,
    library: "PLAYIDLES",
    name: "shldr",
    frames: 130,
    duration: 2.17,
    description: "One of CJ's idle animations",
    notes: "",
  },
  {
    index: 1295,
    library: "PLAYIDLES",
    name: "stretch",
    frames: 276,
    duration: 4.6,
    description: "One of CJ's idle animations",
    notes: "",
  },
  {
    index: 1296,
    library: "PLAYIDLES",
    name: "strleg",
    frames: 220,
    duration: 3.67,
    description: "One of CJ's idle animations",
    notes: "",
  },
  {
    index: 1297,
    library: "PLAYIDLES",
    name: "time",
    frames: 312,
    duration: 5.2,
    description: "One of CJ's idle animations",
    notes: "",
  },
  {
    index: 1298,
    library: "POLICE",
    name: "CopTraf_Away",
    frames: 88,
    duration: 1.47,
    description: "Cop signalling traffic to move away",
    notes: "",
  },
  {
    index: 1299,
    library: "POLICE",
    name: "CopTraf_Come",
    frames: 172,
    duration: 2.87,
    description: "Cop signalling traffic to come to him",
    notes: "",
  },
  {
    index: 1300,
    library: "POLICE",
    name: "CopTraf_Left",
    frames: 120,
    duration: 2,
    description: "Cop signalling traffic to move to the left",
    notes: "",
  },
  {
    index: 1301,
    library: "POLICE",
    name: "CopTraf_Stop",
    frames: 120,
    duration: 2,
    description: "Cop signalling traffic to stop",
    notes: "",
  },
  {
    index: 1302,
    library: "POLICE",
    name: "COP_getoutcar_LHS",
    frames: 50,
    duration: 0.83,
    description: "Getting out the car and aiming",
    notes: "",
  },
  {
    index: 1303,
    library: "POLICE",
    name: "Cop_move_FWD",
    frames: 60,
    duration: 1,
    description: "Walking forward while aiming",
    notes: "",
  },
  {
    index: 1304,
    library: "POLICE",
    name: "crm_drgbst_01",
    frames: 1114,
    duration: 18.57,
    description: "Thrown onto car by officer",
    notes: "",
  },
  {
    index: 1305,
    library: "POLICE",
    name: "Door_Kick",
    frames: 80,
    duration: 1.33,
    description: "Kicking down a door",
    notes: "",
  },
  {
    index: 1306,
    library: "POLICE",
    name: "plc_drgbst_01",
    frames: 1236,
    duration: 20.6,
    description: "Officer arresting someone",
    notes: "",
  },
  {
    index: 1307,
    library: "POLICE",
    name: "plc_drgbst_02",
    frames: 454,
    duration: 7.57,
    description: "Officer searching through trunk",
    notes: "",
  },
  {
    index: 1308,
    library: "POOL",
    name: "POOL_ChalkCue",
    frames: 290,
    duration: 4.83,
    description: "Chalking pool cue",
    notes: "",
  },
  {
    index: 1309,
    library: "POOL",
    name: "POOL_Idle_Stance",
    frames: 120,
    duration: 2,
    description: "Idle with a pool cue",
    notes: "",
  },
  {
    index: 1310,
    library: "POOL",
    name: "POOL_Long_Shot",
    frames: 100,
    duration: 1.67,
    description: "Pool long shot",
    notes: "",
  },
  {
    index: 1311,
    library: "POOL",
    name: "POOL_Long_Shot_O",
    frames: 100,
    duration: 1.67,
    description: "Blank animation",
    notes: "",
  },
  {
    index: 1312,
    library: "POOL",
    name: "POOL_Long_Start",
    frames: 40,
    duration: 0.67,
    description: "Start of long shot pool",
    notes: "",
  },
  {
    index: 1313,
    library: "POOL",
    name: "POOL_Long_Start_O",
    frames: 40,
    duration: 0.67,
    description: "Blank animation",
    notes: "",
  },
  {
    index: 1314,
    library: "POOL",
    name: "POOL_Med_Shot",
    frames: 100,
    duration: 1.67,
    description: "Medium pool shot",
    notes: "",
  },
  {
    index: 1315,
    library: "POOL",
    name: "POOL_Med_Shot_O",
    frames: 100,
    duration: 1.67,
    description: "Blank animation",
    notes: "",
  },
  {
    index: 1316,
    library: "POOL",
    name: "POOL_Med_Start",
    frames: 40,
    duration: 0.67,
    description: "Start of medium pool shot",
    notes: "",
  },
  {
    index: 1317,
    library: "POOL",
    name: "POOL_Med_Start_O",
    frames: 40,
    duration: 0.67,
    description: "Blank animation",
    notes: "",
  },
  {
    index: 1318,
    library: "POOL",
    name: "POOL_Place_White",
    frames: 150,
    duration: 2.5,
    description: "Placing the white ball",
    notes: "",
  },
  {
    index: 1319,
    library: "POOL",
    name: "POOL_Short_Shot",
    frames: 100,
    duration: 1.67,
    description: "Short pool shot",
    notes: "",
  },
  {
    index: 1320,
    library: "POOL",
    name: "POOL_Short_Shot_O",
    frames: 100,
    duration: 1.67,
    description: "Blank animation",
    notes: "",
  },
  {
    index: 1321,
    library: "POOL",
    name: "POOL_Short_Start",
    frames: 40,
    duration: 0.67,
    description: "Start of short pool shot",
    notes: "",
  },
  {
    index: 1322,
    library: "POOL",
    name: "POOL_Short_Start_O",
    frames: 40,
    duration: 0.67,
    description: "Blank animation",
    notes: "",
  },
  {
    index: 1323,
    library: "POOL",
    name: "POOL_Walk",
    frames: 76,
    duration: 1.27,
    description: "Pool walking",
    notes: "",
  },
  {
    index: 1324,
    library: "POOL",
    name: "POOL_Walk_Start",
    frames: 12,
    duration: 0.2,
    description: "Start of pool walking",
    notes: "",
  },
  {
    index: 1325,
    library: "POOL",
    name: "POOL_XLong_Shot",
    frames: 100,
    duration: 1.67,
    description: "Extra long pool shot",
    notes: "",
  },
  {
    index: 1326,
    library: "POOL",
    name: "POOL_XLong_Shot_O",
    frames: 100,
    duration: 1.67,
    description: "Blank animation",
    notes: "",
  },
  {
    index: 1327,
    library: "POOL",
    name: "POOL_XLong_Start",
    frames: 40,
    duration: 0.67,
    description: "Start of extra long pool shot",
    notes: "",
  },
  {
    index: 1328,
    library: "POOL",
    name: "POOL_XLong_Start_O",
    frames: 40,
    duration: 0.67,
    description: "Blank animation",
    notes: "",
  },
  {
    index: 1329,
    library: "POOR",
    name: "WINWASH_Start",
    frames: 26,
    duration: 0.43,
    description: "Washing window at an intersection",
    notes: "",
  },
  {
    index: 1330,
    library: "POOR",
    name: "WINWASH_Wash2Beg",
    frames: 128,
    duration: 2.13,
    description: "Washing window at an intersection",
    notes: "",
  },
  {
    index: 1331,
    library: "PYTHON",
    name: "python_crouchfire",
    frames: 72,
    duration: 1.2,
    description: "Deagle crouch fire",
    notes: "",
  },
  {
    index: 1332,
    library: "PYTHON",
    name: "python_crouchreload",
    frames: 60,
    duration: 1,
    description: "Deagle crouch reload",
    notes: "",
  },
  {
    index: 1333,
    library: "PYTHON",
    name: "python_fire",
    frames: 70,
    duration: 1.17,
    description: "Deagle fire",
    notes: "",
  },
  {
    index: 1334,
    library: "PYTHON",
    name: "python_fire_poor",
    frames: 88,
    duration: 1.47,
    description: "Deagle fire with poor skill",
    notes: "",
  },
  {
    index: 1335,
    library: "PYTHON",
    name: "python_reload",
    frames: 56,
    duration: 0.93,
    description: "Deagle reload",
    notes: "",
  },
  {
    index: 1336,
    library: "QUAD",
    name: "QUAD_back",
    frames: 6,
    duration: 0.1,
    description: "Quad bike lean back",
    notes: "",
  },
  {
    index: 1337,
    library: "QUAD",
    name: "QUAD_driveby_FT",
    frames: 12,
    duration: 0.2,
    description: "Quad bike drive by front",
    notes: "",
  },
  {
    index: 1338,
    library: "QUAD",
    name: "QUAD_driveby_LHS",
    frames: 12,
    duration: 0.2,
    description: "Quad bike drive by left",
    notes: "",
  },
  {
    index: 1339,
    library: "QUAD",
    name: "QUAD_driveby_RHS",
    frames: 12,
    duration: 0.2,
    description: "Quad bike drive by right",
    notes: "",
  },
  {
    index: 1340,
    library: "QUAD",
    name: "QUAD_FWD",
    frames: 12,
    duration: 0.2,
    description: "Quad bike lean forward",
    notes: "",
  },
  {
    index: 1341,
    library: "QUAD",
    name: "QUAD_getoff_B",
    frames: 98,
    duration: 1.63,
    description: "Bailing off a Quad bike at high speed",
    notes: "",
  },
  {
    index: 1342,
    library: "QUAD",
    name: "QUAD_getoff_LHS",
    frames: 40,
    duration: 0.67,
    description: "Getting off a Quad bike from the left",
    notes: "",
  },
  {
    index: 1343,
    library: "QUAD",
    name: "QUAD_getoff_RHS",
    frames: 42,
    duration: 0.7,
    description: "Getting off a Quad bike from the right",
    notes: "",
  },
  {
    index: 1344,
    library: "QUAD",
    name: "QUAD_geton_LHS",
    frames: 44,
    duration: 0.73,
    description: "Getting on a Quad bike from the left",
    notes: "",
  },
  {
    index: 1345,
    library: "QUAD",
    name: "QUAD_geton_RHS",
    frames: 44,
    duration: 0.73,
    description: "Getting on a Quad bike from the right",
    notes: "",
  },
  {
    index: 1346,
    library: "QUAD",
    name: "QUAD_hit",
    frames: 2,
    duration: 0.03,
    description: "Getting hit on a Quad bike",
    notes: "",
  },
  {
    index: 1347,
    library: "QUAD",
    name: "QUAD_kick",
    frames: 68,
    duration: 1.13,
    description: "Getting on a Quad bike from the front",
    notes: "",
  },
  {
    index: 1348,
    library: "QUAD",
    name: "QUAD_Left",
    frames: 8,
    duration: 0.13,
    description: "Quad bike sway left",
    notes: "",
  },
  {
    index: 1349,
    library: "QUAD",
    name: "QUAD_passenger",
    frames: 2,
    duration: 0.03,
    description: "Quad bike passanger sit",
    notes: "",
  },
  {
    index: 1350,
    library: "QUAD",
    name: "QUAD_reverse",
    frames: 10,
    duration: 0.17,
    description: "Quad bike reverse",
    notes: "",
  },
  {
    index: 1351,
    library: "QUAD",
    name: "QUAD_ride",
    frames: 2,
    duration: 0.03,
    description: "Quad bike riding",
    notes: "",
  },
  {
    index: 1352,
    library: "QUAD",
    name: "QUAD_Right",
    frames: 8,
    duration: 0.13,
    description: "Quad bike sway right",
    notes: "",
  },
  {
    index: 1353,
    library: "QUAD_DBZ",
    name: "Pass_Driveby_BWD",
    frames: 50,
    duration: 0.83,
    description: "Quad passanger drive bying back",
    notes: "",
  },
  {
    index: 1354,
    library: "QUAD_DBZ",
    name: "Pass_Driveby_FWD",
    frames: 50,
    duration: 0.83,
    description: "Quad passanger drive bying front",
    notes: "",
  },
  {
    index: 1355,
    library: "QUAD_DBZ",
    name: "Pass_Driveby_LHS",
    frames: 50,
    duration: 0.83,
    description: "Quad passanger drive bying left",
    notes: "",
  },
  {
    index: 1356,
    library: "QUAD_DBZ",
    name: "Pass_Driveby_RHS",
    frames: 50,
    duration: 0.83,
    description: "Quad passanger drive bying right",
    notes: "",
  },
  {
    index: 1357,
    library: "RAPPING",
    name: "Laugh_01",
    frames: 320,
    duration: 5.33,
    description: "Laughing animation",
    notes: "",
  },
  {
    index: 1358,
    library: "RAPPING",
    name: "RAP_A_IN",
    frames: 50,
    duration: 0.83,
    description: "Rapping animation",
    notes: "",
  },
  {
    index: 1359,
    library: "RAPPING",
    name: "RAP_A_Loop",
    frames: 160,
    duration: 2.67,
    description: "Rapping animation loop",
    notes: "",
  },
  {
    index: 1360,
    library: "RAPPING",
    name: "RAP_A_OUT",
    frames: 20,
    duration: 0.33,
    description: "Rapping animation",
    notes: "",
  },
  {
    index: 1361,
    library: "RAPPING",
    name: "RAP_B_IN",
    frames: 60,
    duration: 1,
    description: "Rapping animation",
    notes: "",
  },
  {
    index: 1362,
    library: "RAPPING",
    name: "RAP_B_Loop",
    frames: 160,
    duration: 2.67,
    description: "Rapping animation loop",
    notes: "",
  },
  {
    index: 1363,
    library: "RAPPING",
    name: "RAP_B_OUT",
    frames: 52,
    duration: 0.87,
    description: "Rapping animation",
    notes: "",
  },
  {
    index: 1364,
    library: "RAPPING",
    name: "RAP_C_Loop",
    frames: 180,
    duration: 3,
    description: "Rapping animation loop",
    notes: "",
  },
  {
    index: 1365,
    library: "RIFLE",
    name: "RIFLE_crouchfire",
    frames: 52,
    duration: 0.87,
    description: "Rifle crouch fire",
    notes: "",
  },
  {
    index: 1366,
    library: "RIFLE",
    name: "RIFLE_crouchload",
    frames: 76,
    duration: 1.27,
    description: "Rifle crouch reload",
    notes: "",
  },
  {
    index: 1367,
    library: "RIFLE",
    name: "RIFLE_fire",
    frames: 48,
    duration: 0.8,
    description: "Rifle fire",
    notes: "",
  },
  {
    index: 1368,
    library: "RIFLE",
    name: "RIFLE_fire_poor",
    frames: 48,
    duration: 0.8,
    description: "Rifle fire with poor skill",
    notes: "",
  },
  {
    index: 1369,
    library: "RIFLE",
    name: "RIFLE_load",
    frames: 84,
    duration: 1.4,
    description: "Rifle reload",
    notes: "",
  },
  {
    index: 1370,
    library: "RIOT",
    name: "RIOT_ANGRY",
    frames: 300,
    duration: 5,
    description: "Angry rioting",
    notes: "",
  },
  {
    index: 1371,
    library: "RIOT",
    name: "RIOT_ANGRY_B",
    frames: 38,
    duration: 0.63,
    description: "Angry rioting",
    notes: "",
  },
  {
    index: 1372,
    library: "RIOT",
    name: "RIOT_challenge",
    frames: 194,
    duration: 3.23,
    description: "Taunting",
    notes: "",
  },
  {
    index: 1373,
    library: "RIOT",
    name: "RIOT_CHANT",
    frames: 104,
    duration: 1.73,
    description: "Riot chanting",
    notes: "",
  },
  {
    index: 1374,
    library: "RIOT",
    name: "RIOT_FUKU",
    frames: 40,
    duration: 0.67,
    description: "Giving the finger",
    notes: "",
  },
  {
    index: 1375,
    library: "RIOT",
    name: "RIOT_PUNCHES",
    frames: 40,
    duration: 0.67,
    description: "Riot chanting",
    notes: "",
  },
  {
    index: 1376,
    library: "RIOT",
    name: "RIOT_shout",
    frames: 60,
    duration: 1,
    description: "Riot shouting",
    notes: "",
  },
  {
    index: 1377,
    library: "ROB_BANK",
    name: "CAT_Safe_End",
    frames: 30,
    duration: 0.5,
    description: "Opening a safe",
    notes: "",
  },
  {
    index: 1378,
    library: "ROB_BANK",
    name: "CAT_Safe_Open",
    frames: 200,
    duration: 3.33,
    description: "Opening a safe",
    notes: "",
  },
  {
    index: 1379,
    library: "ROB_BANK",
    name: "CAT_Safe_Open_O",
    frames: 200,
    duration: 3.33,
    description: "Opening a safe",
    notes: "",
  },
  {
    index: 1380,
    library: "ROB_BANK",
    name: "CAT_Safe_Rob",
    frames: 110,
    duration: 1.83,
    description: "Robbing a safe",
    notes: "",
  },
  {
    index: 1381,
    library: "ROB_BANK",
    name: "SHP_HandsUp_Scr",
    frames: 40,
    duration: 0.67,
    description: "Slowly putting hands down",
    notes: "",
  },
  {
    index: 1382,
    library: "ROCKET",
    name: "idle_rocket",
    frames: 96,
    duration: 1.6,
    description: "Rocket launcher idle",
    notes: "",
  },
  {
    index: 1383,
    library: "ROCKET",
    name: "RocketFire",
    frames: 58,
    duration: 0.97,
    description: "Rocket launcher fire",
    notes: "",
  },
  {
    index: 1384,
    library: "ROCKET",
    name: "run_rocket",
    frames: 46,
    duration: 0.77,
    description: "Rocket launcher run",
    notes: "",
  },
  {
    index: 1385,
    library: "ROCKET",
    name: "walk_rocket",
    frames: 64,
    duration: 1.07,
    description: "Rocket launcher walk",
    notes: "",
  },
  {
    index: 1386,
    library: "ROCKET",
    name: "WALK_start_rocket",
    frames: 12,
    duration: 0.2,
    description: "Rocket launcher start walk",
    notes: "",
  },
  {
    index: 1795,
    library: "RUNNINGMAN",
    name: "Dance_B1",
    frames: 32,
    duration: 0.53,
    description: 'Bad "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1796,
    library: "RUNNINGMAN",
    name: "Dance_B2",
    frames: 34,
    duration: 0.57,
    description: 'Bad "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1797,
    library: "RUNNINGMAN",
    name: "Dance_B3",
    frames: 32,
    duration: 0.53,
    description: 'Bad "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1798,
    library: "RUNNINGMAN",
    name: "Dance_B4",
    frames: 34,
    duration: 0.57,
    description: 'Bad "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1799,
    library: "RUNNINGMAN",
    name: "Dance_B5",
    frames: 32,
    duration: 0.53,
    description: 'Bad "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1800,
    library: "RUNNINGMAN",
    name: "Dance_B6",
    frames: 34,
    duration: 0.57,
    description: 'Bad "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1801,
    library: "RUNNINGMAN",
    name: "Dance_B7",
    frames: 32,
    duration: 0.53,
    description: 'Bad "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1802,
    library: "RUNNINGMAN",
    name: "Dance_B8",
    frames: 34,
    duration: 0.57,
    description: 'Bad "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1803,
    library: "RUNNINGMAN",
    name: "Dance_B9",
    frames: 32,
    duration: 0.53,
    description: 'Bad "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1804,
    library: "RUNNINGMAN",
    name: "Dance_B10",
    frames: 34,
    duration: 0.57,
    description: 'Bad "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1805,
    library: "RUNNINGMAN",
    name: "Dance_B11",
    frames: 32,
    duration: 0.53,
    description: 'Bad "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1806,
    library: "RUNNINGMAN",
    name: "Dance_B12",
    frames: 34,
    duration: 0.57,
    description: 'Bad "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1807,
    library: "RUNNINGMAN",
    name: "Dance_B13",
    frames: 32,
    duration: 0.53,
    description: 'Bad "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1808,
    library: "RUNNINGMAN",
    name: "Dance_B14",
    frames: 34,
    duration: 0.57,
    description: 'Bad "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1809,
    library: "RUNNINGMAN",
    name: "Dance_B15",
    frames: 32,
    duration: 0.53,
    description: 'Bad "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1810,
    library: "RUNNINGMAN",
    name: "Dance_B16",
    frames: 34,
    duration: 0.57,
    description: 'Bad "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1779,
    library: "RUNNINGMAN",
    name: "Dance_G1",
    frames: 32,
    duration: 0.53,
    description: 'Good "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1780,
    library: "RUNNINGMAN",
    name: "Dance_G2",
    frames: 34,
    duration: 0.57,
    description: 'Good "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1781,
    library: "RUNNINGMAN",
    name: "Dance_G3",
    frames: 32,
    duration: 0.53,
    description: 'Good "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1782,
    library: "RUNNINGMAN",
    name: "Dance_G4",
    frames: 34,
    duration: 0.57,
    description: 'Good "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1783,
    library: "RUNNINGMAN",
    name: "Dance_G5",
    frames: 32,
    duration: 0.53,
    description: 'Good "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1784,
    library: "RUNNINGMAN",
    name: "Dance_G6",
    frames: 34,
    duration: 0.57,
    description: 'Good "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1785,
    library: "RUNNINGMAN",
    name: "Dance_G7",
    frames: 32,
    duration: 0.53,
    description: 'Good "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1786,
    library: "RUNNINGMAN",
    name: "Dance_G8",
    frames: 34,
    duration: 0.57,
    description: 'Good "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1787,
    library: "RUNNINGMAN",
    name: "Dance_G9",
    frames: 32,
    duration: 0.53,
    description: 'Good "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1788,
    library: "RUNNINGMAN",
    name: "Dance_G10",
    frames: 34,
    duration: 0.57,
    description: 'Good "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1789,
    library: "RUNNINGMAN",
    name: "Dance_G11",
    frames: 32,
    duration: 0.53,
    description: 'Good "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1790,
    library: "RUNNINGMAN",
    name: "Dance_G12",
    frames: 34,
    duration: 0.57,
    description: 'Good "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1791,
    library: "RUNNINGMAN",
    name: "Dance_G13",
    frames: 32,
    duration: 0.53,
    description: 'Good "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1792,
    library: "RUNNINGMAN",
    name: "Dance_G14",
    frames: 34,
    duration: 0.57,
    description: 'Good "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1793,
    library: "RUNNINGMAN",
    name: "Dance_G15",
    frames: 32,
    duration: 0.53,
    description: 'Good "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1794,
    library: "RUNNINGMAN",
    name: "Dance_G16",
    frames: 34,
    duration: 0.57,
    description: 'Good "Hollywood swinging" dance',
    notes: "",
  },
  {
    index: 1811,
    library: "RUNNINGMAN",
    name: "dance_loop",
    frames: 70,
    duration: 1.17,
    description: "Dancing loop",
    notes: "",
  },
  {
    index: 1387,
    library: "RUSTLER",
    name: "Plane_align_LHS",
    frames: 44,
    duration: 0.73,
    description: "Entering a rustler from the left",
    notes: "",
  },
  {
    index: 1388,
    library: "RUSTLER",
    name: "Plane_close",
    frames: 24,
    duration: 0.4,
    description: "Closing a rustler's door",
    notes: "",
  },
  {
    index: 1389,
    library: "RUSTLER",
    name: "Plane_getin",
    frames: 48,
    duration: 0.8,
    description: "Getting into a rustler",
    notes: "",
  },
  {
    index: 1390,
    library: "RUSTLER",
    name: "Plane_getout",
    frames: 94,
    duration: 1.57,
    description: "Getting out of a rustler",
    notes: "",
  },
  {
    index: 1391,
    library: "RUSTLER",
    name: "Plane_open",
    frames: 42,
    duration: 0.7,
    description: "Opening a rustler's door",
    notes: "",
  },
  {
    index: 1392,
    library: "RYDER",
    name: "RYD_Beckon_01",
    frames: 74,
    duration: 1.23,
    description: "Signalling to come here",
    notes: "",
  },
  {
    index: 1393,
    library: "RYDER",
    name: "RYD_Beckon_02",
    frames: 60,
    duration: 1,
    description: "Signalling truck to drive back",
    notes: "",
  },
  {
    index: 1394,
    library: "RYDER",
    name: "RYD_Beckon_03",
    frames: 64,
    duration: 1.07,
    description: "Signalling truck to drive back",
    notes: "",
  },
  {
    index: 1395,
    library: "RYDER",
    name: "RYD_Die_PT1",
    frames: 240,
    duration: 4,
    description: "Ryder's death animation part 1",
    notes: "",
  },
  {
    index: 1396,
    library: "RYDER",
    name: "RYD_Die_PT2",
    frames: 476,
    duration: 7.93,
    description: "Ryder's death animation part 2",
    notes: "",
  },
  {
    index: 1397,
    library: "RYDER",
    name: "Van_Crate_L",
    frames: 40,
    duration: 0.67,
    description: "Holding a crate on the left",
    notes: "",
  },
  {
    index: 1398,
    library: "RYDER",
    name: "Van_Crate_R",
    frames: 40,
    duration: 0.67,
    description: "Holding a crate on the right",
    notes: "",
  },
  {
    index: 1399,
    library: "RYDER",
    name: "Van_Fall_L",
    frames: 28,
    duration: 0.47,
    description: "Falling on the left side of a truck",
    notes: "",
  },
  {
    index: 1400,
    library: "RYDER",
    name: "Van_Fall_R",
    frames: 56,
    duration: 0.93,
    description: "Falling on the right side of a truck",
    notes: "",
  },
  {
    index: 1401,
    library: "RYDER",
    name: "Van_Lean_L",
    frames: 40,
    duration: 0.67,
    description: "Leaning on the left side of the truck",
    notes: "",
  },
  {
    index: 1402,
    library: "RYDER",
    name: "Van_Lean_R",
    frames: 40,
    duration: 0.67,
    description: "Leaning on the right side of the truck",
    notes: "",
  },
  {
    index: 1403,
    library: "RYDER",
    name: "VAN_PickUp_E",
    frames: 110,
    duration: 1.83,
    description: "Picking up a crate and doing a 180",
    notes: "",
  },
  {
    index: 1404,
    library: "RYDER",
    name: "VAN_PickUp_S",
    frames: 90,
    duration: 1.5,
    description: "Doing a 180 and picking up a crate",
    notes: "",
  },
  {
    index: 1405,
    library: "RYDER",
    name: "Van_Stand",
    frames: 40,
    duration: 0.67,
    description: "Standing while hanging on a truck's side",
    notes: "",
  },
  {
    index: 1406,
    library: "RYDER",
    name: "Van_Stand_Crate",
    frames: 40,
    duration: 0.67,
    description: "Standing with a crate",
    notes: "",
  },
  {
    index: 1407,
    library: "RYDER",
    name: "Van_Throw",
    frames: 82,
    duration: 1.37,
    description: "Throwing a crate",
    notes: "",
  },
  {
    index: 1812,
    library: "SAMP",
    name: "FishingIdle",
    frames: 0,
    duration: 0,
    description: "A fishing idle animation",
    notes: "Added in SA-MP 0.3.7",
  },
  {
    index: 1408,
    library: "SCRATCHING",
    name: "scdldlp",
    frames: 40,
    duration: 0.67,
    description: "DJ animation",
    notes: "",
  },
  {
    index: 1409,
    library: "SCRATCHING",
    name: "scdlulp",
    frames: 40,
    duration: 0.67,
    description: "DJ animation while rising hand",
    notes: "",
  },
  {
    index: 1410,
    library: "SCRATCHING",
    name: "scdrdlp",
    frames: 40,
    duration: 0.67,
    description: "DJ animation with arm holding head",
    notes: "",
  },
  {
    index: 1411,
    library: "SCRATCHING",
    name: "scdrulp",
    frames: 40,
    duration: 0.67,
    description: "DJ animation rising hand",
    notes: "",
  },
  {
    index: 1412,
    library: "SCRATCHING",
    name: "sclng_l",
    frames: 60,
    duration: 1,
    description: "DJ animation left",
    notes: "",
  },
  {
    index: 1413,
    library: "SCRATCHING",
    name: "sclng_r",
    frames: 60,
    duration: 1,
    description: "DJ animation right",
    notes: "",
  },
  {
    index: 1414,
    library: "SCRATCHING",
    name: "scmid_l",
    frames: 28,
    duration: 0.47,
    description: "DJ animation left",
    notes: "",
  },
  {
    index: 1415,
    library: "SCRATCHING",
    name: "scmid_r",
    frames: 28,
    duration: 0.47,
    description: "DJ animation right",
    notes: "",
  },
  {
    index: 1416,
    library: "SCRATCHING",
    name: "scshrtl",
    frames: 12,
    duration: 0.2,
    description: "DJ animation left",
    notes: "",
  },
  {
    index: 1417,
    library: "SCRATCHING",
    name: "scshrtr",
    frames: 12,
    duration: 0.2,
    description: "DJ animation right",
    notes: "",
  },
  {
    index: 1418,
    library: "SCRATCHING",
    name: "sc_ltor",
    frames: 40,
    duration: 0.67,
    description: "DJ animation left",
    notes: "",
  },
  {
    index: 1419,
    library: "SCRATCHING",
    name: "sc_rtol",
    frames: 40,
    duration: 0.67,
    description: "DJ animation right",
    notes: "",
  },
  {
    index: 1420,
    library: "SHAMAL",
    name: "SHAMAL_align",
    frames: 12,
    duration: 0.2,
    description: "Aligning to enter a Shamal",
    notes: "",
  },
  {
    index: 1421,
    library: "SHAMAL",
    name: "SHAMAL_getin_LHS",
    frames: 84,
    duration: 1.4,
    description: "Getting into a Shamal from the left",
    notes: "",
  },
  {
    index: 1422,
    library: "SHAMAL",
    name: "SHAMAL_getout_LHS",
    frames: 82,
    duration: 1.37,
    description: "Getting off a Shamal from the left",
    notes: "",
  },
  {
    index: 1423,
    library: "SHAMAL",
    name: "SHAMAL_open",
    frames: 36,
    duration: 0.6,
    description: "Opening a Shamal's door",
    notes: "",
  },
  {
    index: 1424,
    library: "SHOP",
    name: "ROB_2Idle",
    frames: 70,
    duration: 1.17,
    description: "Idle from robbing animation",
    notes: "",
  },
  {
    index: 1425,
    library: "SHOP",
    name: "ROB_Loop",
    frames: 160,
    duration: 2.67,
    description: "Robbing loop",
    notes: "",
  },
  {
    index: 1426,
    library: "SHOP",
    name: "ROB_Loop_Threat",
    frames: 120,
    duration: 2,
    description: "Robbing and threatening loop",
    notes: "",
  },
  {
    index: 1427,
    library: "SHOP",
    name: "ROB_Shifty",
    frames: 340,
    duration: 5.67,
    description: "Putting on a mask",
    notes: "",
  },
  {
    index: 1428,
    library: "SHOP",
    name: "ROB_StickUp_In",
    frames: 32,
    duration: 0.53,
    description: "Start of stickup animation",
    notes: "",
  },
  {
    index: 1429,
    library: "SHOP",
    name: "SHP_Duck",
    frames: 40,
    duration: 0.67,
    description: "Ducking animation",
    notes: "",
  },
  {
    index: 1430,
    library: "SHOP",
    name: "SHP_Duck_Aim",
    frames: 20,
    duration: 0.33,
    description: "Ducking and aiming animation",
    notes: "",
  },
  {
    index: 1431,
    library: "SHOP",
    name: "SHP_Duck_Fire",
    frames: 50,
    duration: 0.83,
    description: "Ducking and shooting animation",
    notes: "",
  },
  {
    index: 1432,
    library: "SHOP",
    name: "SHP_Gun_Aim",
    frames: 38,
    duration: 0.63,
    description: "Aiming a gun",
    notes: "",
  },
  {
    index: 1433,
    library: "SHOP",
    name: "SHP_Gun_Duck",
    frames: 30,
    duration: 0.5,
    description: "Ducking with a gun",
    notes: "",
  },
  {
    index: 1434,
    library: "SHOP",
    name: "SHP_Gun_Fire",
    frames: 52,
    duration: 0.87,
    description: "Firing a gun",
    notes: "",
  },
  {
    index: 1435,
    library: "SHOP",
    name: "SHP_Gun_Grab",
    frames: 52,
    duration: 0.87,
    description: "Grabbing a gun from a counter",
    notes: "",
  },
  {
    index: 1436,
    library: "SHOP",
    name: "SHP_Gun_Threat",
    frames: 50,
    duration: 0.83,
    description: "Threatening with a gun",
    notes: "",
  },
  {
    index: 1437,
    library: "SHOP",
    name: "SHP_HandsUp_Scr",
    frames: 40,
    duration: 0.67,
    description: "Putting hands up",
    notes: "",
  },
  {
    index: 1438,
    library: "SHOP",
    name: "SHP_Jump_Glide",
    frames: 20,
    duration: 0.33,
    description: "Putting foot up",
    notes: "",
  },
  {
    index: 1439,
    library: "SHOP",
    name: "SHP_Jump_Land",
    frames: 42,
    duration: 0.7,
    description: "Climbing the counter and aiming a gun",
    notes: "",
  },
  {
    index: 1440,
    library: "SHOP",
    name: "SHP_Jump_Launch",
    frames: 34,
    duration: 0.57,
    description: "Jumping on a counter with a gun",
    notes: "",
  },
  {
    index: 1441,
    library: "SHOP",
    name: "SHP_Rob_GiveCash",
    frames: 230,
    duration: 3.83,
    description: "Clerk giving cash",
    notes: "",
  },
  {
    index: 1442,
    library: "SHOP",
    name: "SHP_Rob_HandsUp",
    frames: 160,
    duration: 2.67,
    description: "Clerk raising hands up",
    notes: "",
  },
  {
    index: 1443,
    library: "SHOP",
    name: "SHP_Rob_React",
    frames: 160,
    duration: 2.67,
    description: "Reaction to being threatened with a gun",
    notes: "",
  },
  {
    index: 1444,
    library: "SHOP",
    name: "SHP_Serve_End",
    frames: 330,
    duration: 5.5,
    description: "End of shop serving animation",
    notes: "",
  },
  {
    index: 1445,
    library: "SHOP",
    name: "SHP_Serve_Idle",
    frames: 300,
    duration: 5,
    description: "Shop serving idle animation",
    notes: "",
  },
  {
    index: 1446,
    library: "SHOP",
    name: "SHP_Serve_Loop",
    frames: 250,
    duration: 4.17,
    description: "Counting money from register loop",
    notes: "",
  },
  {
    index: 1447,
    library: "SHOP",
    name: "SHP_Serve_Start",
    frames: 80,
    duration: 1.33,
    description: "Start of serving animation",
    notes: "",
  },
  {
    index: 1448,
    library: "SHOP",
    name: "Smoke_RYD",
    frames: 400,
    duration: 6.67,
    description: "Smoking and leaning back",
    notes: "",
  },
  {
    index: 1449,
    library: "SHOTGUN",
    name: "shotgun_crouchfire",
    frames: 88,
    duration: 1.47,
    description: "Shotgun crouch fire",
    notes: "",
  },
  {
    index: 1450,
    library: "SHOTGUN",
    name: "shotgun_fire",
    frames: 88,
    duration: 1.47,
    description: "Shotgun fire",
    notes: "",
  },
  {
    index: 1451,
    library: "SHOTGUN",
    name: "shotgun_fire_poor",
    frames: 90,
    duration: 1.5,
    description: "Shotgun fire with poor skill",
    notes: "",
  },
  {
    index: 1452,
    library: "SILENCED",
    name: "CrouchReload",
    frames: 60,
    duration: 1,
    description: "Silenced pistol crouched reload",
    notes: "",
  },
  {
    index: 1453,
    library: "SILENCED",
    name: "SilenceCrouchfire",
    frames: 56,
    duration: 0.93,
    description: "Silenced pistol crouched fire",
    notes: "",
  },
  {
    index: 1454,
    library: "SILENCED",
    name: "Silence_fire",
    frames: 52,
    duration: 0.87,
    description: "Silenced pistol fire",
    notes: "",
  },
  {
    index: 1455,
    library: "SILENCED",
    name: "Silence_reload",
    frames: 56,
    duration: 0.93,
    description: "Silenced pistol reload",
    notes: "",
  },
  {
    index: 1456,
    library: "SKATE",
    name: "skate_idle",
    frames: 60,
    duration: 1,
    description: "Rollerblades idle",
    notes: "",
  },
  {
    index: 1457,
    library: "SKATE",
    name: "skate_run",
    frames: 50,
    duration: 0.83,
    description: "Rollerblades run",
    notes: "",
  },
  {
    index: 1458,
    library: "SKATE",
    name: "skate_sprint",
    frames: 40,
    duration: 0.67,
    description: "Rollerblades sprint",
    notes: "",
  },
  {
    index: 1459,
    library: "SMOKING",
    name: "F_smklean_loop",
    frames: 240,
    duration: 4,
    description: "Female smoking and leaning loop",
    notes: "",
  },
  {
    index: 1460,
    library: "SMOKING",
    name: "M_smklean_loop",
    frames: 300,
    duration: 5,
    description: "Male smoking and leaning loop",
    notes: "",
  },
  {
    index: 1461,
    library: "SMOKING",
    name: "M_smkstnd_loop",
    frames: 320,
    duration: 5.33,
    description: "Male smoking and leaning loop",
    notes: "",
  },
  {
    index: 1462,
    library: "SMOKING",
    name: "M_smk_drag",
    frames: 220,
    duration: 3.67,
    description: "Smoking drag animation",
    notes: "",
  },
  {
    index: 1463,
    library: "SMOKING",
    name: "M_smk_in",
    frames: 400,
    duration: 6.67,
    description: "Start of smoking animation",
    notes: "",
  },
  {
    index: 1464,
    library: "SMOKING",
    name: "M_smk_loop",
    frames: 200,
    duration: 3.33,
    description: "Smoking animation loop",
    notes: "",
  },
  {
    index: 1465,
    library: "SMOKING",
    name: "M_smk_out",
    frames: 180,
    duration: 3,
    description: "End of smoking animation",
    notes: "",
  },
  {
    index: 1466,
    library: "SMOKING",
    name: "M_smk_tap",
    frames: 180,
    duration: 3,
    description: "Tapping cigarrette animation",
    notes: "",
  },
  {
    index: 1467,
    library: "SNIPER",
    name: "WEAPON_sniper",
    frames: 88,
    duration: 1.47,
    description: "Aiming with a sniper rifle",
    notes: "",
  },
  {
    index: 1468,
    library: "SPRAYCAN",
    name: "spraycan_fire",
    frames: 140,
    duration: 2.33,
    description: "Spraying with a spray can",
    notes: "",
  },
  {
    index: 1469,
    library: "SPRAYCAN",
    name: "spraycan_full",
    frames: 270,
    duration: 4.5,
    description: "Pulling out a spray can",
    notes: "",
  },
  {
    index: 1470,
    library: "STRIP",
    name: "PLY_CASH",
    frames: 100,
    duration: 1.67,
    description: "Player dropping cash for a stripper",
    notes: "",
  },
  {
    index: 1471,
    library: "STRIP",
    name: "PUN_CASH",
    frames: 200,
    duration: 3.33,
    description: "Dropping cash for a stripper",
    notes: "",
  },
  {
    index: 1472,
    library: "STRIP",
    name: "PUN_HOLLER",
    frames: 300,
    duration: 5,
    description: "Hollering at a stripper",
    notes: "",
  },
  {
    index: 1473,
    library: "STRIP",
    name: "PUN_LOOP",
    frames: 116,
    duration: 1.93,
    description: "Entertained by a stripper loop",
    notes: "",
  },
  {
    index: 1474,
    library: "STRIP",
    name: "strip_A",
    frames: 124,
    duration: 2.07,
    description: "Stripper dance",
    notes: "",
  },
  {
    index: 1475,
    library: "STRIP",
    name: "strip_B",
    frames: 60,
    duration: 1,
    description: "Stripper dance",
    notes: "",
  },
  {
    index: 1476,
    library: "STRIP",
    name: "strip_C",
    frames: 58,
    duration: 0.97,
    description: "Stripper dance",
    notes: "",
  },
  {
    index: 1477,
    library: "STRIP",
    name: "strip_D",
    frames: 114,
    duration: 1.9,
    description: "Stripper dance",
    notes: "",
  },
  {
    index: 1478,
    library: "STRIP",
    name: "strip_E",
    frames: 200,
    duration: 3.33,
    description: "Stripper dance",
    notes: "",
  },
  {
    index: 1479,
    library: "STRIP",
    name: "strip_F",
    frames: 62,
    duration: 1.03,
    description: "Stripper dance",
    notes: "",
  },
  {
    index: 1480,
    library: "STRIP",
    name: "strip_G",
    frames: 136,
    duration: 2.27,
    description: "Stripper dance",
    notes: "",
  },
  {
    index: 1481,
    library: "STRIP",
    name: "STR_A2B",
    frames: 240,
    duration: 4,
    description: "Stripper dance",
    notes: "",
  },
  {
    index: 1482,
    library: "STRIP",
    name: "STR_B2A",
    frames: 30,
    duration: 0.5,
    description: "Stripper dance",
    notes: "",
  },
  {
    index: 1483,
    library: "STRIP",
    name: "STR_B2C",
    frames: 300,
    duration: 5,
    description: "Stripper dance",
    notes: "",
  },
  {
    index: 1484,
    library: "STRIP",
    name: "STR_C1",
    frames: 360,
    duration: 6,
    description: "Stripper dance",
    notes: "",
  },
  {
    index: 1485,
    library: "STRIP",
    name: "STR_C2",
    frames: 360,
    duration: 6,
    description: "Stripper dance",
    notes: "",
  },
  {
    index: 1486,
    library: "STRIP",
    name: "STR_C2B",
    frames: 60,
    duration: 1,
    description: "Stripper dance",
    notes: "",
  },
  {
    index: 1487,
    library: "STRIP",
    name: "STR_Loop_A",
    frames: 60,
    duration: 1,
    description: "Stripper dance loop",
    notes: "",
  },
  {
    index: 1488,
    library: "STRIP",
    name: "STR_Loop_B",
    frames: 120,
    duration: 2,
    description: "Stripper dance loop",
    notes: "",
  },
  {
    index: 1489,
    library: "STRIP",
    name: "STR_Loop_C",
    frames: 180,
    duration: 3,
    description: "Stripper dance loop",
    notes: "",
  },
  {
    index: 1490,
    library: "SUNBATHE",
    name: "batherdown",
    frames: 236,
    duration: 3.93,
    description: "Lay down to sunbathe",
    notes: "",
  },
  {
    index: 1491,
    library: "SUNBATHE",
    name: "batherup",
    frames: 738,
    duration: 12.3,
    description: "Get up after sunbathing",
    notes: "",
  },
  {
    index: 1492,
    library: "SUNBATHE",
    name: "Lay_Bac_in",
    frames: 140,
    duration: 2.33,
    description: "Start of male sunbathe animation",
    notes: "",
  },
  {
    index: 1493,
    library: "SUNBATHE",
    name: "Lay_Bac_out",
    frames: 180,
    duration: 3,
    description: "End of male sunbathe animation",
    notes: "",
  },
  {
    index: 1494,
    library: "SUNBATHE",
    name: "ParkSit_M_IdleA",
    frames: 200,
    duration: 3.33,
    description: "Male sitting idle animation",
    notes: "",
  },
  {
    index: 1495,
    library: "SUNBATHE",
    name: "ParkSit_M_IdleB",
    frames: 160,
    duration: 2.67,
    description: "Male sitting idle animation",
    notes: "",
  },
  {
    index: 1496,
    library: "SUNBATHE",
    name: "ParkSit_M_IdleC",
    frames: 260,
    duration: 4.33,
    description: "Male sitting idle animation",
    notes: "",
  },
  {
    index: 1497,
    library: "SUNBATHE",
    name: "ParkSit_M_in",
    frames: 140,
    duration: 2.33,
    description: "Start of park sitting animation",
    notes: "",
  },
  {
    index: 1498,
    library: "SUNBATHE",
    name: "ParkSit_M_out",
    frames: 120,
    duration: 2,
    description: "End of park sitting animation",
    notes: "",
  },
  {
    index: 1499,
    library: "SUNBATHE",
    name: "ParkSit_W_idleA",
    frames: 200,
    duration: 3.33,
    description: "Female park sitting idle animation",
    notes: "",
  },
  {
    index: 1500,
    library: "SUNBATHE",
    name: "ParkSit_W_idleB",
    frames: 300,
    duration: 5,
    description: "Female park sitting idle animation",
    notes: "",
  },
  {
    index: 1501,
    library: "SUNBATHE",
    name: "ParkSit_W_idleC",
    frames: 180,
    duration: 3,
    description: "Female park sitting idle animation",
    notes: "",
  },
  {
    index: 1502,
    library: "SUNBATHE",
    name: "ParkSit_W_in",
    frames: 240,
    duration: 4,
    description: "Start of female park sitting",
    notes: "",
  },
  {
    index: 1503,
    library: "SUNBATHE",
    name: "ParkSit_W_out",
    frames: 160,
    duration: 2.67,
    description: "End of female park sitting",
    notes: "",
  },
  {
    index: 1504,
    library: "SUNBATHE",
    name: "SBATHE_F_LieB2Sit",
    frames: 100,
    duration: 1.67,
    description: "Lying to sitting position",
    notes: "",
  },
  {
    index: 1505,
    library: "SUNBATHE",
    name: "SBATHE_F_Out",
    frames: 120,
    duration: 2,
    description: "Sitting to standing up postion",
    notes: "",
  },
  {
    index: 1506,
    library: "SUNBATHE",
    name: "SitnWait_in_W",
    frames: 280,
    duration: 4.67,
    description: "Sitting and waiting animation",
    notes: "",
  },
  {
    index: 1507,
    library: "SUNBATHE",
    name: "SitnWait_out_W",
    frames: 160,
    duration: 2.67,
    description: "End of sitting and waiting animation",
    notes: "",
  },
  {
    index: 1508,
    library: "SWAT",
    name: "gnstwall_injurd",
    frames: 120,
    duration: 2,
    description: "Injured up against a wall animation",
    notes: "",
  },
  {
    index: 1509,
    library: "SWAT",
    name: "JMP_Wall1m_180",
    frames: 70,
    duration: 1.17,
    description: "Jumping a low wall and doing a 180",
    notes: "",
  },
  {
    index: 1510,
    library: "SWAT",
    name: "Rail_fall",
    frames: 180,
    duration: 3,
    description: "Running and falling off a railing",
    notes: "",
  },
  {
    index: 1511,
    library: "SWAT",
    name: "Rail_fall_crawl",
    frames: 340,
    duration: 5.67,
    description: "Crawling on the ground and dying",
    notes: "",
  },
  {
    index: 1512,
    library: "SWAT",
    name: "swt_breach_01",
    frames: 328,
    duration: 5.47,
    description: "SWAT breaching",
    notes: "",
  },
  {
    index: 1513,
    library: "SWAT",
    name: "swt_breach_02",
    frames: 320,
    duration: 5.33,
    description: "SWAT breaching",
    notes: "",
  },
  {
    index: 1514,
    library: "SWAT",
    name: "swt_breach_03",
    frames: 258,
    duration: 4.3,
    description: "SWAT breaching",
    notes: "",
  },
  {
    index: 1515,
    library: "SWAT",
    name: "swt_go",
    frames: 100,
    duration: 1.67,
    description: "SWAT command to move in",
    notes: "",
  },
  {
    index: 1516,
    library: "SWAT",
    name: "swt_lkt",
    frames: 180,
    duration: 3,
    description: "SWAT command to watch back",
    notes: "",
  },
  {
    index: 1517,
    library: "SWAT",
    name: "swt_sty",
    frames: 70,
    duration: 1.17,
    description: "SWAT command to hold/stay",
    notes: "",
  },
  {
    index: 1518,
    library: "SWAT",
    name: "swt_vent_01",
    frames: 284,
    duration: 4.73,
    description: "Jumping down a vent",
    notes: "",
  },
  {
    index: 1519,
    library: "SWAT",
    name: "swt_vent_02",
    frames: 266,
    duration: 4.43,
    description: "Jumping down a vent (feet first)",
    notes: "",
  },
  {
    index: 1520,
    library: "SWAT",
    name: "swt_vnt_sht_die",
    frames: 40,
    duration: 0.67,
    description: "Getting shot in a vent",
    notes: "",
  },
  {
    index: 1521,
    library: "SWAT",
    name: "swt_vnt_sht_in",
    frames: 96,
    duration: 1.6,
    description: "Looking down from a vent",
    notes: "",
  },
  {
    index: 1522,
    library: "SWAT",
    name: "swt_vnt_sht_loop",
    frames: 16,
    duration: 0.27,
    description: "Looking down from a vent",
    notes: "",
  },
  {
    index: 1523,
    library: "SWAT",
    name: "swt_wllpk_L",
    frames: 160,
    duration: 2.67,
    description: "Peeking left from cover",
    notes: "",
  },
  {
    index: 1524,
    library: "SWAT",
    name: "swt_wllpk_L_back",
    frames: 30,
    duration: 0.5,
    description: "Going back into cover from left",
    notes: "",
  },
  {
    index: 1525,
    library: "SWAT",
    name: "swt_wllpk_R",
    frames: 220,
    duration: 3.67,
    description: "Peeking right from cover",
    notes: "",
  },
  {
    index: 1526,
    library: "SWAT",
    name: "swt_wllpk_R_back",
    frames: 26,
    duration: 0.43,
    description: "Going back into cover from right",
    notes: "",
  },
  {
    index: 1527,
    library: "SWAT",
    name: "swt_wllshoot_in_L",
    frames: 60,
    duration: 1,
    description: "Taking cover on left side",
    notes: "",
  },
  {
    index: 1528,
    library: "SWAT",
    name: "swt_wllshoot_in_R",
    frames: 78,
    duration: 1.3,
    description: "Taking cover on right side",
    notes: "",
  },
  {
    index: 1529,
    library: "SWAT",
    name: "swt_wllshoot_out_L",
    frames: 120,
    duration: 2,
    description: "Going back to left cover",
    notes: "",
  },
  {
    index: 1530,
    library: "SWAT",
    name: "swt_wllshoot_out_R",
    frames: 86,
    duration: 1.43,
    description: "Going back to right cover",
    notes: "",
  },
  {
    index: 1531,
    library: "SWEET",
    name: "ho_ass_slapped",
    frames: 120,
    duration: 2,
    description: "Ho getting her ass slapped",
    notes: "",
  },
  {
    index: 1532,
    library: "SWEET",
    name: "LaFin_Player",
    frames: 1600,
    duration: 26.67,
    description: "Running up to injured person and kneeling down",
    notes: "",
  },
  {
    index: 1533,
    library: "SWEET",
    name: "LaFin_Sweet",
    frames: 1600,
    duration: 26.67,
    description: "Holding a stomach gunshot wound",
    notes: "",
  },
  {
    index: 1534,
    library: "SWEET",
    name: "plyr_hndshldr_01",
    frames: 240,
    duration: 4,
    description: "Getting shoulder held by someone",
    notes: "",
  },
  {
    index: 1535,
    library: "SWEET",
    name: "sweet_ass_slap",
    frames: 120,
    duration: 2,
    description: "Sweet slaps a ho's ass",
    notes: "",
  },
  {
    index: 1536,
    library: "SWEET",
    name: "sweet_hndshldr_01",
    frames: 240,
    duration: 4,
    description: "Holding onto someone's shoulder",
    notes: "",
  },
  {
    index: 1537,
    library: "SWEET",
    name: "Sweet_injuredloop",
    frames: 120,
    duration: 2,
    description: "Injured animation loop",
    notes: "",
  },
  {
    index: 1538,
    library: "SWIM",
    name: "Swim_Breast",
    frames: 78,
    duration: 1.3,
    description: "Breast swimming",
    notes: "",
  },
  {
    index: 1539,
    library: "SWIM",
    name: "SWIM_crawl",
    frames: 54,
    duration: 0.9,
    description: "Crawl swimming",
    notes: "",
  },
  {
    index: 1540,
    library: "SWIM",
    name: "Swim_Dive_Under",
    frames: 64,
    duration: 1.07,
    description: "Diving under the water",
    notes: "",
  },
  {
    index: 1541,
    library: "SWIM",
    name: "Swim_Glide",
    frames: 88,
    duration: 1.47,
    description: "Gliding under water",
    notes: "",
  },
  {
    index: 1542,
    library: "SWIM",
    name: "Swim_jumpout",
    frames: 20,
    duration: 0.33,
    description: "Jumping out the water",
    notes: "",
  },
  {
    index: 1543,
    library: "SWIM",
    name: "Swim_Tread",
    frames: 78,
    duration: 1.3,
    description: "Idle swimming",
    notes: "",
  },
  {
    index: 1544,
    library: "SWIM",
    name: "Swim_Under",
    frames: 90,
    duration: 1.5,
    description: "Swimming further below",
    notes: "",
  },
  {
    index: 1545,
    library: "SWORD",
    name: "sword_1",
    frames: 52,
    duration: 0.87,
    description: "Sword swing",
    notes: "",
  },
  {
    index: 1546,
    library: "SWORD",
    name: "sword_2",
    frames: 64,
    duration: 1.07,
    description: "Sword swing",
    notes: "",
  },
  {
    index: 1547,
    library: "SWORD",
    name: "sword_3",
    frames: 48,
    duration: 0.8,
    description: "Sword swing",
    notes: "",
  },
  {
    index: 1548,
    library: "SWORD",
    name: "sword_4",
    frames: 66,
    duration: 1.1,
    description: "Sword swing",
    notes: "",
  },
  {
    index: 1549,
    library: "SWORD",
    name: "sword_block",
    frames: 28,
    duration: 0.47,
    description: "Sword block",
    notes: "",
  },
  {
    index: 1550,
    library: "SWORD",
    name: "Sword_Hit_1",
    frames: 50,
    duration: 0.83,
    description: "Getting hit by a sword",
    notes: "",
  },
  {
    index: 1551,
    library: "SWORD",
    name: "Sword_Hit_2",
    frames: 62,
    duration: 1.03,
    description: "Getting hit by a sword",
    notes: "",
  },
  {
    index: 1552,
    library: "SWORD",
    name: "Sword_Hit_3",
    frames: 52,
    duration: 0.87,
    description: "Getting hit by a sword",
    notes: "",
  },
  {
    index: 1553,
    library: "SWORD",
    name: "sword_IDLE",
    frames: 60,
    duration: 1,
    description: "Sword idle",
    notes: "",
  },
  {
    index: 1554,
    library: "SWORD",
    name: "sword_part",
    frames: 40,
    duration: 0.67,
    description: "Sword running attack",
    notes: "",
  },
  {
    index: 1555,
    library: "TANK",
    name: "TANK_align_LHS",
    frames: 86,
    duration: 1.43,
    description: "Climbing a tank from the left",
    notes: "",
  },
  {
    index: 1556,
    library: "TANK",
    name: "TANK_close_LHS",
    frames: 20,
    duration: 0.33,
    description: "Closing the hatch of a tank",
    notes: "",
  },
  {
    index: 1557,
    library: "TANK",
    name: "TANK_doorlocked",
    frames: 32,
    duration: 0.53,
    description: "Trying to open a locked hatch of a tank",
    notes: "",
  },
  {
    index: 1558,
    library: "TANK",
    name: "TANK_getin_LHS",
    frames: 26,
    duration: 0.43,
    description: "Getting into a tank from the left",
    notes: "",
  },
  {
    index: 1559,
    library: "TANK",
    name: "TANK_getout_LHS",
    frames: 118,
    duration: 1.97,
    description: "Getting out of a tank from the left",
    notes: "",
  },
  {
    index: 1560,
    library: "TANK",
    name: "TANK_open_LHS",
    frames: 18,
    duration: 0.3,
    description: "Opening the tank hatch from the left",
    notes: "",
  },
  {
    index: 1561,
    library: "TATTOOS",
    name: "TAT_ArmL_In_O",
    frames: 50,
    duration: 0.83,
    description: "Bugged animation",
    notes: "",
  },
  {
    index: 1562,
    library: "TATTOOS",
    name: "TAT_ArmL_In_P",
    frames: 50,
    duration: 0.83,
    description: "Pulling left sleeve down",
    notes: "",
  },
  {
    index: 1563,
    library: "TATTOOS",
    name: "TAT_ArmL_In_T",
    frames: 50,
    duration: 0.83,
    description: "Examining tattoo on left lower arm",
    notes: "",
  },
  {
    index: 1564,
    library: "TATTOOS",
    name: "TAT_ArmL_Out_O",
    frames: 56,
    duration: 0.93,
    description: "Bugged animation",
    notes: "",
  },
  {
    index: 1565,
    library: "TATTOOS",
    name: "TAT_ArmL_Out_P",
    frames: 150,
    duration: 2.5,
    description: "Pulling left sleeve up",
    notes: "",
  },
  {
    index: 1566,
    library: "TATTOOS",
    name: "TAT_ArmL_Out_T",
    frames: 56,
    duration: 0.93,
    description: "Stopping to examine tattoo",
    notes: "",
  },
  {
    index: 1567,
    library: "TATTOOS",
    name: "TAT_ArmL_Pose_O",
    frames: 50,
    duration: 0.83,
    description: "Bugged animation",
    notes: "",
  },
  {
    index: 1568,
    library: "TATTOOS",
    name: "TAT_ArmL_Pose_P",
    frames: 50,
    duration: 0.83,
    description: "Posing with left shoulder out",
    notes: "",
  },
  {
    index: 1569,
    library: "TATTOOS",
    name: "TAT_ArmL_Pose_T",
    frames: 50,
    duration: 0.83,
    description: "Posing with left arm stretched out",
    notes: "",
  },
  {
    index: 1570,
    library: "TATTOOS",
    name: "TAT_ArmR_In_O",
    frames: 50,
    duration: 0.83,
    description: "Bugged animation",
    notes: "",
  },
  {
    index: 1571,
    library: "TATTOOS",
    name: "TAT_ArmR_In_P",
    frames: 50,
    duration: 0.83,
    description: "Pulling right sleeve down",
    notes: "",
  },
  {
    index: 1572,
    library: "TATTOOS",
    name: "TAT_ArmR_In_T",
    frames: 50,
    duration: 0.83,
    description: "Examining tattoo on right lower arm",
    notes: "",
  },
  {
    index: 1573,
    library: "TATTOOS",
    name: "TAT_ArmR_Out_O",
    frames: 60,
    duration: 1,
    description: "Bugged animation",
    notes: "",
  },
  {
    index: 1574,
    library: "TATTOOS",
    name: "TAT_ArmR_Out_P",
    frames: 150,
    duration: 2.5,
    description: "Pulling right sleeve up",
    notes: "",
  },
  {
    index: 1575,
    library: "TATTOOS",
    name: "TAT_ArmR_Out_T",
    frames: 60,
    duration: 1,
    description: "Stopping to examine tattoo",
    notes: "",
  },
  {
    index: 1576,
    library: "TATTOOS",
    name: "TAT_ArmR_Pose_O",
    frames: 50,
    duration: 0.83,
    description: "Bugged animation",
    notes: "",
  },
  {
    index: 1577,
    library: "TATTOOS",
    name: "TAT_ArmR_Pose_P",
    frames: 50,
    duration: 0.83,
    description: "Posing with right shoulder out",
    notes: "",
  },
  {
    index: 1578,
    library: "TATTOOS",
    name: "TAT_ArmR_Pose_T",
    frames: 50,
    duration: 0.83,
    description: "Posing with right arm stretched out",
    notes: "",
  },
  {
    index: 1579,
    library: "TATTOOS",
    name: "TAT_Back_In_O",
    frames: 50,
    duration: 0.83,
    description: "Bugged animation",
    notes: "",
  },
  {
    index: 1580,
    library: "TATTOOS",
    name: "TAT_Back_In_P",
    frames: 50,
    duration: 0.83,
    description: "Posing with back",
    notes: "",
  },
  {
    index: 1581,
    library: "TATTOOS",
    name: "TAT_Back_In_T",
    frames: 50,
    duration: 0.83,
    description: "Posing with back",
    notes: "",
  },
  {
    index: 1582,
    library: "TATTOOS",
    name: "TAT_Back_Out_O",
    frames: 56,
    duration: 0.93,
    description: "Bugged animation",
    notes: "",
  },
  {
    index: 1583,
    library: "TATTOOS",
    name: "TAT_Back_Out_P",
    frames: 150,
    duration: 2.5,
    description: "Admiring back tattoo",
    notes: "",
  },
  {
    index: 1584,
    library: "TATTOOS",
    name: "TAT_Back_Out_T",
    frames: 56,
    duration: 0.93,
    description: "End of admiring back tattoo animation",
    notes: "",
  },
  {
    index: 1585,
    library: "TATTOOS",
    name: "TAT_Back_Pose_O",
    frames: 50,
    duration: 0.83,
    description: "Bugged animation",
    notes: "",
  },
  {
    index: 1586,
    library: "TATTOOS",
    name: "TAT_Back_Pose_P",
    frames: 50,
    duration: 0.83,
    description: "Posing with back",
    notes: "",
  },
  {
    index: 1587,
    library: "TATTOOS",
    name: "TAT_Back_Pose_T",
    frames: 50,
    duration: 0.83,
    description: "Posing with back",
    notes: "",
  },
  {
    index: 1588,
    library: "TATTOOS",
    name: "TAT_Back_Sit_In_P",
    frames: 50,
    duration: 0.83,
    description: "Correcting position while sitting",
    notes: "",
  },
  {
    index: 1589,
    library: "TATTOOS",
    name: "TAT_Back_Sit_Loop_P",
    frames: 160,
    duration: 2.67,
    description: "Sitting loop",
    notes: "",
  },
  {
    index: 1590,
    library: "TATTOOS",
    name: "TAT_Back_Sit_Out_P",
    frames: 50,
    duration: 0.83,
    description: "End of sitting loop",
    notes: "",
  },
  {
    index: 1591,
    library: "TATTOOS",
    name: "TAT_Bel_In_O",
    frames: 50,
    duration: 0.83,
    description: "Bugged animation",
    notes: "",
  },
  {
    index: 1592,
    library: "TATTOOS",
    name: "TAT_Bel_In_T",
    frames: 50,
    duration: 0.83,
    description: "Posing with back",
    notes: "",
  },
  {
    index: 1593,
    library: "TATTOOS",
    name: "TAT_Bel_Out_O",
    frames: 58,
    duration: 0.97,
    description: "Bugged animation",
    notes: "",
  },
  {
    index: 1594,
    library: "TATTOOS",
    name: "TAT_Bel_Out_T",
    frames: 58,
    duration: 0.97,
    description: "End of back tattoo animation",
    notes: "",
  },
  {
    index: 1595,
    library: "TATTOOS",
    name: "TAT_Bel_Pose_O",
    frames: 50,
    duration: 0.83,
    description: "Bugged animation",
    notes: "",
  },
  {
    index: 1596,
    library: "TATTOOS",
    name: "TAT_Bel_Pose_T",
    frames: 50,
    duration: 0.83,
    description: "Getting tattoo on the chest",
    notes: "",
  },
  {
    index: 1597,
    library: "TATTOOS",
    name: "TAT_Che_In_O",
    frames: 50,
    duration: 0.83,
    description: "Bugged animation",
    notes: "",
  },
  {
    index: 1598,
    library: "TATTOOS",
    name: "TAT_Che_In_P",
    frames: 50,
    duration: 0.83,
    description: "Start of tattoo animation",
    notes: "",
  },
  {
    index: 1599,
    library: "TATTOOS",
    name: "TAT_Che_In_T",
    frames: 50,
    duration: 0.83,
    description: "Start of tattoo animation",
    notes: "",
  },
  {
    index: 1600,
    library: "TATTOOS",
    name: "TAT_Che_Out_O",
    frames: 56,
    duration: 0.93,
    description: "Bugged animation",
    notes: "",
  },
  {
    index: 1601,
    library: "TATTOOS",
    name: "TAT_Che_Out_P",
    frames: 150,
    duration: 2.5,
    description: "Admiring chest tattoo",
    notes: "",
  },
  {
    index: 1602,
    library: "TATTOOS",
    name: "TAT_Che_Out_T",
    frames: 56,
    duration: 0.93,
    description: "End of chest tattoo",
    notes: "",
  },
  {
    index: 1603,
    library: "TATTOOS",
    name: "TAT_Che_Pose_O",
    frames: 50,
    duration: 0.83,
    description: "Bugged animation",
    notes: "",
  },
  {
    index: 1604,
    library: "TATTOOS",
    name: "TAT_Che_Pose_P",
    frames: 50,
    duration: 0.83,
    description: "Posing with chest tattoo",
    notes: "",
  },
  {
    index: 1605,
    library: "TATTOOS",
    name: "TAT_Che_Pose_T",
    frames: 50,
    duration: 0.83,
    description: "Tattooing a body part",
    notes: "",
  },
  {
    index: 1606,
    library: "TATTOOS",
    name: "TAT_Drop_O",
    frames: 30,
    duration: 0.5,
    description: "Bugged animation",
    notes: "",
  },
  {
    index: 1607,
    library: "TATTOOS",
    name: "TAT_Idle_Loop_O",
    frames: 160,
    duration: 2.67,
    description: "Bugged animation",
    notes: "",
  },
  {
    index: 1608,
    library: "TATTOOS",
    name: "TAT_Idle_Loop_T",
    frames: 160,
    duration: 2.67,
    description: "Sitting on a chair loop",
    notes: "",
  },
  {
    index: 1609,
    library: "TATTOOS",
    name: "TAT_Sit_In_O",
    frames: 140,
    duration: 2.33,
    description: "Bugged animation",
    notes: "",
  },
  {
    index: 1610,
    library: "TATTOOS",
    name: "TAT_Sit_In_P",
    frames: 140,
    duration: 2.33,
    description: "Walking and sitting on a chair",
    notes: "",
  },
  {
    index: 1611,
    library: "TATTOOS",
    name: "TAT_Sit_In_T",
    frames: 140,
    duration: 2.33,
    description: "Tattoo artist getting a customer",
    notes: "",
  },
  {
    index: 1612,
    library: "TATTOOS",
    name: "TAT_Sit_Loop_O",
    frames: 160,
    duration: 2.67,
    description: "Bugged animation",
    notes: "",
  },
  {
    index: 1613,
    library: "TATTOOS",
    name: "TAT_Sit_Loop_P",
    frames: 160,
    duration: 2.67,
    description: "Browsing for tattoos",
    notes: "",
  },
  {
    index: 1614,
    library: "TATTOOS",
    name: "TAT_Sit_Loop_T",
    frames: 160,
    duration: 2.67,
    description: "Waiting for tattoo order",
    notes: "",
  },
  {
    index: 1615,
    library: "TATTOOS",
    name: "TAT_Sit_Out_O",
    frames: 170,
    duration: 2.83,
    description: "Bugged animation",
    notes: "",
  },
  {
    index: 1616,
    library: "TATTOOS",
    name: "TAT_Sit_Out_P",
    frames: 130,
    duration: 2.17,
    description: "Getting off the chair and walking",
    notes: "",
  },
  {
    index: 1617,
    library: "TATTOOS",
    name: "TAT_Sit_Out_T",
    frames: 170,
    duration: 2.83,
    description: "Tattoo artist wishing customer well",
    notes: "",
  },
  {
    index: 1618,
    library: "TEC",
    name: "TEC_crouchfire",
    frames: 58,
    duration: 0.97,
    description: "Tec9 crouch fire",
    notes: "",
  },
  {
    index: 1619,
    library: "TEC",
    name: "TEC_crouchreload",
    frames: 80,
    duration: 1.33,
    description: "Tec9 crouch reload",
    notes: "",
  },
  {
    index: 1620,
    library: "TEC",
    name: "TEC_fire",
    frames: 66,
    duration: 1.1,
    description: "Tec9 fire",
    notes: "",
  },
  {
    index: 1621,
    library: "TEC",
    name: "TEC_reload",
    frames: 90,
    duration: 1.5,
    description: "Tec9 reload",
    notes: "",
  },
  {
    index: 1622,
    library: "TRAIN",
    name: "tran_gtup",
    frames: 190,
    duration: 3.17,
    description: "Getting up on the train",
    notes: "",
  },
  {
    index: 1623,
    library: "TRAIN",
    name: "tran_hng",
    frames: 140,
    duration: 2.33,
    description: "Hanging from a train",
    notes: "",
  },
  {
    index: 1624,
    library: "TRAIN",
    name: "tran_ouch",
    frames: 70,
    duration: 1.17,
    description: "Getting killed by a steel beam",
    notes: "",
  },
  {
    index: 1625,
    library: "TRAIN",
    name: "tran_stmb",
    frames: 140,
    duration: 2.33,
    description: "Stumbling on a train",
    notes: "",
  },
  {
    index: 1626,
    library: "TRUCK",
    name: "TRUCK_ALIGN_LHS",
    frames: 34,
    duration: 0.57,
    description: "Climb onto a truck from the left",
    notes: "",
  },
  {
    index: 1627,
    library: "TRUCK",
    name: "TRUCK_ALIGN_RHS",
    frames: 34,
    duration: 0.57,
    description: "Climb onto a truck from the right",
    notes: "",
  },
  {
    index: 1628,
    library: "TRUCK",
    name: "TRUCK_closedoor_LHS",
    frames: 24,
    duration: 0.4,
    description: "Close left truck door",
    notes: "",
  },
  {
    index: 1629,
    library: "TRUCK",
    name: "TRUCK_closedoor_RHS",
    frames: 24,
    duration: 0.4,
    description: "Close right truck door",
    notes: "",
  },
  {
    index: 1630,
    library: "TRUCK",
    name: "TRUCK_close_LHS",
    frames: 44,
    duration: 0.73,
    description: "Close door on the right",
    notes: "",
  },
  {
    index: 1631,
    library: "TRUCK",
    name: "TRUCK_close_RHS",
    frames: 44,
    duration: 0.73,
    description: "Close door on the left",
    notes: "",
  },
  {
    index: 1632,
    library: "TRUCK",
    name: "TRUCK_getin_LHS",
    frames: 36,
    duration: 0.6,
    description: "Getting into a truck on the left",
    notes: "",
  },
  {
    index: 1633,
    library: "TRUCK",
    name: "TRUCK_getin_RHS",
    frames: 36,
    duration: 0.6,
    description: "Getting into a truck from the right",
    notes: "",
  },
  {
    index: 1634,
    library: "TRUCK",
    name: "TRUCK_getout_LHS",
    frames: 48,
    duration: 0.8,
    description: "Getting out of a truck from the left",
    notes: "",
  },
  {
    index: 1635,
    library: "TRUCK",
    name: "TRUCK_getout_RHS",
    frames: 48,
    duration: 0.8,
    description: "Getting out of a track from the right",
    notes: "",
  },
  {
    index: 1636,
    library: "TRUCK",
    name: "TRUCK_jackedLHS",
    frames: 104,
    duration: 1.73,
    description: "Getting jacked from a truck on the left",
    notes: "",
  },
  {
    index: 1637,
    library: "TRUCK",
    name: "TRUCK_jackedRHS",
    frames: 90,
    duration: 1.5,
    description: "Getting jacked from a truck on the right",
    notes: "",
  },
  {
    index: 1638,
    library: "TRUCK",
    name: "TRUCK_open_LHS",
    frames: 32,
    duration: 0.53,
    description: "Open left truck door",
    notes: "",
  },
  {
    index: 1639,
    library: "TRUCK",
    name: "TRUCK_open_RHS",
    frames: 32,
    duration: 0.53,
    description: "Open right truck door",
    notes: "",
  },
  {
    index: 1640,
    library: "TRUCK",
    name: "TRUCK_pullout_LHS",
    frames: 54,
    duration: 0.9,
    description: "Pulling out the truck driver from the left",
    notes: "",
  },
  {
    index: 1641,
    library: "TRUCK",
    name: "TRUCK_pullout_RHS",
    frames: 54,
    duration: 0.9,
    description: "Pulling out the truck passanger from the right",
    notes: "",
  },
  {
    index: 1642,
    library: "TRUCK",
    name: "TRUCK_Shuffle",
    frames: 24,
    duration: 0.4,
    description: "Truck shuffle",
    notes: "",
  },
  {
    index: 1643,
    library: "UZI",
    name: "UZI_crouchfire",
    frames: 38,
    duration: 0.63,
    description: "Uzi crouch fire",
    notes: "",
  },
  {
    index: 1644,
    library: "UZI",
    name: "UZI_crouchreload",
    frames: 82,
    duration: 1.37,
    description: "Uzi crouch reload",
    notes: "",
  },
  {
    index: 1645,
    library: "UZI",
    name: "UZI_fire",
    frames: 34,
    duration: 0.57,
    description: "Uzi fire",
    notes: "",
  },
  {
    index: 1646,
    library: "UZI",
    name: "UZI_fire_poor",
    frames: 32,
    duration: 0.53,
    description: "Uzi fire with poor skill",
    notes: "",
  },
  {
    index: 1647,
    library: "UZI",
    name: "UZI_reload",
    frames: 84,
    duration: 1.4,
    description: "Uzi reload",
    notes: "",
  },
  {
    index: 1648,
    library: "VAN",
    name: "VAN_close_back_LHS",
    frames: 20,
    duration: 0.33,
    description: "Closing the back left door of a van",
    notes: "",
  },
  {
    index: 1649,
    library: "VAN",
    name: "VAN_close_back_RHS",
    frames: 20,
    duration: 0.33,
    description: "Closing the back right door of a van",
    notes: "",
  },
  {
    index: 1650,
    library: "VAN",
    name: "VAN_getin_Back_LHS",
    frames: 36,
    duration: 0.6,
    description: "Getting into the back left seat of a van",
    notes: "",
  },
  {
    index: 1651,
    library: "VAN",
    name: "VAN_getin_Back_RHS",
    frames: 36,
    duration: 0.6,
    description: "Getting into the back right seat of a van",
    notes: "",
  },
  {
    index: 1652,
    library: "VAN",
    name: "VAN_getout_back_LHS",
    frames: 38,
    duration: 0.63,
    description: "Getting out of the left back seat of a van",
    notes: "",
  },
  {
    index: 1653,
    library: "VAN",
    name: "VAN_getout_back_RHS",
    frames: 38,
    duration: 0.63,
    description: "Getting out of the right back seat of a van",
    notes: "",
  },
  {
    index: 1654,
    library: "VAN",
    name: "VAN_open_back_LHS",
    frames: 58,
    duration: 0.97,
    description: "Opening the back left door of a van",
    notes: "",
  },
  {
    index: 1655,
    library: "VAN",
    name: "VAN_open_back_RHS",
    frames: 58,
    duration: 0.97,
    description: "Opening the back right door of a van",
    notes: "",
  },
  {
    index: 1656,
    library: "VENDING",
    name: "VEND_Drink2_P",
    frames: 200,
    duration: 3.33,
    description: "Drinking from a vending machine",
    notes: "",
  },
  {
    index: 1657,
    library: "VENDING",
    name: "VEND_Drink_P",
    frames: 80,
    duration: 1.33,
    description: "Drinking from a vending machine",
    notes: "",
  },
  {
    index: 1658,
    library: "VENDING",
    name: "vend_eat1_P",
    frames: 260,
    duration: 4.33,
    description: "Eating from a vending machine",
    notes: "",
  },
  {
    index: 1659,
    library: "VENDING",
    name: "VEND_Eat_P",
    frames: 100,
    duration: 1.67,
    description: "Eating from a vending machine",
    notes: "",
  },
  {
    index: 1660,
    library: "VENDING",
    name: "VEND_Use",
    frames: 156,
    duration: 2.6,
    description: "Using a vending machine",
    notes: "",
  },
  {
    index: 1661,
    library: "VENDING",
    name: "VEND_Use_pt2",
    frames: 24,
    duration: 0.4,
    description: "Using a vending machine",
    notes: "",
  },
  {
    index: 1662,
    library: "VORTEX",
    name: "CAR_jumpin_LHS",
    frames: 60,
    duration: 1,
    description: "Entering a vortex from the left",
    notes: "",
  },
  {
    index: 1663,
    library: "VORTEX",
    name: "CAR_jumpin_RHS",
    frames: 56,
    duration: 0.93,
    description: "Entering a vortex from the right",
    notes: "",
  },
  {
    index: 1664,
    library: "VORTEX",
    name: "vortex_getout_LHS",
    frames: 60,
    duration: 1,
    description: "Exiting a vortex from the left",
    notes: "",
  },
  {
    index: 1665,
    library: "VORTEX",
    name: "vortex_getout_RHS",
    frames: 60,
    duration: 1,
    description: "Exiting a vortex from the right",
    notes: "",
  },
  {
    index: 1666,
    library: "WAYFARER",
    name: "WF_Back",
    frames: 6,
    duration: 0.1,
    description: "Wayfarer lean back",
    notes: "",
  },
  {
    index: 1667,
    library: "WAYFARER",
    name: "WF_drivebyFT",
    frames: 12,
    duration: 0.2,
    description: "Wayfarer drive by front",
    notes: "",
  },
  {
    index: 1668,
    library: "WAYFARER",
    name: "WF_drivebyLHS",
    frames: 12,
    duration: 0.2,
    description: "Wayfarer drive by left",
    notes: "",
  },
  {
    index: 1669,
    library: "WAYFARER",
    name: "WF_drivebyRHS",
    frames: 12,
    duration: 0.2,
    description: "Wayfarer drive by right",
    notes: "",
  },
  {
    index: 1670,
    library: "WAYFARER",
    name: "WF_Fwd",
    frames: 12,
    duration: 0.2,
    description: "Wayfarer lean front",
    notes: "",
  },
  {
    index: 1671,
    library: "WAYFARER",
    name: "WF_getoffBACK",
    frames: 104,
    duration: 1.73,
    description: "Bailing from a Wayfarer at high speed",
    notes: "",
  },
  {
    index: 1672,
    library: "WAYFARER",
    name: "WF_getoffLHS",
    frames: 54,
    duration: 0.9,
    description: "Getting off a Wayfarer from the left",
    notes: "",
  },
  {
    index: 1673,
    library: "WAYFARER",
    name: "WF_getoffRHS",
    frames: 54,
    duration: 0.9,
    description: "Getting off a Wayfarer from the right",
    notes: "",
  },
  {
    index: 1674,
    library: "WAYFARER",
    name: "WF_hit",
    frames: 2,
    duration: 0.03,
    description: "Getting hit on a Wayfarer",
    notes: "",
  },
  {
    index: 1675,
    library: "WAYFARER",
    name: "WF_jumponL",
    frames: 54,
    duration: 0.9,
    description: "Getting on a Wayfarer from the left",
    notes: "",
  },
  {
    index: 1676,
    library: "WAYFARER",
    name: "WF_jumponR",
    frames: 54,
    duration: 0.9,
    description: "Getting on a Wayfarer from the right",
    notes: "",
  },
  {
    index: 1677,
    library: "WAYFARER",
    name: "WF_kick",
    frames: 62,
    duration: 1.03,
    description: "Getting on a Wayfarer from the front",
    notes: "",
  },
  {
    index: 1678,
    library: "WAYFARER",
    name: "WF_Left",
    frames: 8,
    duration: 0.13,
    description: "Wayfarer sway left",
    notes: "",
  },
  {
    index: 1679,
    library: "WAYFARER",
    name: "WF_passenger",
    frames: 2,
    duration: 0.03,
    description: "Wayfarer passanger anim",
    notes: "",
  },
  {
    index: 1680,
    library: "WAYFARER",
    name: "WF_pushes",
    frames: 58,
    duration: 0.97,
    description: "Wayfarer reverse",
    notes: "",
  },
  {
    index: 1681,
    library: "WAYFARER",
    name: "WF_Ride",
    frames: 2,
    duration: 0.03,
    description: "Wayfarer riding",
    notes: "",
  },
  {
    index: 1682,
    library: "WAYFARER",
    name: "WF_Right",
    frames: 8,
    duration: 0.13,
    description: "Wayfarer sway right",
    notes: "",
  },
  {
    index: 1683,
    library: "WAYFARER",
    name: "WF_Still",
    frames: 2,
    duration: 0.03,
    description: "Wayfarer still riding",
    notes: "",
  },
  {
    index: 1684,
    library: "WEAPONS",
    name: "SHP_1H_Lift",
    frames: 60,
    duration: 1,
    description: "Shop owner lifts a pistol",
    notes: "",
  },
  {
    index: 1685,
    library: "WEAPONS",
    name: "SHP_1H_Lift_End",
    frames: 20,
    duration: 0.33,
    description: "Shop owner puts a pistol on the counter",
    notes: "",
  },
  {
    index: 1686,
    library: "WEAPONS",
    name: "SHP_1H_Ret",
    frames: 50,
    duration: 0.83,
    description: "Shop owner retracts a pistol",
    notes: "",
  },
  {
    index: 1687,
    library: "WEAPONS",
    name: "SHP_1H_Ret_S",
    frames: 20,
    duration: 0.33,
    description: "Shop owner puts back a pistol",
    notes: "",
  },
  {
    index: 1688,
    library: "WEAPONS",
    name: "SHP_2H_Lift",
    frames: 56,
    duration: 0.93,
    description: "Shop owner lifts body armor",
    notes: "",
  },
  {
    index: 1689,
    library: "WEAPONS",
    name: "SHP_2H_Lift_End",
    frames: 20,
    duration: 0.33,
    description: "Shop owner puts body armor on the counter",
    notes: "",
  },
  {
    index: 1690,
    library: "WEAPONS",
    name: "SHP_2H_Ret",
    frames: 54,
    duration: 0.9,
    description: "Shop owner retracts body armor",
    notes: "",
  },
  {
    index: 1691,
    library: "WEAPONS",
    name: "SHP_2H_Ret_S",
    frames: 20,
    duration: 0.33,
    description: "Shop owner puts away body armor",
    notes: "",
  },
  {
    index: 1692,
    library: "WEAPONS",
    name: "SHP_Ar_Lift",
    frames: 60,
    duration: 1,
    description: "Shop owner lifts an AR",
    notes: "",
  },
  {
    index: 1693,
    library: "WEAPONS",
    name: "SHP_Ar_Lift_End",
    frames: 20,
    duration: 0.33,
    description: "Shop owner puts an AR on the counter",
    notes: "",
  },
  {
    index: 1694,
    library: "WEAPONS",
    name: "SHP_Ar_Ret",
    frames: 70,
    duration: 1.17,
    description: "Shop owner retracts an AR",
    notes: "",
  },
  {
    index: 1695,
    library: "WEAPONS",
    name: "SHP_Ar_Ret_S",
    frames: 20,
    duration: 0.33,
    description: "Shop owner puts back an AR",
    notes: "",
  },
  {
    index: 1696,
    library: "WEAPONS",
    name: "SHP_G_Lift_In",
    frames: 40,
    duration: 0.67,
    description: "Shop owner lifts a weapon",
    notes: "",
  },
  {
    index: 1697,
    library: "WEAPONS",
    name: "SHP_G_Lift_Out",
    frames: 40,
    duration: 0.67,
    description: "Shop owner puts a weapon on the counter",
    notes: "",
  },
  {
    index: 1698,
    library: "WEAPONS",
    name: "SHP_Tray_In",
    frames: 40,
    duration: 0.67,
    description: "Shop owner pose start",
    notes: "",
  },
  {
    index: 1699,
    library: "WEAPONS",
    name: "SHP_Tray_Out",
    frames: 40,
    duration: 0.67,
    description: "Shop owner pose end",
    notes: "",
  },
  {
    index: 1700,
    library: "WEAPONS",
    name: "SHP_Tray_Pose",
    frames: 160,
    duration: 2.67,
    description: "Shop owner lean on table pose",
    notes: "",
  },
  {
    index: 1729,
    library: "WOP",
    name: "Dance_B1",
    frames: 68,
    duration: 1.13,
    description: 'Bad "Funky president" dance',
    notes: "",
  },
  {
    index: 1730,
    library: "WOP",
    name: "Dance_B2",
    frames: 70,
    duration: 1.17,
    description: 'Bad "Funky president" dance',
    notes: "",
  },
  {
    index: 1731,
    library: "WOP",
    name: "Dance_B3",
    frames: 68,
    duration: 1.13,
    description: 'Bad "Funky president" dance',
    notes: "",
  },
  {
    index: 1732,
    library: "WOP",
    name: "Dance_B4",
    frames: 70,
    duration: 1.17,
    description: 'Bad "Funky president" dance',
    notes: "",
  },
  {
    index: 1733,
    library: "WOP",
    name: "Dance_B5",
    frames: 68,
    duration: 1.13,
    description: 'Bad "Funky president" dance',
    notes: "",
  },
  {
    index: 1734,
    library: "WOP",
    name: "Dance_B6",
    frames: 70,
    duration: 1.17,
    description: 'Bad "Funky president" dance',
    notes: "",
  },
  {
    index: 1735,
    library: "WOP",
    name: "Dance_B7",
    frames: 68,
    duration: 1.13,
    description: 'Bad "Funky president" dance',
    notes: "",
  },
  {
    index: 1736,
    library: "WOP",
    name: "Dance_B8",
    frames: 70,
    duration: 1.17,
    description: 'Bad "Funky president" dance',
    notes: "",
  },
  {
    index: 1737,
    library: "WOP",
    name: "Dance_B9",
    frames: 68,
    duration: 1.13,
    description: 'Bad "Funky president" dance',
    notes: "",
  },
  {
    index: 1738,
    library: "WOP",
    name: "Dance_B10",
    frames: 70,
    duration: 1.17,
    description: 'Bad "Funky president" dance',
    notes: "",
  },
  {
    index: 1739,
    library: "WOP",
    name: "Dance_B11",
    frames: 68,
    duration: 1.13,
    description: 'Bad "Funky president" dance',
    notes: "",
  },
  {
    index: 1740,
    library: "WOP",
    name: "Dance_B12",
    frames: 70,
    duration: 1.17,
    description: 'Bad "Funky president" dance',
    notes: "",
  },
  {
    index: 1741,
    library: "WOP",
    name: "Dance_B13",
    frames: 68,
    duration: 1.13,
    description: 'Bad "Funky president" dance',
    notes: "",
  },
  {
    index: 1742,
    library: "WOP",
    name: "Dance_B14",
    frames: 70,
    duration: 1.17,
    description: 'Bad "Funky president" dance',
    notes: "",
  },
  {
    index: 1743,
    library: "WOP",
    name: "Dance_B15",
    frames: 68,
    duration: 1.13,
    description: 'Bad "Funky president" dance',
    notes: "",
  },
  {
    index: 1744,
    library: "WOP",
    name: "Dance_B16",
    frames: 70,
    duration: 1.17,
    description: 'Bad "Funky president" dance',
    notes: "",
  },
  {
    index: 1713,
    library: "WOP",
    name: "Dance_G1",
    frames: 68,
    duration: 1.13,
    description: 'Good "Funky president" dance',
    notes: "",
  },
  {
    index: 1714,
    library: "WOP",
    name: "Dance_G2",
    frames: 70,
    duration: 1.17,
    description: 'Good "Funky president" dance',
    notes: "",
  },
  {
    index: 1715,
    library: "WOP",
    name: "Dance_G3",
    frames: 68,
    duration: 1.13,
    description: 'Good "Funky president" dance',
    notes: "",
  },
  {
    index: 1716,
    library: "WOP",
    name: "Dance_G4",
    frames: 70,
    duration: 1.17,
    description: 'Good "Funky president" dance',
    notes: "",
  },
  {
    index: 1717,
    library: "WOP",
    name: "Dance_G5",
    frames: 68,
    duration: 1.13,
    description: 'Good "Funky president" dance',
    notes: "",
  },
  {
    index: 1718,
    library: "WOP",
    name: "Dance_G6",
    frames: 70,
    duration: 1.17,
    description: 'Good "Funky president" dance',
    notes: "",
  },
  {
    index: 1719,
    library: "WOP",
    name: "Dance_G7",
    frames: 68,
    duration: 1.13,
    description: 'Good "Funky president" dance',
    notes: "",
  },
  {
    index: 1720,
    library: "WOP",
    name: "Dance_G8",
    frames: 70,
    duration: 1.17,
    description: 'Good "Funky president" dance',
    notes: "",
  },
  {
    index: 1721,
    library: "WOP",
    name: "Dance_G9",
    frames: 68,
    duration: 1.13,
    description: 'Good "Funky president" dance',
    notes: "",
  },
  {
    index: 1722,
    library: "WOP",
    name: "Dance_G10",
    frames: 70,
    duration: 1.17,
    description: 'Good "Funky president" dance',
    notes: "",
  },
  {
    index: 1723,
    library: "WOP",
    name: "Dance_G11",
    frames: 68,
    duration: 1.13,
    description: 'Good "Funky president" dance',
    notes: "",
  },
  {
    index: 1724,
    library: "WOP",
    name: "Dance_G12",
    frames: 70,
    duration: 1.17,
    description: 'Good "Funky president" dance',
    notes: "",
  },
  {
    index: 1725,
    library: "WOP",
    name: "Dance_G13",
    frames: 68,
    duration: 1.13,
    description: 'Good "Funky president" dance',
    notes: "",
  },
  {
    index: 1726,
    library: "WOP",
    name: "Dance_G14",
    frames: 70,
    duration: 1.17,
    description: 'Good "Funky president" dance',
    notes: "",
  },
  {
    index: 1727,
    library: "WOP",
    name: "Dance_G15",
    frames: 68,
    duration: 1.13,
    description: 'Good "Funky president" dance',
    notes: "",
  },
  {
    index: 1728,
    library: "WOP",
    name: "Dance_G16",
    frames: 70,
    duration: 1.17,
    description: 'Good "Funky president" dance',
    notes: "",
  },
  {
    index: 1745,
    library: "WOP",
    name: "dance_loop",
    frames: 70,
    duration: 1.17,
    description: "Dancing loop",
    notes: "",
  },
  {
    index: 1701,
    library: "WUZI",
    name: "CS_Dead_Guy",
    frames: 304,
    duration: 5.07,
    description: "Cutscene dead guy animation",
    notes: "",
  },
  {
    index: 1702,
    library: "WUZI",
    name: "CS_Plyr_pt1",
    frames: 226,
    duration: 3.77,
    description: "Cutscene player animation part 1",
    notes: "",
  },
  {
    index: 1703,
    library: "WUZI",
    name: "CS_Plyr_pt2",
    frames: 580,
    duration: 9.67,
    description: "Cutscene player animation part 2",
    notes: "",
  },
  {
    index: 1704,
    library: "WUZI",
    name: "CS_Wuzi_pt1",
    frames: 226,
    duration: 3.77,
    description: "Cutscene Wuzi animation part 1",
    notes: "",
  },
  {
    index: 1705,
    library: "WUZI",
    name: "CS_Wuzi_pt2",
    frames: 580,
    duration: 9.67,
    description: "Cutscene Wuzi animation part 2",
    notes: "",
  },
  {
    index: 1706,
    library: "WUZI",
    name: "Walkstart_Idle_01",
    frames: 190,
    duration: 3.17,
    description: "Wuzi's start walk idle",
    notes: "",
  },
  {
    index: 1707,
    library: "WUZI",
    name: "Wuzi_follow",
    frames: 180,
    duration: 3,
    description: "Wuzi's follow animation",
    notes: "",
  },
  {
    index: 1708,
    library: "WUZI",
    name: "Wuzi_Greet_Plyr",
    frames: 240,
    duration: 4,
    description: "Wuzi greeting the player",
    notes: "",
  },
  {
    index: 1709,
    library: "WUZI",
    name: "Wuzi_Greet_Wuzi",
    frames: 240,
    duration: 4,
    description: "Wuzi greeting",
    notes: "",
  },
  {
    index: 1710,
    library: "WUZI",
    name: "Wuzi_grnd_chk",
    frames: 240,
    duration: 4,
    description: "Wuzi grenade chuck",
    notes: "",
  },
  {
    index: 1711,
    library: "WUZI",
    name: "Wuzi_stand_loop",
    frames: 160,
    duration: 2.67,
    description: "Wuzi's stand animation loop",
    notes: "",
  },
  {
    index: 1712,
    library: "WUZI",
    name: "Wuzi_Walk",
    frames: 70,
    duration: 1.17,
    description: "Wuzi's walk",
    notes: "",
  },
];

// Get unique libraries
export const getLibraries = (): string[] => {
  return [...new Set(animations.map((anim) => anim.library))].sort();
};

// Get animations by library
export const getAnimationsByLibrary = (library: string): Animation[] => {
  return animations.filter((anim) => anim.library === library);
};

// Get animation by library and name
export const getAnimation = (
  library: string,
  name: string
): Animation | undefined => {
  return animations.find(
    (anim) => anim.library === library && anim.name === name
  );
};

// Get video path for an animation
export const getVideoPath = (library: string, name: string): string => {
  return `http://assets.open.mp/assets/anims/${library}/${name}.webm`;
};

export type AnimationTranslation = { description?: string; notes?: string };

export const ANIMATION_TRANSLATIONS: Record<string, Record<string, AnimationTranslation>> = {
  "zh-CN": {
    "1": {
      "description": "双手推门动作"
    },
    "2": {
      "description": "地面坐姿起始动作"
    },
    "3": {
      "description": "地面坐姿循环"
    },
    "4": {
      "description": "从地面站立动作"
    },
    "5": {
      "description": "接取饮料动作"
    },
    "6": {
      "description": "等待饮料循环动作"
    },
    "7": {
      "description": "点单饮料动作"
    },
    "8": {
      "description": "男性酒保待机动作"
    },
    "9": {
      "description": "从底层货架取瓶动作"
    },
    "10": {
      "description": "递送酒瓶动作"
    },
    "11": {
      "description": "向玻璃杯倾倒液体动作"
    },
    "12": {
      "description": "女性酒保前倾起始动作"
    },
    "13": {
      "description": "女性酒保待机循环"
    },
    "14": {
      "description": "酒保接单动作"
    },
    "15": {
      "description": "女性饮酒循环"
    },
    "16": {
      "description": "男性饮酒循环"
    },
    "17": {
      "description": "第一次挥棒击打"
    },
    "18": {
      "description": "第二次挥棒击打"
    },
    "19": {
      "description": "第三次挥棒击打"
    },
    "20": {
      "description": "对倒地目标的挥棒击打"
    },
    "21": {
      "description": "棒球格挡动作"
    },
    "22": {
      "description": "被球棒击中反应 1"
    },
    "23": {
      "description": "被球棒击中反应 2"
    },
    "24": {
      "description": "被球棒击中反应 3"
    },
    "25": {
      "description": "持棒待机姿势"
    },
    "26": {
      "description": "持棒奔跑攻击"
    },
    "27": {
      "description": "持棒部件动画"
    },
    "28": {
      "description": "[缺失动画]"
    },
    "29": {
      "description": "[缺失动画]"
    },
    "30": {
      "description": "[缺失动画]"
    },
    "31": {
      "description": "女友挥手动画"
    },
    "32": {
      "description": "窗口恐慌动作"
    },
    "33": {
      "description": "窗口恐慌动作"
    },
    "34": {
      "description": "窗口恐慌动作"
    },
    "35": {
      "description": "窗口恐慌动作"
    },
    "36": {
      "description": "窗口恐慌循环"
    },
    "37": {
      "description": "女友亲吻动画"
    },
    "38": {
      "description": "男性倚靠抽烟循环"
    },
    "39": {
      "description": "玩家亲吻动画"
    },
    "40": {
      "description": "洗漱动作"
    },
    "41": {
      "description": "女性日光浴动作"
    },
    "42": {
      "description": "男性日光浴循环"
    },
    "43": {
      "description": "男性海滩坐姿"
    },
    "44": {
      "description": "女性海滩坐姿"
    },
    "45": {
      "description": "替代男性海滩坐姿"
    },
    "46": {
      "description": "健身庆祝动作"
    },
    "47": {
      "description": "卧推下放动作"
    },
    "48": {
      "description": "结束卧推动作"
    },
    "49": {
      "description": "开始卧推动作"
    },
    "50": {
      "description": "卧推上举动作 A 型"
    },
    "51": {
      "description": "卧推上举动作 B 型"
    },
    "52": {
      "description": "流畅卧推上举"
    },
    "53": {
      "description": "左侧进入注射动作"
    },
    "54": {
      "description": "右侧进入注射动作"
    },
    "55": {
      "description": "左侧退出注射动作"
    },
    "56": {
      "description": "右侧退出注射动作"
    },
    "57": {
      "description": "Sanchez 摩托后仰"
    },
    "58": {
      "description": "Sanchez 前侧扫射"
    },
    "59": {
      "description": "Sanchez 左侧扫射"
    },
    "60": {
      "description": "Sanchez 右侧扫射"
    },
    "61": {
      "description": "Sanchez 前倾动作"
    },
    "62": {
      "description": "高速跳离 Sanchez"
    },
    "63": {
      "description": "左侧下车动作"
    },
    "64": {
      "description": "右侧下车动作"
    },
    "65": {
      "description": "Sanchez 碰撞反应"
    },
    "66": {
      "description": "左侧跃上 Sanchez"
    },
    "67": {
      "description": "右侧跃上 Sanchez"
    },
    "68": {
      "description": "前踢动作"
    },
    "69": {
      "description": "Sanchez 左倾"
    },
    "70": {
      "description": "乘客受惊反应"
    },
    "71": {
      "description": "倒车操作"
    },
    "72": {
      "description": "骑行基本状态"
    },
    "73": {
      "description": "Sanchez 右倾"
    },
    "74": {
      "description": "从后方上车"
    },
    "75": {
      "description": "静止骑行状态"
    },
    "76": {
      "description": "Freeway 摩托后仰"
    },
    "77": {
      "description": "Freeway 前侧扫射"
    },
    "78": {
      "description": "Freeway 左侧扫射"
    },
    "79": {
      "description": "Freeway 右侧扫射"
    },
    "80": {
      "description": "Freeway 前倾"
    },
    "81": {
      "description": "高速脱离 Freeway"
    },
    "82": {
      "description": "左侧下车动作"
    },
    "83": {
      "description": "右侧下车动作"
    },
    "84": {
      "description": "Freeway 碰撞反应"
    },
    "85": {
      "description": "左侧跃上 Freeway"
    },
    "86": {
      "description": "右侧跃上 Freeway"
    },
    "87": {
      "description": "前踢上车动作"
    },
    "88": {
      "description": "Freeway 左倾"
    },
    "89": {
      "description": "乘客受惊反应"
    },
    "90": {
      "description": "倒车操作"
    },
    "91": {
      "description": "骑行基本状态"
    },
    "92": {
      "description": "Freeway 右倾"
    },
    "93": {
      "description": "静止骑行状态"
    },
    "94": {
      "description": "站立平衡起始"
    },
    "95": {
      "description": "平衡结束返回座位"
    },
    "96": {
      "description": "跳跃下车动作"
    },
    "97": {
      "description": "准备跳跃起始"
    },
    "98": {
      "description": "取消跳跃动作"
    },
    "99": {
      "description": "与卡车司机搏斗"
    },
    "100": {
      "description": "卡车司机挣扎动作"
    },
    "101": {
      "description": "卡车司机被抛出"
    },
    "102": {
      "description": "劫车者抢夺卡车"
    },
    "103": {
      "description": "PCJ 摩托后仰"
    },
    "104": {
      "description": "PCJ 前侧扫射"
    },
    "105": {
      "description": "PCJ 左侧扫射"
    },
    "106": {
      "description": "PCJ 右侧扫射"
    },
    "107": {
      "description": "PCJ 前倾动作"
    },
    "108": {
      "description": "高速脱离 PCJ"
    },
    "109": {
      "description": "左侧下车动作"
    },
    "110": {
      "description": "右侧下车动作"
    },
    "111": {
      "description": "PCJ 碰撞反应"
    },
    "112": {
      "description": "左侧跃上 PCJ"
    },
    "113": {
      "description": "右侧跃上 PCJ"
    },
    "114": {
      "description": "前侧上车动作"
    },
    "115": {
      "description": "PCJ 左倾"
    },
    "116": {
      "description": "乘客动画"
    },
    "117": {
      "description": "倒车操作"
    },
    "118": {
      "description": "骑行基本状态"
    },
    "119": {
      "description": "PCJ 右倾"
    },
    "120": {
      "description": "骑行中左侧抢夺动作"
    },
    "121": {
      "description": "骑行中右侧抢夺动作"
    },
    "122": {
      "description": "静止骑行状态"
    },
    "123": {
      "description": "Faggio 后仰动作"
    },
    "124": {
      "description": "Faggio 前侧扫射"
    },
    "125": {
      "description": "Faggio 左侧扫射"
    },
    "126": {
      "description": "Faggio 右侧扫射"
    },
    "127": {
      "description": "Faggio 前倾动作"
    },
    "128": {
      "description": "高速脱离 Faggio"
    },
    "129": {
      "description": "左侧下车动作"
    },
    "130": {
      "description": "右侧下车动作"
    },
    "131": {
      "description": "Faggio 碰撞反应"
    },
    "132": {
      "description": "左侧跃上 Faggio"
    },
    "133": {
      "description": "右侧跃上 Faggio"
    },
    "134": {
      "description": "前踢上车动作"
    },
    "135": {
      "description": "Faggio 左倾"
    },
    "136": {
      "description": "乘客动画"
    },
    "137": {
      "description": "倒车操作"
    },
    "138": {
      "description": "骑行基本状态"
    },
    "139": {
      "description": "Faggio 右倾"
    },
    "140": {
      "description": "静止骑行状态"
    },
    "141": {
      "description": "后座乘客向后扫射"
    },
    "142": {
      "description": "后座乘客向前扫射"
    },
    "143": {
      "description": "后座乘客左侧扫射"
    },
    "144": {
      "description": "后座乘客右侧扫射"
    },
    "145": {
      "description": "BMX 后仰"
    },
    "146": {
      "description": "BMX 兔跳动作"
    },
    "147": {
      "description": "BMX 前侧扫射"
    },
    "148": {
      "description": "BMX 左侧扫射"
    },
    "149": {
      "description": "BMX 右侧扫射"
    },
    "150": {
      "description": "BMX 前倾动作"
    },
    "151": {
      "description": "高速脱离 BMX"
    },
    "152": {
      "description": "左侧下车动作"
    },
    "153": {
      "description": "右侧下车动作"
    },
    "154": {
      "description": "左侧跃上 BMX"
    },
    "155": {
      "description": "右侧跃上 BMX"
    },
    "156": {
      "description": "BMX 左倾"
    },
    "157": {
      "description": "踩踏动作"
    },
    "158": {
      "description": "倒车操作"
    },
    "159": {
      "description": "骑行基本状态"
    },
    "160": {
      "description": "BMX 右倾"
    },
    "161": {
      "description": "冲刺动作"
    },
    "162": {
      "description": "静止骑行状态"
    },
    "163": {
      "description": "安装炸弹动作"
    },
    "164": {
      "description": "安装后待机状态"
    },
    "165": {
      "description": "蹲姿安装起始"
    },
    "166": {
      "description": "蹲姿安装结束"
    },
    "167": {
      "description": "安装起始动作"
    },
    "168": {
      "description": "安装循环动作"
    },
    "169": {
      "description": "髋部放置箱子动作"
    },
    "170": {
      "description": "髋部举起箱子动作"
    },
    "171": {
      "description": "肩部放下箱子动作"
    },
    "172": {
      "description": "肩部举起箱子动作"
    },
    "173": {
      "description": "髋部负重行走"
    },
    "174": {
      "description": "负重行走起始"
    },
    "175": {
      "description": "肩部负重行走"
    },
    "176": {
      "description": "肩部负重行走起始"
    },
    "177": {
      "description": "负重行走结束"
    },
    "178": {
      "description": "接箱动作"
    },
    "179": {
      "description": "防守跳跃封盖"
    },
    "180": {
      "description": "防守姿势循环"
    },
    "181": {
      "description": "防守左移步"
    },
    "182": {
      "description": "防守右移步"
    },
    "183": {
      "description": "灌篮完整动作"
    },
    "184": {
      "description": "灌篮滑行动画"
    },
    "185": {
      "description": "缺失动画"
    },
    "186": {
      "description": "灌篮起跳动作"
    },
    "187": {
      "description": "缺失动画"
    },
    "188": {
      "description": "灌篮落地动作"
    },
    "189": {
      "description": "缺失动画"
    },
    "190": {
      "description": "花式运球待机"
    },
    "191": {
      "description": "交替花式运球"
    },
    "192": {
      "description": "缺失动画"
    },
    "193": {
      "description": "基础待机循环"
    },
    "194": {
      "description": "缺失动画"
    },
    "195": {
      "description": "缺失动画"
    },
    "196": {
      "description": "跳跃取消动作"
    },
    "197": {
      "description": "缺失动画"
    },
    "198": {
      "description": "跳跃投篮落地"
    },
    "199": {
      "description": "跳投完整动作"
    },
    "200": {
      "description": "缺失动画"
    },
    "201": {
      "description": "缺失动画"
    },
    "202": {
      "description": "拾取篮球动作"
    },
    "203": {
      "description": "缺失动画"
    },
    "204": {
      "description": "投篮未中反应"
    },
    "205": {
      "description": "得分庆祝动作"
    },
    "206": {
      "description": "带球跑动"
    },
    "207": {
      "description": "缺失动画"
    },
    "208": {
      "description": "左侧急停动作"
    },
    "209": {
      "description": "缺失动画"
    },
    "210": {
      "description": "右侧急停动作"
    },
    "211": {
      "description": "缺失动画"
    },
    "212": {
      "description": "带球行走"
    },
    "213": {
      "description": "左侧行走停止"
    },
    "214": {
      "description": "缺失动画"
    },
    "215": {
      "description": "右侧行走停止"
    },
    "216": {
      "description": "缺失动画"
    },
    "217": {
      "description": "缺失动画"
    },
    "218": {
      "description": "开始带球行走"
    },
    "219": {
      "description": "缺失动画"
    },
    "220": {
      "description": "霰弹枪蹲姿射击"
    },
    "221": {
      "description": "霰弹枪蹲姿换弹"
    },
    "222": {
      "description": "霰弹枪站立射击"
    },
    "223": {
      "description": "低熟练度霰弹枪射击"
    },
    "224": {
      "description": "霰弹枪换弹动作"
    },
    "225": {
      "description": "关闭巴士车门"
    },
    "226": {
      "description": "左侧进入巴士"
    },
    "227": {
      "description": "右侧进入巴士"
    },
    "228": {
      "description": "左侧离开巴士"
    },
    "229": {
      "description": "右侧离开巴士"
    },
    "230": {
      "description": "被强行拉出巴士"
    },
    "231": {
      "description": "打开巴士车门"
    },
    "232": {
      "description": "右侧车门开启"
    },
    "233": {
      "description": "从左侧拖拽司机"
    },
    "234": {
      "description": "蹲姿摄影机手势：前行"
    },
    "235": {
      "description": "蹲姿摄影机待机循环"
    },
    "236": {
      "description": "蹲姿摄影机手势：停留"
    },
    "237": {
      "description": "蹲姿转站立摄影机"
    },
    "238": {
      "description": "站立摄影机手势：前行"
    },
    "239": {
      "description": "站立摄影机待机循环"
    },
    "240": {
      "description": "站立摄影机环视动作"
    },
    "241": {
      "description": "站立转蹲姿摄影机"
    },
    "242": {
      "description": "蹲姿准备拍照"
    },
    "243": {
      "description": "蹲姿拍照后动作"
    },
    "244": {
      "description": "蹲姿拍摄照片"
    },
    "245": {
      "description": "站立准备拍照"
    },
    "246": {
      "description": "站立拍照后动作"
    },
    "247": {
      "description": "站立拍摄照片"
    },
    "248": {
      "description": "载具维修循环动作"
    },
    "249": {
      "description": "结束载具维修站立"
    },
    "250": {
      "description": "赛车旗帜掉落动画"
    },
    "251": {
      "description": "车内放松坐姿"
    },
    "252": {
      "description": "轻拍车窗动作"
    },
    "253": {
      "description": "被绑车头颠簸反应"
    },
    "254": {
      "description": "高压力被绑车头状态"
    },
    "255": {
      "description": "低压力被绑车头状态"
    },
    "256": {
      "description": "中压力被绑车头状态"
    },
    "257": {
      "description": "被绑车头左转"
    },
    "258": {
      "description": "被绑车头右转"
    },
    "259": {
      "description": "搬运起始动作"
    },
    "260": {
      "description": "举起物品动作"
    },
    "261": {
      "description": "中位高度举物"
    },
    "262": {
      "description": "高位举物"
    },
    "263": {
      "description": "放置物品动作"
    },
    "264": {
      "description": "中位放置物品"
    },
    "265": {
      "description": "高位放置物品"
    },
    "266": {
      "description": "车内接听电话起始"
    },
    "267": {
      "description": "车内通话循环状态 A"
    },
    "268": {
      "description": "车内通话状态切换 A→B"
    },
    "269": {
      "description": "车内通话循环状态 B"
    },
    "270": {
      "description": "车内通话状态切换 B→A"
    },
    "271": {
      "description": "车内挂断电话动作"
    },
    "272": {
      "description": "车内对话场景 1（后左座）"
    },
    "273": {
      "description": "车内对话场景 1（后右座）"
    },
    "274": {
      "description": "车内对话场景 1（前左座）"
    },
    "275": {
      "description": "车内对话场景 1（前右座）"
    },
    "276": {
      "description": "车内对话场景 2（前左座）"
    },
    "277": {
      "description": "车内对话场景 3（后右座）"
    },
    "278": {
      "description": "车内对话场景 3（前左座）"
    },
    "279": {
      "description": "车内对话场景 3（前右座）"
    },
    "280": {
      "description": "车内对话场景 4（后左座）"
    },
    "281": {
      "description": "车内对话场景 4（后右座）"
    },
    "282": {
      "description": "车内对话场景 4（前左座）"
    },
    "283": {
      "description": "车内对话场景 4（前右座）"
    },
    "284": {
      "description": "男性车内对话起始"
    },
    "285": {
      "description": "男性车内对话循环"
    },
    "286": {
      "description": "男性车内对话结束"
    },
    "287": {
      "description": "入座牌桌动作"
    },
    "288": {
      "description": "牌桌游戏循环"
    },
    "289": {
      "description": "输牌反应"
    },
    "290": {
      "description": "离开牌桌动作"
    },
    "291": {
      "description": "抽牌动作 1"
    },
    "292": {
      "description": "抽牌动作 2"
    },
    "293": {
      "description": "加注手势"
    },
    "294": {
      "description": "赢牌庆祝动作"
    },
    "295": {
      "description": "发单张牌动作"
    },
    "296": {
      "description": "男性基础胜利动作"
    },
    "297": {
      "description": "男性花式胜利动作"
    },
    "298": {
      "description": "轮盘下注动作"
    },
    "299": {
      "description": "加入轮盘游戏"
    },
    "300": {
      "description": "轮盘等待循环"
    },
    "301": {
      "description": "轮盘赌输局动画"
    },
    "302": {
      "description": "离开轮盘赌桌"
    },
    "303": {
      "description": "轮盘赌赢局庆祝"
    },
    "304": {
      "description": "老虎机下注动作 1"
    },
    "305": {
      "description": "老虎机下注动作 2"
    },
    "306": {
      "description": "开始使用老虎机"
    },
    "307": {
      "description": "老虎机输局结束动画"
    },
    "308": {
      "description": "玩家操作老虎机"
    },
    "309": {
      "description": "等待老虎机停止"
    },
    "310": {
      "description": "老虎机赢局结束动画"
    },
    "311": {
      "description": "命运之轮旋转动画"
    },
    "312": {
      "description": "电锯挥砍动作 1"
    },
    "313": {
      "description": "电锯挥砍动作 2"
    },
    "314": {
      "description": "电锯挥砍动作 3"
    },
    "315": {
      "description": "地面电锯攻击动作"
    },
    "316": {
      "description": "被电锯击中反应 1"
    },
    "317": {
      "description": "被电锯击中反应 2"
    },
    "318": {
      "description": "被电锯击中反应 3"
    },
    "319": {
      "description": "电锯持握部件动画"
    },
    "320": {
      "description": "持电锯待机姿势"
    },
    "321": {
      "description": "VC 电锯挥砍动画"
    },
    "322": {
      "description": "VC 电锯地面挥砍动画"
    },
    "323": {
      "description": "直升机摩托后仰"
    },
    "324": {
      "description": "直升机摩托兔跳"
    },
    "325": {
      "description": "直升机摩托前侧扫射"
    },
    "326": {
      "description": "直升机摩托左侧扫射"
    },
    "327": {
      "description": "直升机摩托右侧扫射"
    },
    "328": {
      "description": "直升机摩托前倾"
    },
    "329": {
      "description": "高速脱离直升机摩托"
    },
    "330": {
      "description": "左侧离开直升机摩托"
    },
    "331": {
      "description": "右侧离开直升机摩托"
    },
    "332": {
      "description": "左侧跃上直升机摩托"
    },
    "333": {
      "description": "右侧跃上直升机摩托"
    },
    "334": {
      "description": "直升机摩托左倾"
    },
    "335": {
      "description": "直升机摩托踩踏动作"
    },
    "336": {
      "description": "直升机摩托倒车操作"
    },
    "337": {
      "description": "直升机摩托骑行状态"
    },
    "338": {
      "description": "直升机摩托右倾"
    },
    "339": {
      "description": "直升机摩托冲刺"
    },
    "340": {
      "description": "直升机摩托静止状态"
    },
    "341": {
      "description": "试衣间购买姿势"
    },
    "342": {
      "description": "进入衣橱动作"
    },
    "343": {
      "description": "离开衣橱动作"
    },
    "344": {
      "description": "帽子展示姿势"
    },
    "345": {
      "description": "换装姿势起始动作"
    },
    "346": {
      "description": "换装姿势起始动作（物件）"
    },
    "347": {
      "description": "裤子展示姿势"
    },
    "348": {
      "description": "换装展示循环动作"
    },
    "349": {
      "description": "结束换装姿势"
    },
    "350": {
      "description": "结束换装姿势（物件）"
    },
    "351": {
      "description": "鞋子展示姿势"
    },
    "352": {
      "description": "上衣展示姿势"
    },
    "353": {
      "description": "手表展示姿势"
    },
    "354": {
      "description": "左侧进入长途巴士"
    },
    "355": {
      "description": "右侧进入长途巴士"
    },
    "356": {
      "description": "打开长途巴士左侧车门"
    },
    "357": {
      "description": "打开长途巴士右侧车门"
    },
    "358": {
      "description": "左侧离开长途巴士"
    },
    "359": {
      "description": "右侧离开长途巴士"
    },
    "360": {
      "description": "双枪蹲姿射击"
    },
    "361": {
      "description": "Colt45 蹲姿射击"
    },
    "362": {
      "description": "Colt45 蹲姿换弹"
    },
    "363": {
      "description": "Colt45 站立射击"
    },
    "364": {
      "description": "双手持 Colt45 射击"
    },
    "365": {
      "description": "Colt45 换弹动作"
    },
    "366": {
      "description": "短管霰弹枪换弹"
    },
    "367": {
      "description": "警察检查轮胎起始"
    },
    "368": {
      "description": "警察维修轮胎循环"
    },
    "369": {
      "description": "警察点头确认动作"
    },
    "370": {
      "description": "警察结束检查站立"
    },
    "371": {
      "description": "警察摇头否定动作"
    },
    "372": {
      "description": "警察抱臂待机起始"
    },
    "373": {
      "description": "警察抱臂待机循环"
    },
    "374": {
      "description": "警察抱臂点头动作"
    },
    "375": {
      "description": "警察结束抱臂动作"
    },
    "376": {
      "description": "警察抱臂摇头动作"
    },
    "377": {
      "description": "警察抱臂思考动作"
    },
    "378": {
      "description": "警察抱臂看表动作"
    },
    "379": {
      "description": "警用摩托后侧扫射"
    },
    "380": {
      "description": "警用摩托前侧扫射"
    },
    "381": {
      "description": "警用摩托左侧扫射"
    },
    "382": {
      "description": "警用摩托右侧扫射"
    },
    "383": {
      "description": "瘾君子持棒待机 1"
    },
    "384": {
      "description": "瘾君子持棒待机 2"
    },
    "385": {
      "description": "瘾君子死亡动画 1"
    },
    "386": {
      "description": "瘾君子死亡动画 2"
    },
    "387": {
      "description": "瘾君子死亡动画 3"
    },
    "388": {
      "description": "瘾君子死亡动画 4"
    },
    "389": {
      "description": "瘾君子待机动作 1"
    },
    "390": {
      "description": "瘾君子待机动作 2"
    },
    "391": {
      "description": "瘾君子待机动作 3"
    },
    "392": {
      "description": "瘾君子待机动作 4"
    },
    "393": {
      "description": "游戏机操作循环"
    },
    "394": {
      "description": "游戏机开关操作"
    },
    "395": {
      "description": "玩家游戏机操作循环"
    },
    "396": {
      "description": "玩家游戏失败动画"
    },
    "397": {
      "description": "玩家游戏胜利动画"
    },
    "398": {
      "description": "大坝跳水循环动作"
    },
    "399": {
      "description": "大坝跳水着陆动作"
    },
    "400": {
      "description": "大坝跳水起跳动作"
    },
    "401": {
      "description": "终点线跳跃翻滚"
    },
    "402": {
      "description": "栏杆跳水动作"
    },
    "403": {
      "description": "鼓掌舞蹈"
    },
    "404": {
      "description": "变式鼓掌舞蹈"
    },
    "405": {
      "description": "基础舞蹈循环"
    },
    "406": {
      "description": "下蹲舞姿"
    },
    "407": {
      "description": "左侧舞姿"
    },
    "408": {
      "description": "主舞姿循环"
    },
    "409": {
      "description": "右侧舞姿"
    },
    "410": {
      "description": "上扬舞姿"
    },
    "411": {
      "description": "男性舞蹈 A 型"
    },
    "412": {
      "description": "男性舞蹈 B 型"
    },
    "413": {
      "description": "男性舞蹈 C 型"
    },
    "414": {
      "description": "男性舞蹈 D 型"
    },
    "415": {
      "description": "男性舞蹈 E 型"
    },
    "416": {
      "description": "毒贩交易手势"
    },
    "417": {
      "description": "毒贩待机姿势"
    },
    "418": {
      "description": "毒贩警戒待机"
    },
    "419": {
      "description": "毒贩观望待机"
    },
    "420": {
      "description": "毒贩踱步待机"
    },
    "421": {
      "description": "购买毒品交互动作"
    },
    "422": {
      "description": "商店付款动作"
    },
    "423": {
      "description": "情玩具挥击 1"
    },
    "424": {
      "description": "情玩具挥击 2"
    },
    "425": {
      "description": "情玩具挥击 3"
    },
    "426": {
      "description": "情玩具格挡"
    },
    "427": {
      "description": "地面情玩具攻击"
    },
    "428": {
      "description": "被情玩具击中反应 1"
    },
    "429": {
      "description": "被情玩具击中反应 2"
    },
    "430": {
      "description": "被情玩具击中反应 3"
    },
    "431": {
      "description": "持情玩具待机"
    },
    "432": {
      "description": "战术翻滚动作 1"
    },
    "433": {
      "description": "战术翻滚动作 2"
    },
    "434": {
      "description": "受压制准备闪避"
    },
    "435": {
      "description": "受压侧跳翻滚"
    },
    "436": {
      "description": "左侧校准推土机"
    },
    "437": {
      "description": "右侧校准推土机"
    },
    "438": {
      "description": "左侧进入推土机"
    },
    "439": {
      "description": "右侧进入推土机"
    },
    "440": {
      "description": "左侧离开推土机"
    },
    "441": {
      "description": "右侧离开推土机"
    },
    "442": {
      "description": "左侧被劫推土机"
    },
    "443": {
      "description": "右侧被劫推土机"
    },
    "444": {
      "description": "左侧拖出推土机驾驶员"
    },
    "445": {
      "description": "右侧拖出推土机驾驶员"
    },
    "446": {
      "description": "帮派左侧驾车扫射"
    },
    "447": {
      "description": "帮派左侧倒车扫射"
    },
    "448": {
      "description": "帮派左侧前进扫射"
    },
    "449": {
      "description": "帮派右侧驾车扫射"
    },
    "450": {
      "description": "帮派右侧倒车扫射"
    },
    "451": {
      "description": "帮派右侧前进扫射"
    },
    "452": {
      "description": "帮派天窗左侧扫射"
    },
    "453": {
      "description": "帮派天窗右侧扫射"
    },
    "454": {
      "description": "肥胖 CJ 待机"
    },
    "455": {
      "description": "肥胖持械待机"
    },
    "456": {
      "description": "肥胖持电锯待机"
    },
    "457": {
      "description": "肥胖持火箭筒待机"
    },
    "458": {
      "description": "肥胖奔跑动作"
    },
    "459": {
      "description": "肥胖持械奔跑"
    },
    "460": {
      "description": "肥胖持电锯奔跑"
    },
    "461": {
      "description": "肥胖持火箭筒奔跑"
    },
    "462": {
      "description": "肥胖冲刺动作"
    },
    "463": {
      "description": "肥胖行走动作"
    },
    "464": {
      "description": "肥胖起步动作"
    },
    "465": {
      "description": "肥胖持电锯起步"
    },
    "466": {
      "description": "肥胖持械起步"
    },
    "467": {
      "description": "肥胖持火箭筒起步"
    },
    "468": {
      "description": "肥胖持械行走"
    },
    "469": {
      "description": "肥胖持电锯行走"
    },
    "470": {
      "description": "肥胖持火箭筒行走"
    },
    "471": {
      "description": "肥胖疲倦待机"
    },
    "472": {
      "description": "拳击连招 1"
    },
    "473": {
      "description": "拳击连招 2"
    },
    "474": {
      "description": "拳击终结技"
    },
    "475": {
      "description": "拳击格挡"
    },
    "476": {
      "description": "拳击地面攻击"
    },
    "477": {
      "description": "拳击待机姿势"
    },
    "478": {
      "description": "拳击冲锋攻击"
    },
    "479": {
      "description": "受拳击命中 1"
    },
    "480": {
      "description": "受拳击命中 2"
    },
    "481": {
      "description": "受拳击命中 3"
    },
    "482": {
      "description": "功夫踢击 1"
    },
    "483": {
      "description": "功夫踢击 2"
    },
    "484": {
      "description": "功夫终结技"
    },
    "485": {
      "description": "功夫格挡"
    },
    "486": {
      "description": "功夫防守架势"
    },
    "487": {
      "description": "功夫地面攻击"
    },
    "488": {
      "description": "功夫待机姿势"
    },
    "489": {
      "description": "功夫移动攻击"
    },
    "490": {
      "description": "功夫对练动作"
    },
    "491": {
      "description": "受功夫命中 1"
    },
    "492": {
      "description": "受功夫命中 2"
    },
    "493": {
      "description": "受功夫命中 3"
    },
    "494": {
      "description": "泰拳踢击"
    },
    "495": {
      "description": "泰拳连招"
    },
    "496": {
      "description": "泰拳终结技"
    },
    "497": {
      "description": "泰拳格挡"
    },
    "498": {
      "description": "泰拳地面攻击"
    },
    "499": {
      "description": "泰拳待机姿势"
    },
    "500": {
      "description": "泰拳冲锋攻击"
    },
    "501": {
      "description": "受泰拳命中 1"
    },
    "502": {
      "description": "受泰拳命中 2"
    },
    "503": {
      "description": "受泰拳命中 3"
    },
    "504": {
      "description": "CJ 默认拳击动作"
    },
    "505": {
      "description": "CJ 默认踢击动作"
    },
    "506": {
      "description": "受基础攻击命中"
    },
    "507": {
      "description": "受基础踢击命中"
    },
    "508": {
      "description": "Sweet 进入载具"
    },
    "509": {
      "description": "警察攀爬消防车云梯"
    },
    "510": {
      "description": "警察站立云梯状态"
    },
    "511": {
      "description": "警察踩踏 Sweet 的手指"
    },
    "512": {
      "description": "Sweet 左摆悬挂"
    },
    "513": {
      "description": "Sweet 悬挂循环"
    },
    "514": {
      "description": "Sweet 右摆悬挂"
    },
    "515": {
      "description": "Sweet 悬挂打滑"
    },
    "516": {
      "description": "Sweet 跳上 CJ 载具"
    },
    "517": {
      "description": "Sweet 着陆车顶"
    },
    "518": {
      "description": "Sweet 坠落死亡"
    },
    "519": {
      "description": "Sweet 抬腿悬挂"
    },
    "520": {
      "description": "Sweet 左摆抬腿"
    },
    "521": {
      "description": "Sweet 抬腿循环"
    },
    "522": {
      "description": "Sweet 右摆抬腿"
    },
    "523": {
      "description": "Sweet 松手坠落"
    },
    "524": {
      "description": "警察离开消防车"
    },
    "525": {
      "description": "警察坠落云梯"
    },
    "526": {
      "description": "警察悬挂循环"
    },
    "527": {
      "description": "警察中弹坠落"
    },
    "528": {
      "description": "警察尸体摆动"
    },
    "529": {
      "description": "第二名警察离开消防车"
    },
    "530": {
      "description": "驾驶员换位"
    },
    "531": {
      "description": "乘客换位"
    },
    "532": {
      "description": "火焰喷射器射击"
    },
    "533": {
      "description": "花束攻击"
    },
    "534": {
      "description": "男性花束攻击"
    },
    "535": {
      "description": "被花束击中"
    },
    "536": {
      "description": "吃汉堡"
    },
    "537": {
      "description": "吃鸡肉"
    },
    "538": {
      "description": "吃披萨"
    },
    "539": {
      "description": "呕吐动作"
    },
    "540": {
      "description": "呕吐动作"
    },
    "541": {
      "description": "坐姿后部受击"
    },
    "542": {
      "description": "坐姿前部受击"
    },
    "543": {
      "description": "坐姿左侧受击"
    },
    "544": {
      "description": "坐姿右侧受击"
    },
    "545": {
      "description": "坐姿后向死亡"
    },
    "546": {
      "description": "坐姿前向死亡"
    },
    "547": {
      "description": "坐姿左侧死亡"
    },
    "548": {
      "description": "坐姿右侧死亡"
    },
    "549": {
      "description": "坐姿进食 1"
    },
    "550": {
      "description": "坐姿进食 2"
    },
    "551": {
      "description": "坐姿进食 3"
    },
    "552": {
      "description": "入座动作"
    },
    "553": {
      "description": "左侧入座"
    },
    "554": {
      "description": "右侧入座"
    },
    "555": {
      "description": "坐姿环视"
    },
    "556": {
      "description": "坐姿循环"
    },
    "557": {
      "description": "180 度起身"
    },
    "558": {
      "description": "左侧 180 度起身"
    },
    "559": {
      "description": "右侧 180 度起身"
    },
    "560": {
      "description": "店员致谢"
    },
    "561": {
      "description": "放入托盘"
    },
    "562": {
      "description": "托举托盘"
    },
    "563": {
      "description": "托举准备"
    },
    "564": {
      "description": "托举循环"
    },
    "565": {
      "description": "放下托盘"
    },
    "566": {
      "description": "取出托盘"
    },
    "567": {
      "description": "托盘待机"
    },
    "568": {
      "description": "归还托盘"
    },
    "569": {
      "description": "坐姿哑铃训练"
    },
    "570": {
      "description": "站姿哑铃上举 A"
    },
    "571": {
      "description": "站姿哑铃上举 B"
    },
    "572": {
      "description": "肌肉展示"
    },
    "573": {
      "description": "哑铃下放"
    },
    "574": {
      "description": "哑铃持握"
    },
    "575": {
      "description": "取用哑铃"
    },
    "576": {
      "description": "放置哑铃"
    },
    "577": {
      "description": "流畅上举"
    },
    "578": {
      "description": "毒品交易"
    },
    "579": {
      "description": "毒贩待机"
    },
    "580": {
      "description": "帮派饮酒"
    },
    "581": {
      "description": "女性帮派饮酒"
    },
    "582": {
      "description": "购买毒品"
    },
    "583": {
      "description": "帮派手势 A"
    },
    "584": {
      "description": "帮派手势 B"
    },
    "585": {
      "description": "帮派手势 C"
    },
    "586": {
      "description": "帮派手势 C2"
    },
    "587": {
      "description": "帮派手势 D"
    },
    "588": {
      "description": "帮派手势 E"
    },
    "589": {
      "description": "帮派手势 F"
    },
    "590": {
      "description": "帮派手势 F 变体"
    },
    "591": {
      "description": "拒绝入伙"
    },
    "592": {
      "description": "同意入伙"
    },
    "593": {
      "description": "倚靠待机"
    },
    "594": {
      "description": "开始倚靠"
    },
    "595": {
      "description": "结束倚靠"
    },
    "596": {
      "description": "帮派对话 A"
    },
    "597": {
      "description": "帮派对话 B"
    },
    "598": {
      "description": "帮派对话 C"
    },
    "599": {
      "description": "帮派对话 D"
    },
    "600": {
      "description": "帮派对话 E"
    },
    "601": {
      "description": "帮派对话 F"
    },
    "602": {
      "description": "帮派对话 G"
    },
    "603": {
      "description": "帮派对话 H"
    },
    "604": {
      "description": "帮派手势 01"
    },
    "605": {
      "description": "商务帮派手势"
    },
    "606": {
      "description": "推撞载具"
    },
    "607": {
      "description": "踢踹载具"
    },
    "608": {
      "description": "全身冲撞载具"
    },
    "609": {
      "description": "吸烟动作"
    },
    "610": {
      "description": "女性吸烟动作"
    },
    "611": {
      "description": "帮派手势"
    },
    "612": {
      "description": "高位帮派手势"
    },
    "613": {
      "description": "帮派手势"
    },
    "614": {
      "description": "高位帮派手势"
    },
    "615": {
      "description": "帮派手势"
    },
    "616": {
      "description": "高位帮派手势"
    },
    "617": {
      "description": "帮派手势"
    },
    "618": {
      "description": "高位帮派手势"
    },
    "619": {
      "description": "帮派手势"
    },
    "620": {
      "description": "高位帮派手势"
    },
    "621": {
      "description": "帮派手势"
    },
    "622": {
      "description": "帮派手势"
    },
    "623": {
      "description": "帮派手势"
    },
    "624": {
      "description": "帮派手势"
    },
    "625": {
      "description": "帮派手势"
    },
    "626": {
      "description": "帮派手势"
    },
    "627": {
      "description": "帮派手势"
    },
    "628": {
      "description": "帮派手势"
    },
    "629": {
      "description": "帮派手势"
    },
    "630": {
      "description": "帮派手势"
    },
    "631": {
      "description": "CJ 在车内的动画"
    },
    "632": {
      "description": "Big Smoke 在车内的动画"
    },
    "633": {
      "description": "Sweet 在车内的动画"
    },
    "634": {
      "description": "CJ 在车内的动画"
    },
    "635": {
      "description": "Ryder 在车内的动画"
    },
    "636": {
      "description": "Big Smoke 在车内的动画"
    },
    "637": {
      "description": "Sweet 在车内的动画"
    },
    "638": {
      "description": "佩戴/摘除夜视镜"
    },
    "639": {
      "description": "收起喷漆罐"
    },
    "640": {
      "description": "涂鸦喷涂"
    },
    "641": {
      "description": "女性哀悼者循环动作"
    },
    "642": {
      "description": "男性哀悼者循环动作"
    },
    "643": {
      "description": "墓地牧师循环动作"
    },
    "644": {
      "description": "投掷起始动作"
    },
    "645": {
      "description": "手雷/燃烧瓶高举投掷"
    },
    "646": {
      "description": "手雷/燃烧瓶抛掷"
    },
    "647": {
      "description": "拳击动作"
    },
    "648": {
      "description": "完成动感单车训练后的庆祝动作"
    },
    "649": {
      "description": "快速蹬踏动感单车"
    },
    "650": {
      "description": "超快速蹬踏动感单车"
    },
    "651": {
      "description": "下动感单车动作"
    },
    "652": {
      "description": "上动感单车动作"
    },
    "653": {
      "description": "动感单车蹬踏动作"
    },
    "654": {
      "description": "慢速蹬踏动感单车"
    },
    "655": {
      "description": "静止在动感单车上"
    },
    "656": {
      "description": "跑步机跌落动作"
    },
    "657": {
      "description": "拳击动作"
    },
    "658": {
      "description": "完成跑步机训练后的庆祝动作"
    },
    "659": {
      "description": "跑步机跌落动作"
    },
    "660": {
      "description": "下跑步机动作"
    },
    "661": {
      "description": "上跑步机动作"
    },
    "662": {
      "description": "跑步机慢跑动作"
    },
    "663": {
      "description": "跑步机冲刺动作"
    },
    "664": {
      "description": "跑步机疲劳状态"
    },
    "665": {
      "description": "跑步机行走动作"
    },
    "666": {
      "description": "跑步机跌落动作"
    },
    "667": {
      "description": "快速蹬踏动感单车"
    },
    "668": {
      "description": "中速蹬踏动感单车"
    },
    "669": {
      "description": "慢速蹬踏动感单车"
    },
    "670": {
      "description": "静止在动感单车上"
    },
    "671": {
      "description": "理发师修须动作"
    },
    "672": {
      "description": "购买发型动画"
    },
    "673": {
      "description": "理发师剪发动作"
    },
    "674": {
      "description": "理发师开始剪发动画"
    },
    "675": {
      "description": "理发师展示发型动作"
    },
    "676": {
      "description": "欣赏发型"
    },
    "677": {
      "description": "欣赏发型"
    },
    "678": {
      "description": "理发师起始动画"
    },
    "679": {
      "description": "理发师循环动画"
    },
    "680": {
      "description": "理发师结束动画"
    },
    "681": {
      "description": "入座理发椅"
    },
    "682": {
      "description": "理发椅循环坐姿"
    },
    "683": {
      "description": "离开理发椅"
    },
    "684": {
      "description": "毒气窒息动画"
    },
    "685": {
      "description": "左侧掩体隐蔽"
    },
    "686": {
      "description": "左侧掩体隐蔽"
    },
    "687": {
      "description": "右侧掩体隐蔽"
    },
    "688": {
      "description": "右侧掩体隐蔽"
    },
    "689": {
      "description": "左侧掩体持枪露出"
    },
    "690": {
      "description": "右侧掩体持枪露出"
    },
    "691": {
      "description": "返回左侧掩体"
    },
    "692": {
      "description": "返回右侧掩体"
    },
    "693": {
      "description": "刷卡动作"
    },
    "694": {
      "description": "左侧上床动作"
    },
    "695": {
      "description": "右侧上床动作"
    },
    "696": {
      "description": "左侧床上睡眠循环"
    },
    "697": {
      "description": "右侧床上睡眠循环"
    },
    "698": {
      "description": "左侧下床动作"
    },
    "699": {
      "description": "右侧下床动作"
    },
    "700": {
      "description": "入座沙发"
    },
    "701": {
      "description": "沙发坐姿循环"
    },
    "702": {
      "description": "从沙发起身动作"
    },
    "703": {
      "description": "洗手台洗手动作"
    },
    "704": {
      "description": "坐姿前向受击动作"
    },
    "705": {
      "description": "起身 180 度转体动作"
    },
    "706": {
      "description": "坐姿无聊状态循环"
    },
    "707": {
      "description": "坐姿猛击键盘动作"
    },
    "708": {
      "description": "坐姿饮水动作"
    },
    "709": {
      "description": "坐姿待机循环"
    },
    "710": {
      "description": "入座动作"
    },
    "711": {
      "description": "坐姿阅读动作"
    },
    "712": {
      "description": "坐姿键盘输入循环"
    },
    "713": {
      "description": "坐姿查看手表动作"
    },
    "714": {
      "description": "开启收银机动作"
    },
    "715": {
      "description": "收银机启动起始动画"
    },
    "716": {
      "description": "收银台查看物品动作"
    },
    "717": {
      "description": "收银台查看物品动作"
    },
    "718": {
      "description": "收银台操作循环"
    },
    "719": {
      "description": "收银操作结束动画"
    },
    "720": {
      "description": "取钱放置柜台动作"
    },
    "721": {
      "description": "货架取物动作"
    },
    "722": {
      "description": "女孩坐姿动画"
    },
    "723": {
      "description": "女孩坐姿动画"
    },
    "724": {
      "description": "CJ 在\"正经买卖\"任务中的动画"
    },
    "725": {
      "description": "Big Smoke 在\"正经买卖\"任务中的动画"
    },
    "726": {
      "description": "左侧进入卡丁车动作"
    },
    "727": {
      "description": "右侧进入卡丁车动作"
    },
    "728": {
      "description": "左侧离开卡丁车动作"
    },
    "729": {
      "description": "右侧离开卡丁车动作"
    },
    "730": {
      "description": "女友挥手动作"
    },
    "731": {
      "description": "女友挥手动作"
    },
    "732": {
      "description": "车内争吵动作"
    },
    "733": {
      "description": "车内争吵动作"
    },
    "734": {
      "description": "车内发现目标动作"
    },
    "735": {
      "description": "街头争吵动作"
    },
    "736": {
      "description": "街头争吵动作"
    },
    "737": {
      "description": "接收礼物动作"
    },
    "738": {
      "description": "赠送礼物动作"
    },
    "739": {
      "description": "女友亲吻动画"
    },
    "740": {
      "description": "女友亲吻动画"
    },
    "741": {
      "description": "女友亲吻动画"
    },
    "742": {
      "description": "玩家亲吻动画"
    },
    "743": {
      "description": "玩家亲吻动画"
    },
    "744": {
      "description": "玩家亲吻动画"
    },
    "745": {
      "description": "背后割喉受击动作"
    },
    "746": {
      "description": "潜杀死亡动画"
    },
    "747": {
      "description": "玩家背后割喉动作"
    },
    "748": {
      "description": "背后持刀击杀动作"
    },
    "749": {
      "description": "匕首挥砍动作"
    },
    "750": {
      "description": "匕首挥砍动作"
    },
    "751": {
      "description": "匕首挥砍动作"
    },
    "752": {
      "description": "匕首挥砍动作"
    },
    "753": {
      "description": "匕首格挡动作"
    },
    "754": {
      "description": "匕首处决倒地目标动作"
    },
    "755": {
      "description": "匕首受击动作"
    },
    "756": {
      "description": "匕首受击动作"
    },
    "757": {
      "description": "匕首受击动作"
    },
    "758": {
      "description": "匕首待机动作"
    },
    "759": {
      "description": "匕首分离动画"
    },
    "760": {
      "description": "匕首待机动作"
    },
    "761": {
      "description": "膝上舞表演"
    },
    "762": {
      "description": "膝上舞表演"
    },
    "763": {
      "description": "膝上舞表演"
    },
    "764": {
      "description": "膝上舞表演"
    },
    "765": {
      "description": "膝上舞表演"
    },
    "766": {
      "description": "膝上舞表演"
    },
    "767": {
      "description": "女性倚靠抽烟循环"
    },
    "768": {
      "description": "车顶座椅弹跳动作"
    },
    "769": {
      "description": "车顶座椅撩发动作"
    },
    "770": {
      "description": "车内催促手势"
    },
    "771": {
      "description": "车内坐姿循环"
    },
    "772": {
      "description": "低底盘车入座动作"
    },
    "773": {
      "description": "低底盘车座椅弹跳动作"
    },
    "774": {
      "description": "低底盘车坐姿循环"
    },
    "775": {
      "description": "起身至车顶座椅动作"
    },
    "776": {
      "description": "返回车内座椅动作"
    },
    "777": {
      "description": "车顶座椅弹跳动作"
    },
    "778": {
      "description": "车顶座椅坐姿循环"
    },
    "779": {
      "description": "车顶座椅欢呼动作"
    },
    "780": {
      "description": "车顶座椅弹跳动作"
    },
    "781": {
      "description": "车顶座椅坐姿循环"
    },
    "782": {
      "description": "低底盘车挡风玻璃倚靠动作"
    },
    "783": {
      "description": "返回车顶座椅动作"
    },
    "784": {
      "description": "挡风玻璃倚靠弹跳动作"
    },
    "785": {
      "description": "挡风玻璃倚靠循环"
    },
    "786": {
      "description": "挡风玻璃欢呼动作"
    },
    "787": {
      "description": "挡风玻璃弹跳动作"
    },
    "788": {
      "description": "挡风玻璃倚靠循环"
    },
    "789": {
      "description": "单手持握挡风玻璃动作"
    },
    "790": {
      "description": "单手挡风玻璃弹跳动作"
    },
    "791": {
      "description": "单手挡风玻璃持握循环"
    },
    "792": {
      "description": "男性倚靠抽烟循环"
    },
    "793": {
      "description": "男性站立抽烟循环"
    },
    "794": {
      "description": "低底盘车帮派对话"
    },
    "795": {
      "description": "低底盘车帮派对话"
    },
    "796": {
      "description": "低底盘车帮派对话"
    },
    "797": {
      "description": "低底盘车帮派对话"
    },
    "798": {
      "description": "低底盘车帮派对话"
    },
    "799": {
      "description": "低底盘车帮派对话"
    },
    "800": {
      "description": "低底盘车帮派对话"
    },
    "801": {
      "description": "低底盘车说唱动作"
    },
    "802": {
      "description": "低底盘车说唱动作"
    },
    "803": {
      "description": "低底盘车说唱动作"
    },
    "804": {
      "description": "车内放松坐姿"
    },
    "805": {
      "description": "车窗敲击手势"
    },
    "806": {
      "description": "警员悬挂挡风玻璃动作"
    },
    "807": {
      "description": "警员翻滚悬挂动作"
    },
    "808": {
      "description": "空白动画"
    },
    "809": {
      "description": "空白动画"
    },
    "810": {
      "description": "空白动画"
    },
    "811": {
      "description": "空白动画"
    },
    "812": {
      "description": "空白动画"
    },
    "813": {
      "description": "空白动画"
    },
    "814": {
      "description": "空白动画"
    },
    "815": {
      "description": "悬挂眩晕状态循环"
    },
    "816": {
      "description": "悬挂状态转向动作"
    },
    "817": {
      "description": "翻滚悬挂保险杠动作"
    },
    "818": {
      "description": "摩托车左侧跳车动作"
    },
    "819": {
      "description": "摩托车右侧跳车动作"
    },
    "820": {
      "description": "左侧车顶着陆动作"
    },
    "821": {
      "description": "左侧车顶死亡动画"
    },
    "822": {
      "description": "右侧车顶死亡动画"
    },
    "823": {
      "description": "右侧车顶着陆动作"
    },
    "824": {
      "description": "左侧翻滚跌落动画"
    },
    "825": {
      "description": "右侧翻滚跌落动画"
    },
    "826": {
      "description": "车顶挥拳攻击动作"
    },
    "827": {
      "description": "车顶挥拳攻击动作"
    },
    "828": {
      "description": "车顶中枪跌落动画"
    },
    "829": {
      "description": "悬挂状态翻滚死亡动画"
    },
    "830": {
      "description": "车尾悬挂循环"
    },
    "831": {
      "description": "CJ 解脱动画"
    },
    "832": {
      "description": "Ryder 解脱动画"
    },
    "833": {
      "description": "Big Smoke 解脱动画"
    },
    "834": {
      "description": "Sweet 解脱动画"
    },
    "835": {
      "description": "CJ 结局动画"
    },
    "836": {
      "description": "Ryder 结局动画"
    },
    "837": {
      "description": "Big Smoke 结局动画"
    },
    "838": {
      "description": "Sweet 结局动画"
    },
    "839": {
      "description": "医护心肺复苏动作"
    },
    "840": {
      "description": "掌掴动作"
    },
    "841": {
      "description": "小轮车庆祝动作"
    },
    "842": {
      "description": "小轮车召唤手势"
    },
    "843": {
      "description": "小轮车待机状态"
    },
    "844": {
      "description": "小轮车待机状态"
    },
    "845": {
      "description": "小轮车左侧交谈起始"
    },
    "846": {
      "description": "小轮车左侧交谈循环"
    },
    "847": {
      "description": "小轮车左侧交谈结束"
    },
    "848": {
      "description": "小轮车右侧交谈起始"
    },
    "849": {
      "description": "小轮车右侧交谈循环"
    },
    "850": {
      "description": "小轮车右侧交谈结束"
    },
    "851": {
      "description": "窗户敲击动作"
    },
    "852": {
      "description": "隔窗交谈动作"
    },
    "853": {
      "description": "手提箱拾取动作"
    },
    "854": {
      "description": "空白动画"
    },
    "855": {
      "description": "左侧抓取动作"
    },
    "856": {
      "description": "右侧抓取动作"
    },
    "857": {
      "description": "右侧打车手势"
    },
    "858": {
      "description": "左侧打车手势"
    },
    "859": {
      "description": "待机闲聊动作"
    },
    "860": {
      "description": "武士刀投掷挑衅动作"
    },
    "861": {
      "description": "空白动画"
    },
    "862": {
      "description": "武士刀备战动作"
    },
    "863": {
      "description": "空白动画"
    },
    "864": {
      "description": "步枪传递动作"
    },
    "865": {
      "description": "步枪接收动作"
    },
    "866": {
      "description": "箱子拾取动作"
    },
    "867": {
      "description": "空白动画"
    },
    "868": {
      "description": "CJ 飞机离舱动画"
    },
    "869": {
      "description": "飞机劫持动作"
    },
    "870": {
      "description": "起爆器引爆动作"
    },
    "871": {
      "description": "玩家倚靠循环"
    },
    "872": {
      "description": "扶额无奈动作"
    },
    "873": {
      "description": "Ryder 飞扑动作"
    },
    "874": {
      "description": "胯部抓痒动作"
    },
    "875": {
      "description": "坐姿回头动作"
    },
    "876": {
      "description": "坐姿交谈动作"
    },
    "877": {
      "description": "坐姿交谈动作"
    },
    "878": {
      "description": "坐姿查看手表"
    },
    "879": {
      "description": "空白动画"
    },
    "880": {
      "description": "空白动画"
    },
    "881": {
      "description": "山地自行车后仰"
    },
    "882": {
      "description": "山地自行车跳跃动作"
    },
    "883": {
      "description": "山地车前向飞车"
    },
    "884": {
      "description": "山地车左侧飞车"
    },
    "885": {
      "description": "山地车右侧飞车"
    },
    "886": {
      "description": "山地车前倾动作"
    },
    "887": {
      "description": "山地车高速跌落动作"
    },
    "888": {
      "description": "山地车左侧下车"
    },
    "889": {
      "description": "山地车右侧下车"
    },
    "890": {
      "description": "山地车左侧上车"
    },
    "891": {
      "description": "山地车右侧上车"
    },
    "892": {
      "description": "山地车左侧倾斜"
    },
    "893": {
      "description": "山地车蹬踏动作"
    },
    "894": {
      "description": "山地车倒推行进"
    },
    "895": {
      "description": "山地车骑行状态"
    },
    "896": {
      "description": "山地车右侧倾斜"
    },
    "897": {
      "description": "山地车冲刺动作"
    },
    "898": {
      "description": "山地车静止骑行"
    },
    "899": {
      "description": "肌肉男持械行走起始"
    },
    "900": {
      "description": "肌肉男电锯行走起始"
    },
    "901": {
      "description": "肌肉男 CJ 火箭冲刺"
    },
    "902": {
      "description": "肌肉男 CJ 火箭行走起始"
    },
    "903": {
      "description": "肌肉男 CJ 电锯奔跑"
    },
    "904": {
      "description": "肌肉男 CJ 待机姿势"
    },
    "905": {
      "description": "肌肉男 CJ 持械待机"
    },
    "906": {
      "description": "肌肉男 CJ 电锯待机"
    },
    "907": {
      "description": "肌肉男 CJ 火箭筒待机"
    },
    "908": {
      "description": "肌肉男 CJ 奔跑"
    },
    "909": {
      "description": "肌肉男 CJ 持械奔跑"
    },
    "910": {
      "description": "肌肉男 CJ 冲刺"
    },
    "911": {
      "description": "肌肉男 CJ 行走"
    },
    "912": {
      "description": "肌肉男 CJ 行走起始"
    },
    "913": {
      "description": "肌肉男 CJ 持械行走"
    },
    "914": {
      "description": "肌肉男 CJ 电锯行走"
    },
    "915": {
      "description": "肌肉男 CJ 火箭筒行走"
    },
    "916": {
      "description": "内华达飞机登入动画"
    },
    "917": {
      "description": "内华达飞机离舱动画"
    },
    "918": {
      "description": "环顾四周起始动画"
    },
    "919": {
      "description": "环顾四周循环动作"
    },
    "920": {
      "description": "环顾四周结束动画"
    },
    "921": {
      "description": "抬头仰望起始动画"
    },
    "922": {
      "description": "抬头仰望循环动作"
    },
    "923": {
      "description": "抬头仰望结束动画"
    },
    "924": {
      "description": "抬头指认动作"
    },
    "925": {
      "description": "蜷缩恐惧状态"
    },
    "926": {
      "description": "恐慌躲藏动作"
    },
    "927": {
      "description": "恐慌状态起始"
    },
    "928": {
      "description": "恐慌状态循环"
    },
    "929": {
      "description": "恐慌状态结束"
    },
    "930": {
      "description": "恐慌指向前方动作"
    },
    "931": {
      "description": "恐慌尖叫动作"
    },
    "932": {
      "description": "上指起始动作"
    },
    "933": {
      "description": "上指循环动作"
    },
    "934": {
      "description": "上指结束动作"
    },
    "935": {
      "description": "仰头呼喊动作"
    },
    "936": {
      "description": "前指起始动作"
    },
    "937": {
      "description": "前指循环动作"
    },
    "938": {
      "description": "前指结束动作"
    },
    "939": {
      "description": "欢呼动作"
    },
    "940": {
      "description": "欢呼动作"
    },
    "941": {
      "description": "呼喊起始动作"
    },
    "942": {
      "description": "呼喊循环动作"
    },
    "943": {
      "description": "呼喊结束动作"
    },
    "944": {
      "description": "挥手起始动作"
    },
    "945": {
      "description": "挥手循环动作"
    },
    "946": {
      "description": "挥手结束动作"
    },
    "947": {
      "description": "赌桌书写起始动作"
    },
    "948": {
      "description": "赌桌书写思考动作"
    },
    "949": {
      "description": "赌桌书写循环动作"
    },
    "950": {
      "description": "赌桌书写结束动作"
    },
    "951": {
      "description": "赌桌书写沉思动作"
    },
    "952": {
      "description": "赛马观战助威动作"
    },
    "953": {
      "description": "赛马观战起始动作"
    },
    "954": {
      "description": "赛马观战循环动作"
    },
    "955": {
      "description": "赛马赌输反应动作"
    },
    "956": {
      "description": "赛马观战结束动作"
    },
    "957": {
      "description": "赛马赌赢庆祝动作"
    },
    "958": {
      "description": "高空跳伞动作"
    },
    "959": {
      "description": "跳伞加速动作"
    },
    "960": {
      "description": "跳伞坠落死亡动画"
    },
    "961": {
      "description": "跳伞左向滑翔"
    },
    "962": {
      "description": "跳伞右向滑翔"
    },
    "963": {
      "description": "降落伞屈膝减速"
    },
    "964": {
      "description": "角色异常状态"
    },
    "965": {
      "description": "降落伞直腿滑翔"
    },
    "966": {
      "description": "角色异常状态"
    },
    "967": {
      "description": "降落伞着陆动作"
    },
    "968": {
      "description": "角色异常状态"
    },
    "969": {
      "description": "水上降落伞着陆"
    },
    "970": {
      "description": "角色异常状态"
    },
    "971": {
      "description": "降落伞开启动画"
    },
    "972": {
      "description": "角色异常状态"
    },
    "973": {
      "description": "角色异常状态"
    },
    "974": {
      "description": "角色异常状态"
    },
    "975": {
      "description": "角色异常状态"
    },
    "976": {
      "description": "降落伞左向操控"
    },
    "977": {
      "description": "角色异常状态"
    },
    "978": {
      "description": "降落伞右向操控"
    },
    "979": {
      "description": "角色异常状态"
    },
    "980": {
      "description": "太极起势动作"
    },
    "981": {
      "description": "太极循环动作"
    },
    "982": {
      "description": "太极收势动作"
    },
    "983": {
      "description": "小便起始动画"
    },
    "984": {
      "description": "小便循环动作"
    },
    "985": {
      "description": "小便结束动画"
    },
    "986": {
      "description": "Paul 与 Maccer 争吵"
    },
    "987": {
      "description": "Paul 与 Maccer 争吵"
    },
    "988": {
      "description": "Paul 与 Maccer 争吵"
    },
    "989": {
      "description": "Paul 与 Maccer 争吵"
    },
    "990": {
      "description": "Paul 与 Maccer 循环动作"
    },
    "991": {
      "description": "Paul 与 Maccer 循环动作"
    },
    "992": {
      "description": "自慰起始动作"
    },
    "993": {
      "description": "自慰循环动作"
    },
    "994": {
      "description": "自慰结束动作"
    },
    "995": {
      "description": "绳索垂降动作"
    },
    "996": {
      "description": "持枪逮捕动作"
    },
    "997": {
      "description": "ATM 机使用动画"
    },
    "998": {
      "description": "自行车左肘动作"
    },
    "999": {
      "description": "自行车右肘动作"
    },
    "1000": {
      "description": "自行车右侧跌落动作"
    },
    "1001": {
      "description": "自行车跌落动作"
    },
    "1002": {
      "description": "左侧扶起自行车动作"
    },
    "1003": {
      "description": "右侧扶起自行车动作"
    },
    "1004": {
      "description": "左侧拉起自行车动作"
    },
    "1005": {
      "description": "右侧拉起自行车动作"
    },
    "1006": {
      "description": "投弹手动画"
    },
    "1007": {
      "description": "左侧高位校准载具动作"
    },
    "1008": {
      "description": "右侧高位校准载具动作"
    },
    "1009": {
      "description": "左侧载具校准动作"
    },
    "1010": {
      "description": "右侧载具校准动作"
    },
    "1011": {
      "description": "左侧关闭车门动作"
    },
    "1012": {
      "description": "右侧关闭车门动作"
    },
    "1013": {
      "description": "左侧关闭车门动作"
    },
    "1014": {
      "description": "右侧关闭车门动作"
    },
    "1015": {
      "description": "左侧关闭车门动作"
    },
    "1016": {
      "description": "右侧关闭车门动作"
    },
    "1017": {
      "description": "右侧爬出翻覆载具动作"
    },
    "1018": {
      "description": "左侧车内死亡状态"
    },
    "1019": {
      "description": "右侧车内死亡状态"
    },
    "1020": {
      "description": "左侧车门上锁动作"
    },
    "1021": {
      "description": "右侧车门上锁动作"
    },
    "1022": {
      "description": "左侧紧急跳车动作"
    },
    "1023": {
      "description": "右侧紧急跳车动作"
    },
    "1024": {
      "description": "左侧进入载具动作"
    },
    "1025": {
      "description": "右侧进入载具动作"
    },
    "1026": {
      "description": "左侧进入载具动作"
    },
    "1027": {
      "description": "右侧进入载具动作"
    },
    "1028": {
      "description": "左侧离开载具动作"
    },
    "1029": {
      "description": "右侧离开载具动作"
    },
    "1030": {
      "description": "左侧离开载具动作"
    },
    "1031": {
      "description": "右侧离开载具动作"
    },
    "1032": {
      "description": "车内应召女郎对话动作"
    },
    "1033": {
      "description": "左侧劫车动作"
    },
    "1034": {
      "description": "右侧劫车动作"
    },
    "1035": {
      "description": "左侧跳入载具动作"
    },
    "1036": {
      "description": "左侧车载射击动作"
    },
    "1037": {
      "description": "专业左侧车载射击"
    },
    "1038": {
      "description": "普通左侧车载射击"
    },
    "1039": {
      "description": "左侧被劫车动作"
    },
    "1040": {
      "description": "右侧被劫车动作"
    },
    "1041": {
      "description": "右侧座位调整动作"
    },
    "1042": {
      "description": "左侧车内坐姿"
    },
    "1043": {
      "description": "左侧开启车门动作"
    },
    "1044": {
      "description": "右侧开启车门动作"
    },
    "1045": {
      "description": "左侧拖出乘客动作"
    },
    "1046": {
      "description": "右侧拖出司机动作"
    },
    "1047": {
      "description": "左侧拖出乘客动作"
    },
    "1048": {
      "description": "右侧拖出乘客动作"
    },
    "1049": {
      "description": "快速劫车动作"
    },
    "1050": {
      "description": "滚动关闭车门动作"
    },
    "1051": {
      "description": "低位滚动关闭车门"
    },
    "1052": {
      "description": "左侧翻滚出车动作"
    },
    "1053": {
      "description": "右侧翻滚出车动作"
    },
    "1054": {
      "description": "右侧座位调整动作"
    },
    "1055": {
      "description": "车内坐姿"
    },
    "1056": {
      "description": "车内坐姿"
    },
    "1057": {
      "description": "低位车内坐姿"
    },
    "1058": {
      "description": "专业车内坐姿"
    },
    "1059": {
      "description": "普通车内坐姿"
    },
    "1060": {
      "description": "车内调频动作"
    },
    "1061": {
      "description": "攀爬待机姿势"
    },
    "1062": {
      "description": "跳跃攀附动作"
    },
    "1063": {
      "description": "攀附坠落动作"
    },
    "1064": {
      "description": "翻越障碍动作"
    },
    "1065": {
      "description": "攀爬牵引动作"
    },
    "1066": {
      "description": "攀爬后站立动作"
    },
    "1067": {
      "description": "攀爬结束站立"
    },
    "1068": {
      "description": "畏缩防御姿势"
    },
    "1069": {
      "description": "左侧蹲姿翻滚"
    },
    "1070": {
      "description": "右侧蹲姿翻滚"
    },
    "1071": {
      "description": "左臂后方受击反应"
    },
    "1072": {
      "description": "左臂前方受击反应"
    },
    "1073": {
      "description": "左臂侧向受击反应"
    },
    "1074": {
      "description": "右臂后方受击反应"
    },
    "1075": {
      "description": "右臂前方受击反应"
    },
    "1076": {
      "description": "右臂侧向受击反应"
    },
    "1077": {
      "description": "左腿后方受击反应"
    },
    "1078": {
      "description": "左腿前方受击反应"
    },
    "1079": {
      "description": "左腿侧向受击反应"
    },
    "1080": {
      "description": "右腿后方受击反应"
    },
    "1081": {
      "description": "右腿前方受击反应"
    },
    "1082": {
      "description": "右腿侧向受击反应"
    },
    "1083": {
      "description": "腹部后方受击反应"
    },
    "1084": {
      "description": "腹部前方受击反应"
    },
    "1085": {
      "description": "腹部左侧受击反应"
    },
    "1086": {
      "description": "腹部右侧受击反应"
    },
    "1087": {
      "description": "左侧车门异常动画"
    },
    "1088": {
      "description": "右侧车门异常动画"
    },
    "1089": {
      "description": "左侧车载射击（左）"
    },
    "1090": {
      "description": "左侧车载射击（右）"
    },
    "1091": {
      "description": "左侧车载射击"
    },
    "1092": {
      "description": "右侧车载射击"
    },
    "1093": {
      "description": "船只驾驶状态"
    },
    "1094": {
      "description": "船只倒船动作"
    },
    "1095": {
      "description": "船只左转动作"
    },
    "1096": {
      "description": "船只右转动作"
    },
    "1097": {
      "description": "载具左转动作"
    },
    "1098": {
      "description": "低位载具左转"
    },
    "1099": {
      "description": "低位载具右转"
    },
    "1100": {
      "description": "专业级载具左转"
    },
    "1101": {
      "description": "专业级载具左转慢速"
    },
    "1102": {
      "description": "载具左转慢速"
    },
    "1103": {
      "description": "普通级载具左转"
    },
    "1104": {
      "description": "普通级载具左转慢速"
    },
    "1105": {
      "description": "载具右转动作"
    },
    "1106": {
      "description": "专业级载具右转"
    },
    "1107": {
      "description": "专业级载具右转慢速"
    },
    "1108": {
      "description": "载具右转慢速"
    },
    "1109": {
      "description": "普通级载具右转"
    },
    "1110": {
      "description": "普通级载具右转慢速"
    },
    "1111": {
      "description": "卡车驾驶状态"
    },
    "1112": {
      "description": "卡车倒车动作"
    },
    "1113": {
      "description": "卡车左转动作"
    },
    "1114": {
      "description": "卡车右转动作"
    },
    "1115": {
      "description": "溺水挣扎动画"
    },
    "1116": {
      "description": "蹲姿防御状态"
    },
    "1117": {
      "description": "对话结束动作"
    },
    "1118": {
      "description": "对话结束动作"
    },
    "1119": {
      "description": "挥手告别动作"
    },
    "1120": {
      "description": "紧急侧扑闪避动作"
    },
    "1121": {
      "description": "紧急后撤步动作"
    },
    "1122": {
      "description": "愤怒表情动画"
    },
    "1123": {
      "description": "咀嚼口香糖动作"
    },
    "1124": {
      "description": "惊讶表情动画"
    },
    "1125": {
      "description": "惊讶表情动画"
    },
    "1126": {
      "description": "对话表情动画"
    },
    "1127": {
      "description": "好奇表情动画"
    },
    "1128": {
      "description": "仰面跌落动作"
    },
    "1129": {
      "description": "低空跌落缓冲动作"
    },
    "1130": {
      "description": "自由跌落动画"
    },
    "1131": {
      "description": "俯身跌落动作"
    },
    "1132": {
      "description": "滑翔跌落动作"
    },
    "1133": {
      "description": "软着陆缓冲动作"
    },
    "1134": {
      "description": "高空跳伞动作"
    },
    "1135": {
      "description": "战斗待机姿势"
    },
    "1136": {
      "description": "直拳攻击动作"
    },
    "1137": {
      "description": "勾拳攻击动作"
    },
    "1138": {
      "description": "摆拳攻击动作"
    },
    "1139": {
      "description": "格挡防御动作"
    },
    "1140": {
      "description": "倒地踢击动作"
    },
    "1141": {
      "description": "冲刺攻击动作"
    },
    "1142": {
      "description": "战斗待机姿势"
    },
    "1143": {
      "description": "战斗后撤步动作"
    },
    "1144": {
      "description": "战斗前进步动作"
    },
    "1145": {
      "description": "战斗后退移动"
    },
    "1146": {
      "description": "战斗前进移动"
    },
    "1147": {
      "description": "战斗左移动作"
    },
    "1148": {
      "description": "战斗右移动作"
    },
    "1149": {
      "description": "逃跑环顾动作"
    },
    "1150": {
      "description": "仰卧受击反应"
    },
    "1151": {
      "description": "俯卧受击反应"
    },
    "1152": {
      "description": "竖中指侮辱动作"
    },
    "1153": {
      "description": "帮派持枪待机"
    },
    "1154": {
      "description": "催泪瓦斯呛咳动作"
    },
    "1155": {
      "description": "起身动作"
    },
    "1156": {
      "description": "前向起身动作"
    },
    "1157": {
      "description": "咀嚼口香糖循环"
    },
    "1158": {
      "description": "持枪蹲姿后移"
    },
    "1159": {
      "description": "持枪蹲姿前移"
    },
    "1160": {
      "description": "持枪后撤步动作"
    },
    "1161": {
      "description": "持枪前进动作"
    },
    "1162": {
      "description": "持枪左移动作"
    },
    "1163": {
      "description": "持枪右移动作"
    },
    "1164": {
      "description": "持步枪待机姿势"
    },
    "1165": {
      "description": "枪托砸击动作"
    },
    "1166": {
      "description": "蹲姿枪托砸击"
    },
    "1167": {
      "description": "持步枪站立待机"
    },
    "1168": {
      "description": "双手护头后退动作"
    },
    "1169": {
      "description": "举手投降动作"
    },
    "1170": {
      "description": "受击反应动作（轻）"
    },
    "1171": {
      "description": "受击反应动作（中）"
    },
    "1172": {
      "description": "受击反应动作（重）"
    },
    "1173": {
      "description": "背部受击反应"
    },
    "1174": {
      "description": "后方受击反应"
    },
    "1175": {
      "description": "正面受击反应"
    },
    "1176": {
      "description": "枪托受击反应"
    },
    "1177": {
      "description": "左侧受击反应"
    },
    "1178": {
      "description": "右侧受击反应"
    },
    "1179": {
      "description": "行走中受击反应"
    },
    "1180": {
      "description": "撞击墙面动作"
    },
    "1181": {
      "description": "肥胖角色待机姿势"
    },
    "1182": {
      "description": "老年角色待机姿势"
    },
    "1183": {
      "description": "持械待机姿势"
    },
    "1184": {
      "description": "交谈手势循环"
    },
    "1185": {
      "description": "持电锯待机姿势"
    },
    "1186": {
      "description": "帮派成员待机姿势"
    },
    "1187": {
      "description": "观察物品待机姿势"
    },
    "1188": {
      "description": "持火箭筒待机姿势"
    },
    "1189": {
      "description": "标准站立待机姿势"
    },
    "1190": {
      "description": "出租车招手动作"
    },
    "1191": {
      "description": "疲惫喘息待机"
    },
    "1192": {
      "description": "喷气背包待机状态"
    },
    "1193": {
      "description": "女性慢跑动作"
    },
    "1194": {
      "description": "男性慢跑动作"
    },
    "1195": {
      "description": "跳跃滑翔动作"
    },
    "1196": {
      "description": "跳跃着陆动作"
    },
    "1197": {
      "description": "左腿起跳动作"
    },
    "1198": {
      "description": "右腿起跳动作"
    },
    "1199": {
      "description": "卡丁车驾驶状态"
    },
    "1200": {
      "description": "卡丁车左侧倾斜驾驶"
    },
    "1201": {
      "description": "卡丁车驾驶状态"
    },
    "1202": {
      "description": "卡丁车右侧倾斜驾驶"
    },
    "1203": {
      "description": "爆炸中左侧死亡动画"
    },
    "1204": {
      "description": "爆炸中右侧死亡动画"
    },
    "1205": {
      "description": "捂脸死亡动作"
    },
    "1206": {
      "description": "前倾倒地死亡"
    },
    "1207": {
      "description": "捂腹死亡动作"
    },
    "1208": {
      "description": "后滑倒地死亡"
    },
    "1209": {
      "description": "前滑倒地死亡"
    },
    "1210": {
      "description": "左旋倒地死亡"
    },
    "1211": {
      "description": "右旋倒地死亡"
    },
    "1212": {
      "description": "车内吸烟动作"
    },
    "1213": {
      "description": "接听电话起始动作"
    },
    "1214": {
      "description": "挂断电话动作"
    },
    "1215": {
      "description": "通话交谈动作"
    },
    "1216": {
      "description": "玩家潜行站立姿势"
    },
    "1217": {
      "description": "潜行移动起始动作"
    },
    "1218": {
      "description": "过马路左右观察动作"
    },
    "1219": {
      "description": "女性过马路观察动作"
    },
    "1220": {
      "description": "帮派成员过马路观察"
    },
    "1221": {
      "description": "老人过马路观察动作"
    },
    "1222": {
      "description": "单手持械奔跑"
    },
    "1223": {
      "description": "持突击步枪奔跑"
    },
    "1224": {
      "description": "市民慢跑动作"
    },
    "1225": {
      "description": "持电锯奔跑动作"
    },
    "1226": {
      "description": "肥胖角色奔跑"
    },
    "1227": {
      "description": "老年肥胖奔跑"
    },
    "1228": {
      "description": "帮派成员奔跑"
    },
    "1229": {
      "description": "左侧位移奔跑"
    },
    "1230": {
      "description": "老年男性奔跑"
    },
    "1231": {
      "description": "玩家标准奔跑"
    },
    "1232": {
      "description": "右侧位移奔跑"
    },
    "1233": {
      "description": "持火箭筒奔跑"
    },
    "1234": {
      "description": "奔跑急停动作"
    },
    "1235": {
      "description": "奔跑停止动作"
    },
    "1236": {
      "description": "前伸手臂奔跑姿势"
    },
    "1237": {
      "description": "就座动作"
    },
    "1238": {
      "description": "坐姿待机"
    },
    "1239": {
      "description": "离座起身动作"
    },
    "1240": {
      "description": "左侧受击反应"
    },
    "1241": {
      "description": "正面部分受击"
    },
    "1242": {
      "description": "背部部分受击"
    },
    "1243": {
      "description": "右侧受击反应"
    },
    "1244": {
      "description": "推搡动作"
    },
    "1245": {
      "description": "车内吸烟动作"
    },
    "1246": {
      "description": "市民冲刺动作"
    },
    "1247": {
      "description": "NPC 恐慌冲刺"
    },
    "1248": {
      "description": "前伸手臂冲刺姿势"
    },
    "1249": {
      "description": "特警战术奔跑"
    },
    "1250": {
      "description": "踩水待机动作"
    },
    "1251": {
      "description": "左侧车窗敲击动作"
    },
    "1252": {
      "description": "右侧车窗敲击动作"
    },
    "1253": {
      "description": "180 度转身动作"
    },
    "1254": {
      "description": "左转动作"
    },
    "1255": {
      "description": "右转动作"
    },
    "1256": {
      "description": "持械慢行"
    },
    "1257": {
      "description": "市民慢走动作"
    },
    "1258": {
      "description": "持电锯慢行"
    },
    "1259": {
      "description": "局部开门动作"
    },
    "1260": {
      "description": "醉酒步态"
    },
    "1261": {
      "description": "肥胖角色行走"
    },
    "1262": {
      "description": "老年肥胖行走"
    },
    "1263": {
      "description": "帮派成员行走"
    },
    "1264": {
      "description": "帮派成员行走"
    },
    "1265": {
      "description": "老年角色行走"
    },
    "1266": {
      "description": "玩家标准行走"
    },
    "1267": {
      "description": "持火箭筒行走"
    },
    "1268": {
      "description": "蹒跚行走姿势"
    },
    "1269": {
      "description": "行走起始动作"
    },
    "1270": {
      "description": "持械行走起始"
    },
    "1271": {
      "description": "持电锯行走起始"
    },
    "1272": {
      "description": "持火箭筒行走起始"
    },
    "1273": {
      "description": "前伸手臂行走姿势"
    },
    "1274": {
      "description": "持械蹲姿移动"
    },
    "1275": {
      "description": "女性待机姿势"
    },
    "1276": {
      "description": "女性奔跑动画"
    },
    "1277": {
      "description": "忙碌女性奔跑"
    },
    "1278": {
      "description": "老年肥胖女性奔跑"
    },
    "1279": {
      "description": "女性惊慌奔跑"
    },
    "1280": {
      "description": "性感女性奔跑"
    },
    "1281": {
      "description": "忙碌女性行走"
    },
    "1282": {
      "description": "老年肥胖女性行走"
    },
    "1283": {
      "description": "普通女性步态"
    },
    "1284": {
      "description": "老年女性行走"
    },
    "1285": {
      "description": "性工作者步态"
    },
    "1286": {
      "description": "性感女性步态"
    },
    "1287": {
      "description": "女性购物步态"
    },
    "1288": {
      "description": "抓痒待机动作"
    },
    "1289": {
      "description": "玩家倒车射击"
    },
    "1290": {
      "description": "玩家前进射击"
    },
    "1291": {
      "description": "玩家左侧射击"
    },
    "1292": {
      "description": "玩家右侧射击"
    },
    "1293": {
      "description": "CJ 换挡待机动画"
    },
    "1294": {
      "description": "CJ 耸肩待机动画"
    },
    "1295": {
      "description": "CJ 伸展待机动画"
    },
    "1296": {
      "description": "CJ 腿部拉伸待机"
    },
    "1297": {
      "description": "CJ 查看时间待机"
    },
    "1298": {
      "description": "交警指挥载具离开"
    },
    "1299": {
      "description": "交警指挥载具靠近"
    },
    "1300": {
      "description": "交警指挥左转交通"
    },
    "1301": {
      "description": "交警指挥停车"
    },
    "1302": {
      "description": "警员左侧下车瞄准动作"
    },
    "1303": {
      "description": "持枪前进巡逻动作"
    },
    "1304": {
      "description": "被警员抛掷至车顶"
    },
    "1305": {
      "description": "破门踢击动作"
    },
    "1306": {
      "description": "警员逮捕动作"
    },
    "1307": {
      "description": "警员搜查后备箱"
    },
    "1308": {
      "description": "台球杆擦巧粉动作"
    },
    "1309": {
      "description": "持杆待机姿势"
    },
    "1310": {
      "description": "长杆击球动作"
    },
    "1311": {
      "description": "空白动画"
    },
    "1312": {
      "description": "长杆击球起始动作"
    },
    "1313": {
      "description": "空白动画"
    },
    "1314": {
      "description": "中杆击球动作"
    },
    "1315": {
      "description": "空白动画"
    },
    "1316": {
      "description": "中杆击球起始动作"
    },
    "1317": {
      "description": "空白动画"
    },
    "1318": {
      "description": "放置白球动作"
    },
    "1319": {
      "description": "短杆击球动作"
    },
    "1320": {
      "description": "空白动画"
    },
    "1321": {
      "description": "短杆击球起始动作"
    },
    "1322": {
      "description": "空白动画"
    },
    "1323": {
      "description": "持杆行走动作"
    },
    "1324": {
      "description": "持杆行走起始动作"
    },
    "1325": {
      "description": "超长杆击球动作"
    },
    "1326": {
      "description": "空白动画"
    },
    "1327": {
      "description": "超长杆击球起始动作"
    },
    "1328": {
      "description": "空白动画"
    },
    "1329": {
      "description": "十字路口擦窗起始动作"
    },
    "1330": {
      "description": "十字路口持续擦窗动作"
    },
    "1331": {
      "description": "沙漠之鹰蹲姿射击"
    },
    "1332": {
      "description": "沙漠之鹰蹲姿换弹"
    },
    "1333": {
      "description": "沙漠之鹰站立射击"
    },
    "1334": {
      "description": "沙漠之鹰低精度射击"
    },
    "1335": {
      "description": "沙漠之鹰换弹动作"
    },
    "1336": {
      "description": "四轮摩托车后仰驾驶"
    },
    "1337": {
      "description": "四轮摩托车前向飞车射击"
    },
    "1338": {
      "description": "四轮摩托车左侧飞车射击"
    },
    "1339": {
      "description": "四轮摩托车右侧飞车射击"
    },
    "1340": {
      "description": "四轮摩托车前倾驾驶"
    },
    "1341": {
      "description": "四轮摩托车高速跌落动作"
    },
    "1342": {
      "description": "左侧离开四轮摩托车"
    },
    "1343": {
      "description": "右侧离开四轮摩托车"
    },
    "1344": {
      "description": "左侧登上四轮摩托车"
    },
    "1345": {
      "description": "右侧登上四轮摩托车"
    },
    "1346": {
      "description": "四轮摩托车受击状态"
    },
    "1347": {
      "description": "前向登上四轮摩托车"
    },
    "1348": {
      "description": "四轮摩托车左倾驾驶"
    },
    "1349": {
      "description": "四轮摩托车乘客坐姿"
    },
    "1350": {
      "description": "四轮摩托车倒车驾驶"
    },
    "1351": {
      "description": "四轮摩托车驾驶状态"
    },
    "1352": {
      "description": "四轮摩托车右倾驾驶"
    },
    "1353": {
      "description": "四轮摩托车乘客后向射击"
    },
    "1354": {
      "description": "四轮摩托车乘客前向射击"
    },
    "1355": {
      "description": "四轮摩托车乘客左侧射击"
    },
    "1356": {
      "description": "四轮摩托车乘客右侧射击"
    },
    "1357": {
      "description": "说唱大笑动作"
    },
    "1358": {
      "description": "说唱 A 段起始"
    },
    "1359": {
      "description": "说唱 A 段循环"
    },
    "1360": {
      "description": "说唱 A 段结束"
    },
    "1361": {
      "description": "说唱 B 段起始"
    },
    "1362": {
      "description": "说唱 B 段循环"
    },
    "1363": {
      "description": "说唱 B 段结束"
    },
    "1364": {
      "description": "说唱 C 段循环"
    },
    "1365": {
      "description": "步枪蹲姿射击"
    },
    "1366": {
      "description": "步枪蹲姿换弹"
    },
    "1367": {
      "description": "步枪站立射击"
    },
    "1368": {
      "description": "步枪低精度射击"
    },
    "1369": {
      "description": "步枪换弹动作"
    },
    "1370": {
      "description": "暴动愤怒状态"
    },
    "1371": {
      "description": "暴动愤怒状态 B 型"
    },
    "1372": {
      "description": "暴动挑衅动作"
    },
    "1373": {
      "description": "暴动口号呼喊"
    },
    "1374": {
      "description": "暴动竖中指动作"
    },
    "1375": {
      "description": "暴动挥拳动作"
    },
    "1376": {
      "description": "暴动高声呼喊"
    },
    "1377": {
      "description": "保险柜开启结束动作"
    },
    "1378": {
      "description": "保险柜开启动作"
    },
    "1379": {
      "description": "保险柜开启动作"
    },
    "1380": {
      "description": "保险柜抢劫动作"
    },
    "1381": {
      "description": "缓慢放下双手动作"
    },
    "1382": {
      "description": "火箭筒待机姿势"
    },
    "1383": {
      "description": "火箭筒发射动作"
    },
    "1384": {
      "description": "持火箭筒奔跑"
    },
    "1385": {
      "description": "持火箭筒行走"
    },
    "1386": {
      "description": "持火箭筒行走起始"
    },
    "1387": {
      "description": "左侧进入飞机动作"
    },
    "1388": {
      "description": "关闭飞机舱门动作"
    },
    "1389": {
      "description": "进入飞机动作"
    },
    "1390": {
      "description": "离开飞机动作"
    },
    "1391": {
      "description": "开启飞机舱门动作"
    },
    "1392": {
      "description": "召唤手势 01"
    },
    "1393": {
      "description": "卡车倒车指示手势"
    },
    "1394": {
      "description": "卡车倒车指示手势"
    },
    "1395": {
      "description": "Ryder 死亡动画第一部分"
    },
    "1396": {
      "description": "Ryder 死亡动画第二部分"
    },
    "1397": {
      "description": "左侧持箱动作"
    },
    "1398": {
      "description": "右侧持箱动作"
    },
    "1399": {
      "description": "货车左侧跌落动作"
    },
    "1400": {
      "description": "货车右侧跌落动作"
    },
    "1401": {
      "description": "货车左侧倚靠动作"
    },
    "1402": {
      "description": "货车右侧倚靠动作"
    },
    "1403": {
      "description": "转身拾取货箱动作"
    },
    "1404": {
      "description": "180 度转身拾取货箱"
    },
    "1405": {
      "description": "货车侧立待机姿势"
    },
    "1406": {
      "description": "持箱货车侧立姿势"
    },
    "1407": {
      "description": "投掷货箱动作"
    },
    "1408": {
      "description": "DJ 搓盘动作（左手低位）"
    },
    "1409": {
      "description": "DJ 搓盘动作（左手上扬）"
    },
    "1410": {
      "description": "DJ 搓盘动作（右手扶头）"
    },
    "1411": {
      "description": "DJ 搓盘动作（右手上扬）"
    },
    "1412": {
      "description": "长搓盘动作（左侧）"
    },
    "1413": {
      "description": "长搓盘动作（右侧）"
    },
    "1414": {
      "description": "中速搓盘（左侧）"
    },
    "1415": {
      "description": "中速搓盘（右侧）"
    },
    "1416": {
      "description": "快速搓盘（左侧）"
    },
    "1417": {
      "description": "快速搓盘（右侧）"
    },
    "1418": {
      "description": "左右交叉搓盘动作"
    },
    "1419": {
      "description": "右左交叉搓盘动作"
    },
    "1420": {
      "description": "调整姿势进入 Shamal 飞机"
    },
    "1421": {
      "description": "从左侧进入 Shamal 飞机"
    },
    "1422": {
      "description": "从左侧离开 Shamal 飞机"
    },
    "1423": {
      "description": "打开 Shamal 舱门"
    },
    "1424": {
      "description": "抢劫待机动画"
    },
    "1425": {
      "description": "抢劫循环动作"
    },
    "1426": {
      "description": "持枪威胁循环动作"
    },
    "1427": {
      "description": "戴上面罩的隐蔽动作"
    },
    "1428": {
      "description": "开始持枪威胁动画"
    },
    "1429": {
      "description": "柜台躲避动画"
    },
    "1430": {
      "description": "躲避时瞄准动作"
    },
    "1431": {
      "description": "躲避时射击动作"
    },
    "1432": {
      "description": "持枪瞄准姿势"
    },
    "1433": {
      "description": "持枪下蹲姿势"
    },
    "1434": {
      "description": "持枪射击动作"
    },
    "1435": {
      "description": "从柜台抢夺枪支动作"
    },
    "1436": {
      "description": "持枪威胁姿势"
    },
    "1437": {
      "description": "举手投降动作"
    },
    "1438": {
      "description": "抬脚准备跳跃动作"
    },
    "1439": {
      "description": "跳上柜台并持枪瞄准动作"
    },
    "1440": {
      "description": "持枪跳跃柜台动作"
    },
    "1441": {
      "description": "店员递交现金动作"
    },
    "1442": {
      "description": "店员举手投降动作"
    },
    "1443": {
      "description": "对持枪威胁的反应动作"
    },
    "1444": {
      "description": "结束商店服务动画"
    },
    "1445": {
      "description": "商店服务待机动画"
    },
    "1446": {
      "description": "收银机点钞循环动作"
    },
    "1447": {
      "description": "开始服务动画"
    },
    "1448": {
      "description": "倚靠抽烟动作"
    },
    "1449": {
      "description": "霰弹枪蹲姿射击"
    },
    "1450": {
      "description": "霰弹枪站立射击"
    },
    "1451": {
      "description": "低熟练度霰弹枪射击"
    },
    "1452": {
      "description": "消音手枪蹲姿换弹"
    },
    "1453": {
      "description": "消音手枪蹲姿射击"
    },
    "1454": {
      "description": "消音手枪站立射击"
    },
    "1455": {
      "description": "消音手枪站立换弹"
    },
    "1456": {
      "description": "轮滑待机姿势"
    },
    "1457": {
      "description": "轮滑滑行动作"
    },
    "1458": {
      "description": "轮滑冲刺动作"
    },
    "1459": {
      "description": "女性倚靠抽烟循环动作"
    },
    "1460": {
      "description": "男性倚靠抽烟循环动作"
    },
    "1461": {
      "description": "男性站立抽烟循环动作"
    },
    "1462": {
      "description": "吸烟吞吐动作"
    },
    "1463": {
      "description": "开始抽烟动作"
    },
    "1464": {
      "description": "抽烟循环动作"
    },
    "1465": {
      "description": "结束抽烟动作"
    },
    "1466": {
      "description": "轻弹烟灰动作"
    },
    "1467": {
      "description": "狙击步枪瞄准姿势"
    },
    "1468": {
      "description": "使用喷漆罐喷涂动作"
    },
    "1469": {
      "description": "取出喷漆罐完整动作"
    },
    "1470": {
      "description": "玩家为舞女撒钱动作"
    },
    "1471": {
      "description": "大额撒钱动作"
    },
    "1472": {
      "description": "对舞女欢呼动作"
    },
    "1473": {
      "description": "观看脱衣舞循环动作"
    },
    "1474": {
      "description": "脱衣舞 A 型动作"
    },
    "1475": {
      "description": "脱衣舞 B 型动作"
    },
    "1476": {
      "description": "脱衣舞 C 型动作"
    },
    "1477": {
      "description": "脱衣舞 D 型动作"
    },
    "1478": {
      "description": "脱衣舞 E 型动作"
    },
    "1479": {
      "description": "脱衣舞 F 型动作"
    },
    "1480": {
      "description": "脱衣舞 G 型动作"
    },
    "1481": {
      "description": "脱衣舞 A 转 B 型过渡动作"
    },
    "1482": {
      "description": "脱衣舞 B 转 A 型过渡动作"
    },
    "1483": {
      "description": "脱衣舞 B 转 C 型过渡动作"
    },
    "1484": {
      "description": "脱衣舞 C1 型动作"
    },
    "1485": {
      "description": "脱衣舞 C2 型动作"
    },
    "1486": {
      "description": "脱衣舞 C 转 B 型过渡动作"
    },
    "1487": {
      "description": "脱衣舞 A 型循环动作"
    },
    "1488": {
      "description": "脱衣舞 B 型循环动作"
    },
    "1489": {
      "description": "脱衣舞 C 型循环动作"
    },
    "1490": {
      "description": "躺下进行日光浴"
    },
    "1491": {
      "description": "日光浴后起身动作"
    },
    "1492": {
      "description": "男性开始日光浴动作"
    },
    "1493": {
      "description": "男性结束日光浴动作"
    },
    "1494": {
      "description": "男性公园坐姿待机 A 型"
    },
    "1495": {
      "description": "男性公园坐姿待机 B 型"
    },
    "1496": {
      "description": "男性公园坐姿待机 C 型"
    },
    "1497": {
      "description": "开始公园坐姿动画"
    },
    "1498": {
      "description": "结束公园坐姿动画"
    },
    "1499": {
      "description": "女性公园坐姿待机 A 型"
    },
    "1500": {
      "description": "女性公园坐姿待机 B 型"
    },
    "1501": {
      "description": "女性公园坐姿待机 C 型"
    },
    "1502": {
      "description": "开始女性公园坐姿动画"
    },
    "1503": {
      "description": "结束女性公园坐姿动画"
    },
    "1504": {
      "description": "从躺姿转换为坐姿"
    },
    "1505": {
      "description": "从坐姿转换为站姿"
    },
    "1506": {
      "description": "开始坐姿等待动画"
    },
    "1507": {
      "description": "结束坐姿等待动画"
    },
    "1508": {
      "description": "受伤靠墙动画"
    },
    "1509": {
      "description": "跳跃矮墙并 180 度转身"
    },
    "1510": {
      "description": "从栏杆跌落动画"
    },
    "1511": {
      "description": "地面爬行濒死状态"
    },
    "1512": {
      "description": "特警破门动作 01 型"
    },
    "1513": {
      "description": "特警破门动作 02 型"
    },
    "1514": {
      "description": "特警破门动作 03 型"
    },
    "1515": {
      "description": "特警推进指令动作"
    },
    "1516": {
      "description": "特警后方警戒指令"
    },
    "1517": {
      "description": "特警待命指令动作"
    },
    "1518": {
      "description": "通风管跳下动作（头朝下）"
    },
    "1519": {
      "description": "通风管跳下动作（脚朝下）"
    },
    "1520": {
      "description": "通风管中弹死亡动画"
    },
    "1521": {
      "description": "从通风管探头观察动作"
    },
    "1522": {
      "description": "通风管持续观察动作"
    },
    "1523": {
      "description": "左侧掩体探头观察"
    },
    "1524": {
      "description": "从左侧掩体撤回动作"
    },
    "1525": {
      "description": "右侧掩体探头观察"
    },
    "1526": {
      "description": "从右侧掩体撤回动作"
    },
    "1527": {
      "description": "进入左侧掩体射击位置"
    },
    "1528": {
      "description": "进入右侧掩体射击位置"
    },
    "1529": {
      "description": "离开左侧掩体射击位置"
    },
    "1530": {
      "description": "离开右侧掩体射击位置"
    },
    "1531": {
      "description": "妓女被拍打臀部动作"
    },
    "1532": {
      "description": "跑向伤员并单膝跪地动作"
    },
    "1533": {
      "description": "腹部中枪痛苦姿势"
    },
    "1534": {
      "description": "被他人搭肩动作"
    },
    "1535": {
      "description": "拍打妓女臀部动作"
    },
    "1536": {
      "description": "搭肩他人动作"
    },
    "1537": {
      "description": "受伤状态循环动画"
    },
    "1538": {
      "description": "蛙泳动作"
    },
    "1539": {
      "description": "自由泳动作"
    },
    "1540": {
      "description": "潜水下潜动作"
    },
    "1541": {
      "description": "水下滑行动作"
    },
    "1542": {
      "description": "跃出水面动作"
    },
    "1543": {
      "description": "踩水待机动作"
    },
    "1544": {
      "description": "深潜游泳动作"
    },
    "1545": {
      "description": "剑术挥砍 1 型"
    },
    "1546": {
      "description": "剑术挥砍 2 型"
    },
    "1547": {
      "description": "剑术挥砍 3 型"
    },
    "1548": {
      "description": "剑术挥砍 4 型"
    },
    "1549": {
      "description": "剑术格挡动作"
    },
    "1550": {
      "description": "受剑击反应 1 型"
    },
    "1551": {
      "description": "受剑击反应 2 型"
    },
    "1552": {
      "description": "受剑击反应 3 型"
    },
    "1553": {
      "description": "剑术待机姿势"
    },
    "1554": {
      "description": "冲刺剑击动作"
    },
    "1555": {
      "description": "调整姿势准备进入坦克左侧"
    },
    "1556": {
      "description": "关闭坦克左侧舱门"
    },
    "1557": {
      "description": "尝试打开锁定的坦克舱门"
    },
    "1558": {
      "description": "从左侧进入坦克动作"
    },
    "1559": {
      "description": "从左侧离开坦克动作"
    },
    "1560": {
      "description": "打开坦克左侧舱门"
    },
    "1561": {
      "description": "左臂纹身展示动作（存在 BUG）"
    },
    "1562": {
      "description": "下拉左袖展示纹身"
    },
    "1563": {
      "description": "检查左前臂纹身"
    },
    "1564": {
      "description": "左臂纹身隐藏动作（存在 BUG）"
    },
    "1565": {
      "description": "卷起左袖隐藏纹身"
    },
    "1566": {
      "description": "停止检查左臂纹身"
    },
    "1567": {
      "description": "左臂纹身姿势（存在 BUG）"
    },
    "1568": {
      "description": "左肩外露展示姿势"
    },
    "1569": {
      "description": "左臂伸展展示姿势"
    },
    "1570": {
      "description": "右臂纹身展示动作（存在 BUG）"
    },
    "1571": {
      "description": "下拉右袖展示纹身"
    },
    "1572": {
      "description": "检查右前臂纹身"
    },
    "1573": {
      "description": "右臂纹身隐藏动作（存在 BUG）"
    },
    "1574": {
      "description": "卷起右袖隐藏纹身"
    },
    "1575": {
      "description": "停止检查右臂纹身"
    },
    "1576": {
      "description": "右臂纹身姿势（存在 BUG）"
    },
    "1577": {
      "description": "右肩外露展示姿势"
    },
    "1578": {
      "description": "右臂伸展展示姿势"
    },
    "1579": {
      "description": "背部纹身展示动作（存在 BUG）"
    },
    "1580": {
      "description": "背部纹身展示准备"
    },
    "1581": {
      "description": "背部纹身展示结束"
    },
    "1582": {
      "description": "背部纹身隐藏动作（存在 BUG）"
    },
    "1583": {
      "description": "欣赏背部纹身动作"
    },
    "1584": {
      "description": "结束欣赏背部纹身"
    },
    "1585": {
      "description": "背部纹身姿势（存在 BUG）"
    },
    "1586": {
      "description": "背部展示姿势准备"
    },
    "1587": {
      "description": "背部展示姿势结束"
    },
    "1588": {
      "description": "坐姿调整准备展示"
    },
    "1589": {
      "description": "坐姿循环展示"
    },
    "1590": {
      "description": "结束坐姿循环展示"
    },
    "1591": {
      "description": "腹部纹身展示动作（存在 BUG）"
    },
    "1592": {
      "description": "腹部纹身展示准备"
    },
    "1593": {
      "description": "腹部纹身隐藏动作（存在 BUG）"
    },
    "1594": {
      "description": "结束腹部纹身展示"
    },
    "1595": {
      "description": "腹部纹身姿势（存在 BUG）"
    },
    "1596": {
      "description": "胸部纹身实施动作"
    },
    "1597": {
      "description": "胸部纹身展示动作（存在 BUG）"
    },
    "1598": {
      "description": "开始胸部纹身展示"
    },
    "1599": {
      "description": "开始胸部纹身实施"
    },
    "1600": {
      "description": "胸部纹身隐藏动作（存在 BUG）"
    },
    "1601": {
      "description": "欣赏胸部纹身动作"
    },
    "1602": {
      "description": "结束胸部纹身展示"
    },
    "1603": {
      "description": "胸部纹身姿势（存在 BUG）"
    },
    "1604": {
      "description": "胸部纹身展示姿势"
    },
    "1605": {
      "description": "身体部位纹身实施"
    },
    "1606": {
      "description": "物品掉落动作（存在 BUG）"
    },
    "1607": {
      "description": "闲置循环动作（存在 BUG）"
    },
    "1608": {
      "description": "椅子上坐姿循环"
    },
    "1609": {
      "description": "就座动作（存在 BUG）"
    },
    "1610": {
      "description": "行走后入座椅子动作"
    },
    "1611": {
      "description": "纹身师接待客户动作"
    },
    "1612": {
      "description": "就座循环（存在 BUG）"
    },
    "1613": {
      "description": "浏览纹身图样循环"
    },
    "1614": {
      "description": "等待纹身订单循环"
    },
    "1615": {
      "description": "离座动作（存在 BUG）"
    },
    "1616": {
      "description": "离座行走动作"
    },
    "1617": {
      "description": "纹身师送别客户动作"
    },
    "1618": {
      "description": "Tec9 蹲姿射击"
    },
    "1619": {
      "description": "Tec9 蹲姿换弹"
    },
    "1620": {
      "description": "Tec9 站立射击"
    },
    "1621": {
      "description": "Tec9 站立换弹"
    },
    "1622": {
      "description": "攀爬火车动作"
    },
    "1623": {
      "description": "悬挂在火车外"
    },
    "1624": {
      "description": "被钢梁撞击死亡动画"
    },
    "1625": {
      "description": "火车上踉跄动作"
    },
    "1626": {
      "description": "左侧攀爬卡车准备动作"
    },
    "1627": {
      "description": "右侧攀爬卡车准备动作"
    },
    "1628": {
      "description": "关闭卡车左侧车门"
    },
    "1629": {
      "description": "关闭卡车右侧车门"
    },
    "1630": {
      "description": "关闭右侧车门"
    },
    "1631": {
      "description": "关闭左侧车门"
    },
    "1632": {
      "description": "从左侧进入卡车"
    },
    "1633": {
      "description": "从右侧进入卡车"
    },
    "1634": {
      "description": "从左侧离开卡车"
    },
    "1635": {
      "description": "从右侧离开卡车"
    },
    "1636": {
      "description": "卡车左侧被劫持动作"
    },
    "1637": {
      "description": "卡车右侧被劫持动作"
    },
    "1638": {
      "description": "打开卡车左侧车门"
    },
    "1639": {
      "description": "打开卡车右侧车门"
    },
    "1640": {
      "description": "将卡车司机从左侧拖出"
    },
    "1641": {
      "description": "将卡车乘客从右侧拖出"
    },
    "1642": {
      "description": "卡车内调整位置"
    },
    "1643": {
      "description": "Uzi 蹲姿射击"
    },
    "1644": {
      "description": "Uzi 蹲姿换弹"
    },
    "1645": {
      "description": "Uzi 站立射击"
    },
    "1646": {
      "description": "低熟练度 Uzi 射击"
    },
    "1647": {
      "description": "Uzi 站立换弹"
    },
    "1648": {
      "description": "关闭厢型车左后门"
    },
    "1649": {
      "description": "关闭厢型车右后门"
    },
    "1650": {
      "description": "进入厢型车左后座"
    },
    "1651": {
      "description": "进入厢型车右后座"
    },
    "1652": {
      "description": "离开厢型车左后座"
    },
    "1653": {
      "description": "离开厢型车右后座"
    },
    "1654": {
      "description": "打开厢型车左后门"
    },
    "1655": {
      "description": "打开厢型车右后门"
    },
    "1656": {
      "description": "从贩卖机二次饮用"
    },
    "1657": {
      "description": "从贩卖机饮用"
    },
    "1658": {
      "description": "从贩卖机进食动作"
    },
    "1659": {
      "description": "从贩卖机进食"
    },
    "1660": {
      "description": "使用贩卖机"
    },
    "1661": {
      "description": "贩卖机使用后续动作"
    },
    "1662": {
      "description": "从左侧进入旋涡车"
    },
    "1663": {
      "description": "从右侧进入旋涡车"
    },
    "1664": {
      "description": "从左侧离开旋涡车"
    },
    "1665": {
      "description": "从右侧离开旋涡车"
    },
    "1666": {
      "description": "旅行者摩托后仰动作"
    },
    "1667": {
      "description": "旅行者前向行驶"
    },
    "1668": {
      "description": "旅行者左侧行驶"
    },
    "1669": {
      "description": "旅行者右侧行驶"
    },
    "1670": {
      "description": "旅行者前倾动作"
    },
    "1671": {
      "description": "高速脱离旅行者摩托"
    },
    "1672": {
      "description": "从左侧离开旅行者摩托"
    },
    "1673": {
      "description": "从右侧离开旅行者摩托"
    },
    "1674": {
      "description": "旅行者摩托受击反应"
    },
    "1675": {
      "description": "从左侧登上旅行者摩托"
    },
    "1676": {
      "description": "从右侧登上旅行者摩托"
    },
    "1677": {
      "description": "前踢动作上摩托"
    },
    "1678": {
      "description": "旅行者左倾动作"
    },
    "1679": {
      "description": "旅行者乘客动画"
    },
    "1680": {
      "description": "旅行者倒车动作"
    },
    "1681": {
      "description": "旅行者骑行基础动画"
    },
    "1682": {
      "description": "旅行者右倾动作"
    },
    "1683": {
      "description": "旅行者静止骑行"
    },
    "1684": {
      "description": "店主单手举起手枪"
    },
    "1685": {
      "description": "店主将手枪放回柜台"
    },
    "1686": {
      "description": "店主收回手枪动作"
    },
    "1687": {
      "description": "店主快速收枪动作"
    },
    "1688": {
      "description": "店主双手举起防弹衣"
    },
    "1689": {
      "description": "店主将防弹衣放回柜台"
    },
    "1690": {
      "description": "店主收回防弹衣动作"
    },
    "1691": {
      "description": "店主快速收起防弹衣"
    },
    "1692": {
      "description": "店主举起突击步枪"
    },
    "1693": {
      "description": "店主将突击步枪放回柜台"
    },
    "1694": {
      "description": "店主收回突击步枪动作"
    },
    "1695": {
      "description": "店主快速放回突击步枪"
    },
    "1696": {
      "description": "店主取起武器动作"
    },
    "1697": {
      "description": "店主将武器放置柜台"
    },
    "1698": {
      "description": "店主开始展示姿势"
    },
    "1699": {
      "description": "店主结束展示姿势"
    },
    "1700": {
      "description": "店主倚靠柜台姿势"
    },
    "1701": {
      "description": "过场动画死亡角色"
    },
    "1702": {
      "description": "玩家过场动画第一部分"
    },
    "1703": {
      "description": "玩家过场动画第二部分"
    },
    "1704": {
      "description": "吴子过场动画第一部分"
    },
    "1705": {
      "description": "吴子过场动画第二部分"
    },
    "1706": {
      "description": "吴子起步待机动作"
    },
    "1707": {
      "description": "吴子跟随动画"
    },
    "1708": {
      "description": "吴子向玩家致意动作"
    },
    "1709": {
      "description": "吴子自我致意动作"
    },
    "1710": {
      "description": "吴子投掷手雷动作"
    },
    "1711": {
      "description": "吴子站立待机循环"
    },
    "1712": {
      "description": "吴子行走动作"
    },
    "1713": {
      "description": "优秀的 Funky 总统舞 G1 型"
    },
    "1714": {
      "description": "优秀的 Funky 总统舞 G2 型"
    },
    "1715": {
      "description": "优秀的 Funky 总统舞 G3 型"
    },
    "1716": {
      "description": "优秀的 Funky 总统舞 G4 型"
    },
    "1717": {
      "description": "优秀的 Funky 总统舞 G5 型"
    },
    "1718": {
      "description": "优秀的 Funky 总统舞 G6 型"
    },
    "1719": {
      "description": "优秀的 Funky 总统舞 G7 型"
    },
    "1720": {
      "description": "优秀的 Funky 总统舞 G8 型"
    },
    "1721": {
      "description": "优秀的 Funky 总统舞 G9 型"
    },
    "1722": {
      "description": "优秀的 Funky 总统舞 G10 型"
    },
    "1723": {
      "description": "优秀的 Funky 总统舞 G11 型"
    },
    "1724": {
      "description": "优秀的 Funky 总统舞 G12 型"
    },
    "1725": {
      "description": "优秀的 Funky 总统舞 G13 型"
    },
    "1726": {
      "description": "优秀的 Funky 总统舞 G14 型"
    },
    "1727": {
      "description": "优秀的 Funky 总统舞 G15 型"
    },
    "1728": {
      "description": "优秀的 Funky 总统舞 G16 型"
    },
    "1729": {
      "description": "糟糕的 Funky 总统舞 B1 型"
    },
    "1730": {
      "description": "糟糕的 Funky 总统舞 B2 型"
    },
    "1731": {
      "description": "糟糕的 Funky 总统舞 B3 型"
    },
    "1732": {
      "description": "糟糕的 Funky 总统舞 B4 型"
    },
    "1733": {
      "description": "糟糕的 Funky 总统舞 B5 型"
    },
    "1734": {
      "description": "糟糕的 Funky 总统舞 B6 型"
    },
    "1735": {
      "description": "糟糕的 Funky 总统舞 B7 型"
    },
    "1736": {
      "description": "糟糕的 Funky 总统舞 B8 型"
    },
    "1737": {
      "description": "糟糕的 Funky 总统舞 B9 型"
    },
    "1738": {
      "description": "糟糕的 Funky 总统舞 B10 型"
    },
    "1739": {
      "description": "糟糕的 Funky 总统舞 B11 型"
    },
    "1740": {
      "description": "糟糕的 Funky 总统舞 B12 型"
    },
    "1741": {
      "description": "糟糕的 Funky 总统舞 B13 型"
    },
    "1742": {
      "description": "糟糕的 Funky 总统舞 B14 型"
    },
    "1743": {
      "description": "糟糕的 Funky 总统舞 B15 型"
    },
    "1744": {
      "description": "糟糕的 Funky 总统舞 B16 型"
    },
    "1745": {
      "description": "舞蹈循环动作"
    },
    "1746": {
      "description": "标准 G 式舞步 1"
    },
    "1747": {
      "description": "标准 G 式舞步 2"
    },
    "1748": {
      "description": "标准 G 式舞步 3"
    },
    "1749": {
      "description": "标准 G 式舞步 4"
    },
    "1750": {
      "description": "标准 G 式舞步 5"
    },
    "1751": {
      "description": "标准 G 式舞步 6"
    },
    "1752": {
      "description": "标准 G 式舞步 7"
    },
    "1753": {
      "description": "标准 G 式舞步 8"
    },
    "1754": {
      "description": "标准 G 式舞步 9"
    },
    "1755": {
      "description": "标准 G 式舞步 10"
    },
    "1756": {
      "description": "标准 G 式舞步 11"
    },
    "1757": {
      "description": "标准 G 式舞步 12"
    },
    "1758": {
      "description": "标准 G 式舞步 13"
    },
    "1759": {
      "description": "标准 G 式舞步 14"
    },
    "1760": {
      "description": "标准 G 式舞步 15"
    },
    "1761": {
      "description": "标准 G 式舞步 16"
    },
    "1762": {
      "description": "不良 G 式舞步 1"
    },
    "1763": {
      "description": "不良 G 式舞步 2"
    },
    "1764": {
      "description": "不良 G 式舞步 3"
    },
    "1765": {
      "description": "不良 G 式舞步 4"
    },
    "1766": {
      "description": "不良 G 式舞步 5"
    },
    "1767": {
      "description": "不良 G 式舞步 6"
    },
    "1768": {
      "description": "不良 G 式舞步 7"
    },
    "1769": {
      "description": "不良 G 式舞步 8"
    },
    "1770": {
      "description": "不良 G 式舞步 9"
    },
    "1771": {
      "description": "不良 G 式舞步 10"
    },
    "1772": {
      "description": "不良 G 式舞步 11"
    },
    "1773": {
      "description": "不良 G 式舞步 12"
    },
    "1774": {
      "description": "不良 G 式舞步 13"
    },
    "1775": {
      "description": "不良 G 式舞步 14"
    },
    "1776": {
      "description": "不良 G 式舞步 15"
    },
    "1777": {
      "description": "不良 G 式舞步 16"
    },
    "1778": {
      "description": "基础舞蹈循环"
    },
    "1779": {
      "description": "标准版\"好莱坞摇摆舞\""
    },
    "1780": {
      "description": "标准版\"好莱坞摇摆舞\""
    },
    "1781": {
      "description": "标准版\"好莱坞摇摆舞\""
    },
    "1782": {
      "description": "标准版\"好莱坞摇摆舞\""
    },
    "1783": {
      "description": "标准版\"好莱坞摇摆舞\""
    },
    "1784": {
      "description": "标准版\"好莱坞摇摆舞\""
    },
    "1785": {
      "description": "标准版\"好莱坞摇摆舞\""
    },
    "1786": {
      "description": "标准版\"好莱坞摇摆舞\""
    },
    "1787": {
      "description": "标准版\"好莱坞摇摆舞\""
    },
    "1788": {
      "description": "标准版\"好莱坞摇摆舞\""
    },
    "1789": {
      "description": "标准版\"好莱坞摇摆舞\""
    },
    "1790": {
      "description": "标准版\"好莱坞摇摆舞\""
    },
    "1791": {
      "description": "标准版\"好莱坞摇摆舞\""
    },
    "1792": {
      "description": "标准版\"好莱坞摇摆舞\""
    },
    "1793": {
      "description": "标准版\"好莱坞摇摆舞\""
    },
    "1794": {
      "description": "标准版\"好莱坞摇摆舞\""
    },
    "1795": {
      "description": "低质版\"好莱坞摇摆舞\""
    },
    "1796": {
      "description": "低质版\"好莱坞摇摆舞\""
    },
    "1797": {
      "description": "低质版\"好莱坞摇摆舞\""
    },
    "1798": {
      "description": "低质版\"好莱坞摇摆舞\""
    },
    "1799": {
      "description": "低质版\"好莱坞摇摆舞\""
    },
    "1800": {
      "description": "低质版\"好莱坞摇摆舞\""
    },
    "1801": {
      "description": "低质版\"好莱坞摇摆舞\""
    },
    "1802": {
      "description": "低质版\"好莱坞摇摆舞\""
    },
    "1803": {
      "description": "低质版\"好莱坞摇摆舞\""
    },
    "1804": {
      "description": "低质版\"好莱坞摇摆舞\""
    },
    "1805": {
      "description": "低质版\"好莱坞摇摆舞\""
    },
    "1806": {
      "description": "低质版\"好莱坞摇摆舞\""
    },
    "1807": {
      "description": "低质版\"好莱坞摇摆舞\""
    },
    "1808": {
      "description": "低质版\"好莱坞摇摆舞\""
    },
    "1809": {
      "description": "低质版\"好莱坞摇摆舞\""
    },
    "1810": {
      "description": "低质版\"好莱坞摇摆舞\""
    },
    "1811": {
      "description": "舞蹈循环动作"
    },
    "1812": {
      "description": "垂钓待机动画",
      "notes": "新增于 SA-MP 0.3.7"
    }
  },
  "pt-BR": {
    "1812": {
      "notes": "Adicionado no SA-MP 0.3.7"
    }
  },
  "ro": {
    "1812": {
      "notes": "Adăugat în SA-MP 0.3.7"
    }
  },
};
