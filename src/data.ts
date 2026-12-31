import { Show, PodcastEpisode, Ministry, PlaylistSection } from "./types";

// Local TCC branding assets
export const IMAGES = {
  logo: "/tcc-logo-transparent.png",
  stationArt: "/tcc-logo-transparent.png",
  albumDefault: "/tcc-logo-transparent.png",
  ugandaFlag: "/uganda-flag.svg",
  happyNewYearTitle: "/media/happy-new-year-title.png",
};

/** Photos from RADIO PICTURES, keyed by programme name */
export const PROGRAM_PHOTOS: Record<string, string[]> = {
  "The Great Banquet": [
    "/media/the-great-banquet/the-great-banquet-01.jpg",
    "/media/the-great-banquet/the-great-banquet-02.jpg",
    "/media/the-great-banquet/the-great-banquet-03.png"
  ],
  "Sauti Ya Mwokozi": [
    "/media/sauti-ya-mwokozi/sauti-ya-mwokozi-01.jpg",
    "/media/sauti-ya-mwokozi/sauti-ya-mwokozi-02.jpg"
  ],
  Ekondere: [
    "/media/ekondere/ekondere-01.jpg",
    "/media/ekondere/ekondere-02.png"
  ],
  "The Salvation Call": [
    "/media/the-salvation-call/the-salvation-call-01.jpg",
    "/media/the-salvation-call/the-salvation-call-02.jpg"
  ],
  "Prayer Session": [
    "/media/prayer-session/prayer-session-01.jpg",
    "/media/prayer-session/prayer-session-02.png"
  ],
  "Leaning on God": [
    "/media/leaning-on-god/leaning-on-god-01.jpg",
    "/media/leaning-on-god/leaning-on-god-02.jpg",
    "/media/leaning-on-god/leaning-on-god-03.jpg"
  ],
  "Muvubuka Wezimbé": [
    "/media/muvubuka-wezimbe/muvubuka-wezimbe-01.jpg",
    "/media/muvubuka-wezimbe/muvubuka-wezimbe-02.jpg",
    "/media/muvubuka-wezimbe/muvubuka-wezimbe-03.jpg",
    "/media/muvubuka-wezimbe/muvubuka-wezimbe-04.jpg",
    "/media/muvubuka-wezimbe/muvubuka-wezimbe-05.png"
  ],
  "Girl Child in Christ": [
    "/media/girl-child-in-christ/girl-child-in-christ-01.jpg",
    "/media/girl-child-in-christ/girl-child-in-christ-02.jpg",
    "/media/girl-child-in-christ/girl-child-in-christ-03.jpg",
    "/media/girl-child-in-christ/girl-child-in-christ-04.png"
  ],
  "Youth Service": ["/media/youth-service/youth-service-01.jpg"],
  "Olugendo Lwomutambuze": [
    "/media/olugendo-lwomutambuze/olugendo-lwomutambuze-01.jpg",
    "/media/olugendo-lwomutambuze/olugendo-lwomutambuze-02.png"
  ],
  "Ebyafayo Bya Baibuli": [
    "/media/ebyafayo-bya-baibuli/ebyafayo-bya-baibuli-01.jpg",
    "/media/ebyafayo-bya-baibuli/ebyafayo-bya-baibuli-02.png"
  ],
  "Praise Time": [
    "/media/praise-time/praise-time-01.jpg",
    "/media/praise-time/praise-time-02.jpg",
    "/media/praise-time/praise-time-03.jpg"
  ],
  "Children's Service": [
    "/media/childrens-service/childrens-service-01.jpg",
    "/media/childrens-service/childrens-service-02.jpg",
    "/media/childrens-service/childrens-service-03.jpg"
  ],
  "Main Service": [
    "/media/main-service/main-service-01.jpg",
    "/media/main-service/main-service-02.jpg",
    "/media/main-service/main-service-03.jpg"
  ]
};

/** Pick a photo for a programme (variant rotates when the same show appears more than once) */
const photo = (title: string, variant = 0) => {
  const list = PROGRAM_PHOTOS[title];
  if (!list || list.length === 0) return IMAGES.logo;
  return list[variant % list.length];
};

