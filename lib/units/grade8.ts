import type { Unit } from "../curriculum";

// Chapter order from the student textbook. The competency numbers refer to the NIE guide.
export const grade8: Unit[] = [
  {
    id: "microbes",
    competency: "1.1",
    title: {
      en: "Why microorganisms matter",
      si: "ක්ෂුද්‍ර ජීවීන්ගේ වැදගත්කම",
    },
    hook: {
      en: "How can tiny organisms help make curd and also spoil food?",
      si: "මුදවපු කිරි හැදීමටත් ආහාර නරක් වීමටත් ක්ෂුද්‍ර ජීවීන් බලපාන්නේ කොහොමද?",
    },
    summary: [
      {
        en: "Most microorganisms are too small to see individually without a microscope. They include bacteria, microscopic fungi and protozoa.",
        si: "බොහෝ ක්ෂුද්‍ර ජීවීන් තනි තනිව දැකීමට අන්වීක්ෂයක් අවශ්‍යයි. බැක්ටීරියා, අන්වීක්ෂීය දිලීර හා ප්‍රොටොසෝවා ඊට අයත්ය.",
      },
      {
        en: "Some bacteria change milk sugar into lactic acid. This helps the milk proteins set into curd.",
        si: "සමහර බැක්ටීරියා කිරිවල සීනි ලැක්ටික් අම්ලය බවට හරවයි. එවිට කිරි ප්‍රෝටීන කැටි වී කිරි මුදවීමට උපකාරී වේ.",
      },
      {
        en: "Decomposers break down dead material and return nutrients to the environment. Microbial action can also spoil food.",
        si: "වියෝජකයෝ මළ ද්‍රව්‍ය බිඳ හෙළා පෝෂක නැවත පරිසරයට එක් කරති. ක්ෂුද්‍ර ජීවී ක්‍රියා නිසා ආහාර නරක් වීමටත් හැකියි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "What helps milk set into curd?",
          si: "කිරි මිදීමට උපකාරී වන්නේ කුමක් ද?",
        },
        options: [
          {
            en: "Lactic acid",
            si: "ලැක්ටික් අම්ලය",
          },
          {
            en: "Oxygen bubbles",
            si: "ඔක්සිජන් බුබුළු",
          },
          {
            en: "Extra water",
            si: "අමතර ජලය",
          },
        ],
        correct: 0,
        explanation: {
          en: "Acid produced by bacteria changes the milk proteins.",
          si: "බැක්ටීරියා නිපදවන අම්ලය කිරිවල ප්‍රෝටීන වෙනස් කරයි.",
        },
      },
      {
        question: {
          en: "What role do microbes play in a pile of decaying leaves?",
          si: "දිරන කොළ ගොඩක ක්ෂුද්‍ර ජීවීන් ඉටු කරන කාර්යය කුමක් ද?",
        },
        options: [
          {
            en: "Decomposition",
            si: "වියෝජනය",
          },
          {
            en: "Pollination",
            si: "පරාගණය",
          },
          {
            en: "Seed dispersal",
            si: "බීජ ව්‍යාප්තිය",
          },
        ],
        correct: 0,
        explanation: {
          en: "Breaking down dead leaves releases nutrients back into the soil.",
          si: "මැරුණු පත්‍ර බිඳ වැටීමෙන් පෝෂක යළි පසට ලැබේ.",
        },
      },
      {
        question: {
          en: "Which observation shows a harmful effect of microorganisms?",
          si: "ක්ෂුද්‍ර ජීවීන්ගේ අහිතකර බලපෑමක් පෙන්වන්නේ කුමක් ද?",
        },
        options: [
          {
            en: "Leaves turning into compost",
            si: "කොළ කොම්පෝස්ට් වීම",
          },
          {
            en: "Milk becoming curd",
            si: "කිරි මුදවීම",
          },
          {
            en: "Bread going mouldy",
            si: "පාන් මත පුස් වැඩීම",
          },
        ],
        correct: 2,
        explanation: {
          en: "Mould is a fungus that can spoil bread.",
          si: "පුස් යනු පාන් නරක් කළ හැකි දිලීරයකි.",
        },
      },
    ],
  },
  {
    id: "animal",
    competency: "1.2",
    title: {
      en: "Animal classification",
      si: "සත්ත්ව වර්ගීකරණය",
    },
    hook: {
      en: "Why is a bat grouped with mammals even though it flies?",
      si: "වවුලා පියඹන නමුත් ක්ෂීරපායීන්ට අයත් වන්නේ ඇයි?",
    },
    summary: [
      {
        en: "Vertebrates include fish, amphibians, reptiles, birds and mammals. Compare several features when classifying them.",
        si: "මත්ස්‍යයන්, උභයජීවීන්, උරගයන්, පක්ෂීන් හා ක්ෂීරපායීන් පෘෂ්ඨවංශීන්ය. වර්ගීකරණයේදී ලක්ෂණ කිහිපයක් සසඳන්න.",
      },
      {
        en: "Birds have feathers. Bats have hair and feed their young with milk, features of mammals.",
        si: "පක්ෂීන්ට පිහාටු ඇත. වවුලන්ට රෝම ඇති අතර පැටවුන්ට කිරි දෙන නිසා ඔවුන් ක්ෂීරපායීන්ය.",
      },
      {
        en: "Invertebrates include arthropods with jointed legs, molluscs with soft bodies and annelids with segmented bodies.",
        si: "සන්ධි සහිත පාද ඇති ආත්‍රපෝඩාවන්, මෘදු දේහ ඇති මොලුස්කාවන් හා ඛණ්ඩනය වූ දේහ ඇති ඇනෙලිඩාවන් අපෘෂ්ඨවංශීන්ට අයත්ය.",
      },
    ],
    quiz: [
      {
        question: {
          en: "What is the best evidence that a bat is a mammal?",
          si: "වවුලා ක්ෂීරපායියෙකු බවට හොඳම සාක්ෂිය කුමක් ද?",
        },
        options: [
          {
            en: "It flies at night",
            si: "රාත්‍රියේ පියෑඹීම",
          },
          {
            en: "It has wings",
            si: "පියාපත් තිබීම",
          },
          {
            en: "It feeds its young with milk",
            si: "පැටවුන්ට කිරි දීම",
          },
        ],
        correct: 2,
        explanation: {
          en: "Milk production distinguishes mammals from other vertebrate groups.",
          si: "කිරි නිපදවීම ක්ෂීරපායීන් වෙනත් පෘෂ්ඨවංශී කාණ්ඩවලින් වෙන් කරයි.",
        },
      },
    ],
  },
  {
    id: "plant-parts",
    competency: "1.3",
    title: {
      en: "Plant parts and their functions",
      si: "ශාක කොටස්වල විවිධත්වය හා කෘත්‍ය",
    },
    hook: {
      en: "Why is a potato a stem but a sweet potato a root?",
      si: "අර්තාපල් කඳක් වුණත් බතල මුලක් වන්නේ ඇයි?",
    },
    summary: [
      {
        en: "Roots absorb water and minerals. A sweet potato is a thickened root that also stores food.",
        si: "මුල් ජලය හා ඛනිජ ලවණ උරා ගනී. බතල යනු ආහාර ද ගබඩා කරන මහත් වූ මුලකි.",
      },
      {
        en: "Stems support leaves and transport materials. The eyes of a potato are buds, showing that it is a modified underground stem.",
        si: "කඳ පත්‍ර දරා ද්‍රව්‍ය පරිවහනය කරයි. අර්තාපල් ගෙඩියේ ඇස් යනු අංකුරයි. එය විකරණය වූ භූගත කඳක් බව එයින් පෙනේ.",
      },
      {
        en: "Leaves usually make food. In many cacti the leaves are spines that reduce water loss, while the green stem makes food.",
        si: "සාමාන්‍යයෙන් ආහාර නිපදවන්නේ පත්‍රයි. බොහෝ පතොක්වල පත්‍ර කටු බවට පත්ව ජල හානිය අඩු කරයි. කොළ පැහැති කඳ ආහාර නිපදවයි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "What are the eyes of a potato?",
          si: "අර්තාපල් ගෙඩියක ඇස් යනු මොනවා ද?",
        },
        options: [
          {
            en: "Root hairs",
            si: "මූලකේශ",
          },
          {
            en: "Buds",
            si: "අංකුර",
          },
          {
            en: "Seeds",
            si: "බීජ",
          },
        ],
        correct: 1,
        explanation: {
          en: "New shoots can develop from these buds on the stem.",
          si: "කඳේ ඇති මේ අංකුරවලින් අලුත් රිකිලි ඇති විය හැකියි.",
        },
      },
      {
        question: {
          en: "Which is a storage root?",
          si: "ආහාර සංචිත කරන මුල කුමක් ද?",
        },
        options: [
          {
            en: "Ginger rhizome",
            si: "ඉඟුරු රයිසෝමය",
          },
          {
            en: "Sweet potato",
            si: "බතල",
          },
          {
            en: "Potato",
            si: "අර්තාපල්",
          },
        ],
        correct: 1,
        explanation: {
          en: "Sweet potato stores food in a root. The other two are stems.",
          si: "බතලවල ආහාර ගබඩා වන්නේ මුලේයි. අනෙක් දෙකම කඳන්ය.",
        },
      },
      {
        question: {
          en: "What makes food in a cactus with spines for leaves?",
          si: "පත්‍ර කටු බවට පත් වූ පතොක් ශාකයේ ආහාර සාදන්නේ කුමක් ද?",
        },
        options: [
          {
            en: "Spines",
            si: "කටු",
          },
          {
            en: "Root hairs",
            si: "මූලකේශ",
          },
          {
            en: "Green stem",
            si: "කොළ පැහැති කඳ",
          },
        ],
        correct: 2,
        explanation: {
          en: "The green stem contains chlorophyll and receives light.",
          si: "කොළ පැහැති කඳෙහි හරිතප්‍රද ඇත. එයට ආලෝකයත් ලැබේ.",
        },
      },
    ],
  },
  {
    id: "matter",
    competency: "2.1, 2.2",
    title: {
      en: "Properties of matter",
      si: "පදාර්ථයේ ගුණ",
    },
    hook: {
      en: "Why can we squeeze air more easily than water?",
      si: "ජලයට වඩා පහසුවෙන් වාතය සම්පීඩනය කළ හැක්කේ ඇයි?",
    },
    summary: [
      {
        en: "Matter consists of tiny particles with spaces between them. Particles in a gas are much farther apart than those in a liquid.",
        si: "පදාර්ථය සෑදී ඇත්තේ අතර හිස් ඉඩ ඇති කුඩා අංශුවලිනි. ද්‍රවයකට වඩා වායුවක අංශු බොහෝ ඈතින් පිහිටයි.",
      },
      {
        en: "Gas particles can move closer together when pressed. In a solid, particles vibrate about fixed positions.",
        si: "පීඩනය යෙදූ විට වායු අංශු එකිනෙකට ළං විය හැකියි. ඝනයක අංශු නියත පිහිටීම් වටා කම්පනය වෙයි.",
      },
      {
        en: "We choose materials by their properties. A pan has a metal body to conduct heat and often a wooden handle to slow heat transfer.",
        si: "ද්‍රව්‍ය තෝරන්නේ ඒවායේ ගුණ අනුවයි. ලෝහ භාජනය තාපය හොඳින් සන්නයනය කරයි. ලී මිටක් තාපය අතට ගලා ඒම අඩු කරයි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "Why is air easily compressed?",
          si: "වාතය පහසුවෙන් සම්පීඩනය කළ හැක්කේ ඇයි?",
        },
        options: [
          {
            en: "Its particles disappear",
            si: "එහි අංශු නැති වේ",
          },
          {
            en: "It has no mass",
            si: "එයට ස්කන්ධයක් නැත",
          },
          {
            en: "Large spaces between particles",
            si: "අංශු අතර වැඩි හිස් ඉඩක් ඇත",
          },
        ],
        correct: 2,
        explanation: {
          en: "The spaces shrink as particles move closer together.",
          si: "අංශු එකිනෙකට ළං වන විට ඒ අතර හිස් ඉඩ අඩු වේ.",
        },
      },
    ],
  },
  {
    id: "pitch",
    competency: "3.1, 3.2",
    title: {
      en: "Sound and musical instruments",
      si: "ධ්වනිය",
    },
    hook: {
      en: "Why do two strings make different notes?",
      si: "තත් දෙකකින් වෙනස් ස්වර ඇසෙන්නේ ඇයි?",
    },
    summary: [
      {
        en: "Frequency is the number of vibrations each second, measured in hertz (Hz). A higher frequency gives a higher pitch.",
        si: "තත්පරයක කම්පන ගණන සංඛ්‍යාතයයි. එය හර්ට්ස් (Hz) වලින් මනී. සංඛ්‍යාතය වැඩි වන විට තාරතාව වැඩි වේ.",
      },
      {
        en: "With tension and thickness unchanged, a shorter vibrating length of the same string gives a higher note.",
        si: "එකම තතක ආතතිය හා ඝනකම වෙනස් නොකර කම්පනය වන දිග අඩු කළ විට වැඩි තාරතාවක හඬක් ලැබේ.",
      },
      {
        en: "Amplitude is the maximum displacement from the resting position. A larger amplitude usually makes a louder sound.",
        si: "නිශ්චල පිහිටීමෙන් සිදුවන උපරිම විස්ථාපනය විස්තාරයයි. විස්තාරය වැඩි වූ විට සාමාන්‍යයෙන් හඬේ සැර වැඩි වේ.",
      },
    ],
    quiz: [
      {
        question: {
          en: "A string vibrates 200 times in 2 seconds. What is its frequency?",
          si: "තතක් තත්පර 2කදී 200 වරක් කම්පනය වේ. සංඛ්‍යාතය කීය ද?",
        },
        options: [
          {
            en: "100 Hz",
            si: "100 Hz",
          },
          {
            en: "200 Hz",
            si: "200 Hz",
          },
          {
            en: "400 Hz",
            si: "400 Hz",
          },
        ],
        correct: 0,
        explanation: {
          en: "Divide the vibration count by time in seconds. 200 ÷ 2 = 100 Hz.",
          si: "කම්පන ගණන තත්පර ගණනින් බෙදන්න. 200 ÷ 2 = 100 Hz.",
        },
      },
      {
        question: {
          en: "Which sound has the highest pitch?",
          si: "වැඩිම තාරතාව ඇත්තේ කුමන ශබ්දයට ද?",
        },
        options: [
          {
            en: "600 Hz",
            si: "600 Hz",
          },
          {
            en: "150 Hz",
            si: "150 Hz",
          },
          {
            en: "300 Hz",
            si: "300 Hz",
          },
        ],
        correct: 0,
        explanation: {
          en: "600 vibrations per second is the highest frequency here.",
          si: "මෙහි තත්පරයකට වැඩිම කම්පන ගණන 600යි.",
        },
      },
      {
        question: {
          en: "A drum vibrates with greater amplitude at the same frequency. What changes?",
          si: "බෙරයක් එකම සංඛ්‍යාතයෙන් වැඩි විස්තාරයකින් කම්පනය වේ. වෙනස් වන්නේ කුමක් ද?",
        },
        options: [
          {
            en: "The sound gets louder",
            si: "හඬේ සැර වැඩි වේ",
          },
          {
            en: "Pitch increases",
            si: "තාරතාව වැඩි වේ",
          },
          {
            en: "Pitch decreases",
            si: "තාරතාව අඩු වේ",
          },
        ],
        correct: 0,
        explanation: {
          en: "The frequency stays the same, so the pitch stays the same.",
          si: "සංඛ්‍යාතය වෙනස් නොවන නිසා තාරතාව වෙනස් නොවේ.",
        },
      },
    ],
  },
  {
    id: "magnets",
    competency: "3.3",
    title: {
      en: "Magnets",
      si: "චුම්බක",
    },
    hook: {
      en: "Can attraction alone prove that an object is a magnet?",
      si: "ආකර්ෂණය වීමෙන් පමණක් වස්තුවක් චුම්බකයක් බව කිව හැකි ද?",
    },
    summary: [
      {
        en: "A magnet has north and south poles. Like poles repel and unlike poles attract.",
        si: "චුම්බකයක උත්තර හා දක්ෂිණ ධ්‍රැව ඇත. සමාන ධ්‍රැව විකර්ෂණය වන අතර අසමාන ධ්‍රැව ආකර්ෂණය වේ.",
      },
      {
        en: "Either pole attracts unmagnetised iron. Repulsion by a known magnet distinguishes another magnet from an ordinary iron rod.",
        si: "චුම්බකයක් නොකළ යකඩ ධ්‍රැව දෙකෙන්ම ආකර්ෂණය වේ. දන්නා චුම්බකයකට විකර්ෂණය වීමෙන් වෙනත් චුම්බකයක් සාමාන්‍ය යකඩ දණ්ඩකින් වෙන් කරගත හැකියි.",
      },
      {
        en: "A freely turning compass needle is a small magnet. It aligns with the local magnetic field.",
        si: "නිදහසේ හැරෙන මාලිමා කටුව කුඩා චුම්බකයකි. එය එම ස්ථානයේ චුම්බක ක්ෂේත්‍රයට අනුව හැරේ.",
      },
    ],
    quiz: [
      {
        question: {
          en: "What happens when two north poles approach?",
          si: "උත්තර ධ්‍රැව දෙකක් ළං කළ විට කුමක් වේ ද?",
        },
        options: [
          {
            en: "They repel",
            si: "විකර්ෂණය වේ",
          },
          {
            en: "Both lose magnetism",
            si: "දෙකේම චුම්බකත්වය නැති වේ",
          },
          {
            en: "They attract",
            si: "ආකර්ෂණය වේ",
          },
        ],
        correct: 0,
        explanation: {
          en: "Two north poles are like poles.",
          si: "උත්තර ධ්‍රැව දෙක සමාන ධ්‍රැව වේ.",
        },
      },
      {
        question: {
          en: "Which observation distinguishes a magnet from an unmagnetised iron rod?",
          si: "චුම්බකයක් සාමාන්‍ය යකඩ දණ්ඩකින් වෙන් කර හඳුනාගත හැකි නිරීක්ෂණය කුමක් ද?",
        },
        options: [
          {
            en: "One pole attracts it",
            si: "එක් ධ්‍රැවයක් එය ආකර්ෂණය කරයි",
          },
          {
            en: "It looks shiny",
            si: "එය දිලිසේ",
          },
          {
            en: "It repels one pole",
            si: "එක් ධ්‍රැවයක් විකර්ෂණය කරයි",
          },
        ],
        correct: 2,
        explanation: {
          en: "Iron can be attracted too. Repulsion shows a like pole is present.",
          si: "යකඩ ද ආකර්ෂණය විය හැකියි. විකර්ෂණයෙන් සමාන ධ්‍රැවයක් ඇති බව පෙනේ.",
        },
      },
      {
        question: {
          en: "Why can a compass needle turn near a magnet?",
          si: "චුම්බකයක් ළඟ මාලිමා කටුව හැරෙන්නේ ඇයි?",
        },
        options: [
          {
            en: "Air gets hotter",
            si: "වාතය උණුසුම් වේ",
          },
          {
            en: "The needle gets heavier",
            si: "කටුවේ බර වැඩි වේ",
          },
          {
            en: "The local magnetic field changes",
            si: "අවට චුම්බක ක්ෂේත්‍රය වෙනස් වේ",
          },
        ],
        correct: 2,
        explanation: {
          en: "The needle lines up with the combined magnetic field around it.",
          si: "කටුව අවට ඇති සම්ප්‍රයුක්ත චුම්බක ක්ෂේත්‍රය අනුව හැරේ.",
        },
      },
    ],
  },
  {
    id: "measurements",
    competency: "3.4",
    title: {
      en: "Measuring electricity",
      si: "ධාරා විද්‍යුතය පිළිබඳ මිනුම්",
    },
    hook: {
      en: "Why are an ammeter and a voltmeter connected differently?",
      si: "ඇමීටරය හා වෝල්ට්මීටරය වෙනස් ආකාරවලට සම්බන්ධ කරන්නේ ඇයි?",
    },
    summary: [
      {
        en: "Current is the rate of flow of charge. An ammeter measures it in amperes (A) and is placed in series in the path of the current.",
        si: "ආරෝපණ ගලා යන ශීඝ්‍රතාව ධාරාවයි. එය ඇම්පියර් (A) වලින් මැනීමට ඇමීටරය ධාරා මාර්ගයට ශ්‍රේණිගතව සම්බන්ධ කරයි.",
      },
      {
        en: "Voltage is the potential difference between two points. A voltmeter connects across those points in parallel and reads in volts (V).",
        si: "ලක්ෂ්‍ය දෙකක් අතර විභව අන්තරය වෝල්ටීයතාවයි. ඒ ලක්ෂ්‍ය දෙකට සමාන්තරව සම්බන්ධ කරන වෝල්ට්මීටරයෙන් එය වෝල්ට් (V) වලින් මනී.",
      },
      {
        en: "Resistance opposes electric current. Its unit is the ohm (Ω). For the same voltage, higher resistance means less current.",
        si: "ධාරාව ගලා යාමට ඇති බාධාව ප්‍රතිරෝධයයි. එහි ඒකකය ඕම් (Ω) වේ. එකම වෝල්ටීයතාවේදී ප්‍රතිරෝධය වැඩි වන විට ධාරාව අඩු වේ.",
      },
    ],
    quiz: [
      {
        question: {
          en: "Which meter measures current through a bulb?",
          si: "බල්බයක් හරහා ගලන ධාරාව මනින්නේ කුමකින් ද?",
        },
        options: [
          {
            en: "Ammeter",
            si: "ඇමීටරය",
          },
          {
            en: "Thermometer",
            si: "උෂ්ණත්වමානය",
          },
          {
            en: "Voltmeter",
            si: "වෝල්ට්මීටරය",
          },
        ],
        correct: 0,
        explanation: {
          en: "The bulb and ammeter carry the same current in series.",
          si: "ශ්‍රේණිගතව ඇති බල්බය හා ඇමීටරය හරහා එකම ධාරාව ගලයි.",
        },
      },
      {
        question: {
          en: "Where does the voltmeter go in a cell and bulb circuit to measure bulb voltage?",
          si: "කෝෂයක් හා බල්බයක් ඇති පරිපථයක බල්බයේ වෝල්ටීයතාව මැනීමට වෝල්ට්මීටරය යොදන්නේ කොතැන ද?",
        },
        options: [
          {
            en: "Across the bulb",
            si: "බල්බයේ දෙකෙළවරට සමාන්තරව",
          },
          {
            en: "In series with the bulb",
            si: "බල්බයට ශ්‍රේණිගතව",
          },
          {
            en: "At only one terminal",
            si: "එක් අග්‍රයකට පමණක්",
          },
        ],
        correct: 0,
        explanation: {
          en: "Voltage compares the potential at two points.",
          si: "වෝල්ටීයතාව යනු ලක්ෂ්‍ය දෙකක විභව අතර වෙනසයි.",
        },
      },
      {
        question: {
          en: "What does a label of 20 Ω describe?",
          si: "20 Ω යන සලකුණෙන් දැක්වෙන්නේ කුමක් ද?",
        },
        options: [
          {
            en: "Voltage",
            si: "වෝල්ටීයතාව",
          },
          {
            en: "Resistance",
            si: "ප්‍රතිරෝධය",
          },
          {
            en: "Current",
            si: "ධාරාව",
          },
        ],
        correct: 1,
        explanation: {
          en: "Ω stands for ohm, the unit of resistance.",
          si: "Ω යනු ප්‍රතිරෝධයේ ඒකකය වන ඕම් සංකේතයයි.",
        },
      },
    ],
  },
  {
    id: "changes",
    competency: "2.3",
    title: {
      en: "Changes in matter",
      si: "පදාර්ථයේ විපර්යාස",
    },
    hook: {
      en: "How is melting wax different from burning it?",
      si: "ඉටි දිය වීම හා ඉටි දැවීම අතර වෙනස කුමක් ද?",
    },
    summary: [
      {
        en: "In a physical change the substance stays the same. Melted wax is still wax, although its state has changed.",
        si: "භෞතික විපර්යාසයකදී ද්‍රව්‍යයේ සංයුතිය වෙනස් නොවේ. දිය වූ ඉටිවල අවස්ථාව වෙනස් වුණත් එය තවමත් ඉටියි.",
      },
      {
        en: "A chemical change forms new substances. Burning wax produces carbon dioxide and water when there is enough oxygen.",
        si: "රසායනික විපර්යාසයකදී නව ද්‍රව්‍ය සෑදේ. ප්‍රමාණවත් ඔක්සිජන් ඇති විට ඉටි දහනයෙන් කාබන් ඩයොක්සයිඩ් හා ජලය සෑදේ.",
      },
      {
        en: "Colour changes or bubbles can be clues. Ask what new substance formed, since boiling water also bubbles.",
        si: "පාට වෙනස් වීම හෝ බුබුළු දැකීම ඉඟි විය හැකියි. ජලය උතුරන විටත් බුබුළු හැදෙන නිසා අලුත් ද්‍රව්‍යයක් සෑදුණා දැයි සොයන්න.",
      },
    ],
    quiz: [
      {
        question: {
          en: "Which is a physical change?",
          si: "භෞතික විපර්යාසය කුමක් ද?",
        },
        options: [
          {
            en: "Wood burning",
            si: "දර දැවීම",
          },
          {
            en: "Ice melting",
            si: "අයිස් දිය වීම",
          },
          {
            en: "Iron rusting",
            si: "යකඩ මල බැඳීම",
          },
        ],
        correct: 1,
        explanation: {
          en: "Both ice and liquid water are H₂O.",
          si: "අයිස් හා ද්‍රව ජලය දෙකම H₂O ය.",
        },
      },
      {
        question: {
          en: "What makes rusting a chemical change?",
          si: "මල බැඳීම රසායනික විපර්යාසයක් වන්නේ ඇයි?",
        },
        options: [
          {
            en: "New substances form",
            si: "අලුත් ද්‍රව්‍ය සෑදේ",
          },
          {
            en: "Only the shape changes",
            si: "හැඩය පමණක් වෙනස් වේ",
          },
          {
            en: "The iron moves",
            si: "යකඩ චලනය වේ",
          },
        ],
        correct: 0,
        explanation: {
          en: "Rust contains compounds with properties different from iron.",
          si: "මලෙහි ඇත්තේ යකඩවලට වඩා වෙනස් ගුණ ඇති සංයෝගයි.",
        },
      },
      {
        question: {
          en: "What fills the large bubbles in steadily boiling water?",
          si: "හොඳින් උතුරන ජලයේ විශාල බුබුළු තුළ ඇත්තේ කුමක් ද?",
        },
        options: [
          {
            en: "Oxygen only",
            si: "ඔක්සිජන් පමණි",
          },
          {
            en: "Water vapour",
            si: "ජල වාෂ්ප",
          },
          {
            en: "Hydrogen only",
            si: "හයිඩ්‍රජන් පමණි",
          },
        ],
        correct: 1,
        explanation: {
          en: "Boiling changes water into its gaseous state without splitting its molecules.",
          si: "උතුරන විට ජල අණු බිඳීමකින් තොරව ජලය වායු අවස්ථාවට පත් වේ.",
        },
      },
    ],
  },
  {
    id: "organs",
    competency: "1.4–1.6",
    title: {
      en: "Human organ systems",
      si: "මානව ඉන්ද්‍රිය පද්ධති",
    },
    hook: {
      en: "How does your body respond when you run on a warm day?",
      si: "උණුසුම් දවසක දුවන විට සිරුර ප්‍රතිචාර දක්වන්නේ කොහොමද?",
    },
    summary: [
      {
        en: "The brain, spinal cord and nerves coordinate responses. Skin receptors detect changes such as heat and send signals through nerves.",
        si: "මොළය, සුෂුම්නාව හා ස්නායු ප්‍රතිචාර සම්බන්ධීකරණය කරයි. සමේ ප්‍රතිග්‍රාහක උණුසුම වැනි වෙනස්කම් හඳුනාගෙන ස්නායු ඔස්සේ සංඥා යවයි.",
      },
      {
        en: "Skin protects the body. Sweat glands release sweat, which takes heat from the skin as it evaporates.",
        si: "සම සිරුර ආරක්ෂා කරයි. ස්වේද ග්‍රන්ථිවලින් නිකුත් වන දහඩිය වාෂ්ප වන විට සමෙන් තාපය ලබා ගනී.",
      },
      {
        en: "Excretion removes wastes made in the body. Kidneys remove urea in urine and the lungs remove carbon dioxide.",
        si: "සිරුර තුළ නිපදවන අපද්‍රව්‍ය බැහැර කිරීම බහිස්‍රාවයයි. වකුගඩු මුත්‍රා මගින් යූරියා ද පෙනහළු මගින් කාබන් ඩයොක්සයිඩ් ද ඉවත් කරයි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "Which organ removes urea from blood to make urine?",
          si: "රුධිරයෙන් යූරියා ඉවත් කර මුත්‍රා සාදන අවයවය කුමක් ද?",
        },
        options: [
          {
            en: "Heart",
            si: "හෘදය",
          },
          {
            en: "Kidney",
            si: "වකුගඩුව",
          },
          {
            en: "Lung",
            si: "පෙනහල්ල",
          },
        ],
        correct: 1,
        explanation: {
          en: "Kidneys filter blood and regulate the water and wastes passed into urine.",
          si: "වකුගඩු රුධිරය පෙරා මුත්‍රා සමඟ බැහැර කරන ජලය හා අපද්‍රව්‍ය පාලනය කරයි.",
        },
      },
      {
        question: {
          en: "What carries signals from skin receptors?",
          si: "සමේ ප්‍රතිග්‍රාහකවලින් සංඥා ගෙන යන්නේ මොනවා ද?",
        },
        options: [
          {
            en: "Sweat glands",
            si: "ස්වේද ග්‍රන්ථි",
          },
          {
            en: "Bones",
            si: "අස්ථි",
          },
          {
            en: "Sensory nerves",
            si: "සංවේදක ස්නායු",
          },
        ],
        correct: 2,
        explanation: {
          en: "Sensory nerves carry information towards the central nervous system.",
          si: "සංවේදක ස්නායු මධ්‍ය ස්නායු පද්ධතිය වෙත තොරතුරු ගෙන යයි.",
        },
      },
      {
        question: {
          en: "How does sweat help cool the body?",
          si: "දහඩිය සිරුර සිසිල් කිරීමට උපකාරී වන්නේ කෙසේ ද?",
        },
        options: [
          {
            en: "It stops the nerves working",
            si: "ස්නායු ක්‍රියාව නවතයි",
          },
          {
            en: "It blocks all sunlight",
            si: "සියලු හිරු එළිය අවහිර කරයි",
          },
          {
            en: "It absorbs heat as it evaporates",
            si: "වාෂ්ප වීමේදී තාපය උරා ගනී",
          },
        ],
        correct: 2,
        explanation: {
          en: "Evaporation needs energy, some of which comes from the skin.",
          si: "වාෂ්පීභවනයට අවශ්‍ය ශක්තියෙන් කොටසක් සමෙන් ලැබේ.",
        },
      },
    ],
  },
  {
    id: "circuits",
    competency: "3.5, 3.6",
    title: {
      en: "Electricity",
      si: "විදුලිය",
    },
    hook: {
      en: "Why can one bulb stay on when another goes out?",
      si: "එක් බල්බයක් නිවුණත් තවත් බල්බයක් දැල්වී තිබිය හැක්කේ ඇයි?",
    },
    summary: [
      {
        en: "A series circuit has one path. Removing one bulb breaks the path and stops the current through every bulb.",
        si: "ශ්‍රේණිගත පරිපථයක ඇත්තේ එක් මාර්ගයකි. එක් බල්බයක් ඉවත් කළ විට මාර්ගය බිඳී සියලු බල්බ හරහා ගලන ධාරාව නවතී.",
      },
      {
        en: "A parallel circuit has separate branches. A complete branch can still carry current if another branch opens.",
        si: "සමාන්තර පරිපථයක වෙන වෙනම ශාඛා ඇත. එකක් විවෘත වුවත් සම්පූර්ණ අනෙක් ශාඛාවක ධාරාව ගලයි.",
      },
      {
        en: "Current can produce heat, light, magnetism or chemical changes. A traditional electric bell uses an electromagnet.",
        si: "ධාරාවෙන් තාපය, ආලෝකය, චුම්බක බලපෑම් හෝ රසායනික වෙනස්කම් ඇති කළ හැකියි. සාම්ප්‍රදායික විදුලි සීනුවක විද්‍යුත් චුම්බකයක් ඇත.",
      },
    ],
    quiz: [
      {
        question: {
          en: "Two bulbs are in series. One is removed. What happens to the other?",
          si: "ශ්‍රේණිගත බල්බ දෙකකින් එකක් ඉවත් කළා. අනෙකට කුමක් වේ ද?",
        },
        options: [
          {
            en: "It stays equally bright",
            si: "දීප්තිය එලෙසම පවතී",
          },
          {
            en: "It goes out",
            si: "නිවෙයි",
          },
          {
            en: "It gets brighter",
            si: "දීප්තිය වැඩි වේ",
          },
        ],
        correct: 1,
        explanation: {
          en: "Removing a bulb breaks the only path.",
          si: "එකම ධාරා මාර්ගය බිඳ වැටේ.",
        },
      },
      {
        question: {
          en: "Which arrangement lets two lamps work independently?",
          si: "පහන් දෙකකට ස්වාධීනව ක්‍රියා කිරීමට ඉඩ දෙන සැකැස්ම කුමක් ද?",
        },
        options: [
          {
            en: "Separate parallel branches",
            si: "වෙනම සමාන්තර ශාඛා",
          },
          {
            en: "No complete path",
            si: "සම්පූර්ණ මාර්ගයක් නැති සැකැස්මක්",
          },
          {
            en: "One series path",
            si: "එකම ශ්‍රේණිගත මාර්ගයක්",
          },
        ],
        correct: 0,
        explanation: {
          en: "Each parallel branch has its own path through a lamp.",
          si: "එක් එක් සමාන්තර ශාඛාවේ පහනට වෙනම මාර්ගයක් ඇත.",
        },
      },
      {
        question: {
          en: "What effect pulls the striker in an electromagnetic bell?",
          si: "විද්‍යුත් චුම්බක සීනුවේ පහර දෙන කොටස ඇදගන්නේ කුමන ආචරණයෙන් ද?",
        },
        options: [
          {
            en: "Magnetic",
            si: "චුම්බක",
          },
          {
            en: "Chemical",
            si: "රසායනික",
          },
          {
            en: "Heating",
            si: "තාප",
          },
        ],
        correct: 0,
        explanation: {
          en: "Current in a coil produces a magnetic field that attracts the iron arm.",
          si: "දඟරයේ ධාරාව නිසා ඇති වන චුම්බක ක්ෂේත්‍රයෙන් යකඩ බාහුව ඇදී යයි.",
        },
      },
    ],
  },
  {
    id: "plant-processes",
    competency: "1.7",
    title: {
      en: "Life processes in plants",
      si: "ශාකවල ප්‍රධාන ජෛව ක්‍රියාවලි",
    },
    hook: {
      en: "How does water from soil help a leaf make food?",
      si: "පසෙන් ලැබෙන ජලය පත්‍රයක ආහාර නිපදවීමට උදව් වන්නේ කොහොමද?",
    },
    summary: [
      {
        en: "Water enters root hairs by osmosis through a partially permeable membrane. Xylem carries water and minerals to the leaves.",
        si: "අර්ධ පාරගම්‍ය පටලයක් හරහා ආස්‍රැතියෙන් ජලය මූලකේශවලට ඇතුළු වේ. ශෛලමය ජලය හා ඛනිජ ලවණ පත්‍ර වෙත ගෙන යයි.",
      },
      {
        en: "In photosynthesis, chlorophyll captures light energy. The plant uses carbon dioxide and water to make glucose and releases oxygen.",
        si: "ප්‍රභාසංස්ලේෂණයේදී හරිතප්‍රද ආලෝක ශක්තිය උරා ගනී. ශාකය කාබන් ඩයොක්සයිඩ් හා ජලයෙන් ග්ලූකෝස් සාදා ඔක්සිජන් මුදා හරියි.",
      },
      {
        en: "Transpiration is the loss of water vapour, mainly through stomata. Liquid drops released at leaf edges are called guttation.",
        si: "ප්‍රධාන වශයෙන් පූටිකා හරහා ජල වාෂ්ප පිටවීම උත්ස්වේදනයයි. පත්‍ර දාරවලින් ද්‍රව ජල බිඳු පිටවීම බිංදුදයයි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "Which tissue carries water from roots to leaves?",
          si: "මුල්වලින් පත්‍ර වෙත ජලය ගෙන යන පටකය කුමක් ද?",
        },
        options: [
          {
            en: "Epidermis",
            si: "අපිචර්මය",
          },
          {
            en: "Phloem",
            si: "ප්ලෝයමය",
          },
          {
            en: "Xylem",
            si: "ශෛලමය",
          },
        ],
        correct: 2,
        explanation: {
          en: "Xylem carries water and dissolved minerals up the plant.",
          si: "ශෛලමය ඔස්සේ ජලය හා දිය වූ ඛනිජ ලවණ ඉහළට යයි.",
        },
      },
      {
        question: {
          en: "Which gas is used to make glucose during photosynthesis?",
          si: "ප්‍රභාසංස්ලේෂණයෙන් ග්ලූකෝස් සෑදීමට යොදා ගන්නා වායුව කුමක් ද?",
        },
        options: [
          {
            en: "Oxygen",
            si: "ඔක්සිජන්",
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
          en: "Carbon in glucose comes from carbon dioxide in the air.",
          si: "ග්ලූකෝස්වල කාබන් ලැබෙන්නේ වාතයේ කාබන් ඩයොක්සයිඩ්වලිනි.",
        },
      },
      {
        question: {
          en: "What is the loss of water as vapour through stomata called?",
          si: "පූටිකා හරහා ජලය වාෂ්ප ලෙස පිටවීම හඳුන්වන්නේ කෙසේ ද?",
        },
        options: [
          {
            en: "Transpiration",
            si: "උත්ස්වේදනය",
          },
          {
            en: "Osmosis",
            si: "ආස්‍රැතිය",
          },
          {
            en: "Guttation",
            si: "බිංදුදය",
          },
        ],
        correct: 0,
        explanation: {
          en: "Transpiration releases vapour. Guttation releases liquid drops.",
          si: "උත්ස්වේදනයේදී වාෂ්ප ද බිංදුදයේදී ජල බිඳු ද පිට වේ.",
        },
      },
    ],
  },
  {
    id: "life-cycles",
    competency: "1.8",
    title: {
      en: "Life cycles of organisms",
      si: "ජීවීන්ගේ ජීවන චක්‍ර",
    },
    hook: {
      en: "Does every young animal look like a small adult?",
      si: "සෑම සතෙකුගේම පැටවා වැඩිහිටි සතාගේ කුඩා රුවක් ද?",
    },
    summary: [
      {
        en: "A life cycle traces stages from one generation to the next. A major change of body form during development is metamorphosis.",
        si: "ජීවන චක්‍රයෙන් එක් පරපුරක සිට ඊළඟ පරපුර දක්වා අවධි දැක්වේ. වර්ධනයේදී දේහයේ හැඩය විශාල ලෙස වෙනස් වීම රූපාන්තරණයයි.",
      },
      {
        en: "A butterfly shows complete metamorphosis. The egg hatches into a larva (caterpillar), which becomes a pupa before the adult emerges.",
        si: "සමනලයාට සම්පූර්ණ රූපාන්තරණයක් ඇත. බිත්තරයෙන් පිටවන කීටයා (දළඹුවා) පිලා අවධිය පසු කර වැඩිහිටි සමනලයෙකු වෙයි.",
      },
      {
        en: "A grasshopper shows incomplete metamorphosis. A nymph hatches from the egg and moults several times without a pupal stage.",
        si: "පළඟැටියාට අසම්පූර්ණ රූපාන්තරණයක් ඇත. බිත්තරයෙන් එන ශිශුවා පිලා අවධියකින් තොරව කිහිප වරක් හැව හරියි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "What follows the caterpillar stage?",
          si: "දළඹු අවධියට පසු එන අවධිය කුමක් ද?",
        },
        options: [
          {
            en: "Nymph",
            si: "ශිශු",
          },
          {
            en: "Pupa",
            si: "පිලා",
          },
          {
            en: "Egg",
            si: "බිත්තර",
          },
        ],
        correct: 1,
        explanation: {
          en: "The butterfly larva changes into a pupa before becoming an adult.",
          si: "සමනල කීටයා වැඩිහිටියෙකු වීමට පෙර පිලවෙකු බවට පත් වේ.",
        },
      },
      {
        question: {
          en: "Which stage is absent from a grasshopper’s life cycle?",
          si: "පළඟැටියාගේ ජීවන චක්‍රයේ නැති අවධිය කුමක් ද?",
        },
        options: [
          {
            en: "Egg",
            si: "බිත්තර",
          },
          {
            en: "Nymph",
            si: "ශිශු",
          },
          {
            en: "Pupa",
            si: "පිලා",
          },
        ],
        correct: 2,
        explanation: {
          en: "The nymph develops directly into the adult through moults.",
          si: "ශිශුවා හැව හැරීමෙන් ක්‍රමයෙන් වැඩිහිටියෙකු වේ.",
        },
      },
      {
        question: {
          en: "Which sequence shows complete metamorphosis in an insect?",
          si: "කෘමියෙකුගේ සම්පූර්ණ රූපාන්තරණය පෙන්වන අනුපිළිවෙළ කුමක් ද?",
        },
        options: [
          {
            en: "Egg → pupa → larva → adult",
            si: "බිත්තරය → පිලවා → කීටයා → සුහුඹුලා",
          },
          {
            en: "Egg → larva → pupa → adult",
            si: "බිත්තරය → කීටයා → පිලවා → සුහුඹුලා",
          },
          {
            en: "Egg → nymph → adult",
            si: "බිත්තරය → ශිශුවා → සුහුඹුලා",
          },
        ],
        correct: 1,
        explanation: {
          en: "Complete metamorphosis has a larval stage followed by a pupal stage.",
          si: "සම්පූර්ණ රූපාන්තරණයේදී කීට අවධියට පසුව පිලා අවධිය එයි.",
        },
      },
    ],
  },
  {
    id: "label",
    competency: "1.9",
    title: {
      en: "Food preservation",
      si: "ආහාර පරිරක්ෂණය",
    },
    hook: {
      en: "Why does dried fish keep longer than fresh fish?",
      si: "අලුත් මාළුවලට වඩා කරවල වැඩි කාලයක් තබාගන්න පුළුවන් ඇයි?",
    },
    summary: [
      {
        en: "Preservation slows spoilage. Drying removes water, and salt or sugar reduces the water available to microorganisms.",
        si: "පරිරක්ෂණයෙන් ආහාර නරක් වීම ප්‍රමාද කරයි. වියළීමෙන් ජලය ඉවත් වේ. ලුණු හෝ සීනි නිසා ක්ෂුද්‍ර ජීවීන්ට භාවිත කළ හැකි ජලය අඩු වේ.",
      },
      {
        en: "Cooling slows the growth of many microorganisms. Heating during processing can reduce their numbers.",
        si: "සිසිල් කිරීමෙන් බොහෝ ක්ෂුද්‍ර ජීවීන්ගේ වර්ධනය මන්දගාමී වේ. සැකසීමේදී රත් කිරීමෙන් ඔවුන්ගේ සංඛ්‍යාව අඩු කළ හැකියි.",
      },
      {
        en: "Check the ingredients, dates and storage instructions together. Some foods need refrigeration after opening.",
        si: "අඩංගු ද්‍රව්‍ය, දින හා ගබඩා කිරීමේ උපදෙස් එක්ව බලන්න. සමහර ආහාර විවෘත කළ පසු ශීතකරණයේ තැබිය යුතුයි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "What mainly slows spoilage when fish is dried?",
          si: "මාළු වියළීමෙන් නරක් වීම ප්‍රමාද වීමට ප්‍රධාන හේතුව කුමක් ද?",
        },
        options: [
          {
            en: "More oxygen in the fish",
            si: "මාළුවල ඔක්සිජන් වැඩි වීම",
          },
          {
            en: "Less water for microbes",
            si: "ක්ෂුද්‍ර ජීවීන්ට ලැබෙන ජලය අඩු වීම",
          },
          {
            en: "A change in colour",
            si: "වර්ණය වෙනස් වීම",
          },
        ],
        correct: 1,
        explanation: {
          en: "Drying removes water that many microorganisms need to grow.",
          si: "වියළීමෙන් බොහෝ ක්ෂුද්‍ර ජීවීන්ට වර්ධනය සඳහා අවශ්‍ය ජලය ඉවත් වේ.",
        },
      },
    ],
  },
  {
    id: "solar-system",
    competency: "4.1, 4.2",
    title: {
      en: "The solar system and space exploration",
      si: "සෞරග්‍රහ මණ්ඩලය ආශ්‍රිත සංසිද්ධි හා ගවේෂණ",
    },
    hook: {
      en: "Why does the Moon look different each night?",
      si: "රාත්‍රියෙන් රාත්‍රියට සඳේ පෙනුම වෙනස් වන්නේ ඇයි?",
    },
    summary: [
      {
        en: "Earth spins once in about 24 hours, giving day and night. Its tilted axis and year-long orbit around the Sun produce seasons.",
        si: "පෘථිවිය පැය 24කින් පමණ වරක් භ්‍රමණය වීමෙන් දිවා රෑ ඇති වේ. අක්ෂයේ ඇලය හා වසරක් පුරා සූර්යයා වටා පරිභ්‍රමණය නිසා ඍතු ඇති වේ.",
      },
      {
        en: "As the Moon orbits Earth, we see different amounts of its sunlit half. This produces the phases of the Moon.",
        si: "චන්ද්‍රයා පෘථිවිය වටා යද්දී හිරු එළිය වැටෙන අර්ධයෙන් අපට පෙනෙන කොටස වෙනස් වේ. සඳේ කලා ඇති වන්නේ එලෙසයි.",
      },
      {
        en: "During a lunar eclipse Earth’s shadow falls on the Moon. Artificial satellites orbiting Earth can photograph clouds and track storms.",
        si: "චන්ද්‍රග්‍රහණයකදී පෘථිවියේ සෙවණැල්ල සඳ මත වැටේ. පෘථිවිය වටා යන කෘත්‍රිම චන්ද්‍රිකාවලින් වලාකුළු ඡායාරූප ගත කර කුණාටු නිරීක්ෂණය කළ හැකියි.",
      },
    ],
    quiz: [
      {
        question: {
          en: "What produces day and night?",
          si: "දිවා රෑ ඇති කරන්නේ කුමක් ද?",
        },
        options: [
          {
            en: "The Moon’s orbit",
            si: "සඳේ පරිභ්‍රමණය",
          },
          {
            en: "Earth’s yearly orbit alone",
            si: "පෘථිවියේ වාර්ෂික පරිභ්‍රමණය පමණි",
          },
          {
            en: "Earth’s rotation",
            si: "පෘථිවියේ භ්‍රමණය",
          },
        ],
        correct: 2,
        explanation: {
          en: "Earth’s spin turns each place towards and away from the Sun.",
          si: "භ්‍රමණය නිසා තැනක් සූර්යයා දෙසටත් ඉන් ඉවතටත් හැරෙයි.",
        },
      },
      {
        question: {
          en: "Why do ordinary Moon phases occur?",
          si: "සාමාන්‍යයෙන් සඳේ කලා ඇති වන්නේ ඇයි?",
        },
        options: [
          {
            en: "Earth covers it every week",
            si: "සෑම සතියකම පෘථිවිය එය වසයි",
          },
          {
            en: "The Moon changes size",
            si: "සඳේ ප්‍රමාණය වෙනස් වේ",
          },
          {
            en: "We see different portions of its lit half",
            si: "ආලෝකවත් අර්ධයෙන් පෙනෙන කොටස වෙනස් වේ",
          },
        ],
        correct: 2,
        explanation: {
          en: "The viewing angle changes as the Moon travels around Earth.",
          si: "සඳ පෘථිවිය වටා යන විට අපට එය පෙනෙන කෝණය වෙනස් වේ.",
        },
      },
      {
        question: {
          en: "Which body is in the middle during a lunar eclipse?",
          si: "චන්ද්‍රග්‍රහණයකදී මැද පිහිටන්නේ කුමක් ද?",
        },
        options: [
          {
            en: "Sun",
            si: "සූර්යයා",
          },
          {
            en: "Moon",
            si: "චන්ද්‍රයා",
          },
          {
            en: "Earth",
            si: "පෘථිවිය",
          },
        ],
        correct: 2,
        explanation: {
          en: "Earth lies between the Sun and Moon and blocks the sunlight.",
          si: "සූර්යයා හා සඳ අතර පිහිටි පෘථිවිය හිරු එළිය අවහිර කරයි.",
        },
      },
    ],
  },
  {
    id: "weather-hazards",
    competency: "4.3",
    title: {
      en: "Natural disasters",
      si: "ස්වාභාවික ආපදා",
    },
    hook: {
      en: "How can the same rain cause both floods and landslides?",
      si: "එකම වැස්සකින් ගංවතුරත් නායයෑම්ත් ඇති විය හැක්කේ කොහොමද?",
    },
    summary: [
      {
        en: "A long shortage of rainfall can cause drought. Heavy rain can produce flooding when streams or drains cannot carry the water away.",
        si: "දිගු කලක් වැසි අඩු වීමෙන් නියඟ ඇති විය හැකියි. තද වැස්සක ජලය ගෙන යාමට ඇළ දොළ හා කාණු ප්‍රමාණවත් නොවූ විට ගංවතුර ඇති වේ.",
      },
      {
        en: "On steep slopes, water entering the soil can make it less stable. Soil and rock may then slide downhill under gravity.",
        si: "බෑවුමක පස තුළට ජලය ගිය විට එහි ස්ථාවර බව අඩු විය හැකියි. එවිට ගුරුත්වය නිසා පස් හා පාෂාණ පහළට ලිස්සා යා හැකියි.",
      },
      {
        en: "Lightning is an electrical discharge. Rapid heating and expansion of the air produces thunder. Light reaches us before sound.",
        si: "අකුණක් යනු විද්‍යුත් විසර්ජනයකි. වාතය වේගයෙන් රත් වී ප්‍රසාරණය වීමෙන් ගිගුරුම ඇති වේ. හඬට කලින් ආලෝකය අපට ලැබේ.",
      },
    ],
    quiz: [
      {
        question: {
          en: "Which pattern most directly leads to drought?",
          si: "නියඟයකට වඩාත් සෘජුව හේතු වන්නේ කුමක් ද?",
        },
        options: [
          {
            en: "A brief gust of wind",
            si: "කෙටි සුළං පහරක්",
          },
          {
            en: "One wet afternoon",
            si: "එක් සවසක තද වැසි",
          },
          {
            en: "Very little rain for months",
            si: "මාස ගණනක් ඉතා අඩු වැසි",
          },
        ],
        correct: 2,
        explanation: {
          en: "Prolonged low rainfall reduces water supplies.",
          si: "දිගු කලක් වැසි අඩු වීමෙන් ජල සංචිත අඩු වේ.",
        },
      },
      {
        question: {
          en: "Why can blocked drains worsen a flood?",
          si: "කාණු අවහිර වීමෙන් ගංවතුර වැඩි වන්නේ ඇයි?",
        },
        options: [
          {
            en: "Water cannot drain fast enough",
            si: "ජලය ඉක්මනින් බැස නොයන නිසා",
          },
          {
            en: "Gravity stops",
            si: "ගුරුත්වය නැති වන නිසා",
          },
          {
            en: "More rain is created",
            si: "වැඩිපුර වැසි ඇති වන නිසා",
          },
        ],
        correct: 0,
        explanation: {
          en: "Water collects when it arrives faster than it can flow away.",
          si: "ඉවතට ගලා යනවාට වඩා වේගයෙන් ජලය එන විට ජලය රැස් වේ.",
        },
      },
      {
        question: {
          en: "Why do we see lightning before hearing thunder?",
          si: "ගිගුරුම ඇසීමට පෙර අකුණ පෙනෙන්නේ ඇයි?",
        },
        options: [
          {
            en: "Light travels faster than sound",
            si: "ආලෝකය ශබ්දයට වඩා වේගවත්ය",
          },
          {
            en: "Clouds store the sound",
            si: "වලාකුළු හඬ ගබඩා කරයි",
          },
          {
            en: "Sound cannot travel in air",
            si: "වාතයේ ශබ්දය ගමන් නොකරයි",
          },
        ],
        correct: 0,
        explanation: {
          en: "Over the same distance, the light takes much less time.",
          si: "එකම දුර යාමට ආලෝකයට ගත වන්නේ ඉතා අඩු කාලයකි.",
        },
      },
    ],
  },
];
