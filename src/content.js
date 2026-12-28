// All site copy and links live here, so text can be edited without touching the layout.

const preview = import.meta.env.MODE === 'preview'
export const CONSTITUTION_PDF = preview
  ? 'https://diplomacycommunity.org/constitution.pdf'
  : '/constitution.pdf'

export const EMAIL = 'dcc@ada.edu.az'
export const PHONE = { label: '(+994 50) 460 02 11', href: 'tel:+994504600211' }

export const join = [
  { label: 'Become a member', text: 'Take part in events and projects, and grow with a network of people who care about global affairs.', href: 'https://forms.gle/Qx2LAoXFopVB5UpGA' },
  { label: 'Become a volunteer', text: 'Help run our events, seminars and conferences.', href: 'https://docs.google.com/forms/d/e/1FAIpQLSdk92V_wSZM9hyA91SnYa-Z7OLhSFsdGrLuM_zw7E8b2qwR2g/viewform?usp=header' },
  { label: 'Become a partner', text: 'For embassies, organizations and institutions that want to work with us.', href: 'https://forms.gle/WneQMMzPb6BbcBZ28' },
  { label: 'Become a media partner', text: 'Cover our work and bring diplomacy to a wider audience.', href: 'https://forms.gle/ggBVSCmQDdtF8dbe6' },
]

export const nav = [
  { label: 'About', items: [
    { label: 'Who we are', to: '/whoweare' },
    { label: 'Our story', to: '/ourstory' },
    { label: 'Our mission', to: '/ourmission' },
    { label: 'Secretary-General', to: '/secretarygeneral' },
    { label: 'DC Awards', to: '/dcaward' },
  ] },
  { label: 'Activities', items: [
    { label: 'Secretariat meetings', to: '/secretariatmeetings' },
    { label: 'Official visits', to: '/officialvisits' },
    { label: 'Workshops and seminars', to: '/workshops' },
  ] },
  { label: 'Community', items: [
    { label: 'Constitution', to: '/constitution' },
    { label: 'Internal interest', to: '/internalinterests' },
    { label: 'International interest', to: '/internationalinterests' },
    { label: 'Structure', to: '/structure' },
    { label: 'Stakeholders', to: '/stakeholders' },
    { label: 'Young Leaders Platform', to: '/youngleaders' },
  ] },
  { label: 'Partnership', items: join.map(({ label, href }) => ({ label, href })) },
]

