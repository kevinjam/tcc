import { Track, Show, PodcastEpisode } from "./types";

// Hotlinked URLs from mockup for matching design perfectly
export const IMAGES = {
  logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuCQ4D3d1iRBsELpI_reiN5BUD3aqK9DIObOEtDCD7kBw_h4devOpdhRVhY7K3gtJg0jJTe2FL5HpvmnfdxWLe5xNU-qddrrS-OyEQo3EUC8nWavWriA7w-WMveTeiEqYj4AY4WEL7hpQreHE2Y0nil20ybo21RqGDqyOu9jFl-PSxv_-5kTzJIdK4pjJQU-eZ-XtruIKobJIuN-jeDR2qS0x7W41iWZVOSFqQkQb-hpBE75gMEalNqeTjzcWcJGihQTaiP15QePDRg",
  stationArt: "https://lh3.googleusercontent.com/aida-public/AB6AXuBcX-Er6iMUr0N1D5xSpYn-L8-yRB9p27Hq5PuRvo0BdIB_QhuQ9-aqcWEnVfQpKW_7SB1E8o2IjDlmkTfSfS5ryxSbX9OoGaJo4XNkbkAO0gyZKZnnNsX3-SCIAZo3JBVyS4L_jUSsTMcFE1QrKfUidi7IcTaDt6y9GU0ddAkJAx5nkPJiv3wNffFTcMD6gae0rQXoP7NES6PrqCJAHGlOQRqGcIhMJNSLKTlDRq8omQszJLijb66qkE_KXxuef-5qOqA6dGsiDyA",
  albumDefault: "https://lh3.googleusercontent.com/aida-public/AB6AXuDWjezNYmQfo67RfI_SQrdxW3x5ZL4Y6RnShq7VvfzUG8AAG_C6Tww2dz7eQSlOAeG8kT-GUYtoQgkqmKE6t2_rqk1tuuuanwdlcfdodbOqp8yglAgIzu0qlQFGONF5xgoFcMpZxWl23JJGyphTbidvpXrFVyDKQOC0SBm-NLfUpL-hwe-H57ZGF9QHPetxHIa50u1dszxYWr0qcj4-OUNU4yciICOnJ72GFfRmQbuqPbpo6ncFd_S1WqchGVCmjmsR4tma9gQ0rpQ",
  hostDefault: "https://lh3.googleusercontent.com/aida-public/AB6AXuDML4mcUjRTYzV1eArkHre2olJF6bF68y8TCxePXd5nbVgLdgcwLkAyVL7FbpaK3Fza5iw_A0US1ls6YW-RIxMrJcU-5rmS1labGGI9AzHzzGwsxW-RZJpYsechIwsFLIZNM79llHjUQZ46FdNKH8T9m2v_ovIQ9lEyydJ_MM-NPtNMlzORYw3BjMdp0t11vjaJG0cxm2Iyop_xrywfEmz4rsievtCYtR3ahn-uWaZ3uKP-GoTyWtUCZNoOp6oJliAiCWWX5TN7MNM",
  footerDefault: "https://lh3.googleusercontent.com/aida-public/AB6AXuCR5riiSahHZHQz3v2F-Z0nIduF-K8kf3Q02jxG0bRLUCwUo0PzMfM8ZJHxW5sKtMcjsyw7-qkzSCpN7VPEeTBt5oK7O37Kk6KcmJa68E1nJT8O0743laWHA1QJQZZcV0Fpyz0pmY-nZGhA2azt9j-TrREnNisiLoFacXpr9N7ok_E28urOs29P7DTr5Rqv70Mb8e0-6VXzHQVSMCTs7Qo9TGg52B-MRJJTyCGc9AYS8M3Zjds6TiGeQq2-MFWK0rLCTeaBM8KHXRE"
};

export const LIVE_STREAM_URL = "https://stream.radiojar.com/3xdv7d8gmbpwv";

export const BROADCAST_DETAILS = {
  location: "Rubaga Road, Kampala, Uganda",
  email: "echurchtcc@gmail.com",
  phone: "+256 752 955 255",
  website: "www.trinitychristianchurch.org.ug"
};

