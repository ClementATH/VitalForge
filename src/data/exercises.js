// ─────────────────────────────────────────────────────────────────────────────
// VitalForge — Exercise Database & Workout Programs
// 59 exercises across 11 muscle groups, 16 programs across 6 goals
// imageId values map to https://github.com/yuhonas/free-exercise-db folders
// ─────────────────────────────────────────────────────────────────────────────

export const muscleGroups = [
  'Chest', 'Back', 'Shoulders', 'Biceps', 'Triceps',
  'Quads', 'Hamstrings', 'Glutes', 'Calves', 'Core', 'Forearms'
]

export const exercises = [
  // ── Chest (8) ──────────────────────────────────────────────────────────────
  {
    id: 'bench_press',
    name: 'Barbell Bench Press',
    muscle: 'Chest',
    secondary: ['Triceps', 'Shoulders'],
    type: 'compound',
    equipment: 'barbell',
    imageId: 'Barbell_Bench_Press_-_Medium_Grip',
    tips: [
      'Retract shoulder blades and arch upper back',
      'Plant feet firmly on the floor for leg drive',
      'Lower the bar to mid-chest and press in a slight arc'
    ]
  },
  {
    id: 'incline_bench',
    name: 'Incline Barbell Bench Press',
    muscle: 'Chest',
    secondary: ['Shoulders', 'Triceps'],
    type: 'compound',
    equipment: 'barbell',
    imageId: 'Barbell_Incline_Bench_Press_-_Medium_Grip',
    tips: [
      'Set bench to 30-45 degrees for upper chest emphasis',
      'Grip slightly wider than shoulder width',
      'Lower bar to upper chest just below the collarbone'
    ]
  },
  {
    id: 'decline_bench',
    name: 'Decline Barbell Bench Press',
    muscle: 'Chest',
    secondary: ['Triceps'],
    type: 'compound',
    equipment: 'barbell',
    imageId: 'Decline_Barbell_Bench_Press',
    tips: [
      'Set bench to 15-30 degree decline angle',
      'Lock feet under the pads for stability',
      'Lower bar to lower chest and press straight up'
    ]
  },
  {
    id: 'incline_db',
    name: 'Incline Dumbbell Press',
    muscle: 'Chest',
    secondary: ['Shoulders', 'Triceps'],
    type: 'compound',
    equipment: 'dumbbell',
    imageId: 'Incline_Dumbbell_Bench_Press',
    tips: [
      '30-45 degree angle targets upper chest',
      'Press dumbbells up and slightly inward',
      'Control the eccentric for a deep stretch at the bottom'
    ]
  },
  {
    id: 'flat_db_press',
    name: 'Flat Dumbbell Press',
    muscle: 'Chest',
    secondary: ['Triceps', 'Shoulders'],
    type: 'compound',
    equipment: 'dumbbell',
    imageId: 'Dumbbell_Bench_Press',
    tips: [
      'Dumbbells at chest level, palms forward',
      'Press up and squeeze at the top',
      'Greater range of motion than barbell bench'
    ]
  },
  {
    id: 'cable_fly',
    name: 'Cable Fly',
    muscle: 'Chest',
    secondary: [],
    type: 'isolation',
    equipment: 'cable',
    imageId: 'Cable_Crossover',
    tips: [
      'Slight bend in elbows throughout the movement',
      'Bring hands together at chest height',
      'Squeeze the chest hard at peak contraction'
    ]
  },
  {
    id: 'machine_fly',
    name: 'Machine Chest Fly',
    muscle: 'Chest',
    secondary: [],
    type: 'isolation',
    equipment: 'machine',
    imageId: 'Butterfly',
    tips: [
      'Adjust seat so handles are at chest height',
      'Keep a slight bend in elbows throughout',
      'Focus on squeezing pecs together, not pushing with arms'
    ]
  },
  {
    id: 'pushups',
    name: 'Push-ups',
    muscle: 'Chest',
    secondary: ['Triceps', 'Shoulders', 'Core'],
    type: 'compound',
    equipment: 'bodyweight',
    imageId: 'Pushups',
    tips: [
      'Hands slightly wider than shoulder width',
      'Keep body in a straight line from head to heels',
      'Lower chest to just above the floor'
    ]
  },

  // ── Back (8) ───────────────────────────────────────────────────────────────
  {
    id: 'deadlift',
    name: 'Barbell Deadlift',
    muscle: 'Back',
    secondary: ['Hamstrings', 'Glutes', 'Core', 'Forearms'],
    type: 'compound',
    equipment: 'barbell',
    imageId: 'Barbell_Deadlift',
    tips: [
      'Hip hinge pattern: push hips back, not down',
      'Bar stays in contact with your shins and thighs',
      'Brace core hard before each rep'
    ]
  },
  {
    id: 'pullups',
    name: 'Pull-ups',
    muscle: 'Back',
    secondary: ['Biceps', 'Forearms'],
    type: 'compound',
    equipment: 'bodyweight',
    imageId: 'Pullups',
    tips: [
      'Start from full dead hang with arms extended',
      'Drive elbows down and back to pull chin over bar',
      'Control the descent — no dropping'
    ]
  },
  {
    id: 'chinups',
    name: 'Chin-ups',
    muscle: 'Back',
    secondary: ['Biceps', 'Forearms'],
    type: 'compound',
    equipment: 'bodyweight',
    imageId: 'Chin-Up',
    tips: [
      'Supinated (underhand) grip, shoulder width apart',
      'Great for bicep activation alongside back',
      'Pull until chin clears the bar'
    ]
  },
  {
    id: 'barbell_row',
    name: 'Barbell Row',
    muscle: 'Back',
    secondary: ['Biceps', 'Core'],
    type: 'compound',
    equipment: 'barbell',
    imageId: 'Bent_Over_Barbell_Row',
    tips: [
      'Torso at 45-degree angle or lower',
      'Pull the bar to your lower rib cage',
      'Squeeze shoulder blades at the top'
    ]
  },
  {
    id: 'tbar_row',
    name: 'T-Bar Row',
    muscle: 'Back',
    secondary: ['Biceps', 'Core'],
    type: 'compound',
    equipment: 'barbell',
    imageId: 'Lying_T-Bar_Row',
    tips: [
      'Straddle the bar or use a landmine attachment',
      'Keep your chest up and back flat',
      'Pull toward your upper abdomen'
    ]
  },
  {
    id: 'cable_row',
    name: 'Seated Cable Row',
    muscle: 'Back',
    secondary: ['Biceps'],
    type: 'compound',
    equipment: 'cable',
    imageId: 'Seated_Cable_Rows',
    tips: [
      'Sit tall with chest up, slight knee bend',
      'Pull the handle to your lower sternum',
      'Avoid excessive torso lean during the pull'
    ]
  },
  {
    id: 'lat_pulldown',
    name: 'Lat Pulldown',
    muscle: 'Back',
    secondary: ['Biceps'],
    type: 'compound',
    equipment: 'cable',
    imageId: 'Wide-Grip_Lat_Pulldown',
    tips: [
      'Slight lean back, 10-15 degrees maximum',
      'Pull the bar to your upper chest, not behind neck',
      'Focus on driving elbows down to engage lats'
    ]
  },
  {
    id: 'single_arm_db_row',
    name: 'Single-Arm Dumbbell Row',
    muscle: 'Back',
    secondary: ['Biceps', 'Core'],
    type: 'compound',
    equipment: 'dumbbell',
    imageId: 'One-Arm_Dumbbell_Row',
    tips: [
      'Brace opposite hand and knee on bench',
      'Pull dumbbell to your hip, not your chest',
      'Keep torso parallel to the ground'
    ]
  },

  // ── Shoulders (7) ──────────────────────────────────────────────────────────
  {
    id: 'ohp',
    name: 'Overhead Press',
    muscle: 'Shoulders',
    secondary: ['Triceps', 'Core'],
    type: 'compound',
    equipment: 'barbell',
    imageId: 'Standing_Military_Press',
    tips: [
      'Brace core and squeeze glutes for stability',
      'Press the bar in a slight arc around your face',
      'Lock out fully overhead with bar over mid-foot'
    ]
  },
  {
    id: 'db_shoulder_press',
    name: 'Dumbbell Shoulder Press',
    muscle: 'Shoulders',
    secondary: ['Triceps'],
    type: 'compound',
    equipment: 'dumbbell',
    imageId: 'Dumbbell_Shoulder_Press',
    tips: [
      'Seated or standing, both are effective',
      'Start with dumbbells at ear level',
      'Press straight up and bring dumbbells together at top'
    ]
  },
  {
    id: 'arnold_press',
    name: 'Arnold Press',
    muscle: 'Shoulders',
    secondary: ['Triceps'],
    type: 'compound',
    equipment: 'dumbbell',
    imageId: 'Arnold_Dumbbell_Press',
    tips: [
      'Start with palms facing you at chin height',
      'Rotate palms outward as you press up',
      'Hits all three delt heads through rotation'
    ]
  },
  {
    id: 'lateral_raise',
    name: 'Lateral Raise',
    muscle: 'Shoulders',
    secondary: [],
    type: 'isolation',
    equipment: 'dumbbell',
    imageId: 'Side_Lateral_Raise',
    tips: [
      'Slight bend in elbows, maintain throughout',
      'Raise to shoulder height, no higher',
      'Lead with your elbows, not your hands'
    ]
  },
  {
    id: 'face_pull',
    name: 'Face Pull',
    muscle: 'Shoulders',
    secondary: ['Back'],
    type: 'isolation',
    equipment: 'cable',
    imageId: 'Face_Pull',
    tips: [
      'Set cable at upper chest or face height',
      'Pull rope to either side of your face',
      'Externally rotate at the end — thumbs back'
    ]
  },
  {
    id: 'front_raise',
    name: 'Front Raise',
    muscle: 'Shoulders',
    secondary: ['Chest'],
    type: 'isolation',
    equipment: 'dumbbell',
    imageId: 'Front_Dumbbell_Raise',
    tips: [
      'Raise to eye level with slight bend in elbow',
      'Alternate arms or raise both simultaneously',
      'Control the weight down — no swinging'
    ]
  },
  {
    id: 'rear_delt_fly',
    name: 'Rear Delt Fly',
    muscle: 'Shoulders',
    secondary: ['Back'],
    type: 'isolation',
    equipment: 'dumbbell',
    imageId: 'Seated_Bent-Over_Rear_Delt_Raise',
    tips: [
      'Bend over or use an incline bench face down',
      'Raise dumbbells out to the sides',
      'Squeeze shoulder blades together at the top'
    ]
  },

  // ── Biceps (5) ─────────────────────────────────────────────────────────────
  {
    id: 'barbell_curl',
    name: 'Barbell Curl',
    muscle: 'Biceps',
    secondary: ['Forearms'],
    type: 'isolation',
    equipment: 'barbell',
    imageId: 'Barbell_Curl',
    tips: [
      'Pin elbows to your sides throughout',
      'Squeeze biceps hard at the top',
      'Lower under control — no dropping the weight'
    ]
  },
  {
    id: 'hammer_curl',
    name: 'Hammer Curl',
    muscle: 'Biceps',
    secondary: ['Forearms'],
    type: 'isolation',
    equipment: 'dumbbell',
    imageId: 'Hammer_Curls',
    tips: [
      'Neutral (palms facing in) grip throughout',
      'Targets brachialis and brachioradialis',
      'Keep upper arms stationary at your sides'
    ]
  },
  {
    id: 'preacher_curl',
    name: 'Preacher Curl',
    muscle: 'Biceps',
    secondary: [],
    type: 'isolation',
    equipment: 'barbell',
    imageId: 'Preacher_Curl_-_EZ_Bar',
    tips: [
      'Armpit snug against top of pad',
      'Do not fully extend at bottom to protect elbows',
      'Use EZ bar or straight bar'
    ]
  },
  {
    id: 'incline_db_curl',
    name: 'Incline Dumbbell Curl',
    muscle: 'Biceps',
    secondary: [],
    type: 'isolation',
    equipment: 'dumbbell',
    imageId: 'Alternate_Incline_Dumbbell_Curl',
    tips: [
      'Set bench to 45-60 degrees',
      'Arms hang straight down at the start',
      'The incline provides a longer stretch on the bicep'
    ]
  },
  {
    id: 'concentration_curl',
    name: 'Concentration Curl',
    muscle: 'Biceps',
    secondary: [],
    type: 'isolation',
    equipment: 'dumbbell',
    imageId: 'Concentration_Curls',
    tips: [
      'Brace elbow against inner thigh',
      'Curl the weight up and rotate pinky toward ceiling',
      'Eliminates momentum for strict bicep isolation'
    ]
  },

  // ── Triceps (5) ────────────────────────────────────────────────────────────
  {
    id: 'tricep_pushdown',
    name: 'Tricep Pushdown',
    muscle: 'Triceps',
    secondary: [],
    type: 'isolation',
    equipment: 'cable',
    imageId: 'Triceps_Pushdown',
    tips: [
      'Elbows pinned at your sides throughout',
      'Push the bar or rope down until arms are fully extended',
      'Use a straight bar, V-bar, or rope attachment'
    ]
  },
  {
    id: 'skull_crusher',
    name: 'Skull Crushers',
    muscle: 'Triceps',
    secondary: [],
    type: 'isolation',
    equipment: 'barbell',
    imageId: 'Lying_Triceps_Press',
    tips: [
      'Lower bar to forehead or just behind head',
      'Keep upper arms vertical and stationary',
      'Use an EZ bar to reduce wrist strain'
    ]
  },
  {
    id: 'overhead_tricep_ext',
    name: 'Overhead Tricep Extension',
    muscle: 'Triceps',
    secondary: [],
    type: 'isolation',
    equipment: 'cable',
    imageId: 'Cable_Rope_Overhead_Triceps_Extension',
    tips: [
      'Face away from cable, rope behind head',
      'Extend arms fully overhead and squeeze',
      'Great stretch on the long head of the tricep'
    ]
  },
  {
    id: 'close_grip_bench',
    name: 'Close-Grip Bench Press',
    muscle: 'Triceps',
    secondary: ['Chest', 'Shoulders'],
    type: 'compound',
    equipment: 'barbell',
    imageId: 'Close-Grip_Barbell_Bench_Press',
    tips: [
      'Hands shoulder width or slightly narrower',
      'Keep elbows tucked close to your body',
      'Lower bar to lower chest and press up'
    ]
  },
  {
    id: 'tricep_dips',
    name: 'Tricep Dips',
    muscle: 'Triceps',
    secondary: ['Chest', 'Shoulders'],
    type: 'compound',
    equipment: 'bodyweight',
    imageId: 'Dips_-_Triceps_Version',
    tips: [
      'Stay upright to emphasize triceps over chest',
      'Lower until upper arms are parallel to ground',
      'Lock out fully at the top'
    ]
  },

  // ── Quads (7) ──────────────────────────────────────────────────────────────
  {
    id: 'squat',
    name: 'Barbell Back Squat',
    muscle: 'Quads',
    secondary: ['Glutes', 'Hamstrings', 'Core'],
    type: 'compound',
    equipment: 'barbell',
    imageId: 'Barbell_Squat',
    tips: [
      'Break at hips and knees simultaneously',
      'Descend until thighs are at least parallel',
      'Drive through mid-foot, keeping chest up'
    ]
  },
  {
    id: 'front_squat',
    name: 'Front Squat',
    muscle: 'Quads',
    secondary: ['Glutes', 'Core'],
    type: 'compound',
    equipment: 'barbell',
    imageId: 'Front_Barbell_Squat',
    tips: [
      'Bar rests on front delts in rack position',
      'Keep elbows high to prevent bar from rolling',
      'More quad dominant than back squat'
    ]
  },
  {
    id: 'leg_press',
    name: 'Leg Press',
    muscle: 'Quads',
    secondary: ['Glutes'],
    type: 'compound',
    equipment: 'machine',
    imageId: 'Leg_Press',
    tips: [
      'Feet shoulder width on the platform',
      'Lower until knees reach about 90 degrees',
      'Do not let your lower back round off the pad'
    ]
  },
  {
    id: 'leg_extension',
    name: 'Leg Extension',
    muscle: 'Quads',
    secondary: [],
    type: 'isolation',
    equipment: 'machine',
    imageId: 'Leg_Extensions',
    tips: [
      'Adjust pad to sit on lower shin/ankle',
      'Extend legs fully and squeeze the quads',
      'Control the weight on the way down'
    ]
  },
  {
    id: 'bulgarian_split_squat',
    name: 'Bulgarian Split Squat',
    muscle: 'Quads',
    secondary: ['Glutes', 'Hamstrings'],
    type: 'compound',
    equipment: 'dumbbell',
    imageId: 'Dumbbell_Single_Leg_Split_Squat',
    tips: [
      'Rear foot elevated on a bench behind you',
      'Keep torso upright and front knee over toes',
      'Lower until front thigh is parallel to floor'
    ]
  },
  {
    id: 'hack_squat',
    name: 'Hack Squat',
    muscle: 'Quads',
    secondary: ['Glutes'],
    type: 'compound',
    equipment: 'machine',
    imageId: 'Barbell_Hack_Squat',
    tips: [
      'Shoulders under pads, back flat against pad',
      'Feet slightly forward on the platform',
      'Great for isolating quads with less spinal load'
    ]
  },
  {
    id: 'goblet_squat',
    name: 'Goblet Squat',
    muscle: 'Quads',
    secondary: ['Glutes', 'Core'],
    type: 'compound',
    equipment: 'dumbbell',
    imageId: 'Goblet_Squat',
    tips: [
      'Hold dumbbell vertically at chest height',
      'Elbows track inside your knees as you descend',
      'Great for beginners learning squat mechanics'
    ]
  },

  // ── Hamstrings (5) ─────────────────────────────────────────────────────────
  {
    id: 'rdl',
    name: 'Romanian Deadlift',
    muscle: 'Hamstrings',
    secondary: ['Glutes', 'Back'],
    type: 'compound',
    equipment: 'barbell',
    imageId: 'Romanian_Deadlift',
    tips: [
      'Slight knee bend, push hips far back',
      'Bar slides down the front of your thighs',
      'Feel a deep stretch in hamstrings before driving hips forward'
    ]
  },
  {
    id: 'seated_leg_curl',
    name: 'Seated Leg Curl',
    muscle: 'Hamstrings',
    secondary: [],
    type: 'isolation',
    equipment: 'machine',
    imageId: 'Seated_Leg_Curl',
    tips: [
      'Adjust pad to sit above your heels',
      'Curl the weight under in a controlled arc',
      'Squeeze hamstrings hard at full contraction'
    ]
  },
  {
    id: 'leg_curl',
    name: 'Lying Leg Curl',
    muscle: 'Hamstrings',
    secondary: [],
    type: 'isolation',
    equipment: 'machine',
    imageId: 'Lying_Leg_Curls',
    tips: [
      'Lie face down with pad on lower calves',
      'Keep hips pressed against the bench',
      'Curl until pad nearly touches your glutes'
    ]
  },
  {
    id: 'stiff_leg_deadlift',
    name: 'Stiff-Leg Deadlift',
    muscle: 'Hamstrings',
    secondary: ['Glutes', 'Back'],
    type: 'compound',
    equipment: 'barbell',
    imageId: 'Stiff-Legged_Barbell_Deadlift',
    tips: [
      'Legs straighter than RDL, minimal knee bend',
      'Lower the bar toward the floor with a flat back',
      'Feel a deeper hamstring stretch than Romanian DL'
    ]
  },
  {
    id: 'good_morning',
    name: 'Good Morning',
    muscle: 'Hamstrings',
    secondary: ['Glutes', 'Back', 'Core'],
    type: 'compound',
    equipment: 'barbell',
    imageId: 'Good_Morning',
    tips: [
      'Bar on upper back like a squat, slight knee bend',
      'Hinge forward until torso is near parallel to floor',
      'Start light — this movement loads the posterior chain heavily'
    ]
  },

  // ── Glutes (4) ─────────────────────────────────────────────────────────────
  {
    id: 'hip_thrust',
    name: 'Barbell Hip Thrust',
    muscle: 'Glutes',
    secondary: ['Hamstrings'],
    type: 'compound',
    equipment: 'barbell',
    imageId: 'Barbell_Hip_Thrust',
    tips: [
      'Upper back on bench, bar padded over hips',
      'Drive through heels and squeeze glutes at the top',
      'Chin tucked and ribs down at lockout'
    ]
  },
  {
    id: 'cable_pull_through',
    name: 'Cable Pull-Through',
    muscle: 'Glutes',
    secondary: ['Hamstrings'],
    type: 'isolation',
    equipment: 'cable',
    imageId: 'Cable_Pull_Through',
    tips: [
      'Face away from low cable, rope between legs',
      'Hinge at the hips and push them back',
      'Drive hips forward to standing and squeeze glutes'
    ]
  },
  {
    id: 'glute_bridge',
    name: 'Glute Bridge',
    muscle: 'Glutes',
    secondary: ['Hamstrings', 'Core'],
    type: 'isolation',
    equipment: 'bodyweight',
    imageId: 'Barbell_Glute_Bridge',
    tips: [
      'Lie on back, feet flat, knees bent at 90 degrees',
      'Drive hips up by squeezing glutes',
      'Hold at the top for 1-2 seconds'
    ]
  },
  {
    id: 'sumo_deadlift',
    name: 'Sumo Deadlift',
    muscle: 'Glutes',
    secondary: ['Quads', 'Hamstrings', 'Back', 'Core'],
    type: 'compound',
    equipment: 'barbell',
    imageId: 'Sumo_Deadlift',
    tips: [
      'Wide stance with toes pointed outward at 45 degrees',
      'Grip the bar inside your knees',
      'Drive hips through the bar to lockout'
    ]
  },

  // ── Calves (3) ─────────────────────────────────────────────────────────────
  {
    id: 'standing_calf_raise',
    name: 'Standing Calf Raise',
    muscle: 'Calves',
    secondary: [],
    type: 'isolation',
    equipment: 'machine',
    imageId: 'Standing_Calf_Raises',
    tips: [
      'Full stretch at the bottom, hold 1 second',
      'Rise onto the balls of your feet and squeeze',
      'Targets the gastrocnemius (outer calf muscle)'
    ]
  },
  {
    id: 'seated_calf_raise',
    name: 'Seated Calf Raise',
    muscle: 'Calves',
    secondary: [],
    type: 'isolation',
    equipment: 'machine',
    imageId: 'Barbell_Seated_Calf_Raise',
    tips: [
      'Targets the soleus (deeper calf muscle)',
      'Knees bent at 90 degrees with pad on thighs',
      'Pause at both the stretch and the contraction'
    ]
  },
  {
    id: 'calf_press',
    name: 'Calf Press on Leg Press',
    muscle: 'Calves',
    secondary: [],
    type: 'isolation',
    equipment: 'machine',
    imageId: 'Calf_Press_On_The_Leg_Press_Machine',
    tips: [
      'Place just the balls of your feet on the platform edge',
      'Push through your toes and hold the contraction',
      'Use the leg press safety catches for safety'
    ]
  },

  // ── Core (5) ───────────────────────────────────────────────────────────────
  {
    id: 'plank',
    name: 'Plank',
    muscle: 'Core',
    secondary: ['Shoulders'],
    type: 'isolation',
    equipment: 'bodyweight',
    imageId: 'Plank',
    tips: [
      'Straight line from head to heels',
      'Squeeze glutes and brace abs as if expecting a punch',
      'Do not let hips sag or pike up'
    ]
  },
  {
    id: 'cable_crunch',
    name: 'Cable Crunch',
    muscle: 'Core',
    secondary: [],
    type: 'isolation',
    equipment: 'cable',
    imageId: 'Cable_Crunch',
    tips: [
      'Kneel facing cable with rope behind your head',
      'Crunch down by flexing the spine, not the hips',
      'Hold the contraction for 1 second at the bottom'
    ]
  },
  {
    id: 'hanging_leg_raise',
    name: 'Hanging Leg Raise',
    muscle: 'Core',
    secondary: ['Forearms'],
    type: 'isolation',
    equipment: 'bodyweight',
    imageId: 'Hanging_Leg_Raise',
    tips: [
      'Hang from pull-up bar with arms fully extended',
      'Raise legs to at least parallel, or higher for more challenge',
      'Avoid swinging — control the movement'
    ]
  },
  {
    id: 'russian_twist',
    name: 'Russian Twist',
    muscle: 'Core',
    secondary: [],
    type: 'isolation',
    equipment: 'bodyweight',
    imageId: 'Russian_Twist',
    tips: [
      'Sit with knees bent, lean back at 45 degrees',
      'Rotate your torso side to side, touching the floor',
      'Hold a plate or dumbbell for added resistance'
    ]
  },
  {
    id: 'ab_rollout',
    name: 'Ab Rollout',
    muscle: 'Core',
    secondary: ['Shoulders'],
    type: 'isolation',
    equipment: 'bodyweight',
    imageId: 'Ab_Roller',
    tips: [
      'Kneel on a pad with an ab wheel in front of you',
      'Roll out slowly while keeping core braced',
      'Only go as far as you can without your lower back arching'
    ]
  },

  // ── Forearms (2) ───────────────────────────────────────────────────────────
  {
    id: 'wrist_curl',
    name: 'Wrist Curl',
    muscle: 'Forearms',
    secondary: [],
    type: 'isolation',
    equipment: 'barbell',
    imageId: 'Palms-Up_Barbell_Wrist_Curl',
    tips: [
      'Rest forearms on a bench with wrists hanging off',
      'Curl the bar up using only wrist flexion',
      'Use a controlled tempo with a pause at the top'
    ]
  },
  {
    id: 'reverse_curl',
    name: 'Reverse Barbell Curl',
    muscle: 'Forearms',
    secondary: ['Biceps'],
    type: 'isolation',
    equipment: 'barbell',
    imageId: 'Reverse_Barbell_Curl',
    tips: [
      'Overhand (pronated) grip on a barbell or EZ bar',
      'Curl the weight up while keeping wrists straight',
      'Targets the brachioradialis and forearm extensors'
    ]
  }
]