/** Thematic section titles → programme photo folder */
const THEMATIC_PHOTO_KEYS: Record<string, string> = {
  "Gospel Music & Hymns Collection": "Praise Time",
  "Sound Apostolic Teachings": "The Great Banquet",
  "Prophetic Prayer & Deliverance": "Prayer Session",
  "Gospel Music & Worship": "Praise Time",
  "Sermons & Biblical Teachings": "Ebyafayo Bya Baibuli",
  "Prayer & Devotion": "Prayer Session",
  "Family & Generational Programmes": "Girl Child in Christ",
  "Gospel & Christian Programmes": "Sauti Ya Mwokozi",
  "Listen, Worship & Be Blessed": "Praise Time",
  "Sermons & Messages": "Main Service",
  "Bible Teachings": "Ebyafayo Bya Baibuli",
  "Prayer & Spiritual Encouragement": "Prayer Session",
  "Christian Conversations": "Leaning on God",
  "Gospel & Worship": "Praise Time",
  "Listen Anytime": "The Salvation Call"
};

/** All photos for a title (programme or thematic section) — used by the lightbox gallery */
export const getPhotosForTitle = (title: string, fallbackUrl?: string): string[] => {
  const key = PROGRAM_PHOTOS[title] ? title : THEMATIC_PHOTO_KEYS[title];
  if (key && PROGRAM_PHOTOS[key]?.length) {
    return PROGRAM_PHOTOS[key];
  }
  if (fallbackUrl) return [fallbackUrl];
  return [IMAGES.logo];
};

export const LIVE_STREAM_URL = "https://stream.radiojar.com/3xdv7d8gmbpwv";

export const BROADCAST_DETAILS = {
  churchName: "Trinity Christian Church",
  location: "Rubaga Road – Kampala",
  address: "Trinity Christian Church, Rubaga Road – Kampala, P.O. Box 14055, Mengo – Kampala, Uganda",
  email: "echurchtcc@gmail.com",
  phone: "+256 752 955 255",
  phoneAlt: "0776 955 255",
  website: "tccug.org",
  listenLive: "radio.tccug.org",
  youtube: "https://www.youtube.com/@trinity_christian_church",
  appStoreUrl: "https://play.google.com/store/apps/details?id=com.joshtech.tccug",
  tagline: "Trinity Christian Church – Reaching Lives, Transforming Communities Through Christ.",
  radioTagline: "Radio TCC — Voice of the Gospel.",
  aboutMotto: "Listen. Believe. Be Encouraged.",
  aboutIntro:
    "Radio TCC is the official Christian radio ministry of Trinity Christian Church, bringing the Word of God, praise and worship, inspirational messages, prayer, and uplifting Christian music to listeners wherever they are.",
  aboutMission:
    "Our mission is to use the power of radio and digital media to spread the Gospel of Jesus Christ, strengthen believers, encourage families, and reach people with a message of hope, faith, and salvation.",
  aboutContent:
    "From powerful sermons and prophetic messages to worship, prayer, and Christian programs, Radio TCC provides Christ-centered content designed to inspire, teach, encourage, and transform lives.",
  vision:
    "To bring people to know and understand the one True God who has revealed Himself as eternally self-existent: \"I AM\" the Creator of Heaven and Earth and the Redeemer of mankind (Jeremiah 1:16-19; Deuteronomy 6:4; Isaiah 43:10-13). \"I am the God of your father, the God of Abraham, the God of Isaac, and the God of Jacob\" (Exodus 3:6).",
  mission:
    "To collectively depend on our relationship with Christ and take his love and power to everyone in our communities and the world as a whole: Winning the lost Christians; Building them in faith; Equipping them to minister or serve and multiply to maturity for leadership (Ephesians 1:20-23, Matthew 28:19-20, 2 Timothy 2:2, Ephesians 5:18)."
};

export const SCHEDULE_DAYS = [
  "All Days",
  "Monday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday"
] as const;

