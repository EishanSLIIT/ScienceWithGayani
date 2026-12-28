import type { Unit } from "../curriculum";

// Chapter order from the student textbook. The competency numbers refer to the NIE guide.
export const grade7: Unit[] = [
  {
    id: "leaf",
    competency: "1.1, 1.2",
    title: {
      en: "Plant diversity",
      si: "ශාක විවිධත්වය",
    },
    hook: {
      en: "How can you tell a rice plant from a bean plant before it flowers?",
      si: "මල් පිපෙන්න කලින් වී පැළයක් හා බෝංචි පැළයක් වෙන් කර හඳුනාගන්නේ කොහොමද?",
    },
    summary: [
      {
        en: "Roots anchor the plant and absorb water and minerals. The shoot includes the stem, leaves and flowers.",
        si: "මුල් ශාකය පසට සවි කර ජලය හා ඛනිජ ලවණ උරා ගනී. කඳ, පත්‍ර හා මල් ප්‍රරෝහ පද්ධතියට අයත් වේ.",
      },
      {
        en: "Rice has many similar fibrous roots and parallel leaf veins. A bean has a main taproot and a network of veins.",
        si: "වී ශාකයේ තන්තුමය මුල් රැසක් හා සමාන්තර පත්‍ර නාරටි ඇත. බෝංචි ශාකයේ ප්‍රධාන මුදුන් මුලක් හා ජාලාකාර නාරටි ඇත.",
      },
      {
        en: "A rice seed has one seed leaf (cotyledon) and a bean seed has two. These groups are called monocots and dicots.",
        si: "වී බීජයට බීජ පත්‍ර එකක් ද බෝංචි බීජයට දෙකක් ද ඇත. ඒ අනුව ඒවා ඒකබීජපත්‍රී හා ද්වීබීජපත්‍රී ශාක ලෙස හඳුන්වයි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "A seed has two seed leaves. Which plant fits?",
          si: "බීජයක බීජ පත්‍ර දෙකක් තිබේ. එය කුමන ශාකයේ විය හැකි ද?",
        },
        options: [
          {
            en: "Maize",
            si: "බඩඉරිඟු",
          },
          {
            en: "Bean",
            si: "බෝංචි",
          },
          {
            en: "Rice",
            si: "වී",
          },
        ],
        correct: 1,
        explanation: {
          en: "The two thick halves of a bean are its cotyledons. Rice and maize have one each.",
          si: "බෝංචි බීජයේ ඝන කොටස් දෙක එහි බීජ පත්‍රයි. වී හා බඩඉරිඟු බීජවල ඇත්තේ එක බැගිනි.",
        },
      },
    ],
  },
  {
    id: "charge",
    competency: "3.1, 3.2",
    title: {
      en: "Static electricity",
      si: "ස්ථිති විද්‍යුතය",
    },
    hook: {
      en: "Why can a rubbed ruler lift tiny scraps of paper?",
      si: "අතුල්ලපු අඩි කෝදුවකට කුඩා කඩදාසි කැබලි ඇදී එන්නේ ඇයි?",
    },
    summary: [
      {
        en: "Rubbing can move electrons between surfaces. A build-up of charge on an object is static electricity.",
        si: "පෘෂ්ඨ දෙකක් ඇතිල්ලීමෙන් ඒ අතර ඉලෙක්ට්‍රෝන මාරු විය හැකියි. වස්තුවක් මත ආරෝපණ රැස් වීම ස්ථිති විද්‍යුතයට හේතු වෙයි.",
      },
      {
        en: "Like charges repel and unlike charges attract. A charged ruler can also shift charges slightly inside neutral paper and attract it.",
        si: "සමාන ආරෝපණ විකර්ෂණය වන අතර අසමාන ආරෝපණ ආකර්ෂණය වේ. ආරෝපිත කෝදුවක් නිසා උදාසීන කඩදාසියේ ආරෝපණ මඳක් වෙන් වී එය කෝදුව දෙසට ඇදී එයි.",
      },
      {
        en: "A capacitor stores separated charges temporarily. A camera flash can release the stored energy very quickly.",
        si: "ධාරිත්‍රකයක් වෙන් වූ ආරෝපණ තාවකාලිකව ගබඩා කරයි. කැමරාවක ක්ෂණික ආලෝකය සඳහා එම ශක්තිය ඉතා ඉක්මනින් මුදා හැරිය හැකියි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "Which component stores separated charges for a flash?",
          si: "ක්ෂණික ආලෝකයක් සඳහා වෙන් වූ ආරෝපණ ගබඩා කරන උපාංගය කුමක් ද?",
        },
        options: [
          {
            en: "Capacitor",
            si: "ධාරිත්‍රකය",
          },
          {
            en: "Lamp",
            si: "විදුලි පහන",
          },
          {
            en: "Switch",
            si: "ස්විචය",
          },
        ],
        correct: 0,
        explanation: {
          en: "A capacitor stores energy in an electric field. The switch controls the circuit and the lamp emits light.",
          si: "ධාරිත්‍රකය විද්‍යුත් ක්ෂේත්‍රයක ශක්තිය ගබඩා කරයි. ස්විචය පරිපථය පාලනය කරන අතර පහන ආලෝකය නිකුත් කරයි.",
        },
      },
    ],
  },
  {
    id: "generation",
    competency: "3.3, 3.4",
    title: {
      en: "Generating electricity",
      si: "විදුලි ජනනය",
    },
    hook: {
      en: "How can a bicycle light shine as the wheel turns?",
      si: "රෝදය කැරකෙන විට බයිසිකලයේ පහන දැල්වෙන්නේ කොහොමද?",
    },
    summary: [
      {
        en: "A chemical cell changes chemical energy into electrical energy. A solar cell changes light energy into electrical energy.",
        si: "රසායනික කෝෂයක් රසායනික ශක්තියත් සූර්ය කෝෂයක් ආලෝක ශක්තියත් විද්‍යුත් ශක්තිය බවට පත් කරයි.",
      },
      {
        en: "In a bicycle dynamo, motion changes the magnetic field through a coil. This induces a voltage that can drive current through the lamp.",
        si: "බයිසිකල් ඩයිනමෝවේ චලනය නිසා දඟරය හරහා ඇති චුම්බක ක්ෂේත්‍රය වෙනස් වේ. එවිට ප්‍රේරණය වන වෝල්ටීයතාව නිසා පහන හරහා ධාරාවක් ගලා යා හැකියි.",
      },
      {
        en: "Direct current (DC) flows in one direction. Alternating current (AC) reverses direction repeatedly.",
        si: "සරල ධාරාව (DC) එක් දිශාවකට ගලා යයි. ප්‍රත්‍යාවර්ත ධාරාව (AC) නැවත නැවත දිශාව මාරු කරයි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "What supplies energy to a bicycle dynamo?",
          si: "බයිසිකල් ඩයිනමෝවට ශක්තිය ලැබෙන්නේ කුමකින් ද?",
        },
        options: [
          {
            en: "Heat from the lamp",
            si: "පහනේ තාපයෙන්",
          },
          {
            en: "Wheel motion",
            si: "රෝදයේ චලනයෙන්",
          },
          {
            en: "Sunlight",
            si: "හිරු එළියෙන්",
          },
        ],
        correct: 1,
        explanation: {
          en: "The moving wheel turns the dynamo. Its magnetic field changes through the coil.",
          si: "රෝදය ඩයිනමෝව කරකවයි. එවිට දඟරය හරහා ඇති චුම්බක ක්ෂේත්‍රය වෙනස් වේ.",
        },
      },
      {
        question: {
          en: "Which device directly uses light to produce electricity?",
          si: "විදුලිය නිපදවීමට ආලෝකය සෘජුව භාවිත කරන්නේ කුමක් ද?",
        },
        options: [
          {
            en: "Dry cell",
            si: "වියළි කෝෂය",
          },
          {
            en: "Solar cell",
            si: "සූර්ය කෝෂය",
          },
          {
            en: "Dynamo",
            si: "ඩයිනමෝව",
          },
        ],
        correct: 1,
        explanation: {
          en: "A solar cell converts incoming light into electrical energy without a rotating part.",
          si: "සූර්ය කෝෂය කැරකෙන කොටසක් නැතිවම ලැබෙන ආලෝකය විද්‍යුත් ශක්තියට හරවයි.",
        },
      },
      {
        question: {
          en: "A current reverses direction regularly. What is it?",
          si: "ධාරාවක දිශාව නිතිපතා මාරු වේ. එය කුමක් ද?",
        },
        options: [
          {
            en: "Static charge",
            si: "ස්ථිති ආරෝපණයක්",
          },
          {
            en: "Alternating current",
            si: "ප්‍රත්‍යාවර්ත ධාරාව",
          },
          {
            en: "Direct current",
            si: "සරල ධාරාව",
          },
        ],
        correct: 1,
        explanation: {
          en: "Reversal of direction is the feature that distinguishes AC from DC.",
          si: "ප්‍රත්‍යාවර්ත ධාරාවේ විශේෂ ලක්ෂණය දිශාව මාරු වීමයි.",
        },
      },
    ],
  },
  {
    id: "water",
    competency: "2.1",
    title: {
      en: "Functions of water",
      si: "ජලයේ කාර්ය",
    },
    hook: {
      en: "Where does the salt go when you stir it into water?",
      si: "ලුණු වතුරට දමා කලවම් කළ විට ලුණුවලට මොකද වෙන්නේ?",
    },
    summary: [
      {
        en: "Water is the solvent in salt water. Salt is the solute. Its particles spread through the water to form a solution.",
        si: "ලුණු ද්‍රාවණයක ද්‍රාවකය ජලයයි. ද්‍රාව්‍යය ලුණුයි. ලුණු අංශු ජලය පුරා පැතිරී ද්‍රාවණයක් සෑදෙයි.",
      },
      {
        en: "Water can absorb a lot of heat with a modest rise in temperature. That makes it useful for cooling engines.",
        si: "ජලයේ උෂ්ණත්වය මඳක් වැඩි වන විට පවා එයට විශාල තාප ප්‍රමාණයක් උරා ගත හැකියි. එන්ජින් සිසිල් කිරීමට එය ප්‍රයෝජනවත් වේ.",
      },
      {
        en: "Water is also a habitat. Most fish take in oxygen dissolved in the water through their gills.",
        si: "ජලය ජීවීන්ගේ වාසස්ථානයක් ද වේ. බොහෝ මසුන් කරමල් මගින් ජලයේ දිය වූ ඔක්සිජන් ලබා ගනී.",
      },
    ],
    quiz: [
      {
        question: {
          en: "What is the solvent in a sugar solution made with water?",
          si: "සීනි ජලයේ දිය කළ විට ද්‍රාවකය කුමක් ද?",
        },
        options: [
          {
            en: "Water",
            si: "ජලය",
          },
          {
            en: "Sugar",
            si: "සීනි",
          },
          {
            en: "The entire solution",
            si: "මුළු ද්‍රාවණයම",
          },
        ],
        correct: 0,
        explanation: {
          en: "The solvent is the substance in which the sugar dissolves.",
          si: "සීනි දිය වන මාධ්‍යය වන ජලය මෙහි ද්‍රාවකයයි.",
        },
      },
      {
        question: {
          en: "All the water evaporates from a dish of salt water. What remains?",
          si: "ලුණු වතුර බඳුනක ජලය සියල්ල වාෂ්ප වුණා. ඉතිරි වන්නේ කුමක් ද?",
        },
        options: [
          {
            en: "Only water",
            si: "ජලය පමණි",
          },
          {
            en: "Salt crystals",
            si: "ලුණු ස්ඵටික",
          },
          {
            en: "Nothing",
            si: "කිසිවක් නැත",
          },
        ],
        correct: 1,
        explanation: {
          en: "Dissolving spreads the salt through the water. It stays behind as water evaporates.",
          si: "ලුණු දිය වීමෙන් එය ජලය පුරා පැතිරෙයි. ජලය වාෂ්ප වූ පසු ලුණු ඉතිරි වෙයි.",
        },
      },
      {
        question: {
          en: "Why is water useful as a coolant?",
          si: "ජලය සිසිලන ද්‍රව්‍යයක් ලෙස ප්‍රයෝජනවත් ඇයි?",
        },
        options: [
          {
            en: "It contains oxygen",
            si: "එහි ඔක්සිජන් ඇත",
          },
          {
            en: "It is transparent",
            si: "එය පාරදෘශ්‍යයි",
          },
          {
            en: "It absorbs much heat",
            si: "විශාල තාප ප්‍රමාණයක් උරා ගනී",
          },
        ],
        correct: 2,
        explanation: {
          en: "Circulating water absorbs energy at a hot surface and carries it away.",
          si: "ගලා යන ජලය උණු පෘෂ්ඨයකින් තාපය උරාගෙන එය ඉවතට ගෙන යයි.",
        },
      },
    ],
  },
  {
    id: "acids",
    competency: "2.2",
    title: {
      en: "Acids and bases",
      si: "අම්ල හා භස්ම",
    },
    hook: {
      en: "How can a strip of paper tell lime juice and soap solution apart?",
      si: "දෙහි යුෂ හා සබන් ද්‍රාවණයක් කඩදාසි තීරුවකින් වෙන් කර හඳුනාගන්නේ කොහොමද?",
    },
    summary: [
      {
        en: "An indicator changes colour with acidity or basicity. Lime juice is acidic and turns blue litmus red.",
        si: "ආම්ලික හෝ භාස්මික බව අනුව දර්ශකයක වර්ණය වෙනස් වේ. ආම්ලික දෙහි යුෂ නිල් ලිට්මස් රතු කරයි.",
      },
      {
        en: "A basic solution such as ordinary soap solution turns red litmus blue. Neutral pure water leaves both colours unchanged.",
        si: "සාමාන්‍ය සබන් දියරය වැනි භාස්මික ද්‍රාවණයක් රතු ලිට්මස් නිල් කරයි. උදාසීන පිරිසිදු ජලයෙන් වර්ණ දෙකම වෙනස් නොවේ.",
      },
      {
        en: "Compare results for both red and blue litmus. Never taste an unknown substance to identify it.",
        si: "රතු හා නිල් ලිට්මස් දෙකේම ප්‍රතිඵල සසඳන්න. නොදන්නා ද්‍රව්‍යයක් හඳුනාගැනීමට කිසි විටෙක රස බලන්න එපා.",
      },
    ],
    quiz: [
      {
        question: {
          en: "What happens to blue litmus in lime juice?",
          si: "දෙහි යුෂවලදී නිල් ලිට්මස්වලට කුමක් වේ ද?",
        },
        options: [
          {
            en: "Stays blue",
            si: "නිල් පැහැය පවතී",
          },
          {
            en: "Turns green",
            si: "කොළ වේ",
          },
          {
            en: "Turns red",
            si: "රතු වේ",
          },
        ],
        correct: 2,
        explanation: {
          en: "Citric acid in lime juice gives the acidic colour change.",
          si: "දෙහි යුෂවල ඇති සිට්‍රික් අම්ලය නිසා නිල් ලිට්මස් රතු වෙයි.",
        },
      },
      {
        question: {
          en: "Red litmus turns blue. What does that indicate?",
          si: "රතු ලිට්මස් නිල් වුණා. එයින් පෙන්වන්නේ කුමක් ද?",
        },
        options: [
          {
            en: "A neutral solution",
            si: "උදාසීන ද්‍රාවණයක්",
          },
          {
            en: "A base",
            si: "භස්මයක්",
          },
          {
            en: "An acid",
            si: "අම්ලයක්",
          },
        ],
        correct: 1,
        explanation: {
          en: "Red to blue is the litmus change for a basic solution.",
          si: "භාස්මික ද්‍රාවණයකදී රතු ලිට්මස් නිල් වේ.",
        },
      },
      {
        question: {
          en: "Blue litmus stays blue. What would help distinguish a base from a neutral liquid?",
          si: "නිල් ලිට්මස් වෙනස් වූයේ නැහැ. භාස්මික දියරයක් හා උදාසීන දියරයක් වෙන් කරන්නේ කෙසේ ද?",
        },
        options: [
          {
            en: "Compare the volumes",
            si: "පරිමාවන් සසඳන්න",
          },
          {
            en: "Repeat only with blue litmus",
            si: "නිල් ලිට්මස් පමණක් නැවත යොදන්න",
          },
          {
            en: "Use red litmus",
            si: "රතු ලිට්මස් යොදන්න",
          },
        ],
        correct: 2,
        explanation: {
          en: "Both leave blue litmus blue. Only the base turns red litmus blue.",
          si: "දෙකෙන්ම නිල් ලිට්මස් වෙනස් නොවේ. රතු ලිට්මස් නිල් කරන්නේ භාස්මික දියරයයි.",
        },
      },
    ],
  },
  {
    id: "animals",
    competency: "1.3–1.5",
    title: {
      en: "Animal diversity",
      si: "සත්ත්ව විවිධත්වය",
    },
    hook: {
      en: "A prawn and a fish both swim. How can you group them differently?",
      si: "ඉස්සාත් මාළුවාත් පිහිනනවා. ඒ දෙදෙනා වෙනස් කාණ්ඩවලට බෙදන්නේ කොහොමද?",
    },
    summary: [
      {
        en: "An animal with a backbone is a vertebrate. A fish has one. A prawn has a hard outer covering but no backbone.",
        si: "කොඳු නාරටියක් ඇති සතුන් පෘෂ්ඨවංශීන්ය. මසුන්ට එය ඇත. ඉස්සාට තද පිට ආවරණයක් ඇතත් කොඳු නාරටියක් නැත.",
      },
      {
        en: "An adaptation helps an organism survive in its surroundings. Webbed feet help a duck push water backwards.",
        si: "අනුවර්තනයක් නිසා ජීවියෙකුට තම පරිසරයේ ජීවත් වීම පහසු වේ. තාරාවාගේ ඇඟිලි අතර ඇති පටලය ජලය පසුපසට තල්ලු කිරීමට උපකාරී වේ.",
      },
      {
        en: "A dichotomous key offers two contrasting choices at each step. Follow the features you can observe until you identify the animal.",
        si: "දෙබෙදුම් සුචියක සෑම පියවරකදීම එකිනෙකට වෙනස් තේරීම් දෙකක් ඇත. පෙනෙන ලක්ෂණ අනුව තෝරාගෙන සතා හඳුනාගන්න.",
      },
    ],
    quiz: [
      {
        question: {
          en: "Which animal is an invertebrate?",
          si: "අපෘෂ්ඨවංශී සතා කවුද?",
        },
        options: [
          {
            en: "Tuna",
            si: "කෙලවල්ලා",
          },
          {
            en: "Frog",
            si: "ගෙම්බා",
          },
          {
            en: "Prawn",
            si: "ඉස්සා",
          },
        ],
        correct: 2,
        explanation: {
          en: "A prawn has an external skeleton and no backbone.",
          si: "ඉස්සාට බාහිර සැකිල්ලක් ඇතත් කොඳු නාරටියක් නැත.",
        },
      },
      {
        question: {
          en: "How do webbed feet help a duck?",
          si: "තාරාවාට ඇඟිලි අතර පටලය උපකාරී වන්නේ කෙලෙස ද?",
        },
        options: [
          {
            en: "Absorb oxygen from water",
            si: "ඔක්සිජන් ලබාගැනීමට",
          },
          {
            en: "Push more water",
            si: "වැඩි ජල ප්‍රමාණයක් තල්ලු කිරීමට",
          },
          {
            en: "Catch light",
            si: "ආලෝකය ලබාගැනීමට",
          },
        ],
        correct: 1,
        explanation: {
          en: "The web increases the surface that pushes against water.",
          si: "පටලය නිසා ජලය තල්ලු කරන පෘෂ්ඨයේ වර්ගඵලය වැඩි වේ.",
        },
      },
      {
        question: {
          en: "Which pair of choices works at one step in a key?",
          si: "දෙබෙදුම් සුචියක එක් පියවරකට සුදුසු තේරීම් යුගලය කුමක් ද?",
        },
        options: [
          {
            en: "Swims or eats",
            si: "පිහිනයි හෝ ආහාර ගනී",
          },
          {
            en: "Small or brown",
            si: "කුඩා හෝ දුඹුරු",
          },
          {
            en: "Wings present or absent",
            si: "පියාපත් ඇත හෝ නැත",
          },
        ],
        correct: 2,
        explanation: {
          en: "An animal can be both small and brown, but wings are either present or absent.",
          si: "සතෙකු කුඩා හා දුඹුරු යන දෙකම විය හැකියි. පියාපත් තිබීම හා නොතිබීම එකවර සිදු විය නොහැකියි.",
        },
      },
    ],
  },
  {
    id: "energy",
    competency: "3.5",
    title: {
      en: "Forms and uses of energy",
      si: "ශක්ති ආකාර හා භාවිත",
    },
    hook: {
      en: "What happens to energy as a mango falls?",
      si: "අඹ ගෙඩියක් වැටෙද්දී ශක්තියට මොකද වෙන්නේ?",
    },
    summary: [
      {
        en: "Energy is the ability to do work. A moving object has kinetic energy.",
        si: "කාර්යයක් කිරීමේ හැකියාව ශක්තියයි. චලනය වන වස්තුවකට චාලක ශක්තිය ඇත.",
      },
      {
        en: "A mango on a high branch has gravitational potential energy. As it falls, this changes into kinetic energy.",
        si: "උස අත්තක අඹ ගෙඩියට ගුරුත්වාකර්ෂණ විභව ශක්තිය ඇත. එය වැටෙද්දී එම ශක්තිය චාලක ශක්තියට හැරේ.",
      },
      {
        en: "A torch changes chemical energy in its cells into electrical energy, then into light and heat.",
        si: "විදුලි පන්දමේ කෝෂවල රසායනික ශක්තිය විද්‍යුත් ශක්තියටත් පසුව ආලෝකය හා තාපයටත් හැරේ.",
      },
    ],
    quiz: [
      {
        question: {
          en: "What energy does a rolling ball have because it moves?",
          si: "බෝලයක් පෙරළීම නිසා එයට ඇති ශක්තිය කුමක් ද?",
        },
        options: [
          {
            en: "Chemical",
            si: "රසායනික",
          },
          {
            en: "Light",
            si: "ආලෝක",
          },
          {
            en: "Kinetic",
            si: "චාලක",
          },
        ],
        correct: 2,
        explanation: {
          en: "Kinetic energy is associated with motion.",
          si: "චලිතය නිසා ඇති වන්නේ චාලක ශක්තියයි.",
        },
      },
      {
        question: {
          en: "Where does the same book have more gravitational potential energy relative to the floor?",
          si: "බිමට සාපේක්ෂව එකම පොතට වැඩි විභව ශක්තියක් ඇත්තේ කොතැන ද?",
        },
        options: [
          {
            en: "Top shelf",
            si: "ඉහළ තට්ටුවේ",
          },
          {
            en: "Bottom shelf",
            si: "පහළ තට්ටුවේ",
          },
          {
            en: "On the floor",
            si: "බිම මත",
          },
        ],
        correct: 0,
        explanation: {
          en: "Lifting the same mass higher increases its gravitational potential energy.",
          si: "එකම ස්කන්ධය වැඩි උසකට එසවූ විට එහි ගුරුත්වාකර්ෂණ විභව ශක්තිය වැඩි වේ.",
        },
      },
      {
        question: {
          en: "What is stored in a fresh torch cell?",
          si: "අලුත් විදුලි කෝෂයක ගබඩා වී ඇත්තේ කුමක් ද?",
        },
        options: [
          {
            en: "Light energy",
            si: "ආලෝක ශක්තිය",
          },
          {
            en: "Sound energy",
            si: "ධ්වනි ශක්තිය",
          },
          {
            en: "Chemical energy",
            si: "රසායනික ශක්තිය",
          },
        ],
        correct: 2,
        explanation: {
          en: "Chemical reactions in the cell supply electrical energy to the circuit.",
          si: "කෝෂයේ රසායනික ප්‍රතික්‍රියා මගින් පරිපථයට විද්‍යුත් ශක්තිය ලැබේ.",
        },
      },
    ],
  },
  {
    id: "earth",
    competency: "4.1",
    title: {
      en: "Structure of the Earth",
      si: "පෘථිවියේ ස්වභාවය",
    },
    hook: {
      en: "What would you see in a model cut through the Earth?",
      si: "පෘථිවියේ හරස්කඩ ආකෘතියක දැකිය හැක්කේ මොනවාද?",
    },
    summary: [
      {
        en: "From the outside in, the three main layers are the thin crust, the thick mantle and the core.",
        si: "පිටතින් ඇතුළට ප්‍රධාන ස්තර තුන වන්නේ තුනී කබොල, ඝනකම වැඩි ප්‍රාවරණය හා හරයයි.",
      },
      {
        en: "The crust and rigid uppermost mantle form large moving pieces called tectonic plates.",
        si: "කබොල හා ප්‍රාවරණයේ දෘඪ ඉහළම කොටස එක්ව විශාල චලනය වන භූ තැටි සාදයි.",
      },
      {
        en: "Plates can move apart, come together or slide past one another. Sudden slips can cause earthquakes.",
        si: "තැටි ඈත් වීමට, ළං වීමට හෝ එකිනෙක පසු කර ලිස්සා යාමට හැකියි. හදිසි ලිස්සීමකින් භූමිකම්පා ඇති විය හැකියි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "Which layer lies between the core and crust?",
          si: "හරය හා කබොල අතර ඇති ස්තරය කුමක් ද?",
        },
        options: [
          {
            en: "Ocean",
            si: "සාගරය",
          },
          {
            en: "Mantle",
            si: "ප්‍රාවරණය",
          },
          {
            en: "Atmosphere",
            si: "වායුගෝලය",
          },
        ],
        correct: 1,
        explanation: {
          en: "The mantle surrounds the core and lies below the crust.",
          si: "හරය වටා කබොලට පහළින් ඇත්තේ ප්‍රාවරණයයි.",
        },
      },
      {
        question: {
          en: "Which layer is thinnest in a scale model of the three main layers?",
          si: "ප්‍රධාන ස්තර තුන පරිමාණයට ඇඳි විට තුනීම ස්තරය කුමක් ද?",
        },
        options: [
          {
            en: "Crust",
            si: "කබොල",
          },
          {
            en: "Core",
            si: "හරය",
          },
          {
            en: "Mantle",
            si: "ප්‍රාවරණය",
          },
        ],
        correct: 0,
        explanation: {
          en: "The thin outer shell represents the crust we live on.",
          si: "අප ජීවත් වන කබොල ආකෘතියේ තුනී පිටත ආවරණයයි.",
        },
      },
      {
        question: {
          en: "Two plates move in opposite directions along a common edge. What motion is this?",
          si: "තැටි දෙකක් පොදු මායිම දිගේ විරුද්ධ දිශාවලට යයි. එය කුමන චලනයක් ද?",
        },
        options: [
          {
            en: "Sliding past each other",
            si: "එකිනෙක පසු කර ලිස්සා යාම",
          },
          {
            en: "Moving directly apart",
            si: "සෘජුව ඈත් වීම",
          },
          {
            en: "Colliding head-on",
            si: "මුහුණට මුහුණ ගැටීම",
          },
        ],
        correct: 0,
        explanation: {
          en: "Motion along the edge is sideways sliding.",
          si: "මායිම දිගේ චලනය වීමේදී තැටි දෙපසට ලිස්සා යයි.",
        },
      },
    ],
  },
  {
    id: "light",
    competency: "3.6, 3.7",
    title: {
      en: "Light",
      si: "ආලෝකය",
    },
    hook: {
      en: "Why can a shadow have a dark centre and a paler edge?",
      si: "සෙවණැල්ලක මැද තද අඳුරු වී දාරය අඩුවෙන් අඳුරු වන්නේ ඇයි?",
    },
    summary: [
      {
        en: "Light travels straight in a uniform medium. An opaque object blocks it and casts a shadow.",
        si: "ඒකාකාර මාධ්‍යයක ආලෝකය සරල රේඛාවල ගමන් කරයි. පාරාන්ධ වස්තුවකින් ආලෝකය අවහිර වූ විට සෙවණැල්ලක් ඇති වේ.",
      },
      {
        en: "With a wide light source, the umbra receives no direct light from the source. The penumbra receives light from part of it.",
        si: "විශාල ආලෝක ප්‍රභවයකින් පූර්ණ ඡායාවට සෘජු ආලෝකය නොලැබේ. උප ඡායාවට ප්‍රභවයේ කොටසකින් ආලෝකය ලැබේ.",
      },
      {
        en: "A plane mirror shows an upright image of the same size. A convex mirror gives a smaller image and a wider view.",
        si: "තල දර්පණයක වස්තුවට සමාන ප්‍රමාණයේ උඩුකුරු ප්‍රතිබිම්බයක් පෙනේ. උත්තල දර්පණයක කුඩා ප්‍රතිබිම්බයක් හා පුළුල් දර්ශන ක්ෂේත්‍රයක් ලැබේ.",
      },
    ],
    quiz: [
      {
        question: {
          en: "Which object casts the darkest shadow under the same lamp?",
          si: "එකම පහන යට තදම සෙවණැල්ල ලබා දෙන්නේ කුමක් ද?",
        },
        options: [
          {
            en: "Tracing paper",
            si: "පාරභාසක කඩදාසි",
          },
          {
            en: "Clear glass",
            si: "පැහැදිලි වීදුරු",
          },
          {
            en: "Cardboard",
            si: "කාඩ්බෝඩ්",
          },
        ],
        correct: 2,
        explanation: {
          en: "Cardboard is opaque and blocks the direct light.",
          si: "පාරාන්ධ කාඩ්බෝඩ් සෘජු ආලෝකය අවහිර කරයි.",
        },
      },
      {
        question: {
          en: "Only part of a lamp is visible from a point in a shadow. Where is that point?",
          si: "සෙවණැල්ලේ එක් තැනකට පහනෙන් කොටසක් පමණක් පෙනේ. එතැන කුමක් ද?",
        },
        options: [
          {
            en: "Penumbra",
            si: "උප ඡායාව",
          },
          {
            en: "Fully lit area",
            si: "සම්පූර්ණයෙන් ආලෝකවත් ප්‍රදේශය",
          },
          {
            en: "Umbra",
            si: "පූර්ණ ඡායාව",
          },
        ],
        correct: 0,
        explanation: {
          en: "The penumbra receives some of the direct light.",
          si: "උප ඡායාවට සෘජු ආලෝකයෙන් කොටසක් ලැබේ.",
        },
      },
      {
        question: {
          en: "Which mirror gives a driver a wider view?",
          si: "රියැදුරෙකුට පුළුල් දර්ශනයක් ලබා දෙන දර්පණය කුමක් ද?",
        },
        options: [
          {
            en: "Concave",
            si: "අවතල",
          },
          {
            en: "Plane",
            si: "තල",
          },
          {
            en: "Convex",
            si: "උත්තල",
          },
        ],
        correct: 2,
        explanation: {
          en: "A convex mirror forms smaller upright images of a wider area.",
          si: "උත්තල දර්පණය වැඩි ප්‍රදේශයක කුඩා උඩුකුරු ප්‍රතිබිම්බ සාදයි.",
        },
      },
    ],
  },
  {
    id: "lens",
    competency: "1.6",
    title: {
      en: "Using a microscope",
      si: "අන්වීක්ෂය නිවැරදිව භාවිත කිරීම",
    },
    hook: {
      en: "Why start with the lowest magnification?",
      si: "මුලින්ම අඩුම විශාලනය තෝරන්නේ ඇයි?",
    },
    summary: [
      {
        en: "A hand lens uses one lens. A compound light microscope uses an objective and an eyepiece together.",
        si: "අත් කාචයේ එක් කාචයක් ඇත. සංයුක්ත ආලෝක අන්වීක්ෂයේ අවනෙත හා උපනෙත එක්ව ක්‍රියා කරයි.",
      },
      {
        en: "Start with low power for a wide view. Centre the specimen before increasing magnification and then use fine focus.",
        si: "පුළුල් දර්ශනයකට අඩු බලයෙන් අරඹන්න. විශාලනය වැඩි කිරීමට පෙර නිදර්ශකය මැදට ගෙන පසුව සියුම් සීරුමාරුව භාවිත කරන්න.",
      },
      {
        en: "Magnification tells how much larger an image looks. Resolution tells whether two close points can be seen separately.",
        si: "විශාලනයෙන් ප්‍රතිබිම්බය කොපමණ විශාල වී ඇත්දැයි කියවේ. ළඟින් ඇති ලක්ෂ්‍ය දෙකක් වෙන්ව දැකීමේ හැකියාව විභේදන බලයයි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "What lets you distinguish two very close dots?",
          si: "ඉතා ළඟින් ඇති තිත් දෙකක් වෙන්ව දකින්න උපකාර වන්නේ කුමක් ද?",
        },
        options: [
          {
            en: "Resolving power",
            si: "විභේදන බලය",
          },
          {
            en: "Mirror size",
            si: "දර්පණයේ ප්‍රමාණය",
          },
          {
            en: "Slide length",
            si: "කදාවේ දිග",
          },
        ],
        correct: 0,
        explanation: {
          en: "Enlarging a blur alone cannot reveal the two separate points.",
          si: "බොඳ වූ රූපයක් විශාල කිරීමෙන් පමණක් තිත් දෙක වෙන්ව පෙනෙන්නේ නැහැ.",
        },
      },
    ],
  },
  {
    id: "sound",
    competency: "3.8",
    title: {
      en: "Sound",
      si: "ධ්වනිය",
    },
    hook: {
      en: "Why does a guitar string go quiet when you touch it?",
      si: "ගිටාරයේ තතක් අතින් ඇල්ලූ විට හඬ නවතින්නේ ඇයි?",
    },
    summary: [
      {
        en: "A vibrating object moves to and fro, disturbing nearby particles. Stopping the vibration stops the sound at its source.",
        si: "කම්පනය වන වස්තුවක් දෙපසට චලනය වී අවට අංශු කම්පනය කරයි. කම්පනය නැවතුණු විට ප්‍රභවයෙන් හඬ නිකුත් වීම නවතී.",
      },
      {
        en: "Sound travels through solids, liquids and gases. It cannot cross a vacuum because there are no particles to pass the vibration on.",
        si: "ඝන, ද්‍රව හා වායු තුළින් ශබ්දය ගමන් කරයි. කම්පනය ගෙන යන අංශු නැති නිසා රික්තයකින් එය ගමන් නොකරයි.",
      },
      {
        en: "Sound travels at different speeds in different materials. It travels faster in water than in air.",
        si: "මාධ්‍යය අනුව ශබ්දයේ වේගය වෙනස් වේ. වාතයට වඩා ජලයේ ශබ්දය වේගයෙන් ගමන් කරයි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "What vibrates first when a drum is struck?",
          si: "බෙරයකට තට්ටු කළ විට මුලින්ම කම්පනය වන්නේ කුමක් ද?",
        },
        options: [
          {
            en: "The floor",
            si: "බිම",
          },
          {
            en: "The listener’s ear",
            si: "අසන්නාගේ කන",
          },
          {
            en: "The stretched skin",
            si: "ඇද බැඳි සම",
          },
        ],
        correct: 2,
        explanation: {
          en: "The vibrating skin starts a sound wave in the air.",
          si: "කම්පනය වන සම වාතයේ ධ්වනි තරංගයක් ඇති කරයි.",
        },
      },
      {
        question: {
          en: "Where can sound not travel?",
          si: "ශබ්දය ගමන් කළ නොහැක්කේ කොහි ද?",
        },
        options: [
          {
            en: "A vacuum",
            si: "රික්තයක",
          },
          {
            en: "Sea water",
            si: "මුහුදු ජලයේ",
          },
          {
            en: "Steel",
            si: "වානේ තුළ",
          },
        ],
        correct: 0,
        explanation: {
          en: "A sound wave needs particles to carry the disturbance.",
          si: "ධ්වනි තරංගයක කම්පනය ගෙන යාමට අංශු අවශ්‍යයි.",
        },
      },
      {
        question: {
          en: "For the same distance, where will sound arrive first?",
          si: "සමාන දුරක් ගමන් කිරීමට ශබ්දයට අඩුම කාලයක් ගත වන්නේ කොහි ද?",
        },
        options: [
          {
            en: "In water",
            si: "ජලයේ",
          },
          {
            en: "In air",
            si: "වාතයේ",
          },
          {
            en: "Both take equal time",
            si: "දෙකේම එකම කාලයකි",
          },
        ],
        correct: 0,
        explanation: {
          en: "A higher speed in water means a shorter travel time.",
          si: "ජලයේ වේගය වැඩි නිසා එකම දුර යාමට ගත වන කාලය අඩුයි.",
        },
      },
    ],
  },
  {
    id: "processes",
    competency: "1.7, 1.8",
    title: {
      en: "Biological processes",
      si: "ජෛව ක්‍රියාවලි",
    },
    hook: {
      en: "How do food and oxygen reach the cells in your body?",
      si: "ආහාරවල පෝෂක හා ඔක්සිජන් සිරුරේ සෛලවලට ලැබෙන්නේ කොහොමද?",
    },
    summary: [
      {
        en: "Similar cells form tissues. Several tissues form an organ, and organs working together form a system.",
        si: "සමාන සෛලවලින් පටක සෑදේ. පටක කිහිපයකින් අවයවයක් ද එකට ක්‍රියා කරන අවයවවලින් පද්ධතියක් ද සෑදේ.",
      },
      {
        en: "Digestion breaks large food molecules into smaller ones. Most digested nutrients enter the body through the wall of the small intestine.",
        si: "ජීර්ණයෙන් විශාල ආහාර අණු කුඩා අණු බවට බිඳේ. ජීර්ණය වූ පෝෂක බොහොමයක් කුඩා අන්ත්‍ර බිත්තියෙන් අවශෝෂණය වේ.",
      },
      {
        en: "In the tiny air sacs of the lungs, oxygen enters the blood and carbon dioxide moves from blood to air.",
        si: "පෙනහළුවල කුඩා වායු කෝෂ තුළදී ඔක්සිජන් රුධිරයටත් කාබන් ඩයොක්සයිඩ් රුධිරයෙන් වාතයටත් ගමන් කරයි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "Which level comes between cell and organ?",
          si: "සෛලය හා අවයවය අතර සංවිධාන මට්ටම කුමක් ද?",
        },
        options: [
          {
            en: "Organism",
            si: "ජීවියා",
          },
          {
            en: "Tissue",
            si: "පටකය",
          },
          {
            en: "Organ system",
            si: "අවයව පද්ධතිය",
          },
        ],
        correct: 1,
        explanation: {
          en: "A group of similar cells working together forms a tissue.",
          si: "එකට ක්‍රියා කරන සමාන සෛල සමූහයක් පටකයක් සාදයි.",
        },
      },
      {
        question: {
          en: "Where are most digested nutrients absorbed?",
          si: "ජීර්ණය වූ පෝෂක වැඩිපුරම අවශෝෂණය වන්නේ කොහි ද?",
        },
        options: [
          {
            en: "Oesophagus",
            si: "අන්නස්‍රෝතය",
          },
          {
            en: "Small intestine",
            si: "කුඩා අන්ත්‍රය",
          },
          {
            en: "Mouth",
            si: "මුඛය",
          },
        ],
        correct: 1,
        explanation: {
          en: "The small intestine has a large inner surface for absorption.",
          si: "කුඩා අන්ත්‍රයේ ඇතුළත අවශෝෂණයට විශාල පෘෂ්ඨයක් ඇත.",
        },
      },
      {
        question: {
          en: "Which gas leaves the blood at the lungs to be breathed out?",
          si: "පෙනහළුවලදී පිට කිරීමට රුධිරයෙන් ඉවත් වන වායුව කුමක් ද?",
        },
        options: [
          {
            en: "Hydrogen",
            si: "හයිඩ්‍රජන්",
          },
          {
            en: "Carbon dioxide",
            si: "කාබන් ඩයොක්සයිඩ්",
          },
          {
            en: "Oxygen",
            si: "ඔක්සිජන්",
          },
        ],
        correct: 1,
        explanation: {
          en: "Carbon dioxide moves from the blood into the air sacs.",
          si: "කාබන් ඩයොක්සයිඩ් රුධිරයෙන් වායු කෝෂ වෙත ගමන් කරයි.",
        },
      },
    ],
  },
  {
    id: "atmosphere",
    competency: "4.2",
    title: {
      en: "Atmosphere",
      si: "වායුගෝලය",
    },
    hook: {
      en: "Is the air we breathe mostly oxygen?",
      si: "අප හුස්ම ගන්නා වාතයේ වැඩිපුරම තිබෙන්නේ ඔක්සිජන් ද?",
    },
    summary: [
      {
        en: "Gravity holds a layer of gases around Earth. This is the atmosphere.",
        si: "ගුරුත්වාකර්ෂණය නිසා පෘථිවිය වටා රැඳී ඇති වායු ස්තරය වායුගෝලයයි.",
      },
      {
        en: "Dry air contains about 78% nitrogen and 21% oxygen. The remaining 1% includes argon and carbon dioxide.",
        si: "වියළි වාතයේ නයිට්‍රජන් 78%ක් හා ඔක්සිජන් 21%ක් පමණ ඇත. ඉතිරි 1%ට ආගන් හා කාබන් ඩයොක්සයිඩ් ද අයත්ය.",
      },
      {
        en: "Most weather occurs in the troposphere, the lowest layer. Ozone in the stratosphere above absorbs much of the Sun’s harmful ultraviolet radiation.",
        si: "පහළම ස්තරය වන පරිවර්තී ගෝලයේ බොහෝ කාලගුණික වෙනස්කම් සිදුවේ. ඊට ඉහළ අපරිවර්තී ගෝලයේ ඕසෝන් මගින් හානිකර පාරජම්බුල කිරණ බොහොමයක් උරා ගනී.",
      },
    ],
    quiz: [
      {
        question: {
          en: "Which gas fills most of a jar of dry air?",
          si: "වියළි වාතය පිරවූ බඳුනක වැඩිපුරම ඇති වායුව කුමක් ද?",
        },
        options: [
          {
            en: "Carbon dioxide",
            si: "කාබන් ඩයොක්සයිඩ්",
          },
          {
            en: "Oxygen",
            si: "ඔක්සිජන්",
          },
          {
            en: "Nitrogen",
            si: "නයිට්‍රජන්",
          },
        ],
        correct: 2,
        explanation: {
          en: "About 78 out of every 100 parts are nitrogen.",
          si: "කොටස් 100කින් 78ක් පමණ නයිට්‍රජන් වේ.",
        },
      },
      {
        question: {
          en: "About how much oxygen is in 100 litres of dry air?",
          si: "වියළි වාතය ලීටර 100ක ඔක්සිජන් ලීටර කීයක් පමණ තිබේ ද?",
        },
        options: [
          {
            en: "21 L",
            si: "21 L",
          },
          {
            en: "1 L",
            si: "1 L",
          },
          {
            en: "78 L",
            si: "78 L",
          },
        ],
        correct: 0,
        explanation: {
          en: "21% of 100 litres is 21 litres.",
          si: "ලීටර 100කින් 21%ක් යනු ලීටර 21කි.",
        },
      },
      {
        question: {
          en: "Where do most rain clouds form?",
          si: "බොහෝ වැසි වලාකුළු හටගන්නේ කොහි ද?",
        },
        options: [
          {
            en: "Stratosphere",
            si: "අපරිවර්තී ගෝලයේ",
          },
          {
            en: "Troposphere",
            si: "පරිවර්තී ගෝලයේ",
          },
          {
            en: "Outer space",
            si: "අභ්‍යවකාශයේ",
          },
        ],
        correct: 1,
        explanation: {
          en: "Most water vapour and weather are in the lowest atmospheric layer.",
          si: "ජල වාෂ්ප බොහොමයක් ඇත්තේ කාලගුණික වෙනස්කම් සිදුවන පහළම ස්තරයේයි.",
        },
      },
    ],
  },
  {
    id: "heat",
    competency: "3.9, 3.10",
    title: {
      en: "Heat and temperature",
      si: "තාපය හා උෂ්ණත්වය",
    },
    hook: {
      en: "Why does a metal spoon get warm in a cup of tea?",
      si: "තේ කෝප්පයක ඇති ලෝහ හැන්දේ මිට උණුසුම් වන්නේ ඇයි?",
    },
    summary: [
      {
        en: "Temperature tells how hot or cold something is. A thermometer can measure it in degrees Celsius (°C).",
        si: "වස්තුවක් කොපමණ උණුසුම් හෝ සිසිල් ද යන්න උෂ්ණත්වයෙන් දැක්වේ. උෂ්ණත්වමානයකින් එය සෙල්සියස් අංශකවලින් (°C) මැනිය හැකියි.",
      },
      {
        en: "Heat flows from a hotter region to a cooler region. Transfer through the metal of a spoon is conduction.",
        si: "තාපය වැඩි උෂ්ණත්වයක සිට අඩු උෂ්ණත්වයකට ගලා යයි. හැන්දේ ලෝහය තුළින් තාපය ගමන් කිරීම තාප සන්නයනයයි.",
      },
      {
        en: "Convection carries heat by moving liquids or gases. Radiation carries energy from the Sun through space.",
        si: "ද්‍රව හෝ වායු ගමන් කරමින් තාපය ගෙන යාම සංවහනයයි. සූර්ය ශක්තිය අභ්‍යවකාශය හරහා අපට ලැබෙන්නේ විකිරණයෙනි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "What does a thermometer measure?",
          si: "උෂ්ණත්වමානයකින් මනින්නේ කුමක් ද?",
        },
        options: [
          {
            en: "Mass",
            si: "ස්කන්ධය",
          },
          {
            en: "Heat energy",
            si: "තාප ශක්තිය",
          },
          {
            en: "Temperature",
            si: "උෂ්ණත්වය",
          },
        ],
        correct: 2,
        explanation: {
          en: "A reading of 30 °C gives a temperature.",
          si: "30 °C යන පාඨාංකය උෂ්ණත්වයකි.",
        },
      },
      {
        question: {
          en: "How does heat reach the handle through a metal spoon?",
          si: "ලෝහ හැන්ද දිගේ මිටට තාපය යන්නේ කෙසේ ද?",
        },
        options: [
          {
            en: "Conduction",
            si: "සන්නයනය",
          },
          {
            en: "Convection",
            si: "සංවහනය",
          },
          {
            en: "Evaporation",
            si: "වාෂ්පීභවනය",
          },
        ],
        correct: 0,
        explanation: {
          en: "The metal stays in place while energy travels through it.",
          si: "ලෝහය තැනින් තැනට ගමන් නොකර එය තුළින් ශක්තිය ගමන් කරයි.",
        },
      },
      {
        question: {
          en: "How does solar energy cross empty space?",
          si: "සූර්ය ශක්තිය හිස් අවකාශය හරහා ගමන් කරන්නේ කෙසේ ද?",
        },
        options: [
          {
            en: "Radiation",
            si: "විකිරණය",
          },
          {
            en: "Convection",
            si: "සංවහනය",
          },
          {
            en: "Conduction",
            si: "සන්නයනය",
          },
        ],
        correct: 0,
        explanation: {
          en: "Radiation can travel without a material medium.",
          si: "විකිරණයට ද්‍රව්‍යමය මාධ්‍යයක් අවශ්‍ය නැත.",
        },
      },
    ],
  },
  {
    id: "soil",
    competency: "4.3",
    title: {
      en: "Soil",
      si: "පස",
    },
    hook: {
      en: "Why does water drain quickly through sandy soil?",
      si: "වැලි සහිත පසකින් ජලය ඉක්මනින් බැස යන්නේ ඇයි?",
    },
    summary: [
      {
        en: "Soil contains mineral particles, decayed organic matter called humus, living things, water and air.",
        si: "පසෙහි ඛනිජ අංශු, හියුමස් නම් දිරූ කාබනික ද්‍රව්‍ය, ජීවීන්, ජලය හා වාතය ඇත.",
      },
      {
        en: "Large gaps between sand grains let water drain quickly. Fine clay holds more water. Loam has a useful mix of particle sizes.",
        si: "වැලි කැට අතර විශාල හිඩැස්වලින් ජලය ඉක්මනින් බැස යයි. සියුම් මැටි පස වැඩි ජලයක් රඳවයි. ලෝම පසෙහි විවිධ ප්‍රමාණවල අංශු මිශ්‍ර වී ඇත.",
      },
      {
        en: "Wind and flowing water can carry topsoil away. Plant roots hold soil and reduce this erosion.",
        si: "සුළඟ හා ගලා යන ජලය මතුපිට පස ගෙන යයි. ශාක මුල් පස රඳවාගෙන මෙම ඛාදනය අඩු කරයි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "What forms when fallen leaves decay in soil?",
          si: "වැටුණු කොළ පසෙහි දිරා යාමෙන් සෑදෙන්නේ කුමක් ද?",
        },
        options: [
          {
            en: "Sand",
            si: "වැලි",
          },
          {
            en: "Humus",
            si: "හියුමස්",
          },
          {
            en: "Gravel",
            si: "බොරළු",
          },
        ],
        correct: 1,
        explanation: {
          en: "Humus comes from decayed organic material.",
          si: "දිරාපත් වූ කාබනික ද්‍රව්‍යවලින් හියුමස් සෑදේ.",
        },
      },
      {
        question: {
          en: "Which soil usually drains fastest?",
          si: "සාමාන්‍යයෙන් ජලය වේගයෙන්ම බැස යන්නේ කුමන පසෙන් ද?",
        },
        options: [
          {
            en: "Loam",
            si: "ලෝම පස",
          },
          {
            en: "Sandy soil",
            si: "වැලි පස",
          },
          {
            en: "Clay soil",
            si: "මැටි පස",
          },
        ],
        correct: 1,
        explanation: {
          en: "Large spaces between sand grains let water pass easily.",
          si: "වැලි කැට අතර විශාල හිඩැස් නිසා ජලයට පහසුවෙන් ගමන් කළ හැකියි.",
        },
      },
      {
        question: {
          en: "What helps keep topsoil on a slope during rain?",
          si: "වැස්සට බෑවුමක මතුපිට පස සේදී යාම අඩු කරන්නේ කුමක් ද?",
        },
        options: [
          {
            en: "Growing grass",
            si: "තණකොළ වැවීම",
          },
          {
            en: "Removing plants",
            si: "ශාක ඉවත් කිරීම",
          },
          {
            en: "Leaving soil bare",
            si: "පස නිරාවරණය කිරීම",
          },
        ],
        correct: 0,
        explanation: {
          en: "Grass roots bind soil particles together.",
          si: "තණකොළ මුල් පසෙහි අංශු එකට බැඳ තබයි.",
        },
      },
    ],
  },
  {
    id: "motion",
    competency: "3.11",
    title: {
      en: "Force and motion",
      si: "බලය හා චලිතය",
    },
    hook: {
      en: "Can you walk six metres and have zero displacement?",
      si: "මීටර හයක් ඇවිද ගියත් විස්ථාපනය ශුන්‍ය විය හැකි ද?",
    },
    summary: [
      {
        en: "Distance is the total length of your path. Displacement is the straight-line change from start to finish, with direction.",
        si: "දුර යනු ගිය මාර්ගයේ මුළු දිගයි. විස්ථාපනය යනු ආරම්භයේ සිට අවසානයට දිශාව සහිත පිහිටීමේ සරල රේඛීය වෙනසයි.",
      },
      {
        en: "Walk 3 m east and 3 m west. Your distance is 6 m, but you finish where you started, so displacement is zero.",
        si: "නැගෙනහිරට මීටර 3ක් හා බටහිරට මීටර 3ක් යන්න. දුර මීටර 6යි. ආරම්භක ස්ථානයටම පැමිණි නිසා විස්ථාපනය ශුන්‍යයි.",
      },
      {
        en: "A push or pull is a force. It can change an object’s speed, direction or shape.",
        si: "තල්ලුවක් හෝ ඇදීමක් බලයකි. එයින් වස්තුවක වේගය, දිශාව හෝ හැඩය වෙනස් කළ හැකියි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "You walk 5 m north and 2 m south. What distance did you walk?",
          si: "උතුරට මීටර 5ක් ගොස් දකුණට මීටර 2ක් ගියා. ගිය දුර කීය ද?",
        },
        options: [
          {
            en: "0 m",
            si: "0 m",
          },
          {
            en: "7 m",
            si: "7 m",
          },
          {
            en: "3 m",
            si: "3 m",
          },
        ],
        correct: 1,
        explanation: {
          en: "Distance counts both parts of the path, so 5 + 2 = 7 m.",
          si: "දුර සඳහා කොටස් දෙකම එකතු කරයි. 5 + 2 = 7 m.",
        },
      },
      {
        question: {
          en: "What is the displacement for that same walk of 5 m north and 2 m south?",
          si: "උතුරට මීටර 5ක් හා දකුණට මීටර 2ක් ගිය විට විස්ථාපනය කුමක් ද?",
        },
        options: [
          {
            en: "7 m north",
            si: "උතුරට 7 m",
          },
          {
            en: "3 m south",
            si: "දකුණට 3 m",
          },
          {
            en: "3 m north",
            si: "උතුරට 3 m",
          },
        ],
        correct: 2,
        explanation: {
          en: "The last 2 m undo part of the first 5 m. You finish 3 m north of the start.",
          si: "ආපසු මීටර 2ක් පැමිණි පසු ආරම්භයට උතුරින් මීටර 3ක් දුරින් සිටියි.",
        },
      },
      {
        question: {
          en: "Which shows a force changing shape?",
          si: "බලයකින් හැඩය වෙනස් වීම පෙන්වන්නේ කුමක් ද?",
        },
        options: [
          {
            en: "A lamp glowing",
            si: "පහනක් දැල්වීම",
          },
          {
            en: "Water evaporating",
            si: "ජලය වාෂ්ප වීම",
          },
          {
            en: "Squeezing a sponge",
            si: "ස්පොන්ජියක් මිරිකීම",
          },
        ],
        correct: 2,
        explanation: {
          en: "The push compresses the sponge.",
          si: "අතින් යොදන බලයට ස්පොන්ජිය සම්පීඩනය වේ.",
        },
      },
    ],
  },
  {
    id: "nutrients",
    competency: "1.9",
    title: {
      en: "Nutrients in food",
      si: "ආහාරවල ඇති පෝෂක",
    },
    hook: {
      en: "What do rice, dhal and vegetables each bring to lunch?",
      si: "බත්, පරිප්පු හා එළවළුවලින් දවල් කෑමට ලැබෙන්නේ මොනවාද?",
    },
    summary: [
      {
        en: "Rice supplies starch, a carbohydrate used for energy. Fats also supply energy and can store it for later.",
        si: "බත්වල ඇති පිෂ්ටය ශක්තිය ලබා දෙන කාබෝහයිඩ්‍රේටයකි. මේද ද ශක්තිය ලබා දෙන අතර ශක්තිය ගබඩා කිරීමට උපකාරී වේ.",
      },
      {
        en: "Dhal supplies protein for growth and tissue repair. Vegetables supply vitamins, minerals and fibre.",
        si: "පරිප්පුවල ප්‍රෝටීන වර්ධනයට හා පටක අලුත්වැඩියාවට උපකාරී වේ. එළවළුවලින් විටමින්, ඛනිජ ලවණ හා තන්තු ලැබේ.",
      },
      {
        en: "A teacher can test a sample for starch with iodine solution. A blue-black colour shows that starch is present.",
        si: "ගුරුතුමියට අයඩින් ද්‍රාවණයෙන් ආහාර සාම්පලයක පිෂ්ටය පරීක්ෂා කළ හැකියි. නිල් කළු පැහැයක් ලැබීම පිෂ්ටය ඇති බව පෙන්වයි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "Which nutrient helps repair tissues?",
          si: "පටක අලුත්වැඩියාවට උදව් වන පෝෂකය කුමක් ද?",
        },
        options: [
          {
            en: "Protein",
            si: "ප්‍රෝටීන",
          },
          {
            en: "Fibre",
            si: "තන්තු",
          },
          {
            en: "Starch",
            si: "පිෂ්ටය",
          },
        ],
        correct: 0,
        explanation: {
          en: "Proteins provide building blocks for new tissue.",
          si: "නව පටක සෑදීමට අවශ්‍ය තැනුම් ඒකක ප්‍රෝටීනවලින් ලැබේ.",
        },
      },
      {
        question: {
          en: "Which nutrient group includes starch?",
          si: "පිෂ්ටය අයත් පෝෂක කාණ්ඩය කුමක් ද?",
        },
        options: [
          {
            en: "Fats",
            si: "මේද",
          },
          {
            en: "Vitamins",
            si: "විටමින්",
          },
          {
            en: "Carbohydrates",
            si: "කාබෝහයිඩ්‍රේට",
          },
        ],
        correct: 2,
        explanation: {
          en: "Starch is a carbohydrate made of many linked sugar units.",
          si: "පිෂ්ටය සීනි ඒකක රැසක් බැඳී සෑදුණු කාබෝහයිඩ්‍රේටයකි.",
        },
      },
      {
        question: {
          en: "A sample turns blue-black with iodine. What is present?",
          si: "අයඩින් සමඟ නිල් කළු වූ සාම්පලයක ඇත්තේ කුමක් ද?",
        },
        options: [
          {
            en: "Fat",
            si: "මේදය",
          },
          {
            en: "Starch",
            si: "පිෂ්ටය",
          },
          {
            en: "Salt",
            si: "ලුණු",
          },
        ],
        correct: 1,
        explanation: {
          en: "This colour is evidence of starch in the sample.",
          si: "මෙය පිෂ්ටය සඳහා අයඩින් පරීක්ෂාවේ ධන ප්‍රතිඵලයයි.",
        },
      },
    ],
  },
  {
    id: "rocks",
    competency: "4.4",
    title: {
      en: "Minerals and rocks",
      si: "ඛනිජ හා පාෂාණ",
    },
    hook: {
      en: "Why can you see different coloured grains in granite?",
      si: "ග්‍රැනයිට්වල විවිධ පාට කැට පෙනෙන්නේ ඇයි?",
    },
    summary: [
      {
        en: "A mineral is a naturally occurring solid with a characteristic composition and structure. Quartz is one example.",
        si: "ඛනිජයක් යනු විශේෂිත සංයුතියක් හා ව්‍යුහයක් ඇති ස්වාභාවික ඝන ද්‍රව්‍යයකි. තිරුවානා ඊට උදාහරණයකි.",
      },
      {
        en: "A rock consists of one or more minerals. Granite usually contains quartz, feldspar and mica.",
        si: "පාෂාණයක් ඛනිජ එකකින් හෝ කිහිපයකින් සෑදේ. ග්‍රැනයිට්වල සාමාන්‍යයෙන් තිරුවානා, ෆෙල්ඩ්ස්පාර් හා මයිකා ඇත.",
      },
      {
        en: "Hardness is resistance to scratching. Minerals have different uses because their properties differ. Sri Lankan graphite conducts electricity.",
        si: "දෘඪතාව යනු සීරීමට ඇති ප්‍රතිරෝධයයි. ගුණ වෙනස් නිසා ඛනිජවල භාවිත ද වෙනස්ය. ශ්‍රී ලංකාවේ හමුවන මිනිරන් විදුලිය සන්නයනය කරයි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "Which is a rock made of several minerals?",
          si: "ඛනිජ කිහිපයකින් සෑදුණු පාෂාණය කුමක් ද?",
        },
        options: [
          {
            en: "Quartz",
            si: "තිරුවානා",
          },
          {
            en: "Mica",
            si: "මයිකා",
          },
          {
            en: "Granite",
            si: "ග්‍රැනයිට්",
          },
        ],
        correct: 2,
        explanation: {
          en: "Quartz and mica can be individual grains in granite.",
          si: "තිරුවානා හා මයිකා ග්‍රැනයිට් තුළ ඇති ඛනිජ කැට විය හැකියි.",
        },
      },
      {
        question: {
          en: "A mineral resists scratching. What property is tested?",
          si: "ඛනිජයක් සීරීමට ඔරොත්තු දෙයි. පරීක්ෂා කළ ගුණය කුමක් ද?",
        },
        options: [
          {
            en: "Colour",
            si: "වර්ණය",
          },
          {
            en: "Mass",
            si: "ස්කන්ධය",
          },
          {
            en: "Hardness",
            si: "දෘඪතාව",
          },
        ],
        correct: 2,
        explanation: {
          en: "The harder a mineral is, the harder it is to scratch.",
          si: "දෘඪතාව වැඩි ඛනිජයක් සීරීම වඩා අපහසුයි.",
        },
      },
      {
        question: {
          en: "Which property makes graphite useful as an electrode?",
          si: "මිනිරන් ඉලෙක්ට්‍රෝඩයකට සුදුසු වන ගුණය කුමක් ද?",
        },
        options: [
          {
            en: "Softness",
            si: "මෘදු බව",
          },
          {
            en: "Dark colour",
            si: "අඳුරු වර්ණය",
          },
          {
            en: "Electrical conductivity",
            si: "විද්‍යුත් සන්නායකතාව",
          },
        ],
        correct: 2,
        explanation: {
          en: "An electrode needs to carry electric current.",
          si: "ඉලෙක්ට්‍රෝඩයක් හරහා විදුලි ධාරාව ගමන් කළ යුතුයි.",
        },
      },
    ],
  },
  {
    id: "sources",
    competency: "4.5",
    title: {
      en: "Sources of energy",
      si: "ශක්ති ප්‍රභව",
    },
    hook: {
      en: "Why can a solar panel keep working without fuel deliveries?",
      si: "ඉන්ධන ගෙනැවිත් නොදී සූර්ය පැනලයක් භාවිත කළ හැක්කේ ඇයි?",
    },
    summary: [
      {
        en: "An energy source supplies energy. Sunlight, wind and flowing water are replenished naturally on a human timescale.",
        si: "ශක්තිය ලබා දෙන දෙයක් ශක්ති ප්‍රභවයකි. හිරු එළිය, සුළඟ හා ගලා යන ජලය අපේ ජීවිත කාලය තුළ ස්වාභාවිකව යළි ලැබෙන ප්‍රභවයි.",
      },
      {
        en: "Coal, petroleum and natural gas take millions of years to form. We use these non-renewable fuels much faster than they form.",
        si: "ගල් අඟුරු, ඛනිජ තෙල් හා ස්වාභාවික වායු සෑදීමට වසර මිලියන ගණනක් ගත වේ. මේ පුනර්ජනනීය නොවන ඉන්ධන සෑදෙනවාට වඩා වේගයෙන් අපි භාවිත කරමු.",
      },
      {
        en: "Saving energy reduces demand. Using daylight when it is bright enough lets us switch off unnecessary lights.",
        si: "ශක්තිය ඉතිරි කිරීමෙන් ඉල්ලුම අඩු වේ. ප්‍රමාණවත් දිවා ආලෝකය ඇති විට අනවශ්‍ය විදුලි පහන් නිවා දැමිය හැකියි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "Which is a renewable source?",
          si: "පුනර්ජනනීය ශක්ති ප්‍රභවය කුමක් ද?",
        },
        options: [
          {
            en: "Wind",
            si: "සුළඟ",
          },
          {
            en: "Coal",
            si: "ගල් අඟුරු",
          },
          {
            en: "Petroleum",
            si: "ඛනිජ තෙල්",
          },
        ],
        correct: 0,
        explanation: {
          en: "Air movement is continually renewed by natural processes.",
          si: "ස්වාභාවික ක්‍රියාවලි නිසා වාතයේ චලනය නැවත නැවත ඇති වේ.",
        },
      },
      {
        question: {
          en: "Why is coal classed as non-renewable?",
          si: "ගල් අඟුරු පුනර්ජනනීය නොවන ප්‍රභවයක් වන්නේ ඇයි?",
        },
        options: [
          {
            en: "It gives heat",
            si: "එය තාපය ලබා දෙයි",
          },
          {
            en: "It forms very slowly",
            si: "එය සෑදෙන්නේ ඉතා සෙමින්",
          },
          {
            en: "It is solid",
            si: "එය ඝන ද්‍රව්‍යයකි",
          },
        ],
        correct: 1,
        explanation: {
          en: "We cannot replace the coal we burn within a human lifetime.",
          si: "අප දහනය කරන ගල් අඟුරු මිනිස් ජීවිත කාලයක් තුළ නැවත සෑදෙන්නේ නැහැ.",
        },
      },
      {
        question: {
          en: "Which choice saves electricity in a bright classroom?",
          si: "හොඳින් හිරු එළිය ලැබෙන පන්තියක විදුලිය ඉතිරි කරන්නේ කෙසේ ද?",
        },
        options: [
          {
            en: "Switch off unneeded lights",
            si: "අනවශ්‍ය පහන් නිවන්න",
          },
          {
            en: "Keep every light on",
            si: "සියලු පහන් දල්වා තබන්න",
          },
          {
            en: "Add more lamps",
            si: "තවත් පහන් දල්වන්න",
          },
        ],
        correct: 0,
        explanation: {
          en: "Daylight can provide the light needed for reading.",
          si: "කියවීමට අවශ්‍ය ආලෝකය දිවා එළියෙන් ලබා ගත හැකියි.",
        },
      },
    ],
  },
];