// ─────────────────────────────────────────────────────────────────────────────
// Programs — 16 programs across 5 day-counts and 6 goals
// ─────────────────────────────────────────────────────────────────────────────

export const programs = {
  3: [
    {
      id: 'p_3_1',
      name: 'Full Body Power',
      goal: 'BUILD STRENGTH',
      type: 'Full Body',
      tags: ['Beginner', 'Strength'],
      description: 'Hit every major muscle group 3x/week with compound movements. A/B/C rotation maximizes recovery while building foundational strength.',
      days: [
        {
          name: 'Full Body A — Squat Focus',
          exercises: [
            { exerciseId: 'squat', sets: 4, reps: '6-8', weight: null },
            { exerciseId: 'bench_press', sets: 4, reps: '6-8', weight: null },
            { exerciseId: 'barbell_row', sets: 4, reps: '8-10', weight: null },
            { exerciseId: 'ohp', sets: 3, reps: '8-10', weight: null },
            { exerciseId: 'plank', sets: 3, reps: '45s', weight: null }
          ]
        },
        {
          name: 'Full Body B — Deadlift Focus',
          exercises: [
            { exerciseId: 'deadlift', sets: 4, reps: '5-6', weight: null },
            { exerciseId: 'incline_db', sets: 3, reps: '8-10', weight: null },
            { exerciseId: 'pullups', sets: 3, reps: 'max', weight: null },
            { exerciseId: 'lateral_raise', sets: 3, reps: '12-15', weight: null },
            { exerciseId: 'barbell_curl', sets: 3, reps: '10-12', weight: null }
          ]
        },
        {
          name: 'Full Body C — Variation Day',
          exercises: [
            { exerciseId: 'leg_press', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'flat_db_press', sets: 3, reps: '10-12', weight: null },
            { exerciseId: 'cable_row', sets: 3, reps: '10-12', weight: null },
            { exerciseId: 'db_shoulder_press', sets: 3, reps: '10-12', weight: null },
            { exerciseId: 'tricep_pushdown', sets: 3, reps: '12-15', weight: null }
          ]
        }
      ]
    },
    {
      id: 'p_3_2',
      name: 'Beginner Shape Up',
      goal: 'GET IN SHAPE',
      type: 'Full Body',
      tags: ['Beginner', 'General Fitness'],
      description: 'An excellent entry point for new lifters. Build foundational strength, learn key movement patterns, and develop consistency.',
      days: [
        {
          name: 'Day 1 — Foundations',
          exercises: [
            { exerciseId: 'goblet_squat', sets: 3, reps: '10', weight: null },
            { exerciseId: 'pushups', sets: 3, reps: 'max', weight: null },
            { exerciseId: 'lat_pulldown', sets: 3, reps: '12', weight: null },
            { exerciseId: 'plank', sets: 3, reps: '45s', weight: null }
          ]
        },
        {
          name: 'Day 2 — Posterior & Press',
          exercises: [
            { exerciseId: 'rdl', sets: 3, reps: '10', weight: null },
            { exerciseId: 'db_shoulder_press', sets: 3, reps: '10', weight: null },
            { exerciseId: 'cable_row', sets: 3, reps: '12', weight: null },
            { exerciseId: 'hammer_curl', sets: 3, reps: '12', weight: null }
          ]
        },
        {
          name: 'Day 3 — Core & Compounds',
          exercises: [
            { exerciseId: 'leg_press', sets: 3, reps: '12', weight: null },
            { exerciseId: 'flat_db_press', sets: 3, reps: '10', weight: null },
            { exerciseId: 'single_arm_db_row', sets: 3, reps: '10', weight: null },
            { exerciseId: 'hanging_leg_raise', sets: 3, reps: '10', weight: null }
          ]
        }
      ]
    },
    {
      id: 'p_3_3',
      name: 'Fat Burner Full Body',
      goal: 'LOSE WEIGHT',
      type: 'Full Body',
      tags: ['Beginner', 'Fat Loss', 'High Rep'],
      description: 'Higher rep ranges with shorter rest periods to maximize calorie burn while preserving muscle. Compound-heavy for metabolic demand.',
      days: [
        {
          name: 'Burn A — Lower Emphasis',
          exercises: [
            { exerciseId: 'goblet_squat', sets: 4, reps: '15', weight: null },
            { exerciseId: 'rdl', sets: 3, reps: '12', weight: null },
            { exerciseId: 'pushups', sets: 3, reps: 'max', weight: null },
            { exerciseId: 'plank', sets: 3, reps: '45s', weight: null },
            { exerciseId: 'russian_twist', sets: 3, reps: '20', weight: null }
          ]
        },
        {
          name: 'Burn B — Upper Emphasis',
          exercises: [
            { exerciseId: 'lat_pulldown', sets: 3, reps: '15', weight: null },
            { exerciseId: 'flat_db_press', sets: 3, reps: '15', weight: null },
            { exerciseId: 'db_shoulder_press', sets: 3, reps: '12', weight: null },
            { exerciseId: 'cable_row', sets: 3, reps: '15', weight: null },
            { exerciseId: 'hanging_leg_raise', sets: 3, reps: '12', weight: null }
          ]
        },
        {
          name: 'Burn C — Total Body',
          exercises: [
            { exerciseId: 'deadlift', sets: 3, reps: '10', weight: null },
            { exerciseId: 'leg_press', sets: 3, reps: '15', weight: null },
            { exerciseId: 'barbell_row', sets: 3, reps: '12', weight: null },
            { exerciseId: 'lateral_raise', sets: 3, reps: '15', weight: null },
            { exerciseId: 'cable_crunch', sets: 3, reps: '20', weight: null }
          ]
        }
      ]
    },
    {
      id: 'p_3_4', name: 'Lean & Strong', goal: 'GET LEAN', type: 'Full Body',
      tags: ['Intermediate', 'Recomposition', 'Balanced'],
      description: 'Build strength while staying lean. Moderate weight, controlled tempo, compound-heavy with strategic isolation. Ideal for body recomposition.',
      days: [
        { name: 'Strength & Sculpt A', exercises: [
          { exerciseId: 'squat', sets: 4, reps: '6-8', weight: null },
          { exerciseId: 'incline_db', sets: 4, reps: '8-10', weight: null },
          { exerciseId: 'barbell_row', sets: 4, reps: '8-10', weight: null },
          { exerciseId: 'lateral_raise', sets: 3, reps: '12-15', weight: null },
          { exerciseId: 'plank', sets: 3, reps: '45s', weight: null }
        ]},
        { name: 'Strength & Sculpt B', exercises: [
          { exerciseId: 'deadlift', sets: 4, reps: '5-6', weight: null },
          { exerciseId: 'flat_db_press', sets: 3, reps: '10-12', weight: null },
          { exerciseId: 'lat_pulldown', sets: 3, reps: '10-12', weight: null },
          { exerciseId: 'arnold_press', sets: 3, reps: '10-12', weight: null },
          { exerciseId: 'cable_crunch', sets: 3, reps: '15', weight: null }
        ]},
        { name: 'Strength & Sculpt C', exercises: [
          { exerciseId: 'bulgarian_split_squat', sets: 4, reps: '10', weight: null },
          { exerciseId: 'cable_row', sets: 3, reps: '10-12', weight: null },
          { exerciseId: 'incline_bench', sets: 3, reps: '8-10', weight: null },
          { exerciseId: 'face_pull', sets: 3, reps: '15', weight: null },
          { exerciseId: 'hanging_leg_raise', sets: 3, reps: '12', weight: null }
        ]}
      ]
    },
    {
      id: 'p_3_5', name: 'Muscle Builder 3', goal: 'BUILD MUSCLE', type: 'Full Body',
      tags: ['Intermediate', 'Hypertrophy', 'Size'],
      description: 'Full-body hypertrophy 3 days per week. Higher volume with compound lifts driving growth and isolation work for detail.',
      days: [
        { name: 'Hypertrophy A', exercises: [
          { exerciseId: 'bench_press', sets: 4, reps: '8-10', weight: null },
          { exerciseId: 'squat', sets: 4, reps: '8-10', weight: null },
          { exerciseId: 'barbell_row', sets: 4, reps: '8-10', weight: null },
          { exerciseId: 'db_shoulder_press', sets: 3, reps: '10-12', weight: null },
          { exerciseId: 'barbell_curl', sets: 3, reps: '10-12', weight: null }
        ]},
        { name: 'Hypertrophy B', exercises: [
          { exerciseId: 'incline_db', sets: 4, reps: '10-12', weight: null },
          { exerciseId: 'rdl', sets: 4, reps: '8-10', weight: null },
          { exerciseId: 'lat_pulldown', sets: 4, reps: '10-12', weight: null },
          { exerciseId: 'lateral_raise', sets: 4, reps: '12-15', weight: null },
          { exerciseId: 'skull_crusher', sets: 3, reps: '10-12', weight: null }
        ]},
        { name: 'Hypertrophy C', exercises: [
          { exerciseId: 'leg_press', sets: 4, reps: '10-12', weight: null },
          { exerciseId: 'flat_db_press', sets: 4, reps: '10-12', weight: null },
          { exerciseId: 'cable_row', sets: 3, reps: '10-12', weight: null },
          { exerciseId: 'hip_thrust', sets: 3, reps: '10-12', weight: null },
          { exerciseId: 'hammer_curl', sets: 3, reps: '12', weight: null }
        ]}
      ]
    },
    {
      id: 'p_3_6', name: 'Bulk Up Basics', goal: 'BULK UP', type: 'Full Body',
      tags: ['Beginner', 'Mass Gain', 'Calorie Surplus'],
      description: 'Designed for lifters in a calorie surplus looking to pack on size. Heavy compounds with high volume accessories to maximize growth during a bulk.',
      days: [
        { name: 'Mass A — Squat + Press', exercises: [
          { exerciseId: 'squat', sets: 5, reps: '5-6', weight: null },
          { exerciseId: 'bench_press', sets: 4, reps: '6-8', weight: null },
          { exerciseId: 'barbell_row', sets: 4, reps: '6-8', weight: null },
          { exerciseId: 'tricep_dips', sets: 3, reps: '8-10', weight: null },
          { exerciseId: 'standing_calf_raise', sets: 4, reps: '12', weight: null }
        ]},
        { name: 'Mass B — Deadlift + Press', exercises: [
          { exerciseId: 'deadlift', sets: 5, reps: '5', weight: null },
          { exerciseId: 'ohp', sets: 4, reps: '6-8', weight: null },
          { exerciseId: 'chinups', sets: 4, reps: '6-8', weight: null },
          { exerciseId: 'barbell_curl', sets: 3, reps: '8-10', weight: null },
          { exerciseId: 'plank', sets: 3, reps: '60s', weight: null }
        ]},
        { name: 'Mass C — Volume', exercises: [
          { exerciseId: 'front_squat', sets: 4, reps: '8-10', weight: null },
          { exerciseId: 'incline_bench', sets: 4, reps: '8-10', weight: null },
          { exerciseId: 'tbar_row', sets: 4, reps: '8-10', weight: null },
          { exerciseId: 'lateral_raise', sets: 3, reps: '12-15', weight: null },
          { exerciseId: 'leg_curl', sets: 3, reps: '10-12', weight: null }
        ]}
      ]
    },
    {
      id: 'p_3_7', name: 'Balanced Athlete', goal: 'OVERALL FITNESS', type: 'Full Body',
      tags: ['Beginner', 'Functional', 'All-Around'],
      description: 'A well-rounded program for general fitness. Equal focus on strength, endurance, and mobility. Great for athletes or anyone wanting balanced development.',
      days: [
        { name: 'Push + Lower', exercises: [
          { exerciseId: 'goblet_squat', sets: 3, reps: '12', weight: null },
          { exerciseId: 'flat_db_press', sets: 3, reps: '10', weight: null },
          { exerciseId: 'ohp', sets: 3, reps: '10', weight: null },
          { exerciseId: 'cable_fly', sets: 3, reps: '12', weight: null },
          { exerciseId: 'russian_twist', sets: 3, reps: '20', weight: null }
        ]},
        { name: 'Pull + Lower', exercises: [
          { exerciseId: 'rdl', sets: 3, reps: '10', weight: null },
          { exerciseId: 'lat_pulldown', sets: 3, reps: '10', weight: null },
          { exerciseId: 'single_arm_db_row', sets: 3, reps: '10', weight: null },
          { exerciseId: 'hammer_curl', sets: 3, reps: '12', weight: null },
          { exerciseId: 'ab_rollout', sets: 3, reps: '10', weight: null }
        ]},
        { name: 'Compound Mix', exercises: [
          { exerciseId: 'squat', sets: 3, reps: '8', weight: null },
          { exerciseId: 'bench_press', sets: 3, reps: '8', weight: null },
          { exerciseId: 'barbell_row', sets: 3, reps: '10', weight: null },
          { exerciseId: 'hip_thrust', sets: 3, reps: '12', weight: null },
          { exerciseId: 'plank', sets: 3, reps: '60s', weight: null }
        ]}
      ]
    },
    {
      id: 'p_3_8', name: 'Fat Burner Circuits', goal: 'LOSE WEIGHT', type: 'Full Body',
      tags: ['Intermediate', 'Circuit', 'Metabolic'],
      description: 'Higher intensity, minimal rest, compound-dominant circuits designed to torch calories. Shorter sessions, bigger burn. Pairs perfectly with a calorie deficit.',
      days: [
        { name: 'Metabolic Upper', exercises: [
          { exerciseId: 'bench_press', sets: 3, reps: '12', weight: null },
          { exerciseId: 'barbell_row', sets: 3, reps: '12', weight: null },
          { exerciseId: 'db_shoulder_press', sets: 3, reps: '12', weight: null },
          { exerciseId: 'tricep_pushdown', sets: 3, reps: '15', weight: null },
          { exerciseId: 'cable_crunch', sets: 3, reps: '20', weight: null }
        ]},
        { name: 'Metabolic Lower', exercises: [
          { exerciseId: 'squat', sets: 4, reps: '10', weight: null },
          { exerciseId: 'rdl', sets: 3, reps: '12', weight: null },
          { exerciseId: 'leg_press', sets: 3, reps: '15', weight: null },
          { exerciseId: 'leg_curl', sets: 3, reps: '15', weight: null },
          { exerciseId: 'standing_calf_raise', sets: 3, reps: '20', weight: null }
        ]},
        { name: 'Metabolic Total Body', exercises: [
          { exerciseId: 'deadlift', sets: 3, reps: '8', weight: null },
          { exerciseId: 'incline_db', sets: 3, reps: '12', weight: null },
          { exerciseId: 'cable_row', sets: 3, reps: '12', weight: null },
          { exerciseId: 'goblet_squat', sets: 3, reps: '15', weight: null },
          { exerciseId: 'hanging_leg_raise', sets: 3, reps: '15', weight: null }
        ]}
      ]
    }
  ],

  4: [
    {
      id: 'p_4_1',
      name: 'Upper / Lower Hypertrophy',
      goal: 'BUILD MUSCLE',
      type: 'Upper/Lower',
      tags: ['Intermediate', 'Hypertrophy'],
      description: 'Each muscle trained 2x/week. Perfect balance of volume and recovery for building lean mass with progressive overload.',
      days: [
        {
          name: 'Upper A — Strength',
          exercises: [
            { exerciseId: 'bench_press', sets: 4, reps: '5-6', weight: null },
            { exerciseId: 'barbell_row', sets: 4, reps: '6-8', weight: null },
            { exerciseId: 'ohp', sets: 3, reps: '6-8', weight: null },
            { exerciseId: 'chinups', sets: 3, reps: '6-8', weight: null },
            { exerciseId: 'barbell_curl', sets: 3, reps: '10', weight: null }
          ]
        },
        {
          name: 'Lower A — Strength',
          exercises: [
            { exerciseId: 'squat', sets: 4, reps: '5-6', weight: null },
            { exerciseId: 'rdl', sets: 3, reps: '8-10', weight: null },
            { exerciseId: 'leg_press', sets: 3, reps: '10-12', weight: null },
            { exerciseId: 'standing_calf_raise', sets: 4, reps: '12-15', weight: null },
            { exerciseId: 'hanging_leg_raise', sets: 3, reps: '12', weight: null }
          ]
        },
        {
          name: 'Upper B — Volume',
          exercises: [
            { exerciseId: 'incline_db', sets: 4, reps: '8-10', weight: null },
            { exerciseId: 'lat_pulldown', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'lateral_raise', sets: 4, reps: '12-15', weight: null },
            { exerciseId: 'cable_fly', sets: 3, reps: '12-15', weight: null },
            { exerciseId: 'tricep_pushdown', sets: 3, reps: '12-15', weight: null }
          ]
        },
        {
          name: 'Lower B — Volume',
          exercises: [
            { exerciseId: 'leg_press', sets: 4, reps: '12-15', weight: null },
            { exerciseId: 'hip_thrust', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'leg_curl', sets: 3, reps: '12-15', weight: null },
            { exerciseId: 'leg_extension', sets: 3, reps: '12-15', weight: null },
            { exerciseId: 'seated_calf_raise', sets: 3, reps: '15-20', weight: null }
          ]
        }
      ]
    },
    {
      id: 'p_4_2',
      name: 'Upper / Lower Strength',
      goal: 'BUILD STRENGTH',
      type: 'Upper/Lower',
      tags: ['Intermediate', 'Powerlifting'],
      description: 'Heavy compound lifts with low reps and long rest. Designed to build raw strength on squat, bench, deadlift, and OHP.',
      days: [
        {
          name: 'Upper A — Heavy Bench',
          exercises: [
            { exerciseId: 'bench_press', sets: 5, reps: '3-5', weight: null },
            { exerciseId: 'barbell_row', sets: 4, reps: '5-6', weight: null },
            { exerciseId: 'close_grip_bench', sets: 3, reps: '6-8', weight: null },
            { exerciseId: 'face_pull', sets: 3, reps: '15', weight: null }
          ]
        },
        {
          name: 'Lower A — Heavy Squat',
          exercises: [
            { exerciseId: 'squat', sets: 5, reps: '3-5', weight: null },
            { exerciseId: 'rdl', sets: 3, reps: '6-8', weight: null },
            { exerciseId: 'leg_press', sets: 3, reps: '8-10', weight: null },
            { exerciseId: 'standing_calf_raise', sets: 3, reps: '12', weight: null },
            { exerciseId: 'ab_rollout', sets: 3, reps: '10', weight: null }
          ]
        },
        {
          name: 'Upper B — Heavy OHP',
          exercises: [
            { exerciseId: 'ohp', sets: 5, reps: '3-5', weight: null },
            { exerciseId: 'chinups', sets: 4, reps: '5-6', weight: null },
            { exerciseId: 'incline_bench', sets: 3, reps: '6-8', weight: null },
            { exerciseId: 'single_arm_db_row', sets: 3, reps: '8-10', weight: null }
          ]
        },
        {
          name: 'Lower B — Heavy Deadlift',
          exercises: [
            { exerciseId: 'deadlift', sets: 5, reps: '3-5', weight: null },
            { exerciseId: 'front_squat', sets: 3, reps: '5-6', weight: null },
            { exerciseId: 'good_morning', sets: 3, reps: '8-10', weight: null },
            { exerciseId: 'plank', sets: 3, reps: '60s', weight: null }
          ]
        }
      ]
    },
    {
      id: 'p_4_3',
      name: 'Lean & Tone',
      goal: 'GET LEAN',
      type: 'Upper/Lower',
      tags: ['Intermediate', 'Cutting', 'Definition'],
      description: 'Moderate weight with higher reps to maintain muscle while cutting. Supersets and controlled tempos keep heart rate elevated.',
      days: [
        {
          name: 'Upper A',
          exercises: [
            { exerciseId: 'incline_db', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'cable_row', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'arnold_press', sets: 3, reps: '12', weight: null },
            { exerciseId: 'cable_fly', sets: 3, reps: '15', weight: null },
            { exerciseId: 'hammer_curl', sets: 3, reps: '12', weight: null }
          ]
        },
        {
          name: 'Lower A',
          exercises: [
            { exerciseId: 'bulgarian_split_squat', sets: 4, reps: '10', weight: null },
            { exerciseId: 'rdl', sets: 4, reps: '10', weight: null },
            { exerciseId: 'leg_extension', sets: 3, reps: '15', weight: null },
            { exerciseId: 'seated_leg_curl', sets: 3, reps: '15', weight: null },
            { exerciseId: 'standing_calf_raise', sets: 4, reps: '15', weight: null }
          ]
        },
        {
          name: 'Upper B',
          exercises: [
            { exerciseId: 'flat_db_press', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'lat_pulldown', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'lateral_raise', sets: 4, reps: '15', weight: null },
            { exerciseId: 'tricep_pushdown', sets: 3, reps: '15', weight: null },
            { exerciseId: 'concentration_curl', sets: 3, reps: '12', weight: null }
          ]
        },
        {
          name: 'Lower B',
          exercises: [
            { exerciseId: 'hack_squat', sets: 4, reps: '12', weight: null },
            { exerciseId: 'hip_thrust', sets: 4, reps: '12', weight: null },
            { exerciseId: 'leg_curl', sets: 3, reps: '15', weight: null },
            { exerciseId: 'calf_press', sets: 3, reps: '15', weight: null },
            { exerciseId: 'cable_crunch', sets: 3, reps: '20', weight: null }
          ]
        }
      ]
    },
    {
      id: 'p_4_4', name: 'Mass Builder 4', goal: 'BULK UP', type: 'Upper/Lower',
      tags: ['Intermediate', 'Mass Gain', 'Calorie Surplus'],
      description: 'High-volume Upper/Lower split optimized for a calorie surplus. Heavy compound lifts with higher set counts maximize growth when fuel is abundant.',
      days: [
        { name: 'Upper A — Heavy Compounds', exercises: [
          { exerciseId: 'bench_press', sets: 5, reps: '5-6', weight: null },
          { exerciseId: 'barbell_row', sets: 5, reps: '5-6', weight: null },
          { exerciseId: 'ohp', sets: 4, reps: '6-8', weight: null },
          { exerciseId: 'chinups', sets: 3, reps: '6-8', weight: null },
          { exerciseId: 'barbell_curl', sets: 3, reps: '8-10', weight: null }
        ]},
        { name: 'Lower A — Quad Dominant', exercises: [
          { exerciseId: 'squat', sets: 5, reps: '5-6', weight: null },
          { exerciseId: 'leg_press', sets: 4, reps: '10-12', weight: null },
          { exerciseId: 'leg_extension', sets: 3, reps: '12-15', weight: null },
          { exerciseId: 'standing_calf_raise', sets: 4, reps: '12', weight: null },
          { exerciseId: 'hanging_leg_raise', sets: 3, reps: '12', weight: null }
        ]},
        { name: 'Upper B — Hypertrophy', exercises: [
          { exerciseId: 'incline_db', sets: 4, reps: '8-10', weight: null },
          { exerciseId: 'lat_pulldown', sets: 4, reps: '10-12', weight: null },
          { exerciseId: 'db_shoulder_press', sets: 4, reps: '8-10', weight: null },
          { exerciseId: 'cable_fly', sets: 3, reps: '12-15', weight: null },
          { exerciseId: 'skull_crusher', sets: 3, reps: '10-12', weight: null }
        ]},
        { name: 'Lower B — Posterior Chain', exercises: [
          { exerciseId: 'deadlift', sets: 4, reps: '4-6', weight: null },
          { exerciseId: 'rdl', sets: 4, reps: '8-10', weight: null },
          { exerciseId: 'hip_thrust', sets: 4, reps: '10-12', weight: null },
          { exerciseId: 'leg_curl', sets: 3, reps: '12-15', weight: null },
          { exerciseId: 'seated_calf_raise', sets: 3, reps: '15-20', weight: null }
        ]}
      ]
    },
    {
      id: 'p_4_5', name: 'Shred 4-Day', goal: 'LOSE WEIGHT', type: 'Upper/Lower',
      tags: ['Intermediate', 'Fat Loss', 'Calorie Deficit'],
      description: 'Designed for cutting phases. Moderate intensity preserves muscle while higher rep ranges and compounds maximize calorie burn per session.',
      days: [
        { name: 'Upper A — Push Emphasis', exercises: [
          { exerciseId: 'incline_bench', sets: 4, reps: '10-12', weight: null },
          { exerciseId: 'db_shoulder_press', sets: 3, reps: '12', weight: null },
          { exerciseId: 'cable_fly', sets: 3, reps: '15', weight: null },
          { exerciseId: 'lateral_raise', sets: 3, reps: '15', weight: null },
          { exerciseId: 'tricep_pushdown', sets: 3, reps: '15', weight: null }
        ]},
        { name: 'Lower A — Quads & Glutes', exercises: [
          { exerciseId: 'goblet_squat', sets: 4, reps: '15', weight: null },
          { exerciseId: 'leg_press', sets: 3, reps: '15', weight: null },
          { exerciseId: 'hip_thrust', sets: 3, reps: '12', weight: null },
          { exerciseId: 'leg_extension', sets: 3, reps: '15', weight: null },
          { exerciseId: 'plank', sets: 3, reps: '60s', weight: null }
        ]},
        { name: 'Upper B — Pull Emphasis', exercises: [
          { exerciseId: 'lat_pulldown', sets: 4, reps: '10-12', weight: null },
          { exerciseId: 'cable_row', sets: 3, reps: '12', weight: null },
          { exerciseId: 'face_pull', sets: 3, reps: '15', weight: null },
          { exerciseId: 'hammer_curl', sets: 3, reps: '12', weight: null },
          { exerciseId: 'pushups', sets: 3, reps: 'max', weight: null }
        ]},
        { name: 'Lower B — Posterior & Core', exercises: [
          { exerciseId: 'rdl', sets: 4, reps: '10', weight: null },
          { exerciseId: 'bulgarian_split_squat', sets: 3, reps: '12', weight: null },
          { exerciseId: 'leg_curl', sets: 3, reps: '15', weight: null },
          { exerciseId: 'standing_calf_raise', sets: 3, reps: '20', weight: null },
          { exerciseId: 'cable_crunch', sets: 3, reps: '20', weight: null }
        ]}
      ]
    },
    {
      id: 'p_4_6', name: 'Functional Fitness', goal: 'OVERALL FITNESS', type: 'Upper/Lower',
      tags: ['Beginner', 'Balanced', 'Athletic'],
      description: 'Balanced strength and conditioning. Hits every major movement pattern twice per week with moderate volume. Perfect for general health and athletic performance.',
      days: [
        { name: 'Upper A — Push + Pull', exercises: [
          { exerciseId: 'flat_db_press', sets: 3, reps: '10', weight: null },
          { exerciseId: 'barbell_row', sets: 3, reps: '10', weight: null },
          { exerciseId: 'arnold_press', sets: 3, reps: '10', weight: null },
          { exerciseId: 'face_pull', sets: 3, reps: '15', weight: null },
          { exerciseId: 'barbell_curl', sets: 3, reps: '12', weight: null }
        ]},
        { name: 'Lower A — Squat Pattern', exercises: [
          { exerciseId: 'squat', sets: 3, reps: '8', weight: null },
          { exerciseId: 'rdl', sets: 3, reps: '10', weight: null },
          { exerciseId: 'leg_extension', sets: 3, reps: '12', weight: null },
          { exerciseId: 'glute_bridge', sets: 3, reps: '15', weight: null },
          { exerciseId: 'ab_rollout', sets: 3, reps: '10', weight: null }
        ]},
        { name: 'Upper B — Pull + Push', exercises: [
          { exerciseId: 'lat_pulldown', sets: 3, reps: '10', weight: null },
          { exerciseId: 'incline_db', sets: 3, reps: '10', weight: null },
          { exerciseId: 'db_shoulder_press', sets: 3, reps: '10', weight: null },
          { exerciseId: 'single_arm_db_row', sets: 3, reps: '10', weight: null },
          { exerciseId: 'tricep_pushdown', sets: 3, reps: '12', weight: null }
        ]},
        { name: 'Lower B — Hinge Pattern', exercises: [
          { exerciseId: 'deadlift', sets: 3, reps: '6', weight: null },
          { exerciseId: 'leg_press', sets: 3, reps: '12', weight: null },
          { exerciseId: 'leg_curl', sets: 3, reps: '12', weight: null },
          { exerciseId: 'standing_calf_raise', sets: 3, reps: '15', weight: null },
          { exerciseId: 'plank', sets: 3, reps: '60s', weight: null }
        ]}
      ]
    },
    {
      id: 'p_4_7', name: 'Starter Pack', goal: 'GET IN SHAPE', type: 'Upper/Lower',
      tags: ['Beginner', 'Habit Building', 'Simple'],
      description: 'Your first real training program. Simple movements, clear progression, manageable volume. Build the habit of training 4 times per week.',
      days: [
        { name: 'Upper A', exercises: [
          { exerciseId: 'pushups', sets: 3, reps: 'max', weight: null },
          { exerciseId: 'lat_pulldown', sets: 3, reps: '12', weight: null },
          { exerciseId: 'db_shoulder_press', sets: 3, reps: '10', weight: null },
          { exerciseId: 'cable_row', sets: 3, reps: '12', weight: null },
          { exerciseId: 'plank', sets: 3, reps: '45s', weight: null }
        ]},
        { name: 'Lower A', exercises: [
          { exerciseId: 'goblet_squat', sets: 3, reps: '12', weight: null },
          { exerciseId: 'leg_press', sets: 3, reps: '12', weight: null },
          { exerciseId: 'leg_curl', sets: 3, reps: '12', weight: null },
          { exerciseId: 'glute_bridge', sets: 3, reps: '15', weight: null },
          { exerciseId: 'standing_calf_raise', sets: 3, reps: '15', weight: null }
        ]},
        { name: 'Upper B', exercises: [
          { exerciseId: 'flat_db_press', sets: 3, reps: '10', weight: null },
          { exerciseId: 'barbell_row', sets: 3, reps: '10', weight: null },
          { exerciseId: 'lateral_raise', sets: 3, reps: '12', weight: null },
          { exerciseId: 'hammer_curl', sets: 3, reps: '12', weight: null },
          { exerciseId: 'tricep_pushdown', sets: 3, reps: '12', weight: null }
        ]},
        { name: 'Lower B', exercises: [
          { exerciseId: 'leg_press', sets: 3, reps: '12', weight: null },
          { exerciseId: 'rdl', sets: 3, reps: '10', weight: null },
          { exerciseId: 'leg_extension', sets: 3, reps: '12', weight: null },
          { exerciseId: 'hip_thrust', sets: 3, reps: '12', weight: null },
          { exerciseId: 'cable_crunch', sets: 3, reps: '15', weight: null }
        ]}
      ]
    },
    {
      id: 'p_4_8', name: 'Lean Bulk', goal: 'BULK UP', type: 'Upper/Lower',
      tags: ['Intermediate', 'Lean Gain', 'Controlled Surplus'],
      description: 'Clean bulking with precision. Progressive overload on compounds with controlled volume to gain muscle without excess fat. Moderate 300-500 calorie surplus.',
      days: [
        { name: 'Upper A — Strength Focus', exercises: [
          { exerciseId: 'bench_press', sets: 4, reps: '5-6', weight: null },
          { exerciseId: 'pullups', sets: 4, reps: '6-8', weight: null },
          { exerciseId: 'ohp', sets: 3, reps: '8-10', weight: null },
          { exerciseId: 'face_pull', sets: 3, reps: '15', weight: null },
          { exerciseId: 'hammer_curl', sets: 3, reps: '10-12', weight: null }
        ]},
        { name: 'Lower A — Strength Focus', exercises: [
          { exerciseId: 'squat', sets: 4, reps: '5-6', weight: null },
          { exerciseId: 'good_morning', sets: 3, reps: '8-10', weight: null },
          { exerciseId: 'leg_press', sets: 3, reps: '10-12', weight: null },
          { exerciseId: 'standing_calf_raise', sets: 4, reps: '10-12', weight: null },
          { exerciseId: 'hanging_leg_raise', sets: 3, reps: '12', weight: null }
        ]},
        { name: 'Upper B — Volume Focus', exercises: [
          { exerciseId: 'incline_bench', sets: 4, reps: '8-10', weight: null },
          { exerciseId: 'tbar_row', sets: 4, reps: '8-10', weight: null },
          { exerciseId: 'arnold_press', sets: 3, reps: '10-12', weight: null },
          { exerciseId: 'cable_fly', sets: 3, reps: '12', weight: null },
          { exerciseId: 'overhead_tricep_ext', sets: 3, reps: '12', weight: null }
        ]},
        { name: 'Lower B — Volume Focus', exercises: [
          { exerciseId: 'front_squat', sets: 4, reps: '8-10', weight: null },
          { exerciseId: 'rdl', sets: 4, reps: '8-10', weight: null },
          { exerciseId: 'hip_thrust', sets: 3, reps: '10-12', weight: null },
          { exerciseId: 'leg_curl', sets: 3, reps: '12-15', weight: null },
          { exerciseId: 'seated_calf_raise', sets: 3, reps: '15', weight: null }
        ]}
      ]
    }
  ],

  5: [
    {
      id: 'p_5_1',
      name: 'Bro Split Classic',
      goal: 'BUILD MUSCLE',
      type: 'Bro Split',
      tags: ['Intermediate', 'Bodybuilding'],
      description: 'One muscle group per day with maximum volume per session. The classic bodybuilding approach for serious hypertrophy.',
      days: [
        {
          name: 'Chest',
          exercises: [
            { exerciseId: 'bench_press', sets: 4, reps: '8-10', weight: null },
            { exerciseId: 'incline_db', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'cable_fly', sets: 3, reps: '12-15', weight: null },
            { exerciseId: 'machine_fly', sets: 3, reps: '15', weight: null },
            { exerciseId: 'pushups', sets: 3, reps: 'max', weight: null }
          ]
        },
        {
          name: 'Back',
          exercises: [
            { exerciseId: 'deadlift', sets: 4, reps: '5-6', weight: null },
            { exerciseId: 'barbell_row', sets: 4, reps: '8-10', weight: null },
            { exerciseId: 'lat_pulldown', sets: 3, reps: '10-12', weight: null },
            { exerciseId: 'cable_row', sets: 3, reps: '10-12', weight: null },
            { exerciseId: 'single_arm_db_row', sets: 3, reps: '10-12', weight: null }
          ]
        },
        {
          name: 'Shoulders',
          exercises: [
            { exerciseId: 'ohp', sets: 4, reps: '8-10', weight: null },
            { exerciseId: 'lateral_raise', sets: 4, reps: '12-15', weight: null },
            { exerciseId: 'face_pull', sets: 3, reps: '15', weight: null },
            { exerciseId: 'rear_delt_fly', sets: 3, reps: '15', weight: null },
            { exerciseId: 'front_raise', sets: 3, reps: '12', weight: null }
          ]
        },
        {
          name: 'Legs',
          exercises: [
            { exerciseId: 'squat', sets: 4, reps: '8-10', weight: null },
            { exerciseId: 'leg_press', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'rdl', sets: 3, reps: '10-12', weight: null },
            { exerciseId: 'leg_extension', sets: 3, reps: '12-15', weight: null },
            { exerciseId: 'standing_calf_raise', sets: 4, reps: '15', weight: null }
          ]
        },
        {
          name: 'Arms',
          exercises: [
            { exerciseId: 'barbell_curl', sets: 4, reps: '10', weight: null },
            { exerciseId: 'tricep_pushdown', sets: 4, reps: '12', weight: null },
            { exerciseId: 'hammer_curl', sets: 3, reps: '12', weight: null },
            { exerciseId: 'skull_crusher', sets: 3, reps: '10', weight: null },
            { exerciseId: 'concentration_curl', sets: 3, reps: '12', weight: null }
          ]
        }
      ]
    },
    {
      id: 'p_5_2',
      name: 'PPL Foundation',
      goal: 'OVERALL FITNESS',
      type: 'PPL',
      tags: ['Intermediate', 'Balanced'],
      description: 'Push, Pull, Legs with two accessory days. A well-rounded program that builds strength and muscle across all movement patterns.',
      days: [
        {
          name: 'Push',
          exercises: [
            { exerciseId: 'bench_press', sets: 4, reps: '6-8', weight: null },
            { exerciseId: 'ohp', sets: 3, reps: '8-10', weight: null },
            { exerciseId: 'incline_db', sets: 3, reps: '10-12', weight: null },
            { exerciseId: 'lateral_raise', sets: 3, reps: '12-15', weight: null },
            { exerciseId: 'tricep_pushdown', sets: 3, reps: '12-15', weight: null }
          ]
        },
        {
          name: 'Pull',
          exercises: [
            { exerciseId: 'barbell_row', sets: 4, reps: '6-8', weight: null },
            { exerciseId: 'pullups', sets: 3, reps: 'max', weight: null },
            { exerciseId: 'cable_row', sets: 3, reps: '10-12', weight: null },
            { exerciseId: 'face_pull', sets: 3, reps: '15', weight: null },
            { exerciseId: 'barbell_curl', sets: 3, reps: '10-12', weight: null }
          ]
        },
        {
          name: 'Legs',
          exercises: [
            { exerciseId: 'squat', sets: 4, reps: '6-8', weight: null },
            { exerciseId: 'rdl', sets: 3, reps: '8-10', weight: null },
            { exerciseId: 'leg_press', sets: 3, reps: '10-12', weight: null },
            { exerciseId: 'leg_curl', sets: 3, reps: '12-15', weight: null },
            { exerciseId: 'standing_calf_raise', sets: 4, reps: '15', weight: null }
          ]
        },
        {
          name: 'Upper Accessory',
          exercises: [
            { exerciseId: 'arnold_press', sets: 3, reps: '10-12', weight: null },
            { exerciseId: 'tbar_row', sets: 3, reps: '10-12', weight: null },
            { exerciseId: 'cable_fly', sets: 3, reps: '12-15', weight: null },
            { exerciseId: 'hammer_curl', sets: 3, reps: '12', weight: null },
            { exerciseId: 'overhead_tricep_ext', sets: 3, reps: '12', weight: null }
          ]
        },
        {
          name: 'Lower Accessory & Core',
          exercises: [
            { exerciseId: 'bulgarian_split_squat', sets: 3, reps: '10', weight: null },
            { exerciseId: 'hip_thrust', sets: 3, reps: '12', weight: null },
            { exerciseId: 'seated_leg_curl', sets: 3, reps: '12-15', weight: null },
            { exerciseId: 'seated_calf_raise', sets: 3, reps: '15', weight: null },
            { exerciseId: 'hanging_leg_raise', sets: 3, reps: '12', weight: null }
          ]
        }
      ]
    },
    {
      id: 'p_5_3',
      name: 'Shred Protocol',
      goal: 'GET LEAN',
      type: 'Bro Split',
      tags: ['Intermediate', 'Cutting', 'Definition'],
      description: 'High volume, moderate intensity. Designed to maximize caloric expenditure while sculpting each muscle group with isolation work.',
      days: [
        {
          name: 'Chest & Core',
          exercises: [
            { exerciseId: 'incline_bench', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'flat_db_press', sets: 3, reps: '12', weight: null },
            { exerciseId: 'cable_fly', sets: 3, reps: '15', weight: null },
            { exerciseId: 'pushups', sets: 3, reps: 'max', weight: null },
            { exerciseId: 'cable_crunch', sets: 3, reps: '20', weight: null }
          ]
        },
        {
          name: 'Back & Rear Delts',
          exercises: [
            { exerciseId: 'lat_pulldown', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'cable_row', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'single_arm_db_row', sets: 3, reps: '12', weight: null },
            { exerciseId: 'rear_delt_fly', sets: 3, reps: '15', weight: null },
            { exerciseId: 'face_pull', sets: 3, reps: '15', weight: null }
          ]
        },
        {
          name: 'Shoulders & Traps',
          exercises: [
            { exerciseId: 'db_shoulder_press', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'lateral_raise', sets: 4, reps: '15', weight: null },
            { exerciseId: 'front_raise', sets: 3, reps: '12', weight: null },
            { exerciseId: 'arnold_press', sets: 3, reps: '12', weight: null }
          ]
        },
        {
          name: 'Legs',
          exercises: [
            { exerciseId: 'hack_squat', sets: 4, reps: '12', weight: null },
            { exerciseId: 'rdl', sets: 3, reps: '12', weight: null },
            { exerciseId: 'leg_extension', sets: 3, reps: '15', weight: null },
            { exerciseId: 'seated_leg_curl', sets: 3, reps: '15', weight: null },
            { exerciseId: 'standing_calf_raise', sets: 4, reps: '20', weight: null }
          ]
        },
        {
          name: 'Arms',
          exercises: [
            { exerciseId: 'preacher_curl', sets: 3, reps: '12', weight: null },
            { exerciseId: 'skull_crusher', sets: 3, reps: '12', weight: null },
            { exerciseId: 'incline_db_curl', sets: 3, reps: '12', weight: null },
            { exerciseId: 'overhead_tricep_ext', sets: 3, reps: '12', weight: null },
            { exerciseId: 'wrist_curl', sets: 3, reps: '15', weight: null }
          ]
        }
      ]
    }
  ],

  6: [
    {
      id: 'p_6_1',
      name: 'PPL x2 Advanced',
      goal: 'BUILD MUSCLE',
      type: 'PPL x2',
      tags: ['Advanced', 'Volume', 'Hypertrophy'],
      description: 'The gold standard for advanced lifters. Push/Pull/Legs repeated twice per week with strength and hypertrophy variation.',
      days: [
        {
          name: 'Push A — Strength',
          exercises: [
            { exerciseId: 'bench_press', sets: 4, reps: '5-6', weight: null },
            { exerciseId: 'ohp', sets: 4, reps: '6-8', weight: null },
            { exerciseId: 'incline_db', sets: 3, reps: '8-10', weight: null },
            { exerciseId: 'lateral_raise', sets: 3, reps: '12-15', weight: null },
            { exerciseId: 'tricep_dips', sets: 3, reps: '8-10', weight: null }
          ]
        },
        {
          name: 'Pull A — Strength',
          exercises: [
            { exerciseId: 'deadlift', sets: 4, reps: '4-6', weight: null },
            { exerciseId: 'barbell_row', sets: 4, reps: '6-8', weight: null },
            { exerciseId: 'pullups', sets: 3, reps: 'max', weight: null },
            { exerciseId: 'face_pull', sets: 3, reps: '15', weight: null },
            { exerciseId: 'barbell_curl', sets: 3, reps: '8-10', weight: null }
          ]
        },
        {
          name: 'Legs A — Strength',
          exercises: [
            { exerciseId: 'squat', sets: 4, reps: '5-6', weight: null },
            { exerciseId: 'rdl', sets: 4, reps: '6-8', weight: null },
            { exerciseId: 'leg_press', sets: 3, reps: '8-10', weight: null },
            { exerciseId: 'standing_calf_raise', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'hanging_leg_raise', sets: 3, reps: '12', weight: null }
          ]
        },
        {
          name: 'Push B — Hypertrophy',
          exercises: [
            { exerciseId: 'incline_bench', sets: 4, reps: '8-10', weight: null },
            { exerciseId: 'flat_db_press', sets: 3, reps: '10-12', weight: null },
            { exerciseId: 'cable_fly', sets: 3, reps: '12-15', weight: null },
            { exerciseId: 'arnold_press', sets: 3, reps: '10-12', weight: null },
            { exerciseId: 'overhead_tricep_ext', sets: 3, reps: '12-15', weight: null }
          ]
        },
        {
          name: 'Pull B — Hypertrophy',
          exercises: [
            { exerciseId: 'lat_pulldown', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'cable_row', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'tbar_row', sets: 3, reps: '10-12', weight: null },
            { exerciseId: 'rear_delt_fly', sets: 3, reps: '15', weight: null },
            { exerciseId: 'hammer_curl', sets: 3, reps: '12', weight: null }
          ]
        },
        {
          name: 'Legs B — Hypertrophy',
          exercises: [
            { exerciseId: 'hack_squat', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'hip_thrust', sets: 3, reps: '10-12', weight: null },
            { exerciseId: 'leg_extension', sets: 3, reps: '15', weight: null },
            { exerciseId: 'leg_curl', sets: 3, reps: '15', weight: null },
            { exerciseId: 'seated_calf_raise', sets: 3, reps: '15-20', weight: null }
          ]
        }
      ]
    },
    {
      id: 'p_6_2',
      name: 'PPL x2 Lean Machine',
      goal: 'GET LEAN',
      type: 'PPL x2',
      tags: ['Advanced', 'Cutting', 'Fat Loss'],
      description: 'High frequency training with moderate intensity for maximum fat loss. Keeps metabolism elevated with 6 training days per week.',
      days: [
        {
          name: 'Push A',
          exercises: [
            { exerciseId: 'incline_db', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'db_shoulder_press', sets: 3, reps: '10-12', weight: null },
            { exerciseId: 'cable_fly', sets: 3, reps: '15', weight: null },
            { exerciseId: 'lateral_raise', sets: 3, reps: '15', weight: null },
            { exerciseId: 'tricep_pushdown', sets: 3, reps: '15', weight: null }
          ]
        },
        {
          name: 'Pull A',
          exercises: [
            { exerciseId: 'barbell_row', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'lat_pulldown', sets: 3, reps: '12', weight: null },
            { exerciseId: 'face_pull', sets: 3, reps: '15', weight: null },
            { exerciseId: 'incline_db_curl', sets: 3, reps: '12', weight: null },
            { exerciseId: 'reverse_curl', sets: 3, reps: '15', weight: null }
          ]
        },
        {
          name: 'Legs A',
          exercises: [
            { exerciseId: 'goblet_squat', sets: 4, reps: '15', weight: null },
            { exerciseId: 'rdl', sets: 3, reps: '12', weight: null },
            { exerciseId: 'leg_extension', sets: 3, reps: '15', weight: null },
            { exerciseId: 'leg_curl', sets: 3, reps: '15', weight: null },
            { exerciseId: 'russian_twist', sets: 3, reps: '20', weight: null }
          ]
        },
        {
          name: 'Push B',
          exercises: [
            { exerciseId: 'flat_db_press', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'arnold_press', sets: 3, reps: '12', weight: null },
            { exerciseId: 'machine_fly', sets: 3, reps: '15', weight: null },
            { exerciseId: 'front_raise', sets: 3, reps: '12', weight: null },
            { exerciseId: 'skull_crusher', sets: 3, reps: '12', weight: null }
          ]
        },
        {
          name: 'Pull B',
          exercises: [
            { exerciseId: 'chinups', sets: 3, reps: 'max', weight: null },
            { exerciseId: 'single_arm_db_row', sets: 3, reps: '12', weight: null },
            { exerciseId: 'cable_row', sets: 3, reps: '12', weight: null },
            { exerciseId: 'rear_delt_fly', sets: 3, reps: '15', weight: null },
            { exerciseId: 'hammer_curl', sets: 3, reps: '12', weight: null }
          ]
        },
        {
          name: 'Legs B',
          exercises: [
            { exerciseId: 'bulgarian_split_squat', sets: 4, reps: '10', weight: null },
            { exerciseId: 'cable_pull_through', sets: 3, reps: '15', weight: null },
            { exerciseId: 'seated_leg_curl', sets: 3, reps: '15', weight: null },
            { exerciseId: 'standing_calf_raise', sets: 3, reps: '20', weight: null },
            { exerciseId: 'plank', sets: 3, reps: '60s', weight: null }
          ]
        }
      ]
    },
    {
      id: 'p_6_3',
      name: 'PPL x2 Power Builder',
      goal: 'BUILD STRENGTH',
      type: 'PPL x2',
      tags: ['Advanced', 'Powerbuilding'],
      description: 'Combines heavy compound work with hypertrophy accessories. Build strength on the big lifts while adding size everywhere.',
      days: [
        {
          name: 'Push A — Heavy',
          exercises: [
            { exerciseId: 'bench_press', sets: 5, reps: '3-5', weight: null },
            { exerciseId: 'ohp', sets: 4, reps: '5-6', weight: null },
            { exerciseId: 'close_grip_bench', sets: 3, reps: '8-10', weight: null },
            { exerciseId: 'lateral_raise', sets: 3, reps: '12', weight: null }
          ]
        },
        {
          name: 'Pull A — Heavy',
          exercises: [
            { exerciseId: 'deadlift', sets: 5, reps: '3-5', weight: null },
            { exerciseId: 'barbell_row', sets: 4, reps: '5-6', weight: null },
            { exerciseId: 'chinups', sets: 3, reps: '6-8', weight: null },
            { exerciseId: 'barbell_curl', sets: 3, reps: '8-10', weight: null }
          ]
        },
        {
          name: 'Legs A — Heavy',
          exercises: [
            { exerciseId: 'squat', sets: 5, reps: '3-5', weight: null },
            { exerciseId: 'front_squat', sets: 3, reps: '5-6', weight: null },
            { exerciseId: 'good_morning', sets: 3, reps: '8-10', weight: null },
            { exerciseId: 'standing_calf_raise', sets: 4, reps: '10', weight: null }
          ]
        },
        {
          name: 'Push B — Volume',
          exercises: [
            { exerciseId: 'incline_db', sets: 4, reps: '8-10', weight: null },
            { exerciseId: 'db_shoulder_press', sets: 4, reps: '8-10', weight: null },
            { exerciseId: 'cable_fly', sets: 3, reps: '12-15', weight: null },
            { exerciseId: 'tricep_pushdown', sets: 3, reps: '12-15', weight: null },
            { exerciseId: 'face_pull', sets: 3, reps: '15', weight: null }
          ]
        },
        {
          name: 'Pull B — Volume',
          exercises: [
            { exerciseId: 'lat_pulldown', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'tbar_row', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'single_arm_db_row', sets: 3, reps: '10-12', weight: null },
            { exerciseId: 'rear_delt_fly', sets: 3, reps: '15', weight: null },
            { exerciseId: 'preacher_curl', sets: 3, reps: '12', weight: null }
          ]
        },
        {
          name: 'Legs B — Volume',
          exercises: [
            { exerciseId: 'leg_press', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'rdl', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'leg_extension', sets: 3, reps: '12-15', weight: null },
            { exerciseId: 'leg_curl', sets: 3, reps: '12-15', weight: null },
            { exerciseId: 'ab_rollout', sets: 3, reps: '10', weight: null }
          ]
        }
      ]
    }
  ],

  7: [
    {
      id: 'p_7_1',
      name: 'Everyday Athlete',
      goal: 'OVERALL FITNESS',
      type: 'Full Body',
      tags: ['Active', 'Cardio + Weights'],
      description: 'For the highly active individual. Alternates weight training with active recovery and core work for 7-day fitness.',
      days: [
        {
          name: 'Weights: Upper Push',
          exercises: [
            { exerciseId: 'bench_press', sets: 3, reps: '10', weight: null },
            { exerciseId: 'ohp', sets: 3, reps: '10', weight: null },
            { exerciseId: 'cable_fly', sets: 3, reps: '12', weight: null },
            { exerciseId: 'tricep_pushdown', sets: 3, reps: '12', weight: null }
          ]
        },
        {
          name: 'Active Recovery: Core',
          exercises: [
            { exerciseId: 'plank', sets: 3, reps: '60s', weight: null },
            { exerciseId: 'russian_twist', sets: 3, reps: '20', weight: null },
            { exerciseId: 'hanging_leg_raise', sets: 3, reps: '12', weight: null },
            { exerciseId: 'ab_rollout', sets: 3, reps: '10', weight: null }
          ]
        },
        {
          name: 'Weights: Lower',
          exercises: [
            { exerciseId: 'squat', sets: 3, reps: '10', weight: null },
            { exerciseId: 'rdl', sets: 3, reps: '10', weight: null },
            { exerciseId: 'leg_press', sets: 3, reps: '12', weight: null },
            { exerciseId: 'standing_calf_raise', sets: 3, reps: '15', weight: null }
          ]
        },
        {
          name: 'Active Recovery: Mobility',
          exercises: [
            { exerciseId: 'glute_bridge', sets: 3, reps: '15', weight: null },
            { exerciseId: 'cable_crunch', sets: 3, reps: '15', weight: null },
            { exerciseId: 'face_pull', sets: 3, reps: '15', weight: null }
          ]
        },
        {
          name: 'Weights: Upper Pull',
          exercises: [
            { exerciseId: 'barbell_row', sets: 3, reps: '10', weight: null },
            { exerciseId: 'lat_pulldown', sets: 3, reps: '10', weight: null },
            { exerciseId: 'single_arm_db_row', sets: 3, reps: '10', weight: null },
            { exerciseId: 'barbell_curl', sets: 3, reps: '12', weight: null }
          ]
        },
        {
          name: 'Weights: Full Body',
          exercises: [
            { exerciseId: 'deadlift', sets: 3, reps: '5', weight: null },
            { exerciseId: 'incline_db', sets: 3, reps: '10', weight: null },
            { exerciseId: 'db_shoulder_press', sets: 3, reps: '10', weight: null },
            { exerciseId: 'goblet_squat', sets: 3, reps: '12', weight: null }
          ]
        },
        {
          name: 'Active Recovery: Stretch',
          exercises: [
            { exerciseId: 'plank', sets: 3, reps: '60s', weight: null },
            { exerciseId: 'glute_bridge', sets: 3, reps: '15', weight: null },
            { exerciseId: 'cable_pull_through', sets: 3, reps: '15', weight: null }
          ]
        }
      ]
    },
    {
      id: 'p_7_2',
      name: 'Transformation Challenge',
      goal: 'LOSE WEIGHT',
      type: 'Bro Split',
      tags: ['Intermediate', 'Fat Loss', '7-Day'],
      description: 'An aggressive 7-day program for rapid transformation. High frequency keeps metabolism elevated. Rest when you need it.',
      days: [
        {
          name: 'Push',
          exercises: [
            { exerciseId: 'incline_bench', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'flat_db_press', sets: 3, reps: '12', weight: null },
            { exerciseId: 'db_shoulder_press', sets: 3, reps: '12', weight: null },
            { exerciseId: 'lateral_raise', sets: 3, reps: '15', weight: null },
            { exerciseId: 'tricep_pushdown', sets: 3, reps: '15', weight: null }
          ]
        },
        {
          name: 'Pull',
          exercises: [
            { exerciseId: 'lat_pulldown', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'cable_row', sets: 3, reps: '12', weight: null },
            { exerciseId: 'rear_delt_fly', sets: 3, reps: '15', weight: null },
            { exerciseId: 'hammer_curl', sets: 3, reps: '12', weight: null },
            { exerciseId: 'reverse_curl', sets: 3, reps: '15', weight: null }
          ]
        },
        {
          name: 'Legs',
          exercises: [
            { exerciseId: 'goblet_squat', sets: 4, reps: '15', weight: null },
            { exerciseId: 'leg_press', sets: 3, reps: '15', weight: null },
            { exerciseId: 'rdl', sets: 3, reps: '12', weight: null },
            { exerciseId: 'leg_extension', sets: 3, reps: '15', weight: null },
            { exerciseId: 'standing_calf_raise', sets: 3, reps: '20', weight: null }
          ]
        },
        {
          name: 'Core & Conditioning',
          exercises: [
            { exerciseId: 'hanging_leg_raise', sets: 4, reps: '12', weight: null },
            { exerciseId: 'cable_crunch', sets: 3, reps: '20', weight: null },
            { exerciseId: 'russian_twist', sets: 3, reps: '20', weight: null },
            { exerciseId: 'plank', sets: 3, reps: '60s', weight: null }
          ]
        },
        {
          name: 'Upper Compound',
          exercises: [
            { exerciseId: 'bench_press', sets: 3, reps: '10', weight: null },
            { exerciseId: 'barbell_row', sets: 3, reps: '10', weight: null },
            { exerciseId: 'ohp', sets: 3, reps: '10', weight: null },
            { exerciseId: 'pullups', sets: 3, reps: 'max', weight: null }
          ]
        },
        {
          name: 'Lower Compound',
          exercises: [
            { exerciseId: 'squat', sets: 3, reps: '10', weight: null },
            { exerciseId: 'sumo_deadlift', sets: 3, reps: '10', weight: null },
            { exerciseId: 'hip_thrust', sets: 3, reps: '12', weight: null },
            { exerciseId: 'seated_calf_raise', sets: 3, reps: '15', weight: null }
          ]
        },
        {
          name: 'Active Recovery & Abs',
          exercises: [
            { exerciseId: 'glute_bridge', sets: 3, reps: '15', weight: null },
            { exerciseId: 'ab_rollout', sets: 3, reps: '10', weight: null },
            { exerciseId: 'face_pull', sets: 3, reps: '15', weight: null },
            { exerciseId: 'wrist_curl', sets: 3, reps: '15', weight: null }
          ]
        }
      ]
    },
    {
      id: 'p_7_3',
      name: 'Complete Muscle Builder',
      goal: 'BUILD MUSCLE',
      type: 'Bro Split',
      tags: ['Advanced', 'Bodybuilding', 'Volume'],
      description: 'Maximum frequency and volume for the most dedicated lifters. Each muscle group gets its own dedicated day for extreme detail.',
      days: [
        {
          name: 'Chest',
          exercises: [
            { exerciseId: 'bench_press', sets: 4, reps: '8-10', weight: null },
            { exerciseId: 'incline_db', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'decline_bench', sets: 3, reps: '10', weight: null },
            { exerciseId: 'cable_fly', sets: 3, reps: '12-15', weight: null },
            { exerciseId: 'machine_fly', sets: 3, reps: '15', weight: null }
          ]
        },
        {
          name: 'Back',
          exercises: [
            { exerciseId: 'barbell_row', sets: 4, reps: '8-10', weight: null },
            { exerciseId: 'pullups', sets: 4, reps: 'max', weight: null },
            { exerciseId: 'tbar_row', sets: 3, reps: '10-12', weight: null },
            { exerciseId: 'lat_pulldown', sets: 3, reps: '10-12', weight: null },
            { exerciseId: 'cable_row', sets: 3, reps: '12', weight: null }
          ]
        },
        {
          name: 'Shoulders',
          exercises: [
            { exerciseId: 'ohp', sets: 4, reps: '8-10', weight: null },
            { exerciseId: 'arnold_press', sets: 3, reps: '10-12', weight: null },
            { exerciseId: 'lateral_raise', sets: 4, reps: '12-15', weight: null },
            { exerciseId: 'rear_delt_fly', sets: 3, reps: '15', weight: null },
            { exerciseId: 'face_pull', sets: 3, reps: '15', weight: null }
          ]
        },
        {
          name: 'Quads & Calves',
          exercises: [
            { exerciseId: 'squat', sets: 4, reps: '8-10', weight: null },
            { exerciseId: 'hack_squat', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'leg_extension', sets: 3, reps: '12-15', weight: null },
            { exerciseId: 'goblet_squat', sets: 3, reps: '12', weight: null },
            { exerciseId: 'standing_calf_raise', sets: 4, reps: '15', weight: null }
          ]
        },
        {
          name: 'Hamstrings & Glutes',
          exercises: [
            { exerciseId: 'rdl', sets: 4, reps: '8-10', weight: null },
            { exerciseId: 'hip_thrust', sets: 4, reps: '10-12', weight: null },
            { exerciseId: 'leg_curl', sets: 3, reps: '12-15', weight: null },
            { exerciseId: 'stiff_leg_deadlift', sets: 3, reps: '10-12', weight: null },
            { exerciseId: 'glute_bridge', sets: 3, reps: '15', weight: null }
          ]
        },
        {
          name: 'Arms',
          exercises: [
            { exerciseId: 'barbell_curl', sets: 4, reps: '10', weight: null },
            { exerciseId: 'close_grip_bench', sets: 4, reps: '8-10', weight: null },
            { exerciseId: 'hammer_curl', sets: 3, reps: '12', weight: null },
            { exerciseId: 'skull_crusher', sets: 3, reps: '10-12', weight: null },
            { exerciseId: 'concentration_curl', sets: 3, reps: '12', weight: null }
          ]
        },
        {
          name: 'Core & Forearms',
          exercises: [
            { exerciseId: 'hanging_leg_raise', sets: 4, reps: '12', weight: null },
            { exerciseId: 'cable_crunch', sets: 3, reps: '15', weight: null },
            { exerciseId: 'ab_rollout', sets: 3, reps: '10', weight: null },
            { exerciseId: 'wrist_curl', sets: 3, reps: '15', weight: null },
            { exerciseId: 'reverse_curl', sets: 3, reps: '12', weight: null }
          ]
        }
      ]
    },
    {
      id: 'p_7_4',
      name: 'Daily Grind',
      goal: 'GET IN SHAPE',
      type: 'Full Body',
      tags: ['Beginner', 'Habit Building'],
      description: 'Short daily workouts to build the gym habit. Light enough to recover from, frequent enough to see results fast.',
      days: [
        {
          name: 'Push Focus',
          exercises: [
            { exerciseId: 'pushups', sets: 3, reps: 'max', weight: null },
            { exerciseId: 'db_shoulder_press', sets: 3, reps: '10', weight: null },
            { exerciseId: 'lateral_raise', sets: 3, reps: '12', weight: null },
            { exerciseId: 'tricep_pushdown', sets: 3, reps: '12', weight: null }
          ]
        },
        {
          name: 'Pull Focus',
          exercises: [
            { exerciseId: 'lat_pulldown', sets: 3, reps: '10', weight: null },
            { exerciseId: 'cable_row', sets: 3, reps: '10', weight: null },
            { exerciseId: 'face_pull', sets: 3, reps: '15', weight: null },
            { exerciseId: 'hammer_curl', sets: 3, reps: '12', weight: null }
          ]
        },
        {
          name: 'Legs',
          exercises: [
            { exerciseId: 'goblet_squat', sets: 3, reps: '12', weight: null },
            { exerciseId: 'leg_press', sets: 3, reps: '12', weight: null },
            { exerciseId: 'leg_curl', sets: 3, reps: '12', weight: null },
            { exerciseId: 'standing_calf_raise', sets: 3, reps: '15', weight: null }
          ]
        },
        {
          name: 'Core',
          exercises: [
            { exerciseId: 'plank', sets: 3, reps: '45s', weight: null },
            { exerciseId: 'cable_crunch', sets: 3, reps: '15', weight: null },
            { exerciseId: 'russian_twist', sets: 3, reps: '15', weight: null },
            { exerciseId: 'hanging_leg_raise', sets: 3, reps: '10', weight: null }
          ]
        },
        {
          name: 'Upper Compound',
          exercises: [
            { exerciseId: 'flat_db_press', sets: 3, reps: '10', weight: null },
            { exerciseId: 'barbell_row', sets: 3, reps: '10', weight: null },
            { exerciseId: 'ohp', sets: 3, reps: '10', weight: null },
            { exerciseId: 'barbell_curl', sets: 3, reps: '12', weight: null }
          ]
        },
        {
          name: 'Lower Compound',
          exercises: [
            { exerciseId: 'squat', sets: 3, reps: '10', weight: null },
            { exerciseId: 'rdl', sets: 3, reps: '10', weight: null },
            { exerciseId: 'hip_thrust', sets: 3, reps: '12', weight: null },
            { exerciseId: 'seated_calf_raise', sets: 3, reps: '15', weight: null }
          ]
        },
        {
          name: 'Light Recovery',
          exercises: [
            { exerciseId: 'glute_bridge', sets: 3, reps: '15', weight: null },
            { exerciseId: 'plank', sets: 3, reps: '60s', weight: null },
            { exerciseId: 'ab_rollout', sets: 3, reps: '8', weight: null }
          ]
        }
      ]
    }
  ]
}

