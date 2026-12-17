// All personal copy on the site.
export const name = 'Frederik Křížek';
export const email = 'frederikkrizek@gmail.com';
export const phone = '+420 777 543 266';
export const links = [
  { label: 'GitHub', href: 'https://github.com/A2kio' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/frederik-k%C5%99%C3%AD%C5%BEek-9b0382356/' },
];
export const instagram = { label: 'Instagram', handle: '@iblamefrederik', href: 'https://www.instagram.com/iblamefrederik/' };
const school = { label: 'ssps.cz', href: 'https://ssps.cz/' };
const coordinates = '50.0755°\u00a0N,\u00a014.4378°\u00a0E'; // never split over two lines

interface Project {
  title: string;
  year?: string;
  stack: string;
  text: string;
  href?: string;
  /** A link shown after the stack. */
  site?: { label: string; href: string };
}

const en = {
  lang: 'en',
  role: 'I study cybersecurity and build things people can really use. Right now, that is my own local AI assistant.',
  facts: [
    { label: 'Prague\u00a05, Smíchov, 150\u00a000', value: coordinates },
    { label: 'Focus', value: 'AI and Python' },
    { label: 'Open to', value: 'Real-world development' },
  ],
  bio: [
    'I study cybersecurity at Smíchovská SPŠ, a technical secondary school in Prague, and often compete in CTFs. I enjoy technology most when it turns into something real, and I want to know how it works under the hood, not just how to use it.',
    'I also pass on what I know. I teach Python at Gymnázium Oty Pavla and Blender at camps and summer schools, more than 100 students so far. At my own school I lead the AI lab community, where students build projects with AI.',
    'I learn fast and dive straight in. I am looking for opportunities to bring that to real-world development.',
  ],
  crux: 'Křížek is Czech for “little cross”, which is why the home page opens under Crux, the Southern Cross, the smallest constellation in the sky.',
  skills: [
    'Python, C#, C++, JavaScript, Bash, SQL, HTML and CSS',
    'PyTorch, TensorFlow, NumPy and Pandas',
    'Speech recognition with faster-whisper, voice output with Piper',
    'Cybersecurity and CTF competitions',
    'Git, .NET, Blender, Unity and Roblox Studio',
    'Teaching and leading a team',
  ],
  projects: [
    {
      title: 'Voice assistant',
      year: 'In progress',
      stack: 'Speech recognition, language models, voice output',
      text: 'My own assistant that runs locally, built from the ground up. It understands speech, answers out loud, looks things up on the internet and can write code.',
    },
    {
      title: 'AI lab',
      year: 'Ongoing',
      stack: 'Community lead, Smíchovská střední',
      site: school,
      text: 'I lead the AI lab at my school, Smíchovská střední in Prague. It is a community of students who build projects with AI. The lab was developing its own AI and machine learning even before the GPT-3 boom.',
    },
    {
      title: 'AI from scratch',
      stack: 'Python, NumPy',
      text: 'An AI model written in plain Python and NumPy, without any frameworks. Building it taught me the math that AI stands on.',
    },
    {
      title: 'Mini games',
      stack: 'C#, Unity, Roblox',
      text: 'Terminal games in C#, games on Roblox and one in Unity.',
    },
    {
      title: 'UŠI FEST',
      year: '2026',
      stack: 'Main organizer and program director',
      text: 'A student festival held under the auspices of the Czech President. I led the team from the first idea to the event itself and put together a program for 2,000 visitors, with dozens of student projects, talks, workshops and 11 bands.',
    },
  ] as Project[],
  // Drawn in the pixel font of the menus: see the test.
  menu: { home: 'Home', work: 'Work', about: 'About', contact: 'Contact', intro: 'Intro', who: 'Who I am', tools: 'Tools' },
  workBy: `Projects by ${name}.`,
  aboutMe: `About ${name}.`,
  contactMe: `Get in touch with ${name}.`,
  explore: 'Explore my work',
  latest: 'Latest',
  allWork: 'See all work',
  moreAbout: 'More about me',
  whoIAm: 'Who I am',
  workWith: 'What I work with',
  getInTouch: 'Get in touch',
  pages: 'Pages',
  elsewhere: 'Elsewhere',
  language: 'Language',
  skip: 'Skip to content',
  onThisPage: 'On this page',
  previous: 'Previous section',
  next: 'Next section',
  backToTop: 'back to the top',
  clickMe: 'click me',
};

const cs: typeof en = {
  lang: 'cs',
  role: 'Studuji kybernetickou bezpečnost a stavím věci, které lidé opravdu využijí. Právě teď je to vlastní lokální AI asistent.',
  facts: [
    { label: '150\u00a000 Praha\u00a05 – Smíchov', value: coordinates },
    { label: 'Zaměření', value: 'AI a Python' },
    { label: 'Hledám', value: 'Příležitost v reálném vývoji' },
  ],
  bio: [
    'Studuji kybernetickou bezpečnost na Smíchovské SPŠ v Praze a často se účastním CTF soutěží. Technologie mě baví ve chvíli, kdy z nich vznikne něco reálného, a zajímá mě, jak fungují pod kapotou, ne jen jak je používat.',
    'Znalosti předávám dál. Učím Python na Gymnáziu Oty Pavla a Blender na kempech a letních školách, celkem už přes 100 studentů. Na své škole vedu komunitu AI labu, která tvoří projekty s pomocí AI.',
    'Učím se rychle a pouštím se do věcí bez zaváhání. Hledám příležitosti, kde můžu tenhle přístup zúročit v reálném vývoji.',
  ],
  crux: 'Křížek je malý kříž, a tak se úvodní stránka otevírá pod Jižním křížem, nejmenším souhvězdím na obloze.',
  skills: [
    'Python, C#, C++, JavaScript, Bash, SQL, HTML a CSS',
    'PyTorch, TensorFlow, NumPy a Pandas',
    'Rozpoznávání řeči s faster-whisper, hlasový výstup s Piperem',
    'Kybernetická bezpečnost a CTF soutěže',
    'Git, .NET, Blender, Unity a Roblox Studio',
    'Výuka a vedení týmu',
  ],
  projects: [
    {
      title: 'Hlasový asistent',
      year: 'Ve vývoji',
      stack: 'Rozpoznávání řeči, jazykové modely, hlasový výstup',
      text: 'Vlastní asistent, který běží lokálně a stavím ho od základu. Rozumí řeči, odpovídá hlasem, dohledává informace na internetu a umí psát kód.',
    },
    {
      title: 'AI lab',
      year: 'Současnost',
      stack: 'Vedoucí komunity, Smíchovská střední',
      site: school,
      text: 'Na své škole, Smíchovské střední v Praze, vedu AI lab. Je to komunita studentů, která tvoří projekty s pomocí AI. Lab vyvíjel vlastní AI a strojové učení už před boomem GPT-3.',
    },
    {
      title: 'Vlastní AI',
      stack: 'Python, NumPy',
      text: 'AI model napsaný od nuly v čistém Pythonu a NumPy, bez frameworků. Naučil jsem se na něm matematiku, na které AI stojí.',
    },
    {
      title: 'Mini hry',
      stack: 'C#, Unity, Roblox',
      text: 'Terminálové hry v C#, hry na platformě Roblox a jedna hra v Unity.',
    },
    {
      title: 'UŠI FEST',
      year: '2026',
      stack: 'Hlavní organizátor a programový ředitel',
      text: 'Studentský festival pod záštitou prezidenta ČR. Vedl jsem tým od prvního návrhu po realizaci a sestavil program pro 2\u00a0000 návštěvníků s desítkami studentských projektů, přednáškami, workshopy a 11 kapelami.',
    },
  ],
  menu: { home: 'Úvod', work: 'Práce', about: 'Profil', contact: 'Kontakt', intro: 'Úvod', who: 'Kdo jsem', tools: 'Nástroje' },
  workBy: `Projekty, které vytvořil ${name}.`,
  aboutMe: `${name}: kdo jsem a s čím pracuji.`,
  contactMe: `Kontakt na mě: ${name}.`,
  explore: 'Moje práce',
  latest: 'Nejnovější',
  allWork: 'Všechny projekty',
  moreAbout: 'Více o mně',
  whoIAm: 'Kdo jsem',
  workWith: 'S čím pracuji',
  getInTouch: 'Napište mi',
  pages: 'Stránky',
  elsewhere: 'Jinde',
  language: 'Jazyk',
  skip: 'Přejít na obsah',
  onThisPage: 'Na této stránce',
  previous: 'Předchozí sekce',
  next: 'Další sekce',
  backToTop: 'zpět nahoru',
  clickMe: 'klikni',
};

export const copy = { en, cs };
export const copyFor = (lang?: string) => (lang === 'cs' ? cs : en);
/** Every page is built twice: at its own address in English and under /cs in Czech. */
export const languages = () => [{ params: { lang: undefined } }, { params: { lang: 'cs' } }];
