import type { Grade, Text } from "./classes";

export type Question = {
  question: Text;
  options: Text[];
  /** Index of the correct option, counting from zero. */
  correct: number;
  explanation: Text;
};
export type Slider = {
  label: Text;
  min: number;
  max: number;
  step: number;
  initial: number;
  unit: string;
};
export type Lesson = {
  id: string;
  title: Text;
  heading: Text;
  intro: Text;
  prompt: Text;
  task: Text;
  quiz: Question[];
} & (
  | { choices: Text[]; notes: Text[]; sliders?: never }
  | { sliders: [Slider, Slider]; choices?: never; notes?: never }
);

export const lessons: Record<Grade, Lesson[]> = {
  "7": [
    {
      id: "leaf",
      title: {
        si: "ශාක විවිධත්වය",
        en: "Plant diversity",
      },
      heading: {
        si: "පත්‍රයක නාරටි රටාව හඳුනා ගනිමු",
        en: "Reading the veins of a leaf",
      },
      intro: {
        si: "කොළයක යටි පැත්ත බලන්න. පත්‍රය පුරා විහිදෙන සිහින් නාරටි දිගේ ජලය හා ආහාර ගමන් කරනවා. නාරටි පිහිටන රටාව ශිරා වින්‍යාසය ලෙස හඳුන්වනවා.",
        en: "Look at the underside of a leaf. The thin veins carry water and food through the leaf. The arrangement of the veins is called venation.",
      },
      prompt: {
        si: "අඹ පත්‍රය සහ වී පත්‍රය මාරුවෙන් මාරුවට තෝරා නාරටි සසඳන්න.",
        en: "Switch between the mango leaf and the rice leaf. Compare the veins.",
      },
      choices: [
        {
          si: "අඹ",
          en: "Mango",
        },
        {
          si: "වී",
          en: "Rice",
        },
      ],
      notes: [
        {
          si: "අඹ පත්‍රයේ මැද නාරටියෙන් කුඩා නාරටි බෙදී දැලක් වගේ රටාවක් සාදනවා. මෙය ජාලාභ ශිරා වින්‍යාසයයි.",
          en: "In a mango leaf, small veins branch off the midrib and form a network. This is called netted venation.",
        },
        {
          si: "වී පත්‍රයේ නාරටි පාදයේ සිට අග දක්වා එකිනෙකට සමාන්තරව දිවෙනවා. මෙය සමාන්තර ශිරා වින්‍යාසයයි.",
          en: "In a rice leaf, the veins run side by side from the base to the tip. This is parallel venation.",
        },
      ],
      task: {
        si: "වත්තේ ඇති ශාක දෙකක පත්‍ර කඩා නොගෙන බලන්න. නාරටි රටාව ඇඳ ඒවාට නම් දෙන්න.",
        en: "Look at leaves on two plants without picking them. Sketch and name each vein pattern.",
      },
      quiz: [
        {
          question: {
            si: "දැලක් වැනි නාරටි රටාවක් ඇත්තේ කුමන පත්‍රයේ ද?",
            en: "Which leaf has a network of veins?",
          },
          options: [
            {
              si: "වී",
              en: "Rice",
            },
            {
              si: "අඹ",
              en: "Mango",
            },
            {
              si: "තණකොළ",
              en: "Grass",
            },
          ],
          correct: 1,
          explanation: {
            si: "අඹ පත්‍රයේ කුඩා නාරටි එකිනෙක සම්බන්ධ වී දැලක් සාදනවා.",
            en: "The smaller veins of the mango leaf connect to form a network.",
          },
        },
        {
          question: {
            si: "වී පත්‍රයේ නාරටි පිහිටන්නේ කෙසේ ද?",
            en: "How are the main veins in a rice leaf arranged?",
          },
          options: [
            {
              si: "සමාන්තරව",
              en: "In parallel",
            },
            {
              si: "වළලු ලෙස",
              en: "In rings",
            },
            {
              si: "දැලක් ලෙස",
              en: "As a net",
            },
          ],
          correct: 0,
          explanation: {
            si: "වී පත්‍රයේ නාරටි දිග අතට එක ළඟින් දිවෙනවා.",
            en: "Rice veins run side by side along the leaf.",
          },
        },
        {
          question: {
            si: "පත්‍රයක නාරටි ඉටු කරන කාර්යයක් කුමක් ද?",
            en: "What is one function of leaf veins?",
          },
          options: [
            {
              si: "බීජ සෑදීම",
              en: "Making seeds",
            },
            {
              si: "පසින් ජලය උරා ගැනීම",
              en: "Taking water directly from soil",
            },
            {
              si: "ජලය හා ආහාර ගෙන යාම",
              en: "Transporting water and food",
            },
          ],
          correct: 2,
          explanation: {
            si: "මුල් පසින් ජලය උරා ගන්නවා. පත්‍රය තුළ ජලය ගෙන යාමට නාරටි උපකාරී වෙනවා.",
            en: "Roots absorb water from soil. Veins help carry water through the leaf.",
          },
        },
      ],
    },
    {
      id: "charge",
      title: {
        si: "ස්ථිති විද්‍යුතය",
        en: "Static electricity",
      },
      heading: {
        si: "ආරෝපණ දෙකක් ළං කළ විට",
        en: "Bringing two charges together",
      },
      intro: {
        si: "වියළි හිසකෙස් මත බැලූනයක් අතුල්ලන විට ඉලෙක්ට්‍රෝන එක් ද්‍රව්‍යයකින් අනෙක් ද්‍රව්‍යයට මාරු විය හැකියි. ඉලෙක්ට්‍රෝන වැඩිපුර ලැබුණු වස්තුව ඍණ ආරෝපිත වන අතර ඉලෙක්ට්‍රෝන අහිමි වූ වස්තුව ධන ආරෝපිත වෙනවා.",
        en: "Rubbing a balloon on dry hair can transfer electrons between the materials. The object that gains electrons becomes negatively charged. The one that loses electrons becomes positively charged.",
      },
      prompt: {
        si: "ආරෝපණ යුගලය තෝරන්න. ඒවා ළං වේ ද, ඈත් වේ ද?",
        en: "Pick a pair of charges. Will they move together or apart?",
      },
      choices: [
        {
          si: "+  සහ  +",
          en: "+  and  +",
        },
        {
          si: "+  සහ  −",
          en: "+  and  −",
        },
        {
          si: "−  සහ  −",
          en: "−  and  −",
        },
      ],
      notes: [
        {
          si: "ධන ආරෝපණ දෙකක් එකිනෙක විකර්ෂණය කරනවා.",
          en: "Two positive charges repel each other.",
        },
        {
          si: "විෂම ආරෝපණ එකිනෙක ආකර්ෂණය කරනවා.",
          en: "Opposite charges attract each other.",
        },
        {
          si: "ඍණ ආරෝපණ දෙකක් ද සමාන ආරෝපණ බැවින් එකිනෙක විකර්ෂණය කරනවා.",
          en: "Two negative charges also repel because their signs match.",
        },
      ],
      task: {
        si: "වියළි හිසකෙස් පීරා ප්ලාස්ටික් පනාව කුඩා කඩදාසි කැබලිවලට ළං කරන්න. සිදු වූ දේ ලියන්න.",
        en: "Comb dry hair with a plastic comb. Hold it near tiny scraps of paper and write down what happens.",
      },
      quiz: [
        {
          question: {
            si: "ඉලෙක්ට්‍රෝන ලැබූ උදාසීන වස්තුවකට ලැබෙන ආරෝපණය කුමක් ද?",
            en: "A neutral object gains electrons. What is its charge?",
          },
          options: [
            {
              si: "ධන",
              en: "Positive",
            },
            {
              si: "උදාසීන",
              en: "Neutral",
            },
            {
              si: "ඍණ",
              en: "Negative",
            },
          ],
          correct: 2,
          explanation: {
            si: "ඉලෙක්ට්‍රෝන ඍණ ආරෝපණ දරනවා.",
            en: "Electrons carry negative charge.",
          },
        },
        {
          question: {
            si: "එකිනෙක ආකර්ෂණය කරන යුගලය කුමක් ද?",
            en: "Which pair attracts?",
          },
          options: [
            {
              si: "+ සහ −",
              en: "+ and −",
            },
            {
              si: "− සහ −",
              en: "− and −",
            },
            {
              si: "+ සහ +",
              en: "+ and +",
            },
          ],
          correct: 0,
          explanation: {
            si: "ධන හා ඍණ ආරෝපණ විෂම ආරෝපණයි.",
            en: "Positive and negative charges have opposite signs.",
          },
        },
        {
          question: {
            si: "ඍණ ආරෝපණ දෙකක් ළං කළ විට කුමක් සිදු වේ ද?",
            en: "What happens when two negative charges are brought close?",
          },
          options: [
            {
              si: "ආකර්ෂණය වේ",
              en: "They attract",
            },
            {
              si: "විකර්ෂණය වේ",
              en: "They repel",
            },
            {
              si: "ආරෝපණ නැති වේ",
              en: "Both lose their charge",
            },
          ],
          correct: 1,
          explanation: {
            si: "සමාන ආරෝපණ එකිනෙක විකර්ෂණය කරනවා.",
            en: "Like charges repel.",
          },
        },
      ],
    },
    {
      id: "lens",
      title: {
        si: "අන්වීක්ෂය",
        en: "The microscope",
      },
      heading: {
        si: "කී ගුණයක් විශාල වී පෙනේ ද?",
        en: "How much bigger does it look?",
      },
      intro: {
        si: "සංයුක්ත ආලෝක අන්වීක්ෂයක ඇසට ළඟින් ඇත්තේ උපනෙතයි. නිදර්ශකයට ළඟින් ඇත්තේ අවනෙතයි. කාච දෙකේ විශාලන බල ගුණ කළ විට මුළු විශාලනය ලැබෙනවා.",
        en: "On a compound light microscope, the eyepiece is near your eye and the objective lens is near the specimen. Multiply their magnifications to find the total magnification.",
      },
      prompt: {
        si: "උපනෙත 10× ලෙස තබා අවනෙත මාරු කරන්න. පෙනෙන සෛල ගණන වෙනස් වන්නේ කෙසේ ද?",
        en: "Keep the eyepiece at 10× and switch objectives. How does the number of visible cells change?",
      },
      choices: [
        {
          si: "4×",
          en: "4×",
        },
        {
          si: "10×",
          en: "10×",
        },
        {
          si: "40×",
          en: "40×",
        },
      ],
      notes: [
        {
          si: "10 × 4 = 40×. අඩු විශාලනයෙන් නිදර්ශකයේ වැඩි කොටසක් බලාගන්න පුළුවන්.",
          en: "10 × 4 = 40×. A low magnification shows a wider area of the specimen.",
        },
        {
          si: "10 × 10 = 100×. සෛල විශාල වී පෙනෙන නමුත් පෙනෙන ප්‍රදේශය කුඩා වෙනවා.",
          en: "10 × 10 = 100×. Cells appear larger and the field of view gets smaller.",
        },
        {
          si: "10 × 40 = 400×. දැන් එක් සෛලයක කුඩා කොටස් වඩා පැහැදිලිව පෙනෙනවා.",
          en: "10 × 40 = 400×. Now you can examine smaller details in a single cell.",
        },
      ],
      task: {
        si: "උපනෙත 5× නම් මේ අවනෙත් තුන සඳහා ලැබෙන මුළු විශාලන ගණනය කරන්න.",
        en: "If the eyepiece were 5×, calculate the total magnification for each of the three objectives.",
      },
      quiz: [
        {
          question: {
            si: "නිදර්ශකයට ආසන්න කාචය කුමක් ද?",
            en: "Which lens is close to the specimen?",
          },
          options: [
            {
              si: "උපනෙත",
              en: "Eyepiece",
            },
            {
              si: "අවනෙත",
              en: "Objective",
            },
            {
              si: "කණ්ණාඩිය",
              en: "Mirror",
            },
          ],
          correct: 1,
          explanation: {
            si: "නිදර්ශකයට ඉහළින් අවනෙත පිහිටනවා.",
            en: "The objective sits just above the specimen.",
          },
        },
        {
          question: {
            si: "10× උපනෙතක් හා 40× අවනෙතක් දෙන මුළු විශාලනය කීය ද?",
            en: "What is the total with a 10× eyepiece and 40× objective?",
          },
          options: [
            {
              si: "50×",
              en: "50×",
            },
            {
              si: "40×",
              en: "40×",
            },
            {
              si: "400×",
              en: "400×",
            },
          ],
          correct: 2,
          explanation: {
            si: "විශාලන දෙක ගුණ කරන්න. 10 × 40 = 400.",
            en: "Multiply the two powers. 10 × 40 = 400.",
          },
        },
        {
          question: {
            si: "නිදර්ශකය මුලින්ම සොයා ගැනීමට සුදුසු අවනෙත කුමක් ද?",
            en: "Which objective helps you locate the specimen first?",
          },
          options: [
            {
              si: "4×",
              en: "4×",
            },
            {
              si: "40×",
              en: "40×",
            },
            {
              si: "100×",
              en: "100×",
            },
          ],
          correct: 0,
          explanation: {
            si: "අඩුම බලය ඇති අවනෙත විශාලතම ප්‍රදේශය පෙන්වනවා.",
            en: "The lowest power shows the widest area.",
          },
        },
      ],
    },
  ],
  "8": [
    {
      id: "animal",
      title: {
        si: "සත්ත්ව වර්ගීකරණය",
        en: "Animal classification",
      },
      heading: {
        si: "කොඳු ඇට පෙළක් තිබේ ද?",
        en: "Does it have a backbone?",
      },
      intro: {
        si: "කොඳු ඇට පෙළක් ඇති සතුන් පෘෂ්ඨවංශීන් ලෙසත් එවැන්නක් නැති සතුන් අපෘෂ්ඨවංශීන් ලෙසත් වෙන් කරනවා. සත්ත්වයෙක් ජීවත් වන තැන පමණක් දැනගෙන මේ කාණ්ඩය තීරණය කළ නොහැකියි.",
        en: "Vertebrates have a backbone. Invertebrates do not. Knowing where an animal lives is not enough to decide which group it belongs to.",
      },
      prompt: {
        si: "සත්ත්වයා තෝරා එහි ලක්ෂණ බලන්න. ජලයේ ජීවත් වන සතුන් දෙදෙනා සසඳන්න.",
        en: "Choose an animal to uncover its features. Compare the two animals that live in water.",
      },
      choices: [
        {
          si: "මාළුවා",
          en: "Fish",
        },
        {
          si: "කකුළුවා",
          en: "Crab",
        },
        {
          si: "ගෙම්බා",
          en: "Frog",
        },
      ],
      notes: [
        {
          si: "මාළුවාට කොඳු ඇට පෙළක් තිබෙනවා. ජලයේ ජීවත් වන මේ පෘෂ්ඨවංශියා කරමල් මඟින් හුස්ම ගන්නවා.",
          en: "A fish has a backbone. This aquatic vertebrate breathes using gills.",
        },
        {
          si: "කකුළුවාට පිටතින් දැඩි සැකිල්ලක් තිබුණත් කොඳු ඇට පෙළක් නැහැ. එය අපෘෂ්ඨවංශියෙක්.",
          en: "A crab has a hard outer skeleton but no backbone. It is an invertebrate.",
        },
        {
          si: "ගෙම්බාට කොඳු ඇට පෙළක් තිබෙනවා. ගෙම්බා උභයජීවී කාණ්ඩයට අයත් පෘෂ්ඨවංශියෙක්.",
          en: "A frog has a backbone. It belongs to the amphibians, a group of vertebrates.",
        },
      ],
      task: {
        si: "ඔබේ නිවස අවට දකින සතුන් හතර දෙනෙක් නම් කරන්න. කොඳු ඇට පෙළක් තිබේ ද යන්න අනුව කාණ්ඩ දෙකකට වෙන් කරන්න.",
        en: "Name four animals you see near home. Sort them by whether they have a backbone.",
      },
      quiz: [
        {
          question: {
            si: "පෘෂ්ඨවංශියෙක් හඳුනා ගන්නා ප්‍රධාන ලක්ෂණය කුමක් ද?",
            en: "Which feature identifies a vertebrate?",
          },
          options: [
            {
              si: "පාද තිබීම",
              en: "Having legs",
            },
            {
              si: "කොඳු ඇට පෙළක් තිබීම",
              en: "Having a backbone",
            },
            {
              si: "පියාපත් තිබීම",
              en: "Having wings",
            },
          ],
          correct: 1,
          explanation: {
            si: "කොඳු ඇට පෙළක් තිබීම සියලු පෘෂ්ඨවංශීන්ට පොදුයි.",
            en: "All vertebrates have a backbone.",
          },
        },
        {
          question: {
            si: "මේ අතරින් අපෘෂ්ඨවංශියා කවුද?",
            en: "Which one is an invertebrate?",
          },
          options: [
            {
              si: "කකුළුවා",
              en: "Crab",
            },
            {
              si: "ගෙම්බා",
              en: "Frog",
            },
            {
              si: "මාළුවා",
              en: "Fish",
            },
          ],
          correct: 0,
          explanation: {
            si: "කකුළුවාගේ බාහිර සැකිල්ල කොඳු ඇට පෙළක් නොවේ.",
            en: "A crab’s outer shell is not a backbone.",
          },
        },
        {
          question: {
            si: "ගෙම්බා අයත් වන්නේ කුමන කාණ්ඩයට ද?",
            en: "Which group includes frogs?",
          },
          options: [
            {
              si: "ක්ෂීරපායීන්",
              en: "Mammals",
            },
            {
              si: "උරගයන්",
              en: "Reptiles",
            },
            {
              si: "උභයජීවීන්",
              en: "Amphibians",
            },
          ],
          correct: 2,
          explanation: {
            si: "ගෙම්බා උභයජීවියෙක්. ඉස්ගෙඩියා එහි ජලජ කීට අවස්ථාවයි.",
            en: "Frogs are amphibians. A tadpole is their aquatic larval stage.",
          },
        },
      ],
    },
    {
      id: "matter",
      title: {
        si: "පදාර්ථයේ ගුණ",
        en: "Properties of matter",
      },
      heading: {
        si: "ඝන, ද්‍රව හා වායු",
        en: "Solids, liquids and gases",
      },
      intro: {
        si: "ස්කන්ධයක් ඇති, අවකාශයේ ඉඩක් ගන්නා දේ පදාර්ථ ලෙස හඳුන්වනවා. එකම ද්‍රව්‍යයක් විවිධ අවස්ථාවල පැවතිය හැකියි. ජලය අයිස්, ද්‍රව ජලය හා ජල වාෂ්ප ලෙස අපට හමු වෙනවා.",
        en: "Matter has mass and occupies space. The same substance can exist in different states. For example, water can exist as ice, liquid water or water vapour.",
      },
      prompt: {
        si: "එක් එක් අවස්ථාව තෝරා මේ සරල ආකෘතියේ අංශු අතර පරතරය සසඳන්න.",
        en: "Select each state and compare the spacing of particles in this simplified model.",
      },
      choices: [
        {
          si: "ඝන",
          en: "Solid",
        },
        {
          si: "ද්‍රව",
          en: "Liquid",
        },
        {
          si: "වායු",
          en: "Gas",
        },
      ],
      notes: [
        {
          si: "ඝනයක අංශු එකිනෙකට ළඟින් පිහිටා තම ස්ථාන වටා කම්පනය වෙනවා. නිශ්චිත හැඩයක් හා පරිමාවක් තිබෙනවා.",
          en: "In a solid, particles vibrate around fixed positions close together. A solid has a definite shape and volume.",
        },
        {
          si: "ද්‍රවයක අංශු ළඟින් පැවතුණත් එකිනෙක පසු කර යා හැකියි. ද්‍රවය පරිමාව රඳවාගෙන භාජනයේ හැඩය ගන්නවා.",
          en: "Liquid particles stay close but can slide past each other. A liquid keeps its volume and takes the shape of its container.",
        },
        {
          si: "වායුවක අංශු අතර වැඩි ඉඩක් තිබෙනවා. අංශු සෑම දිශාවකටම ගමන් කර භාජනය පුරා පැතිරෙනවා.",
          en: "Gas particles are far apart. They move in every direction and spread throughout their container.",
        },
      ],
      task: {
        si: "වීදුරුවක ඇති වතුර පුළුල් බඳුනකට වත් කරන්න. වෙනස් වූයේ ජලයේ හැඩය ද, පරිමාව ද?",
        en: "Pour water from a glass into a wide bowl. Did its shape or volume change?",
      },
      quiz: [
        {
          question: {
            si: "නිශ්චිත හැඩයක් හා පරිමාවක් ඇති අවස්ථාව කුමක් ද?",
            en: "Which state has a definite shape and volume?",
          },
          options: [
            {
              si: "ඝන",
              en: "Solid",
            },
            {
              si: "ද්‍රව",
              en: "Liquid",
            },
            {
              si: "වායු",
              en: "Gas",
            },
          ],
          correct: 0,
          explanation: {
            si: "ඝනයක අංශු තම ස්ථාන වටා කම්පනය වෙනවා.",
            en: "Particles in a solid vibrate around fixed positions.",
          },
        },
        {
          question: {
            si: "භාජනය පුරාම පැතිරෙන්නේ කුමක් ද?",
            en: "What spreads to fill its whole container?",
          },
          options: [
            {
              si: "අයිස් කැටයක්",
              en: "An ice cube",
            },
            {
              si: "ජල වාෂ්ප",
              en: "Water vapour",
            },
            {
              si: "වතුර බිඳක්",
              en: "A drop of water",
            },
          ],
          correct: 1,
          explanation: {
            si: "ජල වාෂ්ප වායු අවස්ථාවේ පවතින නිසා පවතින ඉඩ පුරා පැතිරෙනවා.",
            en: "Water vapour is a gas and expands to fill the available space.",
          },
        },
        {
          question: {
            si: "අයිස් දිය වූ විට ලැබෙන්නේ කුමක් ද?",
            en: "What forms when ice melts?",
          },
          options: [
            {
              si: "අලුත් මූලද්‍රව්‍යයක්",
              en: "A new element",
            },
            {
              si: "වාතය",
              en: "Air",
            },
            {
              si: "ද්‍රව ජලය",
              en: "Liquid water",
            },
          ],
          correct: 2,
          explanation: {
            si: "දිය වීමේදී ජලයේ භෞතික අවස්ථාව පමණක් වෙනස් වෙනවා.",
            en: "Melting changes the physical state of water.",
          },
        },
      ],
    },
    {
      id: "label",
      title: {
        si: "ආහාර ලේබල",
        en: "Food labels",
      },
      heading: {
        si: "ආහාර ඇසුරුමක් කියවමු",
        en: "Reading a food label",
      },
      intro: {
        si: "නිෂ්පාදිත දිනය, කල් ඉකුත් වන දිනය, අඩංගු ද්‍රව්‍ය හා ශුද්ධ බර ආහාර ඇසුරුමකින් දැනගත හැකියි. ඇසුරුමේ බර ශුද්ධ බරට ඇතුළත් වන්නේ නැහැ.",
        en: "A food label can tell us when a product was made, its expiry date, its ingredients and its net weight. Net weight excludes the packaging.",
      },
      prompt: {
        si: "මේ ආදර්ශ අඹ ජෑම් ලේබලයේ තොරතුරු තෝරා ඒවායේ අර්ථ සොයන්න.",
        en: "Explore each part of this sample mango jam label.",
      },
      choices: [
        {
          si: "දින",
          en: "Dates",
        },
        {
          si: "අඩංගු ද්‍රව්‍ය",
          en: "Ingredients",
        },
        {
          si: "ශුද්ධ බර",
          en: "Net weight",
        },
      ],
      notes: [
        {
          si: "MFD යනු නිෂ්පාදිත දිනයයි. EXP යනු කල් ඉකුත් වන දිනයයි. මෙහි දිනය දක්වා ඇත්තේ වසර, මාසය හා දිනය ලෙසයි.",
          en: "MFD is the manufacturing date. EXP is the expiry date. Here the date order is year, month, then day.",
        },
        {
          si: "මේ ජෑම් සෑදීමට අඹ, සීනි හා දෙහි යුෂ යොදාගෙන තිබෙනවා. මේවා අඩංගු ද්‍රව්‍ය ලැයිස්තුවේ දකින්න පුළුවන්.",
          en: "This jam is made from mango, sugar and lime juice. You can find these in its ingredient list.",
        },
        {
          si: "ජෑම්වල බර ග්‍රෑම් 250 යි. වීදුරු බෝතලයේ සහ පියනේ බර මෙයට අයත් නැහැ.",
          en: "The jam alone weighs 250 g. The weight of the glass jar and lid is excluded.",
        },
      ],
      task: {
        si: "නිවසේ හිස් ආහාර ඇසුරුමක් තෝරා එහි නිෂ්පාදිත දිනය, කල් ඉකුත් වන දිනය සහ ශුද්ධ බර සටහන් කරන්න.",
        en: "Choose an empty food package at home. Record the manufacturing date, expiry date and net weight.",
      },
      quiz: [
        {
          question: {
            si: "EXP යනුවෙන් දක්වන්නේ කුමක් ද?",
            en: "What does EXP identify?",
          },
          options: [
            {
              si: "මිල",
              en: "Price",
            },
            {
              si: "නිෂ්පාදිත දිනය",
              en: "Date of manufacture",
            },
            {
              si: "කල් ඉකුත් වන දිනය",
              en: "Expiry date",
            },
          ],
          correct: 2,
          explanation: {
            si: "කල් ඉකුත් වන දිනය සඳහා EXP යොදනවා.",
            en: "EXP is short for expiry.",
          },
        },
        {
          question: {
            si: "ජෑම් බෝතලය පියන සමඟ හිස්ව තිබියදී 100 g යි. ජෑම් සමඟ බර 350 g නම් ශුද්ධ බර කීය ද?",
            en: "An empty jar with its lid weighs 100 g. Full, it weighs 350 g. What is the net weight?",
          },
          options: [
            {
              si: "350 g",
              en: "350 g",
            },
            {
              si: "250 g",
              en: "250 g",
            },
            {
              si: "450 g",
              en: "450 g",
            },
          ],
          correct: 1,
          explanation: {
            si: "ඇසුරුමේ බර අඩු කරන්න. 350 g − 100 g = 250 g.",
            en: "Subtract the packaging. 350 g − 100 g = 250 g.",
          },
        },
        {
          question: {
            si: "සීනි යොදා ඇත්දැයි සොයාගැනීමට කියවිය යුත්තේ කුමක් ද?",
            en: "Where can you check if sugar is an ingredient?",
          },
          options: [
            {
              si: "අඩංගු ද්‍රව්‍ය ලැයිස්තුව",
              en: "Ingredient list",
            },
            {
              si: "ශුද්ධ බර",
              en: "Net weight",
            },
            {
              si: "නිෂ්පාදිත දිනය",
              en: "Manufacturing date",
            },
          ],
          correct: 0,
          explanation: {
            si: "යොදාගත් ද්‍රව්‍ය ලැයිස්තුවේ සීනි සඳහන් වෙනවා.",
            en: "The sample lists sugar among the ingredients.",
          },
        },
      ],
    },
  ],
  "9": [
    {
      id: "force",
      title: {
        si: "බලය හා සම්ප්‍රයුක්තය",
        en: "Resultant force",
      },
      heading: {
        si: "කඹ ඇදීමේ තරගයක්",
        en: "A tug of war",
      },
      intro: {
        si: "බලයක් යනු ඇදීමක් හෝ තල්ලු කිරීමක්. බලය මනින්නේ නිව්ටන් (N) වලින්. එකම සරල රේඛාවක ප්‍රතිවිරුද්ධ දිශාවලට ක්‍රියා කරන බල දෙකේ වෙනස ගත් විට සම්ප්‍රයුක්ත බලයේ විශාලත්වය ලැබෙනවා.",
        en: "A force is a push or a pull, measured in newtons (N). When two forces act along a straight line in opposite directions, the magnitude of the resultant is the difference between them.",
      },
      prompt: {
        si: "දෙපසින් අදින බල වෙනස් කරන්න. සම්ප්‍රයුක්තය ශුන්‍ය කිරීමට ඔබ කළ යුත්තේ කුමක් ද?",
        en: "Change the two pulls. Can you make the resultant zero?",
      },
      sliders: [
        {
          label: {
            si: "වමට බලය",
            en: "Left pull",
          },
          min: 0,
          max: 100,
          step: 5,
          initial: 30,
          unit: "N",
        },
        {
          label: {
            si: "දකුණට බලය",
            en: "Right pull",
          },
          min: 0,
          max: 100,
          step: 5,
          initial: 60,
          unit: "N",
        },
      ],
      task: {
        si: "සම්ප්‍රයුක්තය දකුණට 20 N වන ලෙස වෙනස් බල යුගල දෙකක් සොයන්න.",
        en: "Find two different pairs of pulls that produce a resultant of 20 N to the right.",
      },
      quiz: [
        {
          question: {
            si: "වමට 15 N හා දකුණට 40 N යෙදූ විට සම්ප්‍රයුක්තය කුමක් ද?",
            en: "What is the resultant of 15 N left and 40 N right?",
          },
          options: [
            {
              si: "දකුණට 25 N",
              en: "25 N right",
            },
            {
              si: "වමට 25 N",
              en: "25 N left",
            },
            {
              si: "දකුණට 55 N",
              en: "55 N right",
            },
          ],
          correct: 0,
          explanation: {
            si: "40 − 15 = 25. වැඩි බලය දකුණට බැවින් සම්ප්‍රයුක්තය දකුණටයි.",
            en: "40 − 15 = 25. The larger force acts to the right.",
          },
        },
        {
          question: {
            si: "සමාන බල දෙකක් එකම රේඛාවක ප්‍රතිවිරුද්ධ දිශාවලට යෙදුවොත් සම්ප්‍රයුක්තය කීය ද?",
            en: "Two equal forces act in opposite directions on the same line. What is the resultant?",
          },
          options: [
            {
              si: "1 N",
              en: "1 N",
            },
            {
              si: "2 N",
              en: "2 N",
            },
            {
              si: "0 N",
              en: "0 N",
            },
          ],
          correct: 2,
          explanation: {
            si: "එක් බලයක බලපෑම අනෙක් බලයෙන් තුලනය වෙනවා.",
            en: "The two forces balance each other.",
          },
        },
        {
          question: {
            si: "බලය මනින ජාත්‍යන්තර ඒකකය කුමක් ද?",
            en: "What is the SI unit of force?",
          },
          options: [
            {
              si: "පැස්කල්",
              en: "Pascal",
            },
            {
              si: "නිව්ටන්",
              en: "Newton",
            },
            {
              si: "ජූල්",
              en: "Joule",
            },
          ],
          correct: 1,
          explanation: {
            si: "බලය මනින නිව්ටන් ඒකකයේ සංකේතය N යි.",
            en: "The unit of force is the newton, symbol N.",
          },
        },
      ],
    },
    {
      id: "pressure",
      title: {
        si: "ඝන ද්‍රව්‍යවල පීඩනය",
        en: "Pressure from solids",
      },
      heading: {
        si: "පළල් පටි සහිත බෑගයක් පහසු ඇයි?",
        en: "Why are wide bag straps comfortable?",
      },
      intro: {
        si: "පීඩනය යනු ඒකක වර්ගඵලයක් මත ලම්බව ක්‍රියා කරන බලයයි. එකම බර පළල් පටියක් මත බෙදී ගිය විට උරහිස මත පීඩනය අඩු වෙනවා. 1 N/m² යනු පැස්කල් 1 ක් (Pa).",
        en: "Pressure is the perpendicular force per unit area. A wider strap spreads the same load over a larger area, reducing pressure on the shoulder. One newton per square metre is one pascal (Pa).",
      },
      prompt: {
        si: "බලය ස්ථිරව තබා වර්ගඵලය දෙගුණ කරන්න. පීඩනයට සිදු වන දේ බලන්න.",
        en: "Keep the force fixed and double the contact area. What happens to the pressure?",
      },
      sliders: [
        {
          label: {
            si: "ලම්බ බලය",
            en: "Perpendicular force",
          },
          min: 10,
          max: 100,
          step: 10,
          initial: 60,
          unit: "N",
        },
        {
          label: {
            si: "ස්පර්ශ වර්ගඵලය",
            en: "Contact area",
          },
          min: 1,
          max: 10,
          step: 1,
          initial: 3,
          unit: "m²",
        },
      ],
      task: {
        si: "එකම ගඩොලක් මුහුණත් දෙකක් මත වෙන් වෙන්ව තැබුවොත් වැඩිම පීඩනය ලැබෙන මුහුණත තෝරන්න. හේතුව පැහැදිලි කරන්න.",
        en: "Imagine resting the same brick on two different faces. Which face gives the greater pressure? Explain why.",
      },
      quiz: [
        {
          question: {
            si: "80 N ලම්බ බලයක් 4 m² මත යෙදූ විට පීඩනය කීය ද?",
            en: "What pressure does 80 N exert perpendicularly over 4 m²?",
          },
          options: [
            {
              si: "320 Pa",
              en: "320 Pa",
            },
            {
              si: "20 Pa",
              en: "20 Pa",
            },
            {
              si: "84 Pa",
              en: "84 Pa",
            },
          ],
          correct: 1,
          explanation: {
            si: "පීඩනය = බලය ÷ වර්ගඵලය. 80 ÷ 4 = 20 Pa.",
            en: "Pressure = force ÷ area. 80 ÷ 4 = 20 Pa.",
          },
        },
        {
          question: {
            si: "බලය වෙනස් නොකර වර්ගඵලය දෙගුණ කළ විට පීඩනය කෙසේ වෙනස් වේ ද?",
            en: "At constant force, what happens to pressure if area doubles?",
          },
          options: [
            {
              si: "අඩක් වේ",
              en: "It halves",
            },
            {
              si: "දෙගුණ වේ",
              en: "It doubles",
            },
            {
              si: "වෙනස් නොවේ",
              en: "It stays the same",
            },
          ],
          correct: 0,
          explanation: {
            si: "එකම බලය දෙගුණයක් විශාල වර්ගඵලයක බෙදී යනවා.",
            en: "The same force is spread over twice the area.",
          },
        },
        {
          question: {
            si: "පීඩනය මනින ජාත්‍යන්තර ඒකකය කුමක් ද?",
            en: "What is the SI unit of pressure?",
          },
          options: [
            {
              si: "නිව්ටන්",
              en: "Newton",
            },
            {
              si: "වොට්",
              en: "Watt",
            },
            {
              si: "පැස්කල්",
              en: "Pascal",
            },
          ],
          correct: 2,
          explanation: {
            si: "වර්ග මීටරයකට නිව්ටන් එකක් පැස්කල් එකකට සමානයි.",
            en: "One newton per square metre equals one pascal.",
          },
        },
      ],
    },
    {
      id: "density",
      title: {
        si: "ඝනත්වය",
        en: "Density",
      },
      heading: {
        si: "ජලයේ පාවේ ද, ගිලේ ද?",
        en: "Will it float or sink?",
      },
      intro: {
        si: "ද්‍රව්‍යයක ඒකක පරිමාවක ස්කන්ධය එහි ඝනත්වයයි. වස්තුවක සාමාන්‍ය ඝනත්වය ජලයේ ඝනත්වයට වඩා අඩු නම් එය පාවෙනවා. මේ ආකෘතියේ ජලයේ ඝනත්වය 1 g/cm³ ලෙස ගනිමු.",
        en: "Density is mass per unit volume. If the average density of an object is lower than that of water, the object floats. In this model, water has a density of 1 g/cm³.",
      },
      prompt: {
        si: "වස්තුවේ ස්කන්ධය සහ පරිමාව වෙනස් කර ජලයේ එය රැඳෙන තැන බලන්න.",
        en: "Change the mass and volume of the block and see where it settles in water.",
      },
      sliders: [
        {
          label: {
            si: "ස්කන්ධය",
            en: "Mass",
          },
          min: 10,
          max: 200,
          step: 10,
          initial: 60,
          unit: "g",
        },
        {
          label: {
            si: "පරිමාව",
            en: "Volume",
          },
          min: 20,
          max: 200,
          step: 10,
          initial: 100,
          unit: "cm³",
        },
      ],
      task: {
        si: "වස්තුව පාවෙන විට ස්කන්ධයත් පරිමාවත් එකවර දෙගුණ කළොත් සිදුවන දේ පුරෝකථනය කර ආකෘතියෙන් පරීක්ෂා කරන්න.",
        en: "Start with a floating block. Predict what will happen if you double both its mass and volume, then test your idea.",
      },
      quiz: [
        {
          question: {
            si: "ස්කන්ධය 60 g සහ පරිමාව 20 cm³ නම් ඝනත්වය කීය ද?",
            en: "What is the density of a 60 g object with volume 20 cm³?",
          },
          options: [
            {
              si: "0.33 g/cm³",
              en: "0.33 g/cm³",
            },
            {
              si: "40 g/cm³",
              en: "40 g/cm³",
            },
            {
              si: "3 g/cm³",
              en: "3 g/cm³",
            },
          ],
          correct: 2,
          explanation: {
            si: "ඝනත්වය = ස්කන්ධය ÷ පරිමාව. 60 ÷ 20 = 3 g/cm³.",
            en: "Density = mass ÷ volume. 60 ÷ 20 = 3 g/cm³.",
          },
        },
        {
          question: {
            si: "මෙම ආකෘතියේ ජලය මත පාවෙන වස්තුවේ ඝනත්වය කුමක් විය හැකි ද?",
            en: "Which density would let the object float at the surface?",
          },
          options: [
            {
              si: "0.8 g/cm³",
              en: "0.8 g/cm³",
            },
            {
              si: "1.5 g/cm³",
              en: "1.5 g/cm³",
            },
            {
              si: "2 g/cm³",
              en: "2 g/cm³",
            },
          ],
          correct: 0,
          explanation: {
            si: "0.8 g/cm³ ජලයේ ඝනත්වයට වඩා අඩුයි.",
            en: "0.8 g/cm³ is less than the density of water.",
          },
        },
        {
          question: {
            si: "පරිමාව ස්ථිරව තිබියදී ස්කන්ධය වැඩි කළොත් ඝනත්වය කෙසේ වෙනස් වේ ද?",
            en: "If mass increases at fixed volume, what happens to density?",
          },
          options: [
            {
              si: "අඩු වේ",
              en: "It decreases",
            },
            {
              si: "වැඩි වේ",
              en: "It increases",
            },
            {
              si: "වෙනස් නොවේ",
              en: "It stays the same",
            },
          ],
          correct: 1,
          explanation: {
            si: "එකම පරිමාව තුළ වැඩි ස්කන්ධයක් ඇති විට ඝනත්වය වැඩියි.",
            en: "More mass in the same volume means greater density.",
          },
        },
      ],
    },
  ],
};