export const SCHEDULE: Show[] = [
  // Monday
  {
    id: "mon-1",
    title: "The Great Banquet",
    dayOfWeek: "Monday",
    description:
      "A spiritually enriching programme that invites listeners to feast on the Word of God, receiving encouragement, wisdom, and teachings that strengthen their faith and relationship with God.",
    coverUrl: photo("The Great Banquet", 0)
  },
  {
    id: "mon-2",
    title: "Sauti Ya Mwokozi",
    dayOfWeek: "Monday",
    description:
      "\"Voice of the Saviour\" — a programme dedicated to sharing the message of salvation, hope, faith, and the love of Jesus Christ with listeners.",
    coverUrl: photo("Sauti Ya Mwokozi", 0)
  },
  {
    id: "mon-3",
    title: "Ekondere",
    dayOfWeek: "Monday",
    description:
      "A programme that brings uplifting spiritual messages, biblical encouragement, and teachings designed to inspire listeners in their daily walk with God.",
    coverUrl: photo("Ekondere", 0)
  },
  {
    id: "mon-4",
    title: "The Salvation Call",
    dayOfWeek: "Monday",
    description:
      "A powerful programme focused on the call to salvation, repentance, and a renewed relationship with Jesus Christ. It encourages listeners to respond to God's call and embrace the gift of salvation.",
    coverUrl: photo("The Salvation Call", 0)
  },
  {
    id: "mon-5",
    title: "Prayer Session",
    dayOfWeek: "Monday",
    description:
      "A dedicated time of prayer, intercession, thanksgiving, and seeking God's guidance. Listeners are encouraged to join together in faith and present their needs before God.",
    coverUrl: photo("Prayer Session", 0)
  },

  // Wednesday
  {
    id: "wed-1",
    title: "Sauti Ya Mwokozi",
    dayOfWeek: "Wednesday",
    description:
      "A faith-building programme bringing the voice of the Gospel to listeners through messages of salvation, hope, encouragement, and the transforming power of Jesus Christ.",
    coverUrl: photo("Sauti Ya Mwokozi", 1)
  },
  {
    id: "wed-2",
    title: "Leaning on God",
    dayOfWeek: "Wednesday",
    description:
      "A programme that encourages believers to trust God in every situation, depend on His promises, and remain strong in faith even during difficult seasons.",
    coverUrl: photo("Leaning on God", 0)
  },
  {
    id: "wed-3",
    title: "Muvubuka Wezimbé",
    dayOfWeek: "Wednesday",
    description:
      "A youth-focused programme addressing the lives, challenges, dreams, and spiritual growth of young people. It encourages the younger generation to live according to God's Word.",
    coverUrl: photo("Muvubuka Wezimbé", 0)
  },
  {
    id: "wed-4",
    title: "Girl Child in Christ",
    dayOfWeek: "Wednesday",
    description:
      "A programme dedicated to empowering and encouraging the girl child through Christian values, biblical teachings, personal development, and guidance for living a purposeful life in Christ.",
    coverUrl: photo("Girl Child in Christ", 0)
  },
  {
    id: "wed-5",
    title: "Prayer Session",
    dayOfWeek: "Wednesday",
    description:
      "A special time of collective prayer and intercession, creating an opportunity for listeners to seek God's presence, guidance, protection, healing, and blessings.",
    coverUrl: photo("Prayer Session", 1)
  },

  // Thursday
  {
    id: "thu-1",
    title: "Youth Service",
    dayOfWeek: "Thursday",
    description:
      "A special service for young people featuring worship, biblical teaching, prayer, encouragement, and fellowship. It seeks to equip the youth to grow spiritually and become positive examples in their generation.",
    coverUrl: photo("Youth Service", 0)
  },

  // Friday
  {
    id: "fri-1",
    title: "Muvubuka Wezimbé",
    dayOfWeek: "Friday",
    description:
      "A programme for the younger generation, offering biblical guidance, encouragement, discussions, and practical lessons to help young people navigate life while remaining grounded in Christ.",
    coverUrl: photo("Muvubuka Wezimbé", 1)
  },
  {
    id: "fri-2",
    title: "Olugendo Lwomutambuze",
    dayOfWeek: "Friday",
    description:
      "A programme centered on the Christian journey, encouraging believers to remain faithful and continue walking with God through every season of life.",
    coverUrl: photo("Olugendo Lwomutambuze", 0)
  },
  {
    id: "fri-3",
    title: "Ebyafayo Bya Baibuli",
    dayOfWeek: "Friday",
    description:
      "A programme exploring stories and historical accounts from the Bible, helping listeners understand biblical events, characters, lessons, and their relevance to Christian life today.",
    coverUrl: photo("Ebyafayo Bya Baibuli", 0)
  },
  {
    id: "fri-4",
    title: "Girl Child in Christ",
    dayOfWeek: "Friday",
    description:
      "An empowering Christian programme designed to encourage girls to discover their God-given value, develop strong character, make wise choices, and grow confidently in Christ.",
    coverUrl: photo("Girl Child in Christ", 1)
  },
  {
    id: "fri-5",
    title: "Praise Time",
    dayOfWeek: "Friday",
    description:
      "A joyful time of worship and praise, bringing listeners together through uplifting Gospel music and thanksgiving as we celebrate God's goodness and faithfulness.",
    coverUrl: photo("Praise Time", 0)
  },
  {
    id: "fri-6",
    title: "Prayer Session",
    dayOfWeek: "Friday",
    description:
      "A dedicated prayer programme where listeners come together to seek God, give thanks, intercede for others, and present their needs and desires before Him.",
    coverUrl: photo("Prayer Session", 2)
  },

  // Saturday
  {
    id: "sat-1",
    title: "Children's Service",
    dayOfWeek: "Saturday",
    description:
      "A special programme for children featuring Bible lessons, stories, worship, prayer, and Christian teachings presented in a way that helps children learn about God and grow in faith.",
    coverUrl: photo("Children's Service", 0)
  },

  // Sunday
  {
    id: "sun-1",
    title: "Main Service",
    dayOfWeek: "Sunday",
    description:
      "The central weekly worship service of the church, featuring praise and worship, the preaching of God's Word, prayer, and spiritual fellowship. It is a time for the entire church family to gather and worship God together.",
    coverUrl: photo("Main Service", 0)
  }
];