// ─────────────────────────────────────────────────────────────────────────────
// Helper
// ─────────────────────────────────────────────────────────────────────────────

export function getExercise(id) {
  return exercises.find(e => e.id === id)
}

export function getProgramMuscles(program) {
  const muscleMap = {}
  program.days.forEach(day => {
    day.exercises.forEach(ex => {
      const exercise = getExercise(ex.exerciseId)
      if (!exercise) return
      const sets = typeof ex.sets === 'number' ? ex.sets : 3
      muscleMap[exercise.muscle] = (muscleMap[exercise.muscle] || 0) + sets
      exercise.secondary?.forEach(sec => {
        muscleMap[sec] = (muscleMap[sec] || 0) + sets * 0.5
      })
    })
  })
  return Object.entries(muscleMap)
    .sort((a, b) => b[1] - a[1])
    .map(([name, score]) => ({ name, score }))
}

export function getProgramImages(program, limit = 3) {
  const seen = new Set()
  const images = []
  for (const day of program.days) {
    for (const ex of day.exercises) {
      const exercise = getExercise(ex.exerciseId)
      if (exercise?.imageId && !seen.has(exercise.imageId)) {
        seen.add(exercise.imageId)
        images.push({ imageId: exercise.imageId, name: exercise.name, muscle: exercise.muscle })
        if (images.length >= limit) return images
      }
    }
  }
  return images
}

