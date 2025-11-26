// data.js

// ===== 1. Technologies catalogue (from Excel) =====

const TECHNOLOGIES = [
  { id: "T01", name: "Electric wheelchair", category: "Mobility", description: "Electric wheelchair – assistive technology in the area of mobility." },
  { id: "T02", name: "Mobility scooter", category: "Mobility", description: "Mobility scooter – assistive technology in the area of mobility." },
  { id: "T03", name: "Smart walker (active rollator)", category: "Mobility", description: "Smart walker (active rollator) – assistive technology in the area of mobility." },
  { id: "T04", name: "Lifting-support exoskeleton", category: "Mobility", description: "Lifting-support exoskeleton – assistive technology in the area of mobility." },
  { id: "T05", name: "All-terrain wheelchair", category: "Mobility", description: "All-terrain wheelchair – assistive technology in the area of mobility." },
  { id: "T06", name: "Self-balancing wheelchair", category: "Mobility", description: "Self-balancing wheelchair – assistive technology in the area of mobility." },
  { id: "T07", name: "Meet ARA haptic navigation belt", category: "Mobility", description: "Meet ARA haptic navigation belt – assistive technology in the area of mobility." },
  { id: "T08", name: "AngelSense GPS tracking watch", category: "Mobility", description: "AngelSense GPS tracking watch – assistive technology in the area of mobility." },

  { id: "T09", name: "Pneumatic manipulators and lifting devices", category: "Manual handling", description: "Pneumatic manipulators and lifting devices – assistive technology in the area of manual handling." },
  { id: "T10", name: "Robotic assistive arm", category: "Manual handling", description: "Robotic assistive arm – assistive technology in the area of manual handling." },
  { id: "T11", name: "Tremor-stabilizing utensils / stabilization grips", category: "Manual handling", description: "Tremor-stabilizing utensils / stabilization grips – assistive technology in the area of manual handling." },
  { id: "T12", name: "Anti-vibration ergonomic gloves", category: "Manual handling", description: "Anti-vibration ergonomic gloves – assistive technology in the area of manual handling." },
  { id: "T13", name: "Height-adjustable electric tables and chairs", category: "Manual handling", description: "Height-adjustable electric tables and chairs – assistive technology in the area of manual handling." },
  { id: "T14", name: "Smart rehabilitation glove", category: "Manual handling", description: "Smart rehabilitation glove – assistive technology in the area of manual handling." },

  { id: "T15", name: "Eye-tracking control", category: "Communication & input", description: "Eye-tracking control – assistive technology in the area of communication & input." },
  { id: "T16", name: "Head-tracking control", category: "Communication & input", description: "Head-tracking control – assistive technology in the area of communication & input." },
  { id: "T17", name: "Alternative joysticks and trackballs", category: "Communication & input", description: "Alternative joysticks and trackballs – assistive technology in the area of communication & input." },
  { id: "T18", name: "Alternative keyboards (one-handed, ABC-layout, touch-based)", category: "Communication & input", description: "Alternative keyboards (one-handed, ABC-layout, touch-based) – assistive technology in the area of communication & input." },
  { id: "T19", name: "Speech-to-text recognition", category: "Communication & input", description: "Speech-to-text recognition – assistive technology in the area of communication & input." },
  { id: "T20", name: "Text prediction software", category: "Communication & input", description: "Text prediction software – assistive technology in the area of communication & input." },
  { id: "T21", name: "GlassOuse head-controlled mouse", category: "Communication & input", description: "GlassOuse head-controlled mouse – assistive technology in the area of communication & input." },
  { id: "T22", name: "Sip-and-puff control devices", category: "Communication & input", description: "Sip-and-puff control devices – assistive technology in the area of communication & input." },
  { id: "T23", name: "IntelliKeys + SwitchXS adaptive input system", category: "Communication & input", description: "IntelliKeys + SwitchXS adaptive input system – assistive technology in the area of communication & input." },
  { id: "T24", name: "GoTalk Express voice output communicator", category: "Communication & input", description: "GoTalk Express voice output communicator – assistive technology in the area of communication & input." },
  { id: "T25", name: "Tobii Dynavox advanced AAC system", category: "Communication & input", description: "Tobii Dynavox advanced AAC system – assistive technology in the area of communication & input." },
  { id: "T26", name: "Proloquo2Go AAC application", category: "Communication & input", description: "Proloquo2Go AAC application – assistive technology in the area of communication & input." },
  { id: "T27", name: "Xbox Adaptive Controller", category: "Communication & input", description: "Xbox Adaptive Controller – assistive technology in the area of communication & input." },

  { id: "T28", name: "Screen magnifiers", category: "Vision", description: "Screen magnifiers – assistive technology in the area of vision." },
  { id: "T29", name: "Screen readers (NVDA, JAWS)", category: "Vision", description: "Screen readers (NVDA, JAWS) – assistive technology in the area of vision." },
  { id: "T30", name: "Electronic low-vision glasses (eSight, IrisVision)", category: "Vision", description: "Electronic low-vision glasses (eSight, IrisVision) – assistive technology in the area of vision." },
  { id: "T31", name: "AI-powered assistive glasses (OrCam MyEye, MyReader)", category: "Vision", description: "AI-powered assistive glasses (OrCam MyEye, MyReader) – assistive technology in the area of vision." },
  { id: "T32", name: "Xander real-time captioning glasses", category: "Vision", description: "Xander real-time captioning glasses – assistive technology in the area of vision." },
  { id: "T33", name: "Contrast filters and task lighting", category: "Vision", description: "Contrast filters and task lighting – assistive technology in the area of vision." },

  { id: "T34", name: "Hearing aids and cochlear implants", category: "Hearing", description: "Hearing aids and cochlear implants – assistive technology in the area of hearing." },
  { id: "T35", name: "Hearing loop systems (induction loop)", category: "Hearing", description: "Hearing loop systems (induction loop) – assistive technology in the area of hearing." },
  { id: "T36", name: "Speech transcription tools (real-time STT)", category: "Hearing", description: "Speech transcription tools (real-time STT) – assistive technology in the area of hearing." },
  { id: "T37", name: "Real-time captioning", category: "Hearing", description: "Real-time captioning – assistive technology in the area of hearing." },
  { id: "T38", name: "Visual and vibrating alert systems", category: "Hearing", description: "Visual and vibrating alert systems – assistive technology in the area of hearing." },

  { id: "T39", name: "Smart reminders and task management apps", category: "Cognition", description: "Smart reminders and task management apps – assistive technology in the area of cognition." },
  { id: "T40", name: "Visual calendars and mind-mapping tools", category: "Cognition", description: "Visual calendars and mind-mapping tools – assistive technology in the area of cognition." },
  { id: "T41", name: "Focus-supporting applications", category: "Cognition", description: "Focus-supporting applications – assistive technology in the area of cognition." },
  { id: "T42", name: "VR workplace simulation tools", category: "Cognition", description: "VR workplace simulation tools – assistive technology in the area of cognition." },
  { id: "T43", name: "Cognitive support software (e.g., Deloitte, SAP tools)", category: "Cognition", description: "Cognitive support software (e.g., Deloitte, SAP tools) – assistive technology in the area of cognition." },
  { id: "T44", name: "AI-based assistants (e.g., IBM Watson)", category: "Cognition", description: "AI-based assistants (e.g., IBM Watson) – assistive technology in the area of cognition." },
  { id: "T45", name: "Wearable cognitive technologies (AR devices, smartwatches)", category: "Cognition", description: "Wearable cognitive technologies (AR devices, smartwatches) – assistive technology in the area of cognition." },
  { id: "T46", name: "AngelSense GPS tracking watch", category: "Mobility", description: "AngelSense GPS tracking watch – assistive technology in the area of mobility." },

  { id: "T47", name: "Stabilized trackballs and mice", category: "Tremor & touch", description: "Stabilized trackballs and mice – assistive technology in the area of tremor & touch." },
  { id: "T48", name: "Tremor-compensation software", category: "Tremor & touch", description: "Tremor-compensation software – assistive technology in the area of tremor & touch." },
  { id: "T49", name: "Haptic precision-training devices", category: "Tremor & touch", description: "Haptic precision-training devices – assistive technology in the area of tremor & touch." },

  { id: "T50", name: "Smart home / workplace IoT systems", category: "Environment / IoT", description: "Smart home / workplace IoT systems – assistive technology in the area of environment / iot." },
  { id: "T51", name: "Voice control systems", category: "Environment / IoT", description: "Voice control systems – assistive technology in the area of environment / iot." },
  { id: "T52", name: "Adjustable control panels and mounts", category: "Environment / IoT", description: "Adjustable control panels and mounts – assistive technology in the area of environment / iot." },
  { id: "T53", name: "Lifting platforms, elevators and ramps", category: "Environment / IoT", description: "Lifting platforms, elevators and ramps – assistive technology in the area of environment / iot." },
  { id: "T54", name: "Environmental Control Units (ECU)", category: "Environment / IoT", description: "Environmental Control Units (ECU) – assistive technology in the area of environment / iot." },
  { id: "T55", name: "Meet ARA orientation and navigation system", category: "Environment / IoT", description: "Meet ARA orientation and navigation system – assistive technology in the area of environment / iot." }
];