export const MINISTRY_FOUNDATIONS: Ministry[] = [
  {
    id: "mf-1",
    title: "Gospel Music & Hymns Collection",
    category: "Worship & Praise",
    emoji: "🎵",
    description:
      "A rich collection of Gospel music, hymns, worship songs, and uplifting Christian melodies. This programme creates an atmosphere of worship and thanksgiving while encouraging listeners to praise God wherever they are.",
    coverUrl: photo("Praise Time", 0)
  },
  {
    id: "mf-2",
    title: "Sound Apostolic Teachings",
    category: "Scripture Deep Dive",
    emoji: "📖",
    description:
      "A programme dedicated to biblical teaching and deeper understanding of God's Word. Explore Scripture, Christian doctrine, faith, and practical lessons that help believers grow spiritually and apply God's Word to everyday life.",
    coverUrl: photo("The Great Banquet", 1)
  },
  {
    id: "mf-3",
    title: "Prophetic Prayer & Deliverance",
    category: "Prayers & Devotions",
    emoji: "🙏",
    description:
      "A powerful prayer-focused programme bringing believers together in prayer, intercession, thanksgiving, and spiritual encouragement. It provides an opportunity for listeners to seek God's presence, stand in faith, and pray for families, communities, and personal needs.",
    coverUrl: photo("Prayer Session", 0)
  }
];

