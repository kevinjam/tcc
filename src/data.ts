import { Show, PodcastEpisode, Ministry, PlaylistSection } from "./types";

// Local TCC branding assets
export const IMAGES = {
  logo: "/tcc-logo.png",
  stationArt: "/tcc-logo.png",
  albumDefault: "/tcc-logo.png",
};

export const PROGRAM_IMAGES = [
  "/media/2.jpg",
  "/media/3.jpg",
  "/media/4.jpg",
  "/media/5.jpg",
  "/media/6.jpg",
  "/media/7.jpg",
  "/media/8.jpg",
  "/media/9.jpg",
  "/media/10.jpg",
  "/media/11.jpg",
  "/media/12.jpg",
  "/media/13.jpg",
  "/media/14.jpg",
  "/media/15.jpg",
  "/media/16.jpg",
  "/media/17.jpg",
  "/media/18.jpg",
  "/media/19.jpg",
  "/media/20.jpg",
  "/media/21.jpg",
  "/media/22.jpg",
  "/media/23.jpg",
  "/media/25.jpg",
  "/media/26.jpg",
  "/media/27.jpg",
  "/media/28.jpg",
  "/media/29.jpg",
  "/media/30.jpg",
  "/media/32.jpg",
  "/media/33.jpg",
  "/media/ok.png",
  "/media/Untitled.jpg",
  "/media/2d3856c4-86a3-404b-bf18-098dc77ccd02.png",
];

const img = (index: number) => PROGRAM_IMAGES[index % PROGRAM_IMAGES.length];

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
    coverUrl: img(0)
  },
  {
    id: "mon-2",
    title: "Sauti Ya Mwokozi",
    dayOfWeek: "Monday",
    description:
      "\"Voice of the Saviour\" — a programme dedicated to sharing the message of salvation, hope, faith, and the love of Jesus Christ with listeners.",
    coverUrl: img(1)
  },
  {
    id: "mon-3",
    title: "Ekondere",
    dayOfWeek: "Monday",
    description:
      "A programme that brings uplifting spiritual messages, biblical encouragement, and teachings designed to inspire listeners in their daily walk with God.",
    coverUrl: img(2)
  },
  {
    id: "mon-4",
    title: "The Salvation Call",
    dayOfWeek: "Monday",
    description:
      "A powerful programme focused on the call to salvation, repentance, and a renewed relationship with Jesus Christ. It encourages listeners to respond to God's call and embrace the gift of salvation.",
    coverUrl: img(3)
  },
  {
    id: "mon-5",
    title: "Prayer Session",
    dayOfWeek: "Monday",
    description:
      "A dedicated time of prayer, intercession, thanksgiving, and seeking God's guidance. Listeners are encouraged to join together in faith and present their needs before God.",
    coverUrl: img(4)
  },

  // Wednesday
  {
    id: "wed-1",
    title: "Sauti Ya Mwokozi",
    dayOfWeek: "Wednesday",
    description:
      "A faith-building programme bringing the voice of the Gospel to listeners through messages of salvation, hope, encouragement, and the transforming power of Jesus Christ.",
    coverUrl: img(5)
  },
  {
    id: "wed-2",
    title: "Leaning on God",
    dayOfWeek: "Wednesday",
    description:
      "A programme that encourages believers to trust God in every situation, depend on His promises, and remain strong in faith even during difficult seasons.",
    coverUrl: img(6)
  },
  {
    id: "wed-3",
    title: "Muvubuka Wezimbé",
    dayOfWeek: "Wednesday",
    description:
      "A youth-focused programme addressing the lives, challenges, dreams, and spiritual growth of young people. It encourages the younger generation to live according to God's Word.",
    coverUrl: img(7)
  },
  {
    id: "wed-4",
    title: "Girl Child in Christ",
    dayOfWeek: "Wednesday",
    description:
      "A programme dedicated to empowering and encouraging the girl child through Christian values, biblical teachings, personal development, and guidance for living a purposeful life in Christ.",
    coverUrl: img(8)
  },
  {
    id: "wed-5",
    title: "Prayer Session",
    dayOfWeek: "Wednesday",
    description:
      "A special time of collective prayer and intercession, creating an opportunity for listeners to seek God's presence, guidance, protection, healing, and blessings.",
    coverUrl: img(9)
  },

  // Thursday
  {
    id: "thu-1",
    title: "Youth Service",
    dayOfWeek: "Thursday",
    description:
      "A special service for young people featuring worship, biblical teaching, prayer, encouragement, and fellowship. It seeks to equip the youth to grow spiritually and become positive examples in their generation.",
    coverUrl: img(10)
  },

  // Friday
  {
    id: "fri-1",
    title: "Muvubuka Wezimbé",
    dayOfWeek: "Friday",
    description:
      "A programme for the younger generation, offering biblical guidance, encouragement, discussions, and practical lessons to help young people navigate life while remaining grounded in Christ.",
    coverUrl: img(11)
  },
  {
    id: "fri-2",
    title: "Olugendo Lwomutambuze",
    dayOfWeek: "Friday",
    description:
      "A programme centered on the Christian journey, encouraging believers to remain faithful and continue walking with God through every season of life.",
    coverUrl: img(12)
  },
  {
    id: "fri-3",
    title: "Ebyafayo Bya Baibuli",
    dayOfWeek: "Friday",
    description:
      "A programme exploring stories and historical accounts from the Bible, helping listeners understand biblical events, characters, lessons, and their relevance to Christian life today.",
    coverUrl: img(13)
  },
  {
    id: "fri-4",
    title: "Girl Child in Christ",
    dayOfWeek: "Friday",
    description:
      "An empowering Christian programme designed to encourage girls to discover their God-given value, develop strong character, make wise choices, and grow confidently in Christ.",
    coverUrl: img(14)
  },
  {
    id: "fri-5",
    title: "Praise Time",
    dayOfWeek: "Friday",
    description:
      "A joyful time of worship and praise, bringing listeners together through uplifting Gospel music and thanksgiving as we celebrate God's goodness and faithfulness.",
    coverUrl: img(15)
  },
  {
    id: "fri-6",
    title: "Prayer Session",
    dayOfWeek: "Friday",
    description:
      "A dedicated prayer programme where listeners come together to seek God, give thanks, intercede for others, and present their needs and desires before Him.",
    coverUrl: img(16)
  },

  // Saturday
  {
    id: "sat-1",
    title: "Children's Service",
    dayOfWeek: "Saturday",
    description:
      "A special programme for children featuring Bible lessons, stories, worship, prayer, and Christian teachings presented in a way that helps children learn about God and grow in faith.",
    coverUrl: img(17)
  },

  // Sunday
  {
    id: "sun-1",
    title: "Main Service",
    dayOfWeek: "Sunday",
    description:
      "The central weekly worship service of the church, featuring praise and worship, the preaching of God's Word, prayer, and spiritual fellowship. It is a time for the entire church family to gather and worship God together.",
    coverUrl: img(18),
    isLiveNow: true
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
    coverUrl: img(19)
  },
  {
    id: "mf-2",
    title: "Sound Apostolic Teachings",
    category: "Scripture Deep Dive",
    emoji: "📖",
    description:
      "A programme dedicated to biblical teaching and deeper understanding of God's Word. Explore Scripture, Christian doctrine, faith, and practical lessons that help believers grow spiritually and apply God's Word to everyday life.",
    coverUrl: img(20)
  },
  {
    id: "mf-3",
    title: "Prophetic Prayer & Deliverance",
    category: "Prayers & Devotions",
    emoji: "🙏",
    description:
      "A powerful prayer-focused programme bringing believers together in prayer, intercession, thanksgiving, and spiritual encouragement. It provides an opportunity for listeners to seek God's presence, stand in faith, and pray for families, communities, and personal needs.",
    coverUrl: img(21)
  }
];