export const RECENTLY_PLAYED: Track[] = [
  {
    id: "r1",
    title: "Amazing Grace",
    artist: "John Newton",
    duration: "4:15",
    coverUrl: IMAGES.albumDefault,
    playedAt: "10:15 AM"
  },
  {
    id: "r2",
    title: "Way Maker",
    artist: "Sinach",
    duration: "5:30",
    coverUrl: IMAGES.albumDefault,
    playedAt: "10:11 AM"
  },
  {
    id: "r3",
    title: "Blessed Be Your Name",
    artist: "Matt Redman",
    duration: "3:45",
    coverUrl: IMAGES.albumDefault,
    playedAt: "10:07 AM"
  },
  {
    id: "r4",
    title: "10,000 Reasons (Bless The Lord)",
    artist: "Matt Redman & Jonas Myrin",
    duration: "4:20",
    coverUrl: IMAGES.albumDefault,
    playedAt: "09:50 AM"
  },
  {
    id: "r5",
    title: "Reckless Love",
    artist: "Cory Asbury",
    duration: "5:10",
    coverUrl: IMAGES.albumDefault,
    playedAt: "09:42 AM"
  },
  {
    id: "r6",
    title: "How Great Is Our God",
    artist: "Chris Tomlin",
    duration: "4:05",
    coverUrl: IMAGES.albumDefault,
    playedAt: "09:34 AM"
  }
];

export const SCHEDULE: Show[] = [
  {
    id: "s1",
    title: "Morning Devotion & Praise",
    host: "Pastor Arthur & Sister Sarah",
    hostAvatar: IMAGES.hostDefault,
    timeStart: "06:00 AM",
    timeEnd: "08:00 AM",
    dayOfWeek: "Everyday",
    description: "Start your day with spiritual activation, early morning prayers, devotions, and pure worship."
  },
  {
    id: "s2",
    title: "Faith Builders Show",
    host: "Evangelist Luke",
    hostAvatar: IMAGES.hostDefault,
    timeStart: "08:00 AM",
    timeEnd: "10:00 AM",
    dayOfWeek: "Monday to Friday",
    description: "Deep dive teachings looking at biblical heroes and scriptural studies that anchor your daily trust in the Lord."
  },
  {
    id: "s3",
    title: "Gospel Hour",
    host: "Prophet Israel",
    hostAvatar: IMAGES.hostDefault,
    timeStart: "10:00 AM",
    timeEnd: "12:00 PM",
    dayOfWeek: "Monday to Saturday",
    description: "Powerful sermons, prophetic insights, and inspirational traditional and contemporary gospel music with Prophet Israel.",
    isLiveNow: true
  },
  {
    id: "s4",
    title: "Midday Inspiration",
    host: "Rachel",
    hostAvatar: IMAGES.hostDefault,
    timeStart: "12:00 PM",
    timeEnd: "02:00 PM",
    dayOfWeek: "Everyday",
    description: "The perfect companion for your afternoon. Encouragement messages, live requests, and high-energy worship songs."
  },
  {
    id: "s5",
    title: "The Word Alive",
    host: "Bishop Solomon",
    hostAvatar: IMAGES.hostDefault,
    timeStart: "02:00 PM",
    timeEnd: "04:00 PM",
    dayOfWeek: "Monday to Friday",
    description: "Systematic Bible teaching and open forums to discuss critical spiritual questions on your Christian journey."
  },
  {
    id: "s6",
    title: "Gospel Vibes",
    host: "DJ Grace",
    hostAvatar: IMAGES.hostDefault,
    timeStart: "04:00 PM",
    timeEnd: "07:00 PM",
    dayOfWeek: "Everyday",
    description: "Latest contemporary Christian hip-hop, Afro-gospel, dancehall, and uplifting gospel mixes to charge your night."
  },
  {
    id: "s7",
    title: "Heavenly Choirs",
    host: "Minister Evelyn",
    hostAvatar: IMAGES.hostDefault,
    timeStart: "07:00 PM",
    timeEnd: "09:00 PM",
    dayOfWeek: "Saturday & Sunday",
    description: "Relax with sacred choral harmonies, classical hymns, and majestic instrumental arrangements."
  },
  {
    id: "s8",
    title: "Night Mercy (Worship in the Dark)",
    host: "Sister Faith",
    hostAvatar: IMAGES.hostDefault,
    timeStart: "09:00 PM",
    timeEnd: "11:59 PM",
    dayOfWeek: "Everyday",
    description: "Quiet meditative keys, personal prayer guidance, healing testimonies, and peaceful worship to close your day."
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