// High-quality hero images for programs mapped to specific IDs
const PROGRAM_HERO_IMAGES = {
  p_3_1: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop', // Heavy Squat
  p_3_2: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop', // Gym Atmosphere
  p_3_3: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop', // Battle Ropes
  p_3_4: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=800&auto=format&fit=crop', // Lean Athlete
  p_3_5: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=800&auto=format&fit=crop', // Dumbbells
  p_3_6: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop', // Heavy Lifting
  p_3_7: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?q=80&w=800&auto=format&fit=crop', // Functional
  p_3_8: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?q=80&w=800&auto=format&fit=crop', // Kettlebells
  p_4_1: 'https://images.unsplash.com/photo-1581009146145-b5ef03a74e7f?q=80&w=800&auto=format&fit=crop', // Chest/Bodybuilder
  p_4_2: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop', // Heavy Bench
  p_4_3: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=800&auto=format&fit=crop', // Shoulders/Female
  p_4_4: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop', // Massive Squat
  p_4_5: 'https://images.unsplash.com/photo-1594737625785-a6badf333c5a?q=80&w=800&auto=format&fit=crop', // Pullups/Back
  p_4_6: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?q=80&w=800&auto=format&fit=crop', // Dumbbell OHP
  p_4_7: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop', // Beginner Friendly
  p_4_8: 'https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?q=80&w=800&auto=format&fit=crop', // Incline Press
  p_5_1: 'https://images.unsplash.com/photo-1581009146145-b5ef03a74e7f?q=80&w=800&auto=format&fit=crop', // Dumbbell Curls
  p_5_2: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop', // Deadlift Form
  p_5_3: 'https://images.unsplash.com/photo-1594737625785-a6badf333c5a?q=80&w=800&auto=format&fit=crop', // Cable Rows
  p_6_1: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=800&auto=format&fit=crop', // Heavy DB Press
  p_6_2: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=800&auto=format&fit=crop', // Vascular Arms
  p_6_3: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop', // Power Deadlift
  p_7_1: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?q=80&w=800&auto=format&fit=crop', // Functional Athlete
  p_7_2: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop', // Plyometrics
  p_7_3: 'https://images.unsplash.com/photo-1594737625785-a6badf333c5a?q=80&w=800&auto=format&fit=crop', // Barbell Rows
  p_7_4: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop', // Planks/Core
}

export function getProgramHeroUrl(programId) {
  return PROGRAM_HERO_IMAGES[programId] || `/programs/${programId}.jpg`
}