export const MORE_PROGRAMMES: Ministry[] = [
  {
    id: "mp-1",
    title: "The Great Banquet",
    category: "Teaching & Encouragement",
    description: "A spiritual feast of God's Word and Christian encouragement.",
    coverUrl: img(0)
  },
  {
    id: "mp-2",
    title: "Sauti Ya Mwokozi",
    category: "Gospel Teaching",
    description: "Sharing the voice and message of the Saviour through Gospel teaching and encouragement.",
    coverUrl: img(1)
  },
  {
    id: "mp-3",
    title: "Ekondere",
    category: "Encouragement",
    description: "Uplifting Christian content designed to strengthen and encourage believers.",
    coverUrl: img(2)
  },
  {
    id: "mp-4",
    title: "The Salvation Call",
    category: "Evangelism",
    description: "A programme calling people to salvation, repentance, faith, and a relationship with Jesus Christ.",
    coverUrl: img(3)
  },
  {
    id: "mp-5",
    title: "Leaning on God",
    category: "Faith & Trust",
    description: "Encouraging believers to trust and depend on God through every season of life.",
    coverUrl: img(6)
  },
  {
    id: "mp-6",
    title: "Muvubuka Wezimbé",
    category: "Youth Ministry",
    description: "A youth-focused programme addressing faith, life, challenges, and the spiritual growth of young people.",
    coverUrl: img(7)
  },
  {
    id: "mp-7",
    title: "Girl Child in Christ",
    category: "Women & Girls Ministry",
    description: "Empowering and guiding the girl child through biblical values, Christian character, and faith.",
    coverUrl: img(8)
  },
  {
    id: "mp-8",
    title: "Olugendo Lwomutambuze",
    category: "Christian Journey",
    description: "Encouragement for believers on their journey and walk with God.",
    coverUrl: img(12)
  },
  {
    id: "mp-9",
    title: "Ebyafayo Bya Baibuli",
    category: "Bible Stories",
    description: "Exploring Bible stories, characters, events, and the lessons they teach us today.",
    coverUrl: img(13)
  },
  {
    id: "mp-10",
    title: "Praise Time",
    category: "Worship & Praise",
    description: "A joyful time of Gospel music, worship, praise, and thanksgiving.",
    coverUrl: img(15)
  },
  {
    id: "mp-11",
    title: "Prayer Session",
    category: "Prayer & Intercession",
    description: "A dedicated time for prayer, intercession, thanksgiving, and seeking God's guidance.",
    coverUrl: img(4)
  },
  {
    id: "mp-12",
    title: "Youth Service",
    category: "Youth Ministry",
    description: "Christian teaching, worship, prayer, and fellowship specifically designed for young people.",
    coverUrl: img(10)
  },
  {
    id: "mp-13",
    title: "Children's Service",
    category: "Children's Ministry",
    description: "Bible lessons, worship, stories, and Christian teachings designed to help children grow in faith.",
    coverUrl: img(17)
  },
  {
    id: "mp-14",
    title: "Main Service",
    category: "Worship Service",
    description: "The main weekly worship experience featuring praise, worship, preaching, prayer, and fellowship.",
    coverUrl: img(18)
  }
];