export const social = [
  { label: 'Instagram', href: 'https://instagram.com/diplomacycommunity' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/diplomacycommunity/' },
  { label: 'Facebook', href: 'https://www.facebook.com/diplomacycommunity' },
  { label: 'X', href: 'https://x.com/diplomacycommunity' },
  { label: 'YouTube', href: 'https://www.youtube.com/@diplomacycommunity' },
  { label: 'Linktree', href: 'https://linktr.ee/diplomacycommunity' },
]

export const about = {
  who: [
    'The primary objective of the Diplomacy Community is to strengthen national interests through international diplomacy and support foreign representations operating within the country. Its core goals also include promoting international cooperation and understanding. To achieve this, the community facilitates dialogue, encourages cultural exchange, and supports diplomatic initiatives aimed at solving global challenges.',
    'The Diplomacy Community organizes events, seminars, and conferences, providing students with ample opportunities to develop their skills in diplomacy.',
  ],
  story: [
    'The Diplomacy Community, established in 2020 at ADA University, supports the development of youth in Azerbaijan in international relations, diplomacy, and political science. It gives young people a platform to deepen their knowledge and skills in global politics and to connect with embassies and international organizations.',
  ],
  mission: [
    'The Diplomacy Community’s mission is not limited to students but encompasses broader objectives and activities. Its main mission is to serve state interests, strengthen the defense of national interests on the international stage, and establish a strong foundation to achieve these goals.',
    'The community collaborates with experienced diplomats currently in active service, leveraging their expertise and knowledge to achieve its primary goals in the field of diplomacy.',
  ],
}

export const timeline = [
  { date: '2020', text: 'The community is established at ADA University.' },
  { date: '10 August 2023', text: 'The Secretary-General submits the Constitution.', to: '/constitution' },
  { date: '23 October 2024', text: 'The Diplomacy Community stand is presented at ADA University.', to: '/workshops' },
  { date: '23 November 2024', text: 'Newly appointed diplomats take the Oath to Confidentiality.', to: '/secretariatmeetings' },
  { date: '20 January 2025', text: 'Members pay tribute at the Alley of Martyrs.', to: '/officialvisits' },
]

export const interests = [
  { id: 'internal', title: 'Internal interest', text: 'We enhance national interests through international diplomacy and support foreign missions within our country.' },
  { id: 'international', title: 'International interest', text: 'We foster international cooperation and understanding by facilitating dialogue, promoting cultural exchange, and supporting diplomatic initiatives to address global challenges.' },
]

const range = (prefix, list) => list.map((n) => `${prefix}-${n}`)

export const activities = {
  visits: {
    to: '/officialvisits', kind: 'Official visits', date: '20 January 2025',
    title: 'Visit to the Alley of Martyrs',
    short: 'Members paid tribute to those who gave their lives on 20 January 1990.',
    cover: 'alley-8119', hero: 'alley-8120', alt: 'A member lays red carnations at a memorial wall',
    galleryAlt: 'Diplomacy Community members at the Alley of Martyrs',
    body: [
      'On 20 January 2025, members of the Diplomacy Community visited the Alley of Martyrs to pay tribute to the heroes who sacrificed their lives on January 20, 1990. This solemn occasion served as a powerful reminder of their unwavering courage and the immense price paid for our nation’s sovereignty and independence.',
      'As we stood before the eternal flame, we reflected on the strength and resilience of those who defended the dignity of our people. Their sacrifice is not just a chapter in history but a legacy that continues to inspire generations. The Diplomacy Community remains committed to honoring their memory by upholding the values of unity, patriotism, and progress.',
      'We will never forget.',
    ],
    gallery: range('alley', [8077, 8118, 8134, 8107, 8119, 8116, 8083, 8093, 8180, 8113, 8080]),
  },
  oath: {
    to: '/secretariatmeetings', kind: 'Secretariat meetings', date: '23 November 2024',
    title: 'Oath to Confidentiality Ceremony',
    short: 'Newly appointed diplomats pledged their commitment to discretion and professionalism.',
    cover: 'oath-45', hero: 'oath-07', alt: 'The ceremony seen from the audience',
    galleryAlt: 'Oath to Confidentiality Ceremony at ADA University',
    body: [
      'The Diplomacy Community marked a significant milestone with the Oath to Confidentiality Ceremony, a solemn event where newly appointed diplomats officially pledged their commitment to the principles of diplomacy, discretion, and professionalism.',
      'Presided over by the Secretary-General of the Diplomacy Community, this ceremony symbolized the high ethical standards and trust that define our organization. Each newly approved diplomat took the oath, affirming their dedication to upholding confidentiality, integrity, and responsibility in their diplomatic engagements.',
      'This momentous occasion reinforces our mission to cultivate a community that values professionalism, global engagement, and cultural diplomacy. By taking this oath, our diplomats embark on a path that prioritizes international cooperation, security, and the responsible exchange of ideas, the cornerstones of impactful diplomacy.',
      'As we move forward, the Diplomacy Community remains steadfast in its commitment to fostering meaningful dialogue and building bridges across nations. This ceremony is not just a formality; it is a declaration of our shared dedication to shaping a more connected and secure world.',
    ],
    gallery: range('oath', ['45', '04', '08', '11', '27']),
  },
  stand: {
    to: '/workshops', kind: 'Workshops and seminars', date: '23 October 2024',
    title: 'Our stand at ADA University',
    short: 'A day of conversations with students and future diplomats about global affairs.',
    cover: 'stand-0793', hero: 'stand-0819', alt: 'Three members at the Diplomacy Community stand, with national flags behind them',
    galleryAlt: 'The Diplomacy Community stand at ADA University',
    body: [
      'We are proud to have officially presented the Diplomacy Community Stand at ADA University, marking a significant step in our mission to engage with aspiring diplomats, professionals, and students passionate about global affairs.',
      'The day was filled with insightful discussions on international relations, diplomacy, and the role of cross-cultural collaboration in shaping today’s interconnected world. Our stand became a dynamic space where students and future diplomats explored opportunities within the Diplomacy Community, gaining valuable insights into the impact of diplomacy in international cooperation, conflict resolution, and policy-making.',
      'Through meaningful conversations and shared experiences, we reaffirmed our commitment to fostering dialogue, understanding, and collaboration on a global scale. We are grateful to everyone who stopped by, expressed interest, and joined us in our mission to promote diplomacy as a driving force for peace and development.',
      'This is just the beginning. Stay tuned for upcoming events, workshops, and exclusive opportunities to be part of an active and influential diplomatic network.',
    ],
    gallery: range('stand', ['0780', '0793']),
  },
}

export const secretaryGeneral = [
  'Huseyn Abdullayev, the founding Secretary-General, established the Diplomacy Community in 2020. The Secretary-General serves as the primary leader and representative of the organization and is responsible for ensuring the effective execution of its mission and vision. The role embodies the values of diplomacy, leadership, and collaboration, serving as a bridge between the organization’s members and external stakeholders, such as embassies, international organizations, and government bodies.',
  'As the Secretary-General, Huseyn Abdullayev oversees the strategic direction of the community, guiding initiatives that foster international cooperation, cultural exchange, and global understanding. He acts as a driving force behind the planning and execution of events, seminars, and projects that align with the community’s goals of promoting diplomacy and supporting the professional development of its members.',
  'The Secretary-General also ensures that the activities of the Diplomacy Community adhere to its constitution and guiding principles, including fostering friendship, cooperation, and peacebuilding. By working closely with both the leadership team and external partners, he contributes to the growth of the community and the effective representation of Azerbaijan’s national interests on the global stage.',
  'This role is pivotal in empowering members, enhancing their understanding of international relations, and creating meaningful opportunities for engagement with the broader world.',
]

export const awards = {
  intro: [
    'The Diplomacy Community Awards honor diplomats, political leaders, distinguished guests, and influential partners who consistently support and enrich our organization’s mission.',
    'They express gratitude, and they also aim to promote sustained excellence, deepen relationships, and inspire ongoing collaboration within the global diplomatic community. The two levels of recognition reinforce our core belief that successful diplomacy depends on the collective efforts of leaders and partners committed to mutual understanding, cooperation, and sustained dialogue.',
  ],
  gold: {
    title: 'Gold Award',
    who: 'For heads of state, prime ministers, government ministers, ambassadors, and similarly influential figures.',
    body: [
      'The Gold Award is the Diplomacy Community’s most prestigious recognition, exclusively reserved for top-level political leaders and senior diplomats. It recognizes recipients whose exceptional leadership, diplomatic acumen, and significant support have made lasting contributions to our organization and the broader diplomatic community.',
      'Recipients have demonstrated remarkable dedication in their diplomatic roles, actively engaging in and supporting events and initiatives hosted by the Diplomacy Community. Their presence, vision, and advocacy significantly shape diplomatic discourse and global relations.',
    ],
  },
  silver: {
    title: 'Silver Award',
    who: 'For distinguished diplomats, respected special guests, notable experts, partners, and contributors.',
    body: [
      'The Silver Award is conferred upon those whose consistent engagement and dedicated support have significantly enriched the Diplomacy Community. Their contributions are vital and indispensable to the success and growth of our diplomatic efforts.',
      'Recipients engage in productive collaboration, provide valuable insights, and lend essential support to our programs and events. They are recognized for promoting international dialogue, facilitating cross-cultural understanding, and offering expertise critical to diplomatic success.',
    ],
  },
}

export const stakeholders = {
  people: ['Students', 'Young leaders', 'Future diplomats', 'Anyone interested in the field'],
  left: ['Media', 'Public opinion', 'Diaspora communities'],
  right: ['International organizations', 'Non-governmental organizations', 'Academic institutions'],
}

export const youngLeaders = {
  intro: 'The Young Leaders Platform is an initiative designed to empower and inspire the next generation of diplomats and international leaders. It gives young people opportunities to engage directly with experienced diplomats, take part in high-level debates, and develop essential skills for careers in diplomacy and international relations.',
  lists: [
    { title: 'Objectives', items: ['Foster engagement with diplomats', 'Develop leadership and diplomatic skills', 'Encourage critical thinking and debate', 'Create networking opportunities', 'Promote cultural exchange and understanding'] },
    { title: 'Activities', items: ['Diplomat meetings', 'Debate sessions', 'Workshops and seminars', 'Networking events', 'Cultural exchange programs'] },
    { title: 'Benefits', items: ['Skill development', 'Networking', 'Exposure to diplomacy', 'Cultural understanding'] },
  ],
}

// Duties are shortened from the Constitution; page is the PDF page they start on.
export const roles = {
  sg: { title: 'Secretary-General', duties: ['Leads and represents the organization', 'Sets the strategic direction of the community', 'Connects members with embassies, international organizations and government bodies'], to: '/secretarygeneral' },
  deputy: { title: 'Deputy Secretary-General', page: 5, duties: ['Helps develop and implement the strategic vision and goals', 'Oversees and coordinates major projects', 'Manages day-to-day operations', 'Represents the community at official functions, at home and abroad'] },
  assistant: { title: 'Special Assistant of the Secretary-General', page: 7, duties: ['Moderates events and meetings the Secretary-General attends', 'Prepares speeches, talking points and presentations', 'Drafts official correspondence and statements', 'Manages the Secretary-General’s schedule'] },
  chief: { title: 'Chief of Staff', page: 9, duties: ['Keeps departmental strategies aligned with the mission', 'Facilitates collaboration among departments', 'Manages the daily operations of the departments under supervision', 'Guides department heads'] },
  pmc: { title: 'Project Management Department', page: 10, duties: ['Develops comprehensive project plans', 'Prioritizes projects by importance, resources and impact', 'Oversees execution on time, within scope and on budget', 'Guides project managers and coordinators'] },
  srd: { title: 'Special Relations Department', page: 15, duties: ['Leads and directs the team of Ambassadors', 'Builds relationships with international stakeholders and partners', 'Represents the organization at high-level diplomatic meetings', 'Oversees high-profile diplomatic events'] },
  protocol: { title: 'Protocol Department', page: 19, duties: ['Liaises with diplomatic missions and governmental institutions', 'Organizes ceremonial procedures for events and visits', 'Ensures correct use of flags, emblems and other symbols', 'Supervises seating and order of precedence'] },
  pr: { title: 'PR Department', page: 24, duties: ['Builds relationships with journalists, editors and media outlets', 'Suggests posts for holidays and special occasions', 'Drafts and distributes press releases and news articles'] },
  hr: { title: 'HR Department', page: 23, duties: ['Develops recruitment strategies', 'Manages the recruitment process from posting to interview', 'Creates and provides signatures for staff'] },
  design: { title: 'Design and SMM Department', page: 26, duties: ['Creates designs for social media and other channels', 'Keeps the brand identity consistent', 'Develops the social media strategy', 'Creates, curates and manages published content'] },
  pm: { title: 'Project Managers', page: 12, duties: ['Define project objectives, scope and timelines', 'Engage stakeholders to gather requirements', 'Assign tasks to project team members', 'Track and report on progress'] },
}

export const tree = { id: 'sg', children: [
  { id: 'deputy', children: [
    { id: 'chief', children: [{ id: 'protocol' }, { id: 'pr' }, { id: 'hr' }, { id: 'design' }] },
    { id: 'pmc', children: [{ id: 'pm' }] },
  ] },
  { id: 'assistant', children: [{ id: 'srd' }] },
] }

export const constitution = [
  { title: 'General information', page: 4, items: [] },
  { title: 'Task roles', page: 5, items: [
    ['Deputy Secretary-General', 5], ['Special Assistant of the Secretary-General', 7], ['Chief of Staff', 9],
    ['Project Management Chief', 10], ['Project Managers', 12], ['Coordinators', 14],
    ['Special Relations Department Leader', 15], ['Ambassadors', 17],
    ['Protocol Department Leader', 19], ['Protocol Department members', 20],
    ['Event Organizers', 21], ['HR Department members', 23], ['PR Department members', 24],
    ['Designers', 26], ['SMMs', 28],
  ] },
  { title: 'Penalty and reward policies', page: 30, items: [['Penalty policy', 31], ['Reward policy', 33]] },
  { title: 'Promotion and demotion policies', page: 35, items: [['Promotion policy', 36], ['Demotion policy', 37]] },
  { title: 'Respect to the Secretary-General', page: 38, items: [] },
  { title: 'Oath of Confidentiality', page: 40, items: [] },
  { title: 'Young Leaders Platform', page: 41, items: [] },
]

// Sections that exist in the menu structure but have no published content yet.
export const unpublished = {
  diplomatmeetings: 'Diplomat meetings',
  networkingevents: 'Networking events',
  culturalexchange: 'Cultural exchange',
  journals: 'Journals',
  articles: 'Articles',
  becomeauthor: 'Become an author',
  shareresearch: 'Share your research',
}

export const explore = [
  { title: 'Young Leaders Platform', text: 'For the next generation of diplomats', to: '/youngleaders', photo: 'oath-08' },
  { title: 'Our mission', text: 'What we work for', to: '/ourmission', photo: 'secretariat-52' },
  { title: 'DC Awards', text: 'Gold and Silver recognition', to: '/dcaward', photo: 'oath-27' },
  { title: 'Our interests', text: 'Internal and international', to: '/internalinterests', photo: 'stand-0819' },
  { title: 'Constitution', text: 'Roles, policies and the oath', to: '/constitution', photo: 'secretariat-50' },
  { title: 'Stakeholders', text: 'Who we work with and for', to: '/stakeholders', photo: 'stand-0793' },
]