// ===== 2. Scenarios and variants (descriptions + mapping from Excel) =====

const SCENARIO_VARIANTS = [
  {
    id: "1A",
    scenarioId: 1,
    scenarioTitle: "Office worker with fine motor impairments",
    variantLabel: "Variant A",
    description:
      "Anna works as a data analyst. She has difficulties with precise hand movements and unstable control when typing or using a mouse. Her work requires intensive computer use and handling digital documents.",
    coreTechIds: ["T10","T11","T14","T15","T16","T17","T18","T19","T20","T21","T22","T23","T27","T47","T48","T49","T51","T54"],
    secondaryTechIds: ["T25"]
  },
  {
    id: "1B",
    scenarioId: 1,
    scenarioTitle: "Office worker with postural fatigue",
    variantLabel: "Variant B",
    description:
      "Anna has problems maintaining a stable sitting posture for longer periods. She experiences fatigue and muscle tension in the trunk, especially in the second half of the day.",
    coreTechIds: ["T13"],
    secondaryTechIds: ["T01","T04","T50","T52"]
  },
  {
    id: "1C",
    scenarioId: 1,
    scenarioTitle: "Office worker with limited mobility around the office",
    variantLabel: "Variant C",
    description:
      "Anna needs to move between her workstation, printers, and meeting rooms. Because of mobility limitations, moving around the office is slow and physically demanding.",
    coreTechIds: ["T01","T03","T55"],
    secondaryTechIds: ["T02","T06","T53","T54"]
  },

  {
    id: "2A",
    scenarioId: 2,
    scenarioTitle: "Warehouse worker – lifting and carrying",
    variantLabel: "Variant A",
    description:
      "Marek works in a distribution warehouse. He must lift and carry parcels several kilograms in weight. Repetitive bending and lifting cause strain on his lower back.",
    coreTechIds: ["T04","T09","T10","T12","T49"],
    secondaryTechIds: ["T01","T14"]
  },
  {
    id: "2B",
    scenarioId: 2,
    scenarioTitle: "Warehouse worker – scanning at height",
    variantLabel: "Variant B",
    description:
      "Marek scans goods stored above shoulder height. Frequent arm elevation and trunk rotation make his shoulders and back tired.",
    coreTechIds: ["T04","T12","T52"],
    secondaryTechIds: ["T09","T10","T11","T13","T17","T27","T47","T48"]
  },
  {
    id: "2C",
    scenarioId: 2,
    scenarioTitle: "Warehouse worker – narrow aisles and manoeuvring",
    variantLabel: "Variant C",
    description:
      "The warehouse has narrow aisles and uneven lighting. Manoeuvring with equipment and accessing goods is difficult and increases the risk of collisions.",
    coreTechIds: ["T01","T02","T05","T06","T53"],
    secondaryTechIds: ["T03","T09","T38","T50","T54"]
  },

  {
    id: "3A",
    scenarioId: 3,
    scenarioTitle: "Administrative worker – printed documents",
    variantLabel: "Variant A",
    description:
      "Piotr works in administration and struggles to read printed documents with small fonts and low print quality. His eyes get tired quickly while scanning text.",
    coreTechIds: ["T28","T30","T31"],
    secondaryTechIds: ["T07","T29"]
  },
  {
    id: "3B",
    scenarioId: 3,
    scenarioTitle: "Administrative worker – computer interfaces",
    variantLabel: "Variant B",
    description:
      "Piotr uses office software and databases. Small elements of the user interface, poor contrast and dense information make screen work difficult.",
    coreTechIds: ["T28","T29","T31"],
    secondaryTechIds: ["T07","T13","T17","T21","T30","T33","T44","T51","T52"]
  },
  {
    id: "3C",
    scenarioId: 3,
    scenarioTitle: "Administrative worker – variable lighting conditions",
    variantLabel: "Variant C",
    description:
      "The office has mixed natural and artificial lighting. Glare, shadows and changing brightness make visual tasks and orientation challenging.",
    coreTechIds: ["T07","T30","T31","T33","T46","T50","T55"],
    secondaryTechIds: ["T03","T08","T32","T45"]
  },

  {
    id: "4A",
    scenarioId: 4,
    scenarioTitle: "IT specialist – online meetings",
    variantLabel: "Variant A",
    description:
      "Ewa participates in many online meetings. Due to hearing impairment, she has problems understanding speech when audio quality varies between participants.",
    coreTechIds: ["T32","T34","T36","T37"],
    secondaryTechIds: ["T38","T44","T51"]
  },
  {
    id: "4B",
    scenarioId: 4,
    scenarioTitle: "IT specialist – noisy open-space office",
    variantLabel: "Variant B",
    description:
      "Ewa works in an open-plan office. Background noise makes it difficult to focus and to hear important signals such as calls or notifications.",
    coreTechIds: ["T34","T38"],
    secondaryTechIds: ["T35","T36","T37","T50"]
  },
  {
    id: "4C",
    scenarioId: 4,
    scenarioTitle: "IT specialist – face-to-face meetings",
    variantLabel: "Variant C",
    description:
      "During on-site meetings with clients, Ewa struggles to understand speech in rooms with echo or mixed sound sources.",
    coreTechIds: ["T34","T35"],
    secondaryTechIds: ["T32","T36","T37","T38"]
  },

  {
    id: "5A",
    scenarioId: 5,
    scenarioTitle: "Information desk worker – repetitive questions",
    variantLabel: "Variant A",
    description:
      "Karolina works at an information point and repeatedly answers the same short questions. Because of speech difficulties, long days are very tiring and answering quickly is hard.",
    coreTechIds: ["T15","T20","T24","T25","T26","T54"],
    secondaryTechIds: ["T16","T21","T22","T23","T27"]
  },
  {
    id: "5B",
    scenarioId: 5,
    scenarioTitle: "Information desk worker – complex instructions",
    variantLabel: "Variant B",
    description:
      "Karolina needs to explain multi-step procedures to visitors. Due to unclear or slow speech, it is challenging to deliver longer instructions.",
    coreTechIds: ["T15","T20","T24","T25","T26","T54"],
    secondaryTechIds: ["T16","T21","T22","T23","T27"]
  },
  {
    id: "5C",
    scenarioId: 5,
    scenarioTitle: "Information desk worker – mobility around the hall",
    variantLabel: "Variant C",
    description:
      "Karolina often moves around the hall to accompany visitors and coordinate with colleagues. Communicating clearly while moving is difficult.",
    coreTechIds: ["T15","T20","T24","T25","T26","T54"],
    secondaryTechIds: ["T16","T21","T22","T23","T27"]
  },

  {
    id: "6A",
    scenarioId: 6,
    scenarioTitle: "Office assistant – organising many small tasks",
    variantLabel: "Variant A",
    description:
      "Tomasz receives many short tasks from different colleagues. He has difficulties remembering priorities and deciding what to do first.",
    coreTechIds: ["T39","T40","T43","T45"],
    secondaryTechIds: ["T08","T15","T18","T19","T20","T41","T42","T44","T51"]
  },
  {
    id: "6B",
    scenarioId: 6,
    scenarioTitle: "Office assistant – multi-step processes",
    variantLabel: "Variant B",
    description:
      "Some tasks require several steps to be completed in the correct order, such as preparing documents and checking information. Tomasz often loses track of where he is in the process.",
    coreTechIds: ["T39","T42","T43","T44","T45"],
    secondaryTechIds: ["T08","T13","T15","T17","T18","T19","T20","T40","T41"]
  },
  {
    id: "6C",
    scenarioId: 6,
    scenarioTitle: "Office assistant – stress and social interactions",
    variantLabel: "Variant C",
    description:
      "Meetings and conversations with clients are stressful for Tomasz. Under stress he finds it hard to remember key details from conversations.",
    coreTechIds: ["T08","T41","T45","T46"],
    secondaryTechIds: ["T15","T19","T20","T36","T39","T40","T43","T44"]
  }
];