export const MORE_PROGRAMMES: Ministry[] = [
  {
    id: "mp-1",
    title: "The Great Banquet",
    category: "Teaching & Encouragement",
    description: "A spiritual feast of God's Word and Christian encouragement.",
    coverUrl: photo("The Great Banquet", 1)
  },
  {
    id: "mp-2",
    title: "Sauti Ya Mwokozi",
    category: "Gospel Teaching",
    description: "Sharing the voice and message of the Saviour through Gospel teaching and encouragement.",
    coverUrl: photo("Sauti Ya Mwokozi", 2)
  },
  {
    id: "mp-3",
    title: "Ekondere",
    category: "Encouragement",
    description: "Uplifting Christian content designed to strengthen and encourage believers.",
    coverUrl: photo("Ekondere", 1)
  },
  {
    id: "mp-4",
    title: "The Salvation Call",
    category: "Evangelism",
    description: "A programme calling people to salvation, repentance, faith, and a relationship with Jesus Christ.",
    coverUrl: photo("The Salvation Call", 1)
  },
  {
    id: "mp-5",
    title: "Leaning on God",
    category: "Faith & Trust",
    description: "Encouraging believers to trust and depend on God through every season of life.",
    coverUrl: photo("Leaning on God", 1)
  },
  {
    id: "mp-6",
    title: "Muvubuka Wezimbé",
    category: "Youth Ministry",
    description: "A youth-focused programme addressing faith, life, challenges, and the spiritual growth of young people.",
    coverUrl: photo("Muvubuka Wezimbé", 2)
  },
  {
    id: "mp-7",
    title: "Girl Child in Christ",
    category: "Women & Girls Ministry",
    description: "Empowering and guiding the girl child through biblical values, Christian character, and faith.",
    coverUrl: photo("Girl Child in Christ", 2)
  },
  {
    id: "mp-8",
    title: "Olugendo Lwomutambuze",
    category: "Christian Journey",
    description: "Encouragement for believers on their journey and walk with God.",
    coverUrl: photo("Olugendo Lwomutambuze", 1)
  },
  {
    id: "mp-9",
    title: "Ebyafayo Bya Baibuli",
    category: "Bible Stories",
    description: "Exploring Bible stories, characters, events, and the lessons they teach us today.",
    coverUrl: photo("Ebyafayo Bya Baibuli", 1)
  },
  {
    id: "mp-10",
    title: "Praise Time",
    category: "Worship & Praise",
    description: "A joyful time of Gospel music, worship, praise, and thanksgiving.",
    coverUrl: photo("Praise Time", 1)
  },
  {
    id: "mp-11",
    title: "Prayer Session",
    category: "Prayer & Intercession",
    description: "A dedicated time for prayer, intercession, thanksgiving, and seeking God's guidance.",
    coverUrl: photo("Prayer Session", 3)
  },
  {
    id: "mp-12",
    title: "Youth Service",
    category: "Youth Ministry",
    description: "Christian teaching, worship, prayer, and fellowship specifically designed for young people.",
    coverUrl: photo("Youth Service", 1)
  },
  {
    id: "mp-13",
    title: "Children's Service",
    category: "Children's Ministry",
    description: "Bible lessons, worship, stories, and Christian teachings designed to help children grow in faith.",
    coverUrl: photo("Children's Service", 1)
  },
  {
    id: "mp-14",
    title: "Main Service",
    category: "Worship Service",
    description: "The main weekly worship experience featuring praise, worship, preaching, prayer, and fellowship.",
    coverUrl: photo("Main Service", 1)
  }
];

export const PLAYLIST_SECTIONS: PlaylistSection[] = [
  {
    id: "pl-1",
    title: "Gospel Music & Worship",
    emoji: "🎵",
    description:
      "Enjoy uplifting Gospel songs, worship music, praise, hymns, and melodies that create an atmosphere of thanksgiving and devotion.",
    coverUrl: photo("Praise Time", 0)
  },
  {
    id: "pl-2",
    title: "Sermons & Biblical Teachings",
    emoji: "📖",
    description:
      "Listen to powerful sermons, Bible teachings, and messages that provide spiritual guidance and help you understand and apply God's Word.",
    coverUrl: photo("Ebyafayo Bya Baibuli", 0)
  },
  {
    id: "pl-3",
    title: "Prayer & Devotion",
    emoji: "🙏",
    description:
      "Spend time in prayer, intercession, and devotion through selected prayer sessions and spiritual programmes designed to strengthen your relationship with God.",
    coverUrl: photo("Prayer Session", 1)
  },
  {
    id: "pl-4",
    title: "Family & Generational Programmes",
    emoji: "👨‍👩‍👧‍👦",
    description:
      "Discover content created for different generations, including Youth Service, Children's Service, Girl Child in Christ, and programmes addressing family and everyday Christian life.",
    coverUrl: photo("Girl Child in Christ", 0)
  },
  {
    id: "pl-5",
    title: "Gospel & Christian Programmes",
    emoji: "🌍",
    description:
      "Explore programmes such as Sauti Ya Mwokozi, The Salvation Call, The Great Banquet, Leaning on God, Muvubuka Wezimbé, Ebyafayo Bya Baibuli, and many others.",
    coverUrl: photo("Sauti Ya Mwokozi", 0)
  },
  {
    id: "pl-6",
    title: "Listen, Worship & Be Blessed",
    emoji: "🔊",
    description:
      "Whether you are at home, travelling, working, or spending time in prayer, the Radio TCC Playlist provides Christian content to keep you spiritually encouraged.",
    coverUrl: photo("Praise Time", 1)
  }
];