export const PLAYLIST_SECTIONS: PlaylistSection[] = [
  {
    id: "pl-1",
    title: "Gospel Music & Worship",
    emoji: "🎵",
    description:
      "Enjoy uplifting Gospel songs, worship music, praise, hymns, and melodies that create an atmosphere of thanksgiving and devotion.",
    coverUrl: img(22)
  },
  {
    id: "pl-2",
    title: "Sermons & Biblical Teachings",
    emoji: "📖",
    description:
      "Listen to powerful sermons, Bible teachings, and messages that provide spiritual guidance and help you understand and apply God's Word.",
    coverUrl: img(23)
  },
  {
    id: "pl-3",
    title: "Prayer & Devotion",
    emoji: "🙏",
    description:
      "Spend time in prayer, intercession, and devotion through selected prayer sessions and spiritual programmes designed to strengthen your relationship with God.",
    coverUrl: img(24)
  },
  {
    id: "pl-4",
    title: "Family & Generational Programmes",
    emoji: "👨‍👩‍👧‍👦",
    description:
      "Discover content created for different generations, including Youth Service, Children's Service, Girl Child in Christ, and programmes addressing family and everyday Christian life.",
    coverUrl: img(25)
  },
  {
    id: "pl-5",
    title: "Gospel & Christian Programmes",
    emoji: "🌍",
    description:
      "Explore programmes such as Sauti Ya Mwokozi, The Salvation Call, The Great Banquet, Leaning on God, Muvubuka Wezimbé, Ebyafayo Bya Baibuli, and many others.",
    coverUrl: img(26)
  },
  {
    id: "pl-6",
    title: "Listen, Worship & Be Blessed",
    emoji: "🔊",
    description:
      "Whether you are at home, travelling, working, or spending time in prayer, the Radio TCC Playlist provides Christian content to keep you spiritually encouraged.",
    coverUrl: img(27)
  }
];

export const PODCAST_SECTIONS: PlaylistSection[] = [
  {
    id: "pc-1",
    title: "Sermons & Messages",
    emoji: "🎙️",
    description:
      "Listen to recorded sermons and powerful messages from church services and ministry programmes designed to strengthen your faith and encourage your spiritual journey.",
    coverUrl: img(28)
  },
  {
    id: "pc-2",
    title: "Bible Teachings",
    emoji: "📖",
    description:
      "Explore deeper teachings from God's Word, biblical studies, Christian principles, and practical lessons that help believers understand and apply Scripture.",
    coverUrl: img(29)
  },
  {
    id: "pc-3",
    title: "Prayer & Spiritual Encouragement",
    emoji: "🙏",
    description:
      "Access prayer sessions, devotionals, testimonies, and messages of hope that encourage you to seek God and remain strong in faith.",
    coverUrl: img(30)
  },
  {
    id: "pc-4",
    title: "Christian Conversations",
    emoji: "👥",
    description:
      "Listen to meaningful discussions, interviews, and conversations covering faith, family, youth, relationships, Christian living, and everyday challenges from a biblical perspective.",
    coverUrl: img(31)
  },
  {
    id: "pc-5",
    title: "Gospel & Worship",
    emoji: "🎵",
    description:
      "Enjoy selected worship sessions, praise moments, Gospel music discussions, and inspirational content that draws hearts closer to God.",
    coverUrl: img(0)
  },
  {
    id: "pc-6",
    title: "Listen Anytime",
    emoji: "📚",
    description:
      "With the Radio TCC Podcast collection, you can revisit your favourite messages, catch up on programmes you missed, and continue learning and growing wherever you are.",
    coverUrl: img(1)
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
