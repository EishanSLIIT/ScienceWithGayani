import type { Unit } from "../curriculum";

// Chapter order from the student textbook. The competency numbers refer to the NIE guide.
export const grade9: Unit[] = [
  {
    id: "microbe-uses",
    competency: "1.1",
    title: {
      en: "Applications of microorganisms",
      si: "ක්ෂුද්‍ර ජීවීන්ගේ භාවිත",
    },
    hook: {
      en: "Why are there tiny holes inside a slice of bread?",
      si: "පාන් පෙත්තක් ඇතුළේ කුඩා සිදුරු තිබෙන්නේ ඇයි?",
    },
    summary: [
      {
        en: "Yeast is a microscopic fungus. During fermentation it breaks down sugars, releasing carbon dioxide that makes dough rise.",
        si: "යීස්ට් යනු අන්වීක්ෂීය දිලීරයකි. පැසීමේදී එය සීනි බිඳ දමා කාබන් ඩයොක්සයිඩ් පිට කරයි. මේ වායුවෙන් පිටි ගුලිය පිපෙයි.",
      },
      {
        en: "Decomposers turn plant waste into compost. Certain microorganisms in wastewater treatment break down organic waste.",
        si: "වියෝජකයෝ ශාක අපද්‍රව්‍ය කොම්පෝස්ට් බවට පත් කරති. අපජල පිරිපහදුවේදී සමහර ක්ෂුද්‍ර ජීවීන් කාබනික අපද්‍රව්‍ය බිඳ දමයි.",
      },
      {
        en: "Some bacteria in the root nodules of legumes convert nitrogen from the air into compounds that plants can use.",
        si: "රනිල ශාකවල මූල ගැටිතිවල සිටින සමහර බැක්ටීරියා වායුගෝලීය නයිට්‍රජන් ශාකවලට භාවිත කළ හැකි සංයෝග බවට හරවයි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "Which gas makes bread dough rise during fermentation?",
          si: "පැසීමේදී පාන් පිටි ගුලිය පිපීමට හේතු වන වායුව කුමක් ද?",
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
            en: "Nitrogen",
            si: "නයිට්‍රජන්",
          },
        ],
        correct: 1,
        explanation: {
          en: "Carbon dioxide from yeast forms bubbles trapped in the dough.",
          si: "යීස්ට් නිකුත් කරන කාබන් ඩයොක්සයිඩ් බුබුළු පිටි ගුලිය තුළ සිර වේ.",
        },
      },
      {
        question: {
          en: "Which process helps treat wastewater?",
          si: "අපජල පිරිපහදුවට උපකාරී වන්නේ කුමන ක්‍රියාව ද?",
        },
        options: [
          {
            en: "Breaking down organic waste",
            si: "කාබනික අපද්‍රව්‍ය බිඳ දැමීම",
          },
          {
            en: "Pollinating flowers",
            si: "මල් පරාගණය",
          },
          {
            en: "Forming root nodules",
            si: "මූල ගැටිති සෑදීම",
          },
        ],
        correct: 0,
        explanation: {
          en: "Microbes can use organic waste as a food source.",
          si: "ක්ෂුද්‍ර ජීවීන්ට කාබනික අපද්‍රව්‍ය ආහාර ප්‍රභවයක් ලෙස භාවිත කළ හැකියි.",
        },
      },
      {
        question: {
          en: "What is the benefit of nitrogen-fixing bacteria in bean roots?",
          si: "බෝංචි මුල්වල නයිට්‍රජන් තිර කරන බැක්ටීරියාවලින් ලැබෙන වාසිය කුමක් ද?",
        },
        options: [
          {
            en: "They make sunlight",
            si: "හිරු එළිය නිපදවයි",
          },
          {
            en: "They supply usable nitrogen compounds",
            si: "භාවිත කළ හැකි නයිට්‍රජන් සංයෝග ලබා දෙයි",
          },
          {
            en: "They absorb all soil water",
            si: "පසේ ජලය සියල්ල උරා ගනී",
          },
        ],
        correct: 1,
        explanation: {
          en: "Beans cannot use nitrogen gas directly. The bacteria convert it to usable forms.",
          si: "බෝංචි ශාකයට නයිට්‍රජන් වායුව සෘජුව යොදාගත නොහැකියි. බැක්ටීරියා එය සුදුසු සංයෝගවලට හරවයි.",
        },
      },
    ],
  },
  {
    id: "senses",
    competency: "1.2",
    title: {
      en: "Eye and ear",
      si: "ඇස හා කන",
    },
    hook: {
      en: "How does your brain know that a bell is ringing?",
      si: "සීනුවක් නාද වන බව මොළයට දැනෙන්නේ කොහොමද?",
    },
    summary: [
      {
        en: "The iris controls the size of the pupil. The cornea and lens focus light on the retina, where receptors respond to light.",
        si: "තාරා මණ්ඩලය කණිනිකාවේ ප්‍රමාණය පාලනය කරයි. ස්වච්ඡ මණ්ඩලය හා කාචය ආලෝකය දෘෂ්ටි විතානය මත නාභිගත කරයි. එහි ප්‍රතිග්‍රාහක ආලෝකයට ප්‍රතිචාර දක්වයි.",
      },
      {
        en: "Sound vibrates the eardrum. Three small bones transmit vibrations to the inner ear. Receptors in the cochlea convert vibrations into nerve signals.",
        si: "ශබ්දයෙන් කර්ණපටහය කම්පනය වේ. කුඩා අස්ථි තුනක් කම්පන අභ්‍යන්තර කනට ගෙන යයි. කර්ණශංඛයේ ප්‍රතිග්‍රාහක ඒවා ස්නායු සංඥාවලට හරවයි.",
      },
      {
        en: "The optic nerve carries visual signals to the brain. The auditory nerve carries signals for hearing. The inner ear also helps with balance.",
        si: "දෘෂ්ටි ස්නායුව පෙනීමට අදාළ සංඥාත් ශ්‍රවණ ස්නායුව ඇසීමට අදාළ සංඥාත් මොළයට ගෙන යයි. අභ්‍යන්තර කන සමබරතාවට ද උපකාරී වේ.",
      },
    ],
    quiz: [
      {
        question: {
          en: "Where is the image focused in a healthy eye?",
          si: "නිරෝගී ඇසක ප්‍රතිබිම්බය නාභිගත වන්නේ කොතැන ද?",
        },
        options: [
          {
            en: "Retina",
            si: "දෘෂ්ටි විතානය",
          },
          {
            en: "Optic nerve",
            si: "දෘෂ්ටි ස්නායුව",
          },
          {
            en: "Iris",
            si: "තාරා මණ්ඩලය",
          },
        ],
        correct: 0,
        explanation: {
          en: "The light-sensitive receptors lie in the retina.",
          si: "ආලෝක සංවේදී ප්‍රතිග්‍රාහක පිහිටන්නේ දෘෂ්ටි විතානයේය.",
        },
      },
      {
        question: {
          en: "Which structure controls the size of the pupil?",
          si: "කණිනිකාවේ ප්‍රමාණය පාලනය කරන්නේ කුමක් ද?",
        },
        options: [
          {
            en: "Retina",
            si: "දෘෂ්ටි විතානය",
          },
          {
            en: "Iris",
            si: "තාරා මණ්ඩලය",
          },
          {
            en: "Lens",
            si: "කාචය",
          },
        ],
        correct: 1,
        explanation: {
          en: "Muscles of the iris adjust the opening through which light enters.",
          si: "තාරා මණ්ඩලයේ පේශි ආලෝකය ඇතුළු වන විවරයේ ප්‍රමාණය වෙනස් කරයි.",
        },
      },
      {
        question: {
          en: "Where do vibrations become nerve signals for hearing?",
          si: "ශ්‍රවණයේදී කම්පන ස්නායු සංඥා බවට පත් වන්නේ කොහි ද?",
        },
        options: [
          {
            en: "Outer ear",
            si: "බාහිර කනේ",
          },
          {
            en: "Eardrum",
            si: "කර්ණපටහයේ",
          },
          {
            en: "Cochlea",
            si: "කර්ණශංඛයේ",
          },
        ],
        correct: 2,
        explanation: {
          en: "Sensory cells inside the cochlea respond to the vibrations.",
          si: "කර්ණශංඛය තුළ සංවේදක සෛල කම්පනවලට ප්‍රතිචාර දක්වයි.",
        },
      },
    ],
  },
  {
    id: "substances",
    competency: "2.1",
    title: {
      en: "Nature and properties of matter",
      si: "පදාර්ථයේ ස්වභාවය හා ගුණ",
    },
    hook: {
      en: "Why is water a compound while sea water is a mixture?",
      si: "ජලය සංයෝගයක් වුණත් මුහුදු ජලය මිශ්‍රණයක් වන්නේ ඇයි?",
    },
    summary: [
      {
        en: "An element contains only one kind of atom. The number of protons in its nucleus is its atomic number. Protons plus neutrons give the mass number.",
        si: "මූලද්‍රව්‍යයක ඇත්තේ එක් පරමාණු වර්ගයකි. න්‍යෂ්ටියේ ප්‍රෝටෝන ගණන පරමාණුක ක්‍රමාංකයයි. ප්‍රෝටෝන හා නියුට්‍රෝන ගණන් එකතු කළ විට ස්කන්ධ ක්‍රමාංකය ලැබේ.",
      },
      {
        en: "In a compound, different elements combine chemically in a fixed ratio. Each H₂O molecule has two hydrogen atoms and one oxygen atom.",
        si: "සංයෝගයක විවිධ මූලද්‍රව්‍ය නියත අනුපාතයකින් රසායනිකව බැඳී ඇත. H₂O අණුවක හයිඩ්‍රජන් පරමාණු දෙකක් හා ඔක්සිජන් පරමාණුවක් ඇත.",
      },
      {
        en: "The proportions in a mixture can change. Salt and water in sea water can be separated by physical methods such as distillation.",
        si: "මිශ්‍රණයක සංඝටක අනුපාත වෙනස් විය හැකියි. ආසවනය වැනි භෞතික ක්‍රමයකින් මුහුදු ජලයේ ලුණු හා ජලය වෙන් කළ හැකියි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "An atom has 6 protons and 7 neutrons. What is its mass number?",
          si: "පරමාණුවක ප්‍රෝටෝන 6ක් හා නියුට්‍රෝන 7ක් ඇත. ස්කන්ධ ක්‍රමාංකය කීය ද?",
        },
        options: [
          {
            en: "13",
            si: "13",
          },
          {
            en: "6",
            si: "6",
          },
          {
            en: "7",
            si: "7",
          },
        ],
        correct: 0,
        explanation: {
          en: "Add the particles in the nucleus. 6 + 7 = 13.",
          si: "න්‍යෂ්ටියේ අංශු ගණන් එකතු කරන්න. 6 + 7 = 13.",
        },
      },
      {
        question: {
          en: "Which is a compound?",
          si: "සංයෝගය කුමක් ද?",
        },
        options: [
          {
            en: "Sea water",
            si: "මුහුදු ජලය",
          },
          {
            en: "Pure water",
            si: "සංශුද්ධ ජලය",
          },
          {
            en: "Oxygen gas",
            si: "ඔක්සිජන් වායුව",
          },
        ],
        correct: 1,
        explanation: {
          en: "Water contains two elements chemically combined in a fixed ratio.",
          si: "ජලයේ මූලද්‍රව්‍ය දෙකක් නියත අනුපාතයකින් රසායනිකව බැඳී ඇත.",
        },
      },
      {
        question: {
          en: "How many hydrogen atoms are in three H₂O molecules?",
          si: "H₂O අණු තුනක හයිඩ්‍රජන් පරමාණු කීයක් තිබේ ද?",
        },
        options: [
          {
            en: "3",
            si: "3",
          },
          {
            en: "9",
            si: "9",
          },
          {
            en: "6",
            si: "6",
          },
        ],
        correct: 2,
        explanation: {
          en: "Each molecule has two H atoms. Three molecules have 3 × 2 = 6.",
          si: "එක් අණුවක H පරමාණු දෙකයි. අණු තුනක 3 × 2 = 6යි.",
        },
      },
    ],
  },
  {
    id: "force",
    competency: "3.1",
    title: {
      en: "Basic concepts of force",
      si: "බලය හා සම්බන්ධ මූලික සංකල්ප",
    },
    hook: {
      en: "How do you find the combined force in a tug of war?",
      si: "කඹ ඇදීමේදී දෙපසින් යොදන බලවල සම්ප්‍රයුක්තය සොයන්නේ කොහොමද?",
    },
    summary: [
      {
        en: "Describe a force by its magnitude, direction and point of application. A newton spring balance measures force in newtons (N).",
        si: "බලයක විශාලත්වය, දිශාව හා යෙදෙන ලක්ෂ්‍යය සඳහන් කරන්න. නිව්ටන් දුනු තරාදියෙන් බලය නිව්ටන් (N) වලින් මනී.",
      },
      {
        en: "The resultant is one force with the combined effect of the forces. Add forces in the same direction. Subtract opposing forces along the same line.",
        si: "බල කිහිපයක ඒකාබද්ධ බලපෑම ඇති කරන තනි බලය සම්ප්‍රයුක්තයයි. එකම දිශාවේ බල එකතු කරන්න. එකම රේඛාවේ ප්‍රතිවිරුද්ධ බලවල වෙනස ගන්න.",
      },
      {
        en: "A zero resultant means no change in velocity. An object already moving may keep moving at constant speed in a straight line.",
        si: "සම්ප්‍රයුක්තය ශුන්‍ය නම් ප්‍රවේගය වෙනස් නොවේ. ගමන් කරමින් ඇති වස්තුවකට එකම වේගයෙන් සරල රේඛාවක දිගටම යා හැකියි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "Two people push a cart east with 12 N and 8 N. What is their resultant?",
          si: "දෙදෙනෙක් 12 N හා 8 N බලවලින් කරත්තයක් නැගෙනහිරට තල්ලු කරති. සම්ප්‍රයුක්තය කීය ද?",
        },
        options: [
          {
            en: "4 N east",
            si: "නැගෙනහිරට 4 N",
          },
          {
            en: "20 N east",
            si: "නැගෙනහිරට 20 N",
          },
          {
            en: "20 N west",
            si: "බටහිරට 20 N",
          },
        ],
        correct: 1,
        explanation: {
          en: "Both forces point east, so add their magnitudes. 12 + 8 = 20 N.",
          si: "බල දෙකම නැගෙනහිරට නිසා විශාලත්ව එකතු කරමු. 12 + 8 = 20 N.",
        },
      },
    ],
  },
  {
    id: "pressure",
    competency: "3.2",
    title: {
      en: "Pressure exerted by solids",
      si: "ඝන ද්‍රව්‍ය මගින් ඇති කරන පීඩනය",
    },
    hook: {
      en: "Why does a narrow bag strap press harder on your shoulder?",
      si: "සිහින් බෑග් පටියක් උරහිසට තදින් දැනෙන්නේ ඇයි?",
    },
    summary: [
      {
        en: "Pressure equals perpendicular force divided by contact area. Use newtons and square metres to get pascals (Pa).",
        si: "පීඩනය ලැබෙන්නේ අභිලම්බ බලය ස්පර්ශ වර්ගඵලයෙන් බෙදීමෙනි. නිව්ටන් හා වර්ග මීටර භාවිත කළ විට පිළිතුර පැස්කල් (Pa) වලින් ලැබේ.",
      },
      {
        en: "With the same force, a small area gives a larger pressure. A sharp drawing pin concentrates force on its tip.",
        si: "එකම බලය කුඩා වර්ගඵලයක යෙදූ විට පීඩනය වැඩියි. උල් ඇණයක තුඩට බලය කේන්ද්‍රගත වේ.",
      },
      {
        en: "A wide strap distributes the same force over a larger area. If the area stays fixed, doubling the force doubles the pressure.",
        si: "පළල් පටියකින් එකම බලය වැඩි වර්ගඵලයක බෙදා හරියි. වර්ගඵලය නියත විට බලය දෙගුණ කළොත් පීඩනයත් දෙගුණ වේ.",
      },
    ],
    quiz: [
      {
        question: {
          en: "A 6 N block rests on a face of area 0.02 m². What pressure does it exert?",
          si: "6 N බර කුට්ටියක් 0.02 m² මුහුණත මත තබා ඇත. පීඩනය කීය ද?",
        },
        options: [
          {
            en: "0.12 Pa",
            si: "0.12 Pa",
          },
          {
            en: "300 Pa",
            si: "300 Pa",
          },
          {
            en: "30 Pa",
            si: "30 Pa",
          },
        ],
        correct: 1,
        explanation: {
          en: "Pressure = 6 ÷ 0.02 = 300 N/m² = 300 Pa.",
          si: "පීඩනය = 6 ÷ 0.02 = 300 N/m² = 300 Pa.",
        },
      },
    ],
  },
  {
    id: "circulation",
    competency: "1.3",
    title: {
      en: "Human circulation",
      si: "මානව රුධිර සංසරණ පද්ධතිය",
    },
    hook: {
      en: "Why does blood pass through the heart twice in one full journey?",
      si: "සම්පූර්ණ වටයකදී රුධිරය හෘදය හරහා දෙවරක් ගමන් කරන්නේ ඇයි?",
    },
    summary: [
      {
        en: "The right side of the heart pumps blood to the lungs for gas exchange. The left side pumps oxygen-rich blood to the body.",
        si: "හෘදයේ දකුණු පසින් වායු හුවමාරුව සඳහා පෙනහළුවලට රුධිරය පොම්ප කරයි. වම් පසින් ඔක්සිජන් බහුල රුධිරය සිරුරට පොම්ප කරයි.",
      },
      {
        en: "Arteries carry blood away from the heart. Veins return it. The thin walls of capillaries allow substances to pass between blood and tissues.",
        si: "ධමනි මගින් රුධිරය හෘදයෙන් ඉවතටත් ශිරා මගින් හෘදය වෙතත් ගෙන යයි. කේශනාලිකාවල තුනී බිත්ති හරහා රුධිරය හා පටක අතර ද්‍රව්‍ය හුවමාරු වේ.",
      },
      {
        en: "Atria receive blood and ventricles pump it out. Valves keep blood moving in one direction.",
        si: "කර්ණිකාවලට රුධිරය ලැබේ. කෝෂිකා එය පිටතට පොම්ප කරයි. කපාට රුධිරය ආපසු ගැලීම වළක්වයි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "Which chamber pumps blood to the lungs?",
          si: "පෙනහළු වෙත රුධිරය පොම්ප කරන කුටීරය කුමක් ද?",
        },
        options: [
          {
            en: "Left ventricle",
            si: "වම් කෝෂිකාව",
          },
          {
            en: "Left atrium",
            si: "වම් කර්ණිකාව",
          },
          {
            en: "Right ventricle",
            si: "දකුණු කෝෂිකාව",
          },
        ],
        correct: 2,
        explanation: {
          en: "The right ventricle pumps into the pulmonary artery.",
          si: "දකුණු කෝෂිකාවෙන් පුප්ඵුසීය ධමනියට රුධිරය යවයි.",
        },
      },
      {
        question: {
          en: "What defines an artery?",
          si: "ධමනියක් හඳුනාගැනීමේ ලක්ෂණය කුමක් ද?",
        },
        options: [
          {
            en: "Returns blood to the heart",
            si: "හෘදය වෙත රුධිරය ගෙන යයි",
          },
          {
            en: "Carries blood away from the heart",
            si: "හෘදයෙන් ඉවතට රුධිරය ගෙන යයි",
          },
          {
            en: "Always carries oxygen-rich blood",
            si: "සැමවිටම ඔක්සිජන් බහුල රුධිරය ගෙන යයි",
          },
        ],
        correct: 1,
        explanation: {
          en: "Direction defines an artery. The pulmonary artery carries blood low in oxygen.",
          si: "වැදගත් වන්නේ ගලන දිශාවයි. පුප්ඵුසීය ධමනියේ ඔක්සිජන් අඩු රුධිරය ගලයි.",
        },
      },
      {
        question: {
          en: "Where does oxygen pass from blood into body tissues?",
          si: "රුධිරයේ ඔක්සිජන් සිරුරේ පටකවලට ලැබෙන්නේ කොහිදී ද?",
        },
        options: [
          {
            en: "Capillaries",
            si: "කේශනාලිකාවලදී",
          },
          {
            en: "Heart valves",
            si: "හෘද කපාටවලදී",
          },
          {
            en: "Large arteries",
            si: "මහා ධමනිවලදී",
          },
        ],
        correct: 0,
        explanation: {
          en: "A thin capillary wall gives a short diffusion distance.",
          si: "තුනී කේශනාලිකා බිත්තිය නිසා විසරණය වන දුර කෙටියි.",
        },
      },
    ],
  },
  {
    id: "growth",
    competency: "1.4",
    title: {
      en: "Plant growth substances",
      si: "ශාක වර්ධක ද්‍රව්‍ය",
    },
    hook: {
      en: "Why does a young shoot bend towards a window?",
      si: "ළපටි රිකිල්ලක් ජනේලය දෙසට නැමෙන්නේ ඇයි?",
    },
    summary: [
      {
        en: "Plants produce chemical messengers that regulate growth and development. Small amounts can have large effects.",
        si: "ශාක තම වර්ධනය හා විකසනය පාලනය කරන රසායනික ද්‍රව්‍ය නිපදවයි. ඉතා සුළු ප්‍රමාණයකින් වුවත් විශාල බලපෑමක් ඇති කළ හැකියි.",
      },
      {
        en: "In a shoot lit from one side, auxin promotes more cell elongation on the shaded side. Unequal growth bends it towards light.",
        si: "එක් පැත්තකින් ආලෝකය ලැබෙන රිකිල්ලක සෙවණ පැත්තේ සෛල වැඩිපුර දිගු වීමට ඔක්සීන උපකාරී වේ. අසමාන වර්ධනය නිසා එය ආලෝකය දෙසට නැමේ.",
      },
      {
        en: "Ethylene is a gaseous plant hormone that promotes ripening in fruits such as bananas and mangoes.",
        si: "එතිලීන් යනු කෙසෙල් හා අඹ වැනි පලතුරු ඉදීමට උපකාරී වන වායුමය ශාක හෝමෝනයකි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "Which substance helps cells in a shoot elongate?",
          si: "රිකිල්ලක සෛල දිගු වීමට උපකාරී වන්නේ කුමක් ද?",
        },
        options: [
          {
            en: "Auxin",
            si: "ඔක්සීන",
          },
          {
            en: "Chlorophyll",
            si: "හරිතප්‍රද",
          },
          {
            en: "Starch",
            si: "පිෂ්ටය",
          },
        ],
        correct: 0,
        explanation: {
          en: "Auxin regulates cell elongation in young shoots.",
          si: "ළපටි රිකිලිවල සෛල දිගු වීම ඔක්සීන මගින් පාලනය වේ.",
        },
      },
      {
        question: {
          en: "Which side grows longer when a shoot bends towards light?",
          si: "රිකිල්ලක් ආලෝකය දෙසට නැමෙන විට වැඩිපුර දිගු වන්නේ කුමන පැත්ත ද?",
        },
        options: [
          {
            en: "Shaded side",
            si: "සෙවණ පැත්ත",
          },
          {
            en: "Lit side",
            si: "එළිය වැටෙන පැත්ත",
          },
          {
            en: "Both grow equally",
            si: "දෙපසම සමානව",
          },
        ],
        correct: 0,
        explanation: {
          en: "The longer shaded side forms the outside of the bend.",
          si: "වැඩිපුර දිගු වූ සෙවණ පැත්ත වක්‍රයේ පිටත පිහිටයි.",
        },
      },
      {
        question: {
          en: "Which gas promotes the ripening of bananas?",
          si: "කෙසෙල් ඉදීමට උපකාරී වන වායුව කුමක් ද?",
        },
        options: [
          {
            en: "Nitrogen",
            si: "නයිට්‍රජන්",
          },
          {
            en: "Ethylene",
            si: "එතිලීන්",
          },
          {
            en: "Hydrogen",
            si: "හයිඩ්‍රජන්",
          },
        ],
        correct: 1,
        explanation: {
          en: "Ripening fruit gives off ethylene, which can affect nearby fruit too.",
          si: "ඉදෙන පලතුරුවලින් නිකුත් වන එතිලීන් අවට පලතුරුවලටත් බලපායි.",
        },
      },
    ],
  },
  {
    id: "movement",
    competency: "1.5",
    title: {
      en: "Support and movement in organisms",
      si: "ජීවීන්ගේ සන්ධාරණය හා චලනය",
    },
    hook: {
      en: "How do muscles bend and straighten an arm?",
      si: "අත නවන්නත් දිග හරින්නත් පේශි උදව් වෙන්නේ කොහොමද?",
    },
    summary: [
      {
        en: "Bones provide support and form joints where they meet. Tendons attach muscles to bones.",
        si: "අස්ථි සිරුරට ආධාර දෙයි. අස්ථි හමුවන තැන්වල සන්ධි ඇත. කණ්ඩරා මගින් පේශි අස්ථිවලට සම්බන්ධ කරයි.",
      },
      {
        en: "At the elbow, the biceps contracts to bend the arm. The triceps contracts to straighten it. These muscles act in opposite directions.",
        si: "වැලමිටේදී අත නැවීමට ද්විශීර්ෂ පේශියත් දිග හැරීමට ත්‍රිශීර්ෂ පේශියත් සංකෝචනය වේ. මේ පේශි ප්‍රතිවිරුද්ධව ක්‍රියා කරයි.",
      },
      {
        en: "Water inside plant cells pushes against their walls. This turgor pressure helps soft stems stand upright. Loss of water causes wilting.",
        si: "ශාක සෛල තුළ ජලය නිසා සෛල බිත්තිය මත ඇති වන ශුනතා පීඩනය මෘදු කඳන් සෘජුව තබයි. ජලය අඩු වූ විට ශාකය මැලවෙයි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "What attaches a muscle to a bone?",
          si: "පේශියක් අස්ථියකට සම්බන්ධ කරන්නේ කුමක් ද?",
        },
        options: [
          {
            en: "Ligament",
            si: "බන්ධනිය",
          },
          {
            en: "Cartilage",
            si: "කාටිලේජය",
          },
          {
            en: "Tendon",
            si: "කණ්ඩරාව",
          },
        ],
        correct: 2,
        explanation: {
          en: "A tendon transmits the pull of a contracting muscle to a bone.",
          si: "සංකෝචනය වන පේශියේ ඇදීම කණ්ඩරාව මගින් අස්ථියට ලැබේ.",
        },
      },
      {
        question: {
          en: "Which muscle contracts to straighten the elbow?",
          si: "වැලමිට දිග හැරීමට සංකෝචනය වන පේශිය කුමක් ද?",
        },
        options: [
          {
            en: "Diaphragm",
            si: "මහා ප්‍රාචීරය",
          },
          {
            en: "Triceps",
            si: "ත්‍රිශීර්ෂ පේශිය",
          },
          {
            en: "Biceps",
            si: "ද්විශීර්ෂ පේශිය",
          },
        ],
        correct: 1,
        explanation: {
          en: "The triceps pulls the forearm into the extended position.",
          si: "ත්‍රිශීර්ෂ පේශිය යටි බාහුව ඇද අත දිග හරියි.",
        },
      },
      {
        question: {
          en: "Why does a soft leaf wilt after losing water?",
          si: "මෘදු පත්‍රයක් ජලය නැති වූ විට මැලවෙන්නේ ඇයි?",
        },
        options: [
          {
            en: "Cell walls disappear",
            si: "සෛල බිත්ති නැති වේ",
          },
          {
            en: "Turgor pressure drops",
            si: "ශුනතා පීඩනය අඩු වේ",
          },
          {
            en: "New bones form",
            si: "අලුත් අස්ථි සෑදේ",
          },
        ],
        correct: 1,
        explanation: {
          en: "Less water inside the cells means less pressure against the walls.",
          si: "සෛලයේ ජලය අඩු වීමෙන් බිත්තිය මත පීඩනය අඩු වේ.",
        },
      },
    ],
  },
  {
    id: "evolution",
    competency: "1.6",
    title: {
      en: "Evolution",
      si: "පරිණාමික ක්‍රියාවලිය",
    },
    hook: {
      en: "What can an ancient footprint tell us about life long ago?",
      si: "පැරණි පා සටහනකින් අතීත ජීවය ගැන දැනගත හැක්කේ මොනවාද?",
    },
    summary: [
      {
        en: "A fossil is a preserved remain or trace of a past organism. A footprint records activity even when no bones remain.",
        si: "පොසිලයක් යනු අතීත ජීවියෙකුගේ සංරක්ෂණය වූ අවශේෂයක් හෝ සලකුණකි. අස්ථි ඉතිරි නොවුණත් පා සටහනකින් චලනය ගැන දැනගත හැකියි.",
      },
      {
        en: "In undisturbed sedimentary rock layers, deeper layers are usually older. Comparing their fossils helps us trace change over time.",
        si: "කැළඹීමට ලක් නොවූ අවසාදිත පාෂාණවල පහළ ස්තර සාමාන්‍යයෙන් වඩා පැරණියි. ඒවායේ පොසිල සැසඳීමෙන් කාලයත් සමඟ වූ වෙනස්කම් හඳුනාගත හැකියි.",
      },
      {
        en: "Evolution is change in inherited characteristics of populations over generations. Helpful inherited traits may become more common when their carriers leave more offspring.",
        si: "පරම්පරා ගණනාවක් තුළ ගහනයක ප්‍රවේණිගත ලක්ෂණ වෙනස් වීම පරිණාමයයි. වාසිදායක ලක්ෂණ දැරූ සතුන් වැඩි පැටවුන් ගණනක් බිහි කළොත් ඒ ලක්ෂණ වඩා සුලබ විය හැකියි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "Which is a trace fossil?",
          si: "ජීවියෙකුගේ ක්‍රියාකාරකමක් සටහන් වූ පොසිලයක් කුමක් ද?",
        },
        options: [
          {
            en: "A quartz crystal",
            si: "තිරුවානා ස්ඵටිකයක්",
          },
          {
            en: "An ancient footprint in rock",
            si: "පාෂාණයක පැරණි පා සටහනක්",
          },
          {
            en: "A new footprint in sand",
            si: "වැල්ලේ අලුත් පා සටහනක්",
          },
        ],
        correct: 1,
        explanation: {
          en: "The ancient print preserves evidence of movement.",
          si: "පැරණි පා සටහනෙන් චලනය පිළිබඳ සාක්ෂියක් සංරක්ෂණය වී ඇත.",
        },
      },
      {
        question: {
          en: "In three undisturbed sediment layers, which is usually oldest?",
          si: "කැළඹී නැති අවසාදිත ස්තර තුනක සාමාන්‍යයෙන් පැරණිතම ස්තරය කුමක් ද?",
        },
        options: [
          {
            en: "Middle",
            si: "මැද",
          },
          {
            en: "Bottom",
            si: "පහළම",
          },
          {
            en: "Top",
            si: "ඉහළම",
          },
        ],
        correct: 1,
        explanation: {
          en: "New sediment was deposited above the earlier layers.",
          si: "අලුත් අවසාදිත තැන්පත් වී ඇත්තේ පැරණි ස්තර මතයි.",
        },
      },
      {
        question: {
          en: "Which change illustrates evolution?",
          si: "පරිණාමය පෙන්වන වෙනස කුමක් ද?",
        },
        options: [
          {
            en: "A child grows taller",
            si: "දරුවෙකු උස යාම",
          },
          {
            en: "An inherited colour becomes common over generations",
            si: "පරම්පරා ගණනකින් ප්‍රවේණිගත වර්ණයක් සුලබ වීම",
          },
          {
            en: "One tree sheds leaves",
            si: "එක් ගසක කොළ හැලීම",
          },
        ],
        correct: 1,
        explanation: {
          en: "Evolution concerns inherited change across generations in a population.",
          si: "පරිණාමයේදී වෙනස් වන්නේ පරම්පරා ඔස්සේ ගහනයේ ප්‍රවේණිගත ලක්ෂණයි.",
        },
      },
    ],
  },
  {
    id: "electrolysis",
    competency: "2.2",
    title: {
      en: "Electrolysis",
      si: "විද්‍යුත් විච්ඡේදනය",
    },
    hook: {
      en: "Why does a salt solution carry current more easily than a sugar solution?",
      si: "සීනි ද්‍රාවණයකට වඩා ලුණු ද්‍රාවණයක් විදුලිය පහසුවෙන් ගෙන යන්නේ ඇයි?",
    },
    summary: [
      {
        en: "An electrolyte contains mobile ions when molten or dissolved in water. Dissolved salt gives ions, while dissolved sugar stays as neutral molecules.",
        si: "ද්‍රව කළ විට හෝ ජලයේ දිය කළ විට නිදහසේ චලනය වන අයන ඇති ද්‍රව්‍යයක් විද්‍යුත් විච්ඡේද්‍යයකි. ලුණු දිය වූ විට අයන ද සීනි දිය වූ විට උදාසීන අණු ද ලැබේ.",
      },
      {
        en: "Electrolysis uses electric current to cause a chemical change. Positive ions move towards the negative cathode and negative ions towards the positive anode.",
        si: "විද්‍යුත් විච්ඡේදනයේදී ධාරාවකින් රසායනික වෙනසක් ඇති කරයි. ධන අයන ඍණ කැතෝඩයටත් ඍණ අයන ධන ඇනෝඩයටත් ගමන් කරයි.",
      },
      {
        en: "In electroplating, a thin metal layer forms on the object connected as the cathode. The electrolyte supplies ions of that metal.",
        si: "විද්‍යුත් ලෝහාලේපනයේදී කැතෝඩය ලෙස සම්බන්ධ කළ වස්තුව මත තුනී ලෝහ පටලයක් සෑදේ. එම ලෝහයේ අයන විච්ඡේද්‍යයෙන් ලැබේ.",
      },
    ],
    quiz: [
      {
        question: {
          en: "What carries current inside a salt solution?",
          si: "ලුණු ද්‍රාවණය තුළ ධාරාව ගෙන යන්නේ මොනවා ද?",
        },
        options: [
          {
            en: "Mobile ions",
            si: "චලනය වන අයන",
          },
          {
            en: "Neutral sugar molecules",
            si: "උදාසීන සීනි අණු",
          },
          {
            en: "Light rays",
            si: "ආලෝක කිරණ",
          },
        ],
        correct: 0,
        explanation: {
          en: "Ions carry charge as they move through the liquid.",
          si: "අයන ද්‍රවය තුළ ගමන් කරමින් ආරෝපණ ගෙන යයි.",
        },
      },
      {
        question: {
          en: "Where does a positive ion move during electrolysis?",
          si: "විද්‍යුත් විච්ඡේදනයේදී ධන අයනයක් ගමන් කරන්නේ කොතැනට ද?",
        },
        options: [
          {
            en: "Negative cathode",
            si: "ඍණ කැතෝඩයට",
          },
          {
            en: "Only to the surface",
            si: "මතුපිටට පමණි",
          },
          {
            en: "Positive anode",
            si: "ධන ඇනෝඩයට",
          },
        ],
        correct: 0,
        explanation: {
          en: "Opposite charges attract, so positive ions move to the negative electrode.",
          si: "විෂම ආරෝපණ ආකර්ෂණය වන නිසා ධන අයන ඍණ ඉලෙක්ට්‍රෝඩය වෙත යයි.",
        },
      },
      {
        question: {
          en: "In a diagram of silver plating, which part is the spoon to be coated?",
          si: "රිදී ආලේපනය පෙන්වන රූපයක ආලේප කළ යුතු හැන්ද කුමන කොටස ද?",
        },
        options: [
          {
            en: "Electrolyte",
            si: "විච්ඡේද්‍යය",
          },
          {
            en: "Anode",
            si: "ඇනෝඩය",
          },
          {
            en: "Cathode",
            si: "කැතෝඩය",
          },
        ],
        correct: 2,
        explanation: {
          en: "Silver ions gain electrons at the cathode and form a metal coating.",
          si: "රිදී අයන කැතෝඩයේදී ඉලෙක්ට්‍රෝන ලබාගෙන ලෝහ ආලේපය සාදයි.",
        },
      },
    ],
  },
  {
    id: "density",
    competency: "3.5",
    title: {
      en: "Density",
      si: "ඝනත්වය",
    },
    hook: {
      en: "How can a heavy steel ship float while a small steel nail sinks?",
      si: "කුඩා වානේ ඇණයක් ගිලෙද්දී විශාල වානේ නැවක් පාවෙන්නේ කොහොමද?",
    },
    summary: [
      {
        en: "Density tells how much mass fits into a unit volume. Divide mass by volume. Common units are kg/m³ and g/cm³.",
        si: "ඒකක පරිමාවක ස්කන්ධය ඝනත්වයයි. ස්කන්ධය පරිමාවෙන් බෙදන්න. kg/m³ හා g/cm³ බහුලව භාවිත වන ඒකකයි.",
      },
      {
        en: "A fully submerged stone raises the water level in a measuring cylinder. The increase in volume equals the volume of the stone.",
        si: "මිනුම් සරාවක ගලක් සම්පූර්ණයෙන් ගිල්වූ විට ජල මට්ටම ඉහළ යයි. පරිමා පාඨාංක දෙකේ වෙනස ගලේ පරිමාවට සමානයි.",
      },
      {
        en: "A hollow hull encloses air. The ship’s mass is spread over a large volume, so its average density can be lower than that of water.",
        si: "නැවේ කුහර සහිත බඳ තුළ වාතය ඇත. නැවේ ස්කන්ධය විශාල පරිමාවක පැතිරෙන නිසා එහි සාමාන්‍ය ඝනත්වය ජලයට වඩා අඩු විය හැකියි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "A 50 g stone raises water from 30 mL to 50 mL. What is its density?",
          si: "50 g ගලක් ගිල්වූ විට ජල පාඨාංකය 30 mL සිට 50 mL දක්වා වැඩි විය. ඝනත්වය කීය ද?",
        },
        options: [
          {
            en: "1 g/cm³",
            si: "1 g/cm³",
          },
          {
            en: "2.5 g/cm³",
            si: "2.5 g/cm³",
          },
          {
            en: "0.4 g/cm³",
            si: "0.4 g/cm³",
          },
        ],
        correct: 1,
        explanation: {
          en: "The stone occupies 20 mL = 20 cm³. Divide 50 g by 20 cm³.",
          si: "ගලේ පරිමාව 20 mL = 20 cm³ යි. 50 g එම පරිමාවෙන් බෙදන්න.",
        },
      },
    ],
  },
  {
    id: "biodiversity",
    competency: "4.4",
    title: {
      en: "Biodiversity",
      si: "ජෛව විවිධත්වය",
    },
    hook: {
      en: "What makes two Sri Lankan rice varieties part of biodiversity?",
      si: "ශ්‍රී ලංකාවේ වී ප්‍රභේද දෙකක් ජෛව විවිධත්වයට අයත් වන්නේ ඇයි?",
    },
    summary: [
      {
        en: "Genetic diversity means inherited differences within a species. Different varieties of the same rice species illustrate this.",
        si: "එකම විශේෂයේ ජීවීන් අතර ඇති ප්‍රවේණිගත වෙනස්කම් ප්‍රවේණික විවිධත්වයයි. එකම වී විශේෂයේ විවිධ ප්‍රභේද මීට උදාහරණයකි.",
      },
      {
        en: "Species diversity describes the variety of species and their relative abundance. A wetland may support fish, frogs, birds and many plants.",
        si: "විශේෂ විවිධත්වයට විශේෂ ගණන හා ඒවායේ සාපේක්ෂ සුලබතාව අයත්ය. තෙත්බිමක මසුන්, ගෙම්බන්, පක්ෂීන් හා විවිධ ශාක ජීවත් විය හැකියි.",
      },
      {
        en: "Forests, coral reefs and grasslands show ecosystem diversity. Protecting habitats also protects relationships among organisms.",
        si: "වනාන්තර, කොරල්පර හා තණබිම් පරිසර පද්ධති විවිධත්වය පෙන්වයි. වාසස්ථාන රැකීමෙන් ජීවීන්ගේ අන්තර් සබඳතා ද රැකේ.",
      },
    ],
    quiz: [
      {
        question: {
          en: "What do different varieties of the same rice species illustrate?",
          si: "එකම වී විශේෂයේ විවිධ ප්‍රභේද පෙන්වන්නේ කුමක් ද?",
        },
        options: [
          {
            en: "Ecosystem diversity",
            si: "පරිසර පද්ධති විවිධත්වය",
          },
          {
            en: "Genetic diversity",
            si: "ප්‍රවේණික විවිධත්වය",
          },
          {
            en: "Several species",
            si: "විශේෂ කිහිපයක්",
          },
        ],
        correct: 1,
        explanation: {
          en: "The inherited differences occur within one species.",
          si: "ප්‍රවේණික වෙනස්කම් ඇත්තේ එකම විශේෂය තුළයි.",
        },
      },
      {
        question: {
          en: "Which comparison shows ecosystem diversity?",
          si: "පරිසර පද්ධති විවිධත්වය පෙන්වන්නේ කුමන සැසඳීම ද?",
        },
        options: [
          {
            en: "Two leaves on one tree",
            si: "එකම ගසක කොළ දෙකක්",
          },
          {
            en: "Two mango varieties",
            si: "අඹ ප්‍රභේද දෙකක්",
          },
          {
            en: "Forest and coral reef",
            si: "වනාන්තරයක් හා කොරල්පරයක්",
          },
        ],
        correct: 2,
        explanation: {
          en: "A forest and a reef have different living communities and physical surroundings.",
          si: "වනාන්තරයේ හා කොරල්පරයේ ජීවී ප්‍රජා හා භෞතික පරිසර වෙනස්ය.",
        },
      },
      {
        question: {
          en: "Which action protects many wetland species together?",
          si: "තෙත්බිමක විශේෂ රැසක් එකවර ආරක්ෂා කරන්නේ කුමක් ද?",
        },
        options: [
          {
            en: "Draining the wetland",
            si: "තෙත්බිම වියළීම",
          },
          {
            en: "Removing all plants",
            si: "සියලු ශාක ඉවත් කිරීම",
          },
          {
            en: "Preserving their habitat",
            si: "වාසස්ථානය සංරක්ෂණය",
          },
        ],
        correct: 2,
        explanation: {
          en: "Keeping the habitat protects food, shelter and breeding sites.",
          si: "වාසස්ථානය රැකීමෙන් ආහාර, නවාතැන් හා ප්‍රජනන ස්ථාන රැකේ.",
        },
      },
    ],
  },
  {
    id: "green-design",
    competency: "4.5",
    title: {
      en: "Built environments and green design",
      si: "කෘත්‍රිම පරිසරය හා හරිත සංකල්පය",
    },
    hook: {
      en: "How could a classroom stay bright and cool with less electricity?",
      si: "අඩු විදුලියකින් පන්ති කාමරය සිසිල්ව හා ආලෝකවත්ව තබන්නේ කොහොමද?",
    },
    summary: [
      {
        en: "Buildings, roads and gardens are parts of the environment people shape. Green design aims to meet needs while reducing harm to nature.",
        si: "ගොඩනැගිලි, මාර්ග හා උද්‍යාන මිනිසා සකස් කරන පරිසරයට අයත්ය. හරිත සැලසුමක අරමුණ සොබාදහමට වන හානිය අඩු කර අවශ්‍යතා සපුරා ගැනීමයි.",
      },
      {
        en: "Well-placed windows admit daylight. Openings on opposite walls allow a breeze to pass through. Shade reduces heat from direct sunlight.",
        si: "නිසි තැන්වල කවුළු දිවා එළිය ලබා දෙයි. මුහුණට මුහුණ ඇති බිත්තිවල විවර හරහා සුළඟ ගමන් කරයි. සෙවණින් සෘජු හිරු එළියේ තාපය අඩු වේ.",
      },
      {
        en: "A school can collect roof rainwater for its garden and compost fallen leaves. Compare water and electricity bills to measure the effect.",
        si: "පාසලේ වහලයෙන් වැසි ජලය එකතු කර ගෙවත්තට යොදන්නත් වැටුණු කොළවලින් කොම්පෝස්ට් සාදන්නත් පුළුවන්. වෙනස දැනගැනීමට ජල හා විදුලි බිල්පත් සසඳන්න.",
      },
    ],
    quiz: [
      {
        question: {
          en: "Which feature helps air flow through a room?",
          si: "කාමරයක් හරහා වාතය ගලා යාමට උදව් වන්නේ කුමක් ද?",
        },
        options: [
          {
            en: "Openings on opposite walls",
            si: "මුහුණට මුහුණ ඇති බිත්තිවල විවර",
          },
          {
            en: "Thicker floor tiles",
            si: "වඩා ඝනකම් බිම් උළු",
          },
          {
            en: "Sealed windows",
            si: "මුද්‍රා තැබූ ජනෙල්",
          },
        ],
        correct: 0,
        explanation: {
          en: "Air can enter one side and leave through the other.",
          si: "එක් පැත්තකින් එන වාතයට අනෙක් පැත්තෙන් පිටවිය හැකියි.",
        },
      },
      {
        question: {
          en: "Which design reduces piped water use for gardening?",
          si: "ගෙවතු වගාවට නළ ජලය වැය වීම අඩු කරන සැලසුම කුමක් ද?",
        },
        options: [
          {
            en: "Larger tap",
            si: "විශාල කරාමය",
          },
          {
            en: "Concrete over soil",
            si: "පස මත කොන්ක්‍රීට් දැමීම",
          },
          {
            en: "Rainwater tank",
            si: "වැසි ජල ටැංකිය",
          },
        ],
        correct: 2,
        explanation: {
          en: "Stored rain can replace some tap water for plants.",
          si: "එකතු කළ වැසි ජලය ශාකවලට දීමෙන් නළ ජලය ඉතිරි වේ.",
        },
      },
      {
        question: {
          en: "How can you check if a lighting change saved energy?",
          si: "ආලෝක සැලසුම වෙනස් කිරීමෙන් ශක්තිය ඉතිරි වීදැයි පරීක්ෂා කරන්නේ කෙසේ ද?",
        },
        options: [
          {
            en: "Compare kWh for similar school days",
            si: "සමාන පාසල් දිනවල kWh සසඳන්න",
          },
          {
            en: "Count desks",
            si: "මේස ගණන් කරන්න",
          },
          {
            en: "Measure wall height",
            si: "බිත්තියේ උස මනින්න",
          },
        ],
        correct: 0,
        explanation: {
          en: "Kilowatt-hours measure electrical energy used. Similar days make the comparison fair.",
          si: "කිලෝවොට් පැයවලින් විදුලි ශක්ති භාවිතය මනී. සමාන දින තේරීමෙන් සාධාරණ සැසඳීමක් ලැබේ.",
        },
      },
    ],
  },
  {
    id: "waves",
    competency: "3.3",
    title: {
      en: "Reflection and refraction of waves",
      si: "තරංග පරාවර්තනය හා වර්තනය",
    },
    hook: {
      en: "Why does a pencil look bent where it enters water?",
      si: "ජලයට දැමූ පැන්සල ජල මතුපිටදී නැමී පෙනෙන්නේ ඇයි?",
    },
    summary: [
      {
        en: "Reflection sends a wave back into the same medium. An echo is reflected sound. A mirror forms an image by reflecting light.",
        si: "පරාවර්තනයෙන් තරංගය යළි එම මාධ්‍යයටම එයි. දෝංකාරය පරාවර්තනය වූ ශබ්දයකි. දර්පණයක ආලෝකය පරාවර්තනයෙන් ප්‍රතිබිම්බයක් සෑදේ.",
      },
      {
        en: "Measure both angles from the normal, the line perpendicular to the surface. The angle of reflection equals the angle of incidence.",
        si: "පෘෂ්ඨයට ලම්බව ඇඳි රේඛාව අභිලම්බයයි. කෝණ දෙකම එයින් මනින්න. පරාවර්තන කෝණය පතන කෝණයට සමාන වේ.",
      },
      {
        en: "Light changes speed between water and air. When it crosses at a slant, its direction changes too. This refraction shifts the apparent position of the pencil.",
        si: "ජලය හා වාතය අතර ආලෝකයේ වේගය වෙනස් වේ. ඇලව සීමාව පසු කරන විට දිශාවත් වෙනස් වේ. මේ වර්තනය නිසා පැන්සලේ පෙනෙන පිහිටීම වෙනස් වෙයි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "Which phenomenon causes an echo?",
          si: "දෝංකාරයට හේතු වන සංසිද්ධිය කුමක් ද?",
        },
        options: [
          {
            en: "Absorption of sound",
            si: "ශබ්දය අවශෝෂණය",
          },
          {
            en: "Refraction of light",
            si: "ආලෝකය වර්තනය",
          },
          {
            en: "Reflection of sound",
            si: "ශබ්දය පරාවර්තනය",
          },
        ],
        correct: 2,
        explanation: {
          en: "A surface sends sound back to the listener.",
          si: "පෘෂ්ඨයකින් ශබ්දය නැවත අසන්නා වෙත එවයි.",
        },
      },
      {
        question: {
          en: "A ray makes 35° with the normal. What is its reflection angle?",
          si: "පතන කිරණයක් අභිලම්බය සමඟ 35°ක් සාදයි. පරාවර්තන කෝණය කීය ද?",
        },
        options: [
          {
            en: "70°",
            si: "70°",
          },
          {
            en: "55°",
            si: "55°",
          },
          {
            en: "35°",
            si: "35°",
          },
        ],
        correct: 2,
        explanation: {
          en: "Both angles are measured from the normal and are equal.",
          si: "කෝණ දෙකම අභිලම්බයෙන් මනින අතර ඒවා සමානයි.",
        },
      },
      {
        question: {
          en: "Why does the submerged part of a pencil appear shifted?",
          si: "ගිලී ඇති පැන්සල් කොටස පිහිටීම වෙනස් වී පෙනෙන්නේ ඇයි?",
        },
        options: [
          {
            en: "The pencil melts",
            si: "පැන්සල දිය වේ",
          },
          {
            en: "Light stops in water",
            si: "ජලයේදී ආලෝකය නවතී",
          },
          {
            en: "Light refracts at the boundary",
            si: "සීමාවේදී ආලෝකය වර්තනය වේ",
          },
        ],
        correct: 2,
        explanation: {
          en: "Light reaching the eye bends as it passes obliquely from water into air.",
          si: "ජලයෙන් වාතයට ඇලව එන ආලෝකය ඇසට ලැබීමට පෙර දිශාව වෙනස් කරයි.",
        },
      },
    ],
  },
  {
    id: "machines",
    competency: "3.4",
    title: {
      en: "Simple machines",
      si: "සරල යන්ත්‍ර",
    },
    hook: {
      en: "Why is it easier to push a door near the handle?",
      si: "දොරක් මිට ළඟින් තල්ලු කිරීම පහසු ඇයි?",
    },
    summary: [
      {
        en: "A simple machine can change the size or direction of a force. A lever turns about a fixed point called the fulcrum.",
        si: "සරල යන්ත්‍රයකින් බලයක විශාලත්වය හෝ දිශාව වෙනස් කළ හැකියි. ලීවරය භ්‍රමණය වන ස්ථිර ලක්ෂ්‍යය ධරයයි.",
      },
      {
        en: "The effort is the force applied and the load is the resistance overcome. A longer effort arm lets a smaller force give the same turning effect.",
        si: "යොදන බලය ආයාසයයි. ජයගන්නා ප්‍රතිරෝධය භාරයයි. ආයාස බාහුව දිගු කළ විට අඩු බලයකින් සමාන භ්‍රමණ ආචරණයක් ලැබේ.",
      },
      {
        en: "An inclined plane lets you lift a load with less force over a longer path. A simple fixed pulley changes the direction of the pull.",
        si: "ආනත තලයක වැඩි දුරක් ගමන් කරමින් අඩු බලයකින් භාරයක් එසවිය හැකියි. තනි ස්ථිර කප්පියකින් ඇදීමේ දිශාව වෙනස් වේ.",
      },
    ],
    quiz: [
      {
        question: {
          en: "What acts as the fulcrum of a door?",
          si: "දොරක ධරය ලෙස ක්‍රියා කරන්නේ කුමක් ද?",
        },
        options: [
          {
            en: "Hinges",
            si: "සරනේරු",
          },
          {
            en: "Handle",
            si: "මිට",
          },
          {
            en: "Lock",
            si: "අගුල",
          },
        ],
        correct: 0,
        explanation: {
          en: "The door rotates around the line through its hinges.",
          si: "දොර සරනේරු හරහා යන අක්ෂය වටා කැරකෙයි.",
        },
      },
      {
        question: {
          en: "Where should you push perpendicular to a door to use least force?",
          si: "අඩුම බලයක් යෙදීමට දොරට ලම්බව තල්ලු කළ යුත්තේ කොතැනින් ද?",
        },
        options: [
          {
            en: "Halfway across",
            si: "දොරේ මැදින්",
          },
          {
            en: "Beside the hinges",
            si: "සරනේරු ළඟින්",
          },
          {
            en: "Farthest from the hinges",
            si: "සරනේරුවලින් දුරම තැන",
          },
        ],
        correct: 2,
        explanation: {
          en: "Farther from the axis, the same force has more turning effect.",
          si: "අක්ෂයෙන් ඈතදී එකම බලයෙන් වැඩි භ්‍රමණ ආචරණයක් ලැබේ.",
        },
      },
      {
        question: {
          en: "What is traded for less force on a longer smooth ramp to the same height?",
          si: "එකම උසට දිගු සුමට ආනත තලයකින් අඩු බලයකින් යන විට වැඩි වන්නේ කුමක් ද?",
        },
        options: [
          {
            en: "Final height",
            si: "අවසාන උස",
          },
          {
            en: "Distance travelled",
            si: "ගමන් කරන දුර",
          },
          {
            en: "Load weight",
            si: "භාරයේ බර",
          },
        ],
        correct: 1,
        explanation: {
          en: "The smaller effort acts along a longer path.",
          si: "අඩු ආයාසය වැඩි දුරක් යෙදිය යුතුයි.",
        },
      },
    ],
  },
  {
    id: "nano",
    competency: "4.1",
    title: {
      en: "Nanotechnology and its uses",
      si: "නැනෝ තාක්ෂණය හා එහි භාවිත",
    },
    hook: {
      en: "Why do water drops roll off a lotus leaf?",
      si: "නෙළුම් කොළයක් මතින් ජල බිඳු පෙරළී යන්නේ ඇයි?",
    },
    summary: [
      {
        en: "One nanometre (nm) is a billionth of a metre. Nanotechnology works with features typically about 1 to 100 nm across.",
        si: "නැනෝමීටරයක් (nm) යනු මීටරයකින් බිලියනයෙන් එක් කොටසකි. නැනෝ තාක්ෂණයේදී සාමාන්‍යයෙන් 1 සිට 100 nm පමණ ප්‍රමාණයේ ව්‍යුහ යොදා ගනී.",
      },
      {
        en: "A lotus leaf has tiny bumps and a water-repelling waxy layer. Little of a drop touches the surface, so it forms a bead and rolls away.",
        si: "නෙළුම් පත්‍රයේ ඉතා කුඩා නෙරුම් හා ජලය විකර්ෂණය කරන ඉටිමය පටලයක් ඇත. පෘෂ්ඨය හා ගැටෙන ප්‍රදේශය අඩු නිසා ජලය බිඳු වී පෙරළී යයි.",
      },
      {
        en: "Rolling drops collect dirt. This lotus effect inspired self-cleaning coatings for fabrics and buildings.",
        si: "පෙරළෙන ජල බිඳු දූවිලි ද රැගෙන යයි. මේ නෙළුම් ආචරණය අනුකරණය කර රෙදි හා ගොඩනැගිලි සඳහා ස්වයං පිරිසිදු වන ආලේපන සාදා ඇත.",
      },
    ],
    quiz: [
      {
        question: {
          en: "How many nanometres make one metre?",
          si: "මීටරයකට නැනෝමීටර කීයක් තිබේ ද?",
        },
        options: [
          {
            en: "1,000,000,000",
            si: "1,000,000,000",
          },
          {
            en: "1,000",
            si: "1,000",
          },
          {
            en: "1,000,000",
            si: "1,000,000",
          },
        ],
        correct: 0,
        explanation: {
          en: "A nanometre is 10⁻⁹ m, so a metre is 10⁹ nm.",
          si: "නැනෝමීටරයක් 10⁻⁹ m නිසා මීටරයක් 10⁹ nm වේ.",
        },
      },
      {
        question: {
          en: "What helps water bead on a lotus leaf?",
          si: "නෙළුම් පත්‍රයේ ජලය බිඳු වීමට උපකාරී වන්නේ කුමක් ද?",
        },
        options: [
          {
            en: "Tiny bumps and wax",
            si: "කුඩා නෙරුම් හා ඉටි",
          },
          {
            en: "Green colour",
            si: "කොළ පැහැය",
          },
          {
            en: "Long roots",
            si: "දිගු මුල්",
          },
        ],
        correct: 0,
        explanation: {
          en: "Surface structure and wax reduce contact with water.",
          si: "පෘෂ්ඨ ව්‍යුහය හා ඉටි ජලය සමඟ ස්පර්ශය අඩු කරයි.",
        },
      },
      {
        question: {
          en: "Which product imitates the lotus effect?",
          si: "නෙළුම් ආචරණය අනුකරණය කරන නිපැයුම කුමක් ද?",
        },
        options: [
          {
            en: "Self-cleaning wall coating",
            si: "ස්වයං පිරිසිදු වන බිත්ති ආලේපනය",
          },
          {
            en: "Paper filter",
            si: "කඩදාසි පෙරහන",
          },
          {
            en: "Absorbent towel",
            si: "ජලය උරාගන්නා තුවාය",
          },
        ],
        correct: 0,
        explanation: {
          en: "Water beads roll away carrying dirt from the coating.",
          si: "ආලේපනය මතින් පෙරළෙන ජල බිඳු දූවිලි ඉවත් කරයි.",
        },
      },
    ],
  },
  {
    id: "lightning",
    competency: "4.2",
    title: {
      en: "Lightning and safety",
      si: "අකුණු අනතුරු",
    },
    hook: {
      en: "What should you do when you hear thunder on the school field?",
      si: "පාසල් පිටියේදී ගිගුරුමක් ඇසුණොත් කළ යුත්තේ කුමක් ද?",
    },
    summary: [
      {
        en: "When charge separates in a storm cloud, a strong electric field can form. A sudden discharge through air produces lightning.",
        si: "කුණාටු වලාකුළක ආරෝපණ වෙන් වූ විට ප්‍රබල විද්‍යුත් ක්ෂේත්‍රයක් ඇති විය හැකියි. වාතය හරහා හදිසි විද්‍යුත් විසර්ජනයකින් අකුණක් ඇති වේ.",
      },
      {
        en: "If you hear thunder, go immediately into a substantial enclosed building. Open shelters, isolated trees and open fields are unsafe.",
        si: "ගිගුරුමක් ඇසුණු වහාම ශක්තිමත්, වටින් ආවරණය වූ ගොඩනැගිල්ලක් ඇතුළට යන්න. විවෘත මඩු, තනි ගස් යට හා විවෘත පිටි අනාරක්ෂිතයි.",
      },
      {
        en: "Stay away from plumbing, windows and plugged-in equipment. Wait at least 30 minutes after the last thunder before going outside.",
        si: "ජල නළ, ජනෙල් හා විදුලියට සම්බන්ධ උපකරණවලින් ඈත්ව සිටින්න. පිටතට යාමට පෙර අවසාන ගිගුරුමෙන් පසු අවම වශයෙන් විනාඩි 30ක් ඉන්න.",
      },
    ],
    quiz: [
      {
        question: {
          en: "What produces the bright flash of lightning?",
          si: "අකුණේ දීප්තිමත් එළිය ඇති කරන්නේ කුමක් ද?",
        },
        options: [
          {
            en: "An electrical discharge",
            si: "විද්‍යුත් විසර්ජනයක්",
          },
          {
            en: "Falling rain alone",
            si: "වැසි බිඳු පමණි",
          },
          {
            en: "Reflected moonlight",
            si: "පරාවර්තනය වූ සඳ එළිය",
          },
        ],
        correct: 0,
        explanation: {
          en: "Charge moves rapidly through a conducting path in air.",
          si: "වාතයේ ඇති වන සන්නායක මාර්ගයක් හරහා ආරෝපණ වේගයෙන් ගමන් කරයි.",
        },
      },
      {
        question: {
          en: "Thunder starts during a match. Where should you go?",
          si: "තරගයක් අතරතුර ගිගුරුම ඇසෙයි. යා යුත්තේ කොතැනට ද?",
        },
        options: [
          {
            en: "An open pavilion",
            si: "විවෘත මණ්ඩපයකට",
          },
          {
            en: "Under a lone tree",
            si: "තනි ගසක් යටට",
          },
          {
            en: "Inside the enclosed school building",
            si: "වටින් ආවරණය වූ පාසල් ගොඩනැගිල්ල තුළට",
          },
        ],
        correct: 2,
        explanation: {
          en: "Leave the field immediately for a substantial enclosed building.",
          si: "පිටියෙන් වහාම ඉවත් වී ශක්තිමත්, වටින් ආවරණය වූ ගොඩනැගිල්ලකට යන්න.",
        },
      },
      {
        question: {
          en: "The last thunder was at 3.10 pm. With no more thunder, what is the earliest return time under the 30-minute rule?",
          si: "අවසන් ගිගුරුම සවස 3.10ට ඇසුණා. තවත් ගිගුරුම් නැත්නම් විනාඩි 30 නියමය අනුව ආපසු යා හැකි මුල්ම වේලාව කුමක් ද?",
        },
        options: [
          {
            en: "3.20 pm",
            si: "සවස 3.20",
          },
          {
            en: "3.30 pm",
            si: "සවස 3.30",
          },
          {
            en: "3.40 pm",
            si: "සවස 3.40",
          },
        ],
        correct: 2,
        explanation: {
          en: "Count 30 minutes from the last thunder. Start again if thunder returns.",
          si: "අවසන් ගිගුරුමේ සිට විනාඩි 30ක් ගණන් කරන්න. නැවත ඇසුණොත් ගණන් කිරීම යළි අරඹන්න.",
        },
      },
    ],
  },
  {
    id: "earth-hazards",
    competency: "4.3",
    title: {
      en: "Natural disasters",
      si: "ස්වාභාවික ආපදා",
    },
    hook: {
      en: "How can an earthquake under the ocean affect a distant coast?",
      si: "මුහුද යට භූමිකම්පාවක් ඈත වෙරළකට බලපාන්නේ කොහොමද?",
    },
    summary: [
      {
        en: "Sudden movement along a fault releases energy as seismic waves. The resulting ground shaking is an earthquake.",
        si: "භූ විභේදයක් දිගේ හදිසි චලනයකින් ශක්තිය භූ කම්පන තරංග ලෙස මුදා හැරේ. එයින් පොළොව සෙලවීම භූමිකම්පාවකි.",
      },
      {
        en: "A sudden vertical shift of the seabed can displace a large volume of water. The resulting tsunami is a series of waves that can cross an ocean.",
        si: "මුහුදු පතුල හදිසියේ ඉහළට හෝ පහළට යාමෙන් විශාල ජල පරිමාවක් විස්ථාපනය විය හැකියි. එයින් හටගන්නා සුනාමිය සාගරයක් හරහා ගමන් කළ හැකි තරංග මාලාවකි.",
      },
      {
        en: "Near the coast, strong or prolonged shaking is a natural warning. Once shaking stops, move immediately to high ground or inland. Follow official directions and wait for the all-clear.",
        si: "වෙරළ අසල ප්‍රබල හෝ දිගු කම්පනයක් ස්වාභාවික අනතුරු ඇඟවීමකි. කම්පනය නතර වූ විගස උස් බිමකට හෝ රට ඇතුළට යන්න. නිල උපදෙස් පිළිපදින්න. ආරක්ෂිත බව නිල වශයෙන් දන්වන තෙක් ආපසු එන්න එපා.",
      },
    ],
    quiz: [
      {
        question: {
          en: "How does earthquake energy travel through the ground?",
          si: "භූමිකම්පාවක ශක්තිය පොළොව තුළින් ගමන් කරන්නේ කෙසේ ද?",
        },
        options: [
          {
            en: "Seismic waves",
            si: "භූ කම්පන තරංග ලෙස",
          },
          {
            en: "Ocean tides",
            si: "වඩදිය බාදිය ලෙස",
          },
          {
            en: "Sunlight",
            si: "හිරු එළිය ලෙස",
          },
        ],
        correct: 0,
        explanation: {
          en: "A sudden slip sends vibrations through Earth.",
          si: "හදිසි ලිස්සීමකින් පෘථිවිය තුළින් කම්පන පැතිරේ.",
        },
      },
      {
        question: {
          en: "Which event can produce a tsunami?",
          si: "සුනාමියක් ඇති කළ හැකි සිදුවීම කුමක් ද?",
        },
        options: [
          {
            en: "A gentle sea breeze",
            si: "මඳ මුහුදු සුළඟක්",
          },
          {
            en: "Sudden uplift of a large area of seabed",
            si: "මුහුදු පතුලේ විශාල කොටසක් හදිසියේ එසවීම",
          },
          {
            en: "Ordinary high tide",
            si: "සාමාන්‍ය වඩදිය",
          },
        ],
        correct: 1,
        explanation: {
          en: "Sudden uplift displaces the water above it.",
          si: "හදිසි එසවීම නිසා ඉහළ ඇති ජලය විස්ථාපනය වේ.",
        },
      },
      {
        question: {
          en: "Near the beach, strong shaking has just stopped. What should you do?",
          si: "වෙරළ අසල ප්‍රබල භූ කම්පනය දැන් නතර වුණා. කළ යුත්තේ කුමක් ද?",
        },
        options: [
          {
            en: "Wait on the sand for a message",
            si: "පණිවිඩයක් ලැබෙන තෙක් වැල්ලේ ඉන්න",
          },
          {
            en: "Watch the sea",
            si: "මුහුද බලන්න",
          },
          {
            en: "Move to high ground or inland immediately",
            si: "වහාම උස් බිමකට හෝ රට ඇතුළට යන්න",
          },
        ],
        correct: 2,
        explanation: {
          en: "A natural warning can come before an official alert. Leave the coast without delay.",
          si: "නිල පණිවිඩයට කලින් ස්වාභාවික අනතුරු ඇඟවීමක් ලැබිය හැකියි. ප්‍රමාද නොවී වෙරළෙන් ඉවත් වන්න.",
        },
      },
    ],
  },
  {
    id: "resources",
    competency: "4.6",
    title: {
      en: "Sustainable use of natural resources",
      si: "ස්වාභාවික සම්පත් තිරසරව භාවිතය",
    },
    hook: {
      en: "How can a school use natural resources without wasting them?",
      si: "ස්වාභාවික සම්පත් අපතේ නොයවා පාසලක භාවිත කරන්නේ කොහොමද?",
    },
    summary: [
      {
        en: "Sustainable use meets present needs while keeping resources available for future generations. Even renewable resources can be used faster than they recover.",
        si: "අද අවශ්‍යතා සපුරන අතර අනාගත පරපුරටත් සම්පත් ඉතිරි කිරීම තිරසර භාවිතයයි. පුනර්ජනනීය සම්පත් වුවත් යළි ලැබෙනවාට වඩා වේගයෙන් වැය විය හැකියි.",
      },
      {
        en: "Harvesting rainwater for a garden reduces demand on other water sources. Repairing leaks prevents losses every day.",
        si: "වත්තට වැසි ජලය රැස් කිරීමෙන් අනෙක් ජල ප්‍රභවවලින් ගන්නා ප්‍රමාණය අඩු වේ. කාන්දු අලුත්වැඩියාවෙන් දිනපතා සිදුවන ජල හානිය වළක්වයි.",
      },
      {
        en: "Repairing a wooden desk makes timber last longer. Recycling metals reduces the need to extract new mineral ores.",
        si: "ලී මේසයක් අලුත්වැඩියා කිරීමෙන් දැව වැඩි කාලයක් භාවිත කළ හැකියි. ලෝහ ප්‍රතිචක්‍රීකරණයෙන් අලුතින් ලෝපස් කැණීමේ අවශ්‍යතාව අඩු වේ.",
      },
    ],
    quiz: [
      {
        question: {
          en: "What makes harvesting timber sustainable?",
          si: "දැව ලබාගැනීම තිරසර කිරීමට උපකාරී වන්නේ කුමක් ද?",
        },
        options: [
          {
            en: "Clearing every young tree",
            si: "සියලු පැළ ඉවත් කිරීම",
          },
          {
            en: "Allowing forests to regenerate",
            si: "වනයට යළි වැඩීමට ඉඩ දීම",
          },
          {
            en: "Cutting faster than trees grow",
            si: "ගස් වැඩෙනවාට වඩා වේගයෙන් කැපීම",
          },
        ],
        correct: 1,
        explanation: {
          en: "Forest recovery depends on giving new trees time and space to grow.",
          si: "වනය නැවත වැඩීමට නව ගස්වලට කාලය හා ඉඩ අවශ්‍යයි.",
        },
      },
      {
        question: {
          en: "A tap leaks 2 litres daily. How much water could a repair save in one week?",
          si: "කරාමයකින් දිනකට ලීටර 2ක් කාන්දු වේ. අලුත්වැඩියාවෙන් සතියකට ඉතිරි වන ජලය කීය ද?",
        },
        options: [
          {
            en: "14 L",
            si: "14 L",
          },
          {
            en: "7 L",
            si: "7 L",
          },
          {
            en: "9 L",
            si: "9 L",
          },
        ],
        correct: 0,
        explanation: {
          en: "Seven days at two litres a day gives 7 × 2 = 14 L.",
          si: "දිනකට ලීටර 2 බැගින් දින 7කට 7 × 2 = 14 L වේ.",
        },
      },
      {
        question: {
          en: "How can recycling aluminium help conserve natural resources?",
          si: "ඇලුමිනියම් ප්‍රතිචක්‍රීකරණය සම්පත් රැකීමට උදව් වන්නේ කෙසේ ද?",
        },
        options: [
          {
            en: "It requires no energy at all",
            si: "කිසිම ශක්තියක් අවශ්‍ය නොවේ",
          },
          {
            en: "It reduces demand for newly mined ore",
            si: "අලුතින් කැණූ ලෝපස් අවශ්‍යතාව අඩු කරයි",
          },
          {
            en: "It makes ore grow back",
            si: "ලෝපස් යළි වර්ධනය කරයි",
          },
        ],
        correct: 1,
        explanation: {
          en: "Reusing recovered metal replaces some metal that would otherwise come from ore.",
          si: "යළි ලබාගත් ලෝහ භාවිතයෙන් ලෝපස්වලින් අලුතින් ලබාගත යුතු ලෝහ ප්‍රමාණය අඩු වේ.",
        },
      },
    ],
  },
];