export const PODCAST_SECTIONS: PlaylistSection[] = [
  {
    id: "pc-1",
    title: "Sermons & Messages",
    emoji: "🎙️",
    description:
      "Listen to recorded sermons and powerful messages from church services and ministry programmes designed to strengthen your faith and encourage your spiritual journey.",
    coverUrl: photo("Main Service", 0)
  },
  {
    id: "pc-2",
    title: "Bible Teachings",
    emoji: "📖",
    description:
      "Explore deeper teachings from God's Word, biblical studies, Christian principles, and practical lessons that help believers understand and apply Scripture.",
    coverUrl: photo("Ebyafayo Bya Baibuli", 1)
  },
  {
    id: "pc-3",
    title: "Prayer & Spiritual Encouragement",
    emoji: "🙏",
    description:
      "Access prayer sessions, devotionals, testimonies, and messages of hope that encourage you to seek God and remain strong in faith.",
    coverUrl: photo("Prayer Session", 0)
  },
  {
    id: "pc-4",
    title: "Christian Conversations",
    emoji: "👥",
    description:
      "Listen to meaningful discussions, interviews, and conversations covering faith, family, youth, relationships, Christian living, and everyday challenges from a biblical perspective.",
    coverUrl: photo("Leaning on God", 0)
  },
  {
    id: "pc-5",
    title: "Gospel & Worship",
    emoji: "🎵",
    description:
      "Enjoy selected worship sessions, praise moments, Gospel music discussions, and inspirational content that draws hearts closer to God.",
    coverUrl: photo("Praise Time", 2)
  },
  {
    id: "pc-6",
    title: "Listen Anytime",
    emoji: "📚",
    description:
      "With the Radio TCC Podcast collection, you can revisit your favourite messages, catch up on programmes you missed, and continue learning and growing wherever you are.",
    coverUrl: photo("The Salvation Call", 0)
  }
];

export const PODCASTS: PodcastEpisode[] = [
  {
    id: "p1",
    title: "Walking in Divine Authority",
    speaker: "Prophet Israel",
    date: "June 12, 2026",
    duration: "45:30",
    description: "Discover the deep theological power granted to believers to live victoriously over fears, struggles, and daily obstacles through focused spiritual discipline.",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    coverUrl: IMAGES.albumDefault
  },
  {
    id: "p2",
    title: "The Power of Radical Gratitude",
    speaker: "Rachel",
    date: "May 28, 2026",
    duration: "38:15",
    description: "In this episode, Rachel shares five biblical truths about why thanksgiving can shatter spiritual chains and renew your emotional and mental outlook on life.",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    coverUrl: IMAGES.albumDefault
  },
  {
    id: "p3",
    title: "Understanding Covenant Promises",
    speaker: "Bishop Solomon",
    date: "May 15, 2026",
    duration: "52:10",
    description: "An intensive systematic review of God's biblical covenants and how those covenants manifest directly in modern Christian life, family, and health.",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    coverUrl: IMAGES.albumDefault
  },
  {
    id: "p4",
    title: "Unshakable Faith in Times of Trial",
    speaker: "Evangelist Luke",
    date: "May 01, 2026",
    duration: "41:45",
    description: "A timely word for anyone walking through a season of wilderness. Real practical guidance on anchoring your prayers in biblical confidence.",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    coverUrl: IMAGES.albumDefault
  }
];
