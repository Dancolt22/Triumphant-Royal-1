/*
 * Global Church metadata configuration.
 * Contains base naming, addresses, dynamic vision pillars, pastoral information,
 * schedule of weekly & monthly services, departments, and active theme scriptures.
 */
export const CHURCH = {
  name: 'Triumphant Royal Generation Christian Centre',
  subtitle: 'Grace and Faith Tabernacle',
  tagline: 'Welcome to the Family',
  about:
    'Triumphant Royal Generation Christian Centre is more than a church—it is a home where you belong and where your faith comes alive. We are committed to the undiluted Word of God and a community of believers ready to embrace you with open arms.',
  
  /* Core vision points derived from the scriptures and mission goals */
  vision: [
    'To ensure the truth we are mandated to preach from the Bible is preserved without dilution.',
    'To remain among the end time churches that stay Heaven conscious.',
  ],
  
  /* Details for the leadership cards section */
  leadership: {
    name: 'Pastor Christian C. & Pastor Mrs. Josephine Nwachukwu',
    title: 'General Overseer & Co-Pastor',
    quote: 'Leading the flock with love, wisdom, and an unwavering commitment to the undiluted Word of God.',
    description: 'Together, their combined pastoral leadership and intercessory ministry serve as a strong, faithful pillar of grace for the entire church family. They are dedicated to building a heaven-conscious, vibrant community of believers rooted in holiness, faith, and the power of prayer.',
    image: '/pastors.jpg',
  },
  
  /* General contact information details */
  address: '19 Akinbi Close, By Sege Bus Stop, Ijaiye Ojokoro, Lagos State.',
  phone: ['08033128532', '09030274016'],
  email: 'TriumphantRoyalGeneration@gmail.com',
  
  /* Scheduled service times */
  services: {
    weekly: [
      { day: 'Tuesday', name: 'Bible Study', time: '6:00 PM' },
      { day: 'Thursday', name: 'Hour of Freedom', time: '9:00 AM' },
      { day: 'Thursday', name: 'Counselling & Prayers', time: '12:00 PM' },
      { day: 'Sunday', name: 'Sunday School', time: '8:00 AM' },
    ],
    monthly: [
      { week: 'First Sunday', name: 'Praise Sunday' },
      { week: 'Second Sunday', name: 'Welfare Sunday' },
      { week: 'Third Sunday', name: 'Warfare Service — Taking It By Force' },
      { week: 'Last Sunday', name: 'Anointing Service' },
    ],
  },
  
  /* Online giving / bank transfer details */
  giving: {
    bank: 'Zenith Bank',
    accountNumber: '1014942029',
    accountName: 'Triumphant Royal Generation Christian Centre',
  },

  /* Active working ministries/departments in the church */
  departments: ['Prayer', 'Sanitation', 'Media', 'Choir', 'Ushering'],
  
  /* Main foundation scriptural focus */
  themeScripture: { book: 'Hebrews', chapter: 13, verse: 8, text: 'Jesus Christ the same yesterday, and to day, and for ever.' },
  declaration: 'Jesus Christ is Lord',
  importantMessage: 'Without holiness, no eye shall see the Lord.',
};

/*
 * Curated list of scriptures categorized by human emotional or spiritual needs.
 * Used by the LivingScripture component to dynamically cycle through encouragement.
 */
export const LIVING_SCRIPTURE_VERSES = [
  // — When You Feel Down / Discouraged —
  { category: 'When you feel down', ref: 'Psalm 34:18', text: 'The LORD is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.' },
  { category: 'When you feel down', ref: 'Psalm 42:11', text: 'Why art thou cast down, O my soul? and why art thou disquieted within me? hope thou in God: for I shall yet praise him.' },
  { category: 'When you feel down', ref: 'Psalm 147:3', text: 'He healeth the broken in heart, and bindeth up their wounds.' },
  { category: 'When you feel down', ref: 'Matthew 5:4', text: 'Blessed are they that mourn: for they shall be comforted.' },
  { category: 'When you feel down', ref: 'Psalm 30:5', text: 'Weeping may endure for a night, but joy cometh in the morning.' },
  { category: 'When you feel down', ref: 'Psalm 55:22', text: 'Cast thy burden upon the LORD, and he shall sustain thee: he shall never suffer the righteous to be moved.' },
  { category: 'When you feel down', ref: 'Psalm 34:17', text: 'The righteous cry, and the LORD heareth, and delivereth them out of all their troubles.' },
  { category: 'When you feel down', ref: 'Isaiah 61:1', text: 'The Spirit of the Lord GOD is upon me; because the LORD hath anointed me to preach good tidings unto the meek; he hath sent me to bind up the brokenhearted.' },
  { category: 'When you feel down', ref: 'Psalm 40:1-2', text: 'I waited patiently for the LORD; and he inclined unto me, and heard my cry. He brought me up also out of an horrible pit.' },
  { category: 'When you feel down', ref: 'Psalm 126:5', text: 'They that sow in tears shall reap in joy.' },

  // — When You Feel Anxious / Worried —
  { category: 'When you feel anxious', ref: 'Philippians 4:6-7', text: 'Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God. And the peace of God, which passeth all understanding, shall keep your hearts and minds.' },
  { category: 'When you feel anxious', ref: 'Matthew 6:34', text: 'Take therefore no thought for the morrow: for the morrow shall take thought for the things of itself.' },
  { category: 'When you feel anxious', ref: 'John 14:27', text: 'Peace I leave with you, my peace I give unto you: not as the world giveth, give I unto you. Let not your heart be troubled, neither let it be afraid.' },
  { category: 'When you feel anxious', ref: 'Psalm 56:3', text: 'What time I am afraid, I will trust in thee.' },
  { category: 'When you feel anxious', ref: '2 Timothy 1:7', text: 'For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.' },
  { category: 'When you feel anxious', ref: 'Psalm 94:19', text: 'In the multitude of my thoughts within me thy comforts delight my soul.' },
  { category: 'When you feel anxious', ref: 'Matthew 11:28', text: 'Come unto me, all ye that labour and are heavy laden, and I will give you rest.' },
  { category: 'When you feel anxious', ref: 'Psalm 34:4', text: 'I sought the LORD, and he heard me, and delivered me from all my fears.' },
  { category: 'When you feel anxious', ref: '1 Peter 5:7', text: 'Casting all your care upon him; for he careth for you.' },
  { category: 'When you feel anxious', ref: 'Proverbs 12:25', text: 'Heaviness in the heart of man maketh it stoop: but a good word maketh it glad.' },

  // — When You Feel Weak / Tired —
  { category: 'When you feel weak', ref: 'Isaiah 40:31', text: 'But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary.' },
  { category: 'When you feel weak', ref: '2 Corinthians 12:9', text: 'My grace is sufficient for thee: for my strength is made perfect in weakness.' },
  { category: 'When you feel weak', ref: 'Nehemiah 8:10', text: 'The joy of the LORD is your strength.' },
  { category: 'When you feel weak', ref: 'Psalm 73:26', text: 'My flesh and my heart faileth: but God is the strength of my heart, and my portion for ever.' },
  { category: 'When you feel weak', ref: 'Psalm 29:11', text: 'The LORD will give strength unto his people; the LORD will bless his people with peace.' },
  { category: 'When you feel weak', ref: 'Psalm 138:3', text: 'In the day when I cried thou answeredst me, and strengthenedst me with strength in my soul.' },
  { category: 'When you feel weak', ref: 'Psalm 84:7', text: 'They go from strength to strength, every one of them in Zion appeareth before God.' },
  { category: 'When you feel weak', ref: 'Psalm 18:32', text: 'It is God that girdeth me with strength, and maketh my way perfect.' },
  { category: 'When you feel weak', ref: 'Psalm 105:4', text: 'Seek the LORD, and his strength: seek his face evermore.' },
  { category: 'When you feel weak', ref: 'Psalm 27:1', text: 'The LORD is my light and my salvation; whom shall I fear? the LORD is the strength of my life.' },

  // — When You Need Courage —
  { category: 'When you need courage', ref: 'Joshua 1:9', text: 'Be strong and of a good courage; be not afraid, neither be thou dismayed: for the LORD thy God is with thee whithersoever thou goest.' },
  { category: 'When you need courage', ref: 'Deuteronomy 31:6', text: 'Be strong and of a good courage, fear not, nor be afraid of them: for the LORD thy God, he it is that doth go with thee.' },
  { category: 'When you need courage', ref: 'Psalm 31:24', text: 'Be of good courage, and he shall strengthen your heart, all ye that hope in the LORD.' },
  { category: 'When you need courage', ref: 'Isaiah 41:13', text: 'I the LORD thy God will hold thy right hand, saying unto thee, Fear not; I will help thee.' },
  { category: 'When you need courage', ref: 'Psalm 27:14', text: 'Wait on the LORD: be of good courage, and he shall strengthen thine heart.' },
  { category: 'When you need courage', ref: '1 Chronicles 28:20', text: 'Be strong and of good courage, and do it: fear not, nor be dismayed: for the LORD God will not fail thee.' },
  { category: 'When you need courage', ref: 'Isaiah 43:2', text: 'When thou passest through the waters, I will be with thee; and through the rivers, they shall not overflow thee.' },
  { category: 'When you need courage', ref: 'Psalm 118:6', text: 'The LORD is on my side; I will not fear: what can man do unto me?' },
  { category: 'When you need courage', ref: 'Psalm 16:8', text: 'I have set the LORD always before me: because he is at my right hand, I shall not be moved.' },
  { category: 'When you need courage', ref: 'Haggai 2:4', text: 'Be strong, all ye people of the land, saith the LORD, and work: for I am with you.' },

  // — When You Need Hope —
  { category: 'When you need hope', ref: 'Jeremiah 29:11', text: 'I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end.' },
  { category: 'When you need hope', ref: 'Lamentations 3:22-23', text: 'It is of the LORD\'s mercies that we are not consumed, because his compassions fail not. They are new every morning.' },
  { category: 'When you need hope', ref: 'Psalm 62:5', text: 'My soul, wait thou only upon God; for my expectation is from him.' },
  { category: 'When you need hope', ref: 'Psalm 130:7', text: 'Let Israel hope in the LORD: for with the LORD there is mercy, and with him is plenteous redemption.' },
  { category: 'When you need hope', ref: 'Romans 15:13', text: 'Now the God of hope fill you with all joy and peace in believing, that ye may abound in hope.' },
  { category: 'When you need hope', ref: 'Psalm 39:7', text: 'And now, Lord, what wait I for? my hope is in thee.' },
  { category: 'When you need hope', ref: 'Psalm 71:5', text: 'For thou art my hope, O Lord GOD: thou art my trust from my youth.' },
  { category: 'When you need hope', ref: 'Psalm 119:114', text: 'Thou art my hiding place and my shield: I hope in thy word.' },
  { category: 'When you need hope', ref: 'Isaiah 49:23', text: 'They shall not be ashamed that wait for me.' },
  { category: 'When you need hope', ref: 'Psalm 146:5', text: 'Happy is he that hath the God of Jacob for his help, whose hope is in the LORD his God.' },

  // — When You Need Faith —
  { category: 'When you need faith', ref: 'Hebrews 11:1', text: 'Now faith is the substance of things hoped for, the evidence of things not seen.' },
  { category: 'When you need faith', ref: 'Mark 11:24', text: 'What things soever ye desire, when ye pray, believe that ye receive them, and ye shall have them.' },
  { category: 'When you need faith', ref: 'Matthew 17:20', text: 'If ye have faith as a grain of mustard seed, nothing shall be impossible unto you.' },
  { category: 'When you need faith', ref: '2 Corinthians 5:7', text: 'For we walk by faith, not by sight.' },
  { category: 'When you need faith', ref: 'Hebrews 11:6', text: 'Without faith it is impossible to please him: for he that cometh to God must believe that he is.' },
  { category: 'When you need faith', ref: 'Mark 9:24', text: 'Lord, I believe; help thou mine unbelief.' },
  { category: 'When you need faith', ref: 'James 1:6', text: 'Let him ask in faith, nothing wavering. For he that wavereth is like a wave of the sea driven with the wind and tossed.' },
  { category: 'When you need faith', ref: '1 John 5:4', text: 'This is the victory that overcometh the world, even our faith.' },
  { category: 'When you need faith', ref: 'Romans 10:17', text: 'So then faith cometh by hearing, and hearing by the word of God.' },
  { category: 'When you need faith', ref: 'Psalm 112:7', text: 'He shall not be afraid of evil tidings: his heart is fixed, trusting in the LORD.' },

  // — When You Feel Lonely —
  { category: 'When you feel lonely', ref: 'Psalm 23:4', text: 'Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me.' },
  { category: 'When you feel lonely', ref: 'Hebrews 13:5', text: 'I will never leave thee, nor forsake thee.' },
  { category: 'When you feel lonely', ref: 'Psalm 68:6', text: 'God setteth the solitary in families.' },
  { category: 'When you feel lonely', ref: 'Matthew 28:20', text: 'Lo, I am with you alway, even unto the end of the world.' },
  { category: 'When you feel lonely', ref: 'Psalm 27:10', text: 'When my father and my mother forsake me, then the LORD will take me up.' },
  { category: 'When you feel lonely', ref: 'Deuteronomy 31:8', text: 'The LORD, he it is that doth go before thee; he will not fail thee, neither forsake thee.' },
  { category: 'When you feel lonely', ref: 'Psalm 145:18', text: 'The LORD is nigh unto all them that call upon him, to all that call upon him in truth.' },
  { category: 'When you feel lonely', ref: 'Psalm 139:7-8', text: 'Whither shall I go from thy spirit? or whither shall I flee from thy presence? If I ascend up into heaven, thou art there.' },
  { category: 'When you feel lonely', ref: 'John 14:18', text: 'I will not leave you comfortless: I will come to you.' },
  { category: 'When you feel lonely', ref: 'Psalm 34:15', text: 'The eyes of the LORD are upon the righteous, and his ears are open unto their cry.' },

  // — When You Need Peace —
  { category: 'When you need peace', ref: 'John 16:33', text: 'These things I have spoken unto you, that in me ye might have peace. In the world ye shall have tribulation: but be of good cheer; I have overcome the world.' },
  { category: 'When you need peace', ref: 'Colossians 3:15', text: 'Let the peace of God rule in your hearts, to the which also ye are called in one body; and be ye thankful.' },
  { category: 'When you need peace', ref: 'Psalm 37:11', text: 'The meek shall inherit the earth; and shall delight themselves in the abundance of peace.' },
  { category: 'When you need peace', ref: 'Romans 15:33', text: 'Now the God of peace be with you all.' },
  { category: 'When you need peace', ref: '2 Thessalonians 3:16', text: 'The Lord of peace himself give you peace always by all means.' },
  { category: 'When you need peace', ref: 'Psalm 4:8', text: 'I will both lay me down in peace, and sleep: for thou, LORD, only makest me dwell in safety.' },
  { category: 'When you need peace', ref: 'Psalm 85:8', text: 'I will hear what God the LORD will speak: for he will speak peace unto his people.' },
  { category: 'When you need peace', ref: 'Psalm 34:14', text: 'Depart from evil, and do good; seek peace, and pursue it.' },
  { category: 'When you need peace', ref: 'Psalm 55:18', text: 'He hath delivered my soul in peace from the battle that was against me.' },
  { category: 'When you need peace', ref: 'Psalm 29:11', text: 'The LORD will give strength unto his people; the LORD will bless his people with peace.' },

  // — When You Are Grateful —
  { category: 'When you are grateful', ref: '1 Thessalonians 5:18', text: 'In every thing give thanks: for this is the will of God in Christ Jesus concerning you.' },
  { category: 'When you are grateful', ref: 'Psalm 107:1', text: 'O give thanks unto the LORD, for he is good: for his mercy endureth for ever.' },
  { category: 'When you are grateful', ref: 'Psalm 100:4', text: 'Enter into his gates with thanksgiving, and into his courts with praise: be thankful unto him, and bless his name.' },
  { category: 'When you are grateful', ref: 'Psalm 136:1', text: 'O give thanks unto the LORD; for he is good: for his mercy endureth for ever.' },
  { category: 'When you are grateful', ref: 'Psalm 95:2', text: 'Let us come before his presence with thanksgiving, and make a joyful noise unto him.' },
  { category: 'When you are grateful', ref: 'Psalm 28:7', text: 'The LORD is my strength and my shield; my heart trusted in him, and I am helped: therefore my heart greatly rejoiceth.' },
  { category: 'When you are grateful', ref: 'Psalm 103:1-2', text: 'Bless the LORD, O my soul: and all that is within me, bless his holy name. Bless the LORD, O my soul, and forget not all his benefits.' },
  { category: 'When you are grateful', ref: 'Psalm 118:24', text: 'This is the day which the LORD hath made; we will rejoice and be glad in it.' },
  { category: 'When you are grateful', ref: 'Psalm 69:30', text: 'I will praise the name of God with a song, and will magnify him with thanksgiving.' },
  { category: 'When you are grateful', ref: 'Psalm 116:12', text: 'What shall I render unto the LORD for all his benefits toward me?' },

  // — When You Need Love —
  { category: 'When you need love', ref: 'John 3:16', text: 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.' },
  { category: 'When you need love', ref: 'Romans 8:38-39', text: 'Neither death, nor life, nor angels, nor principalities, nor powers, nor things present, nor things to come, shall be able to separate us from the love of God.' },
  { category: 'When you need love', ref: '1 John 4:8', text: 'He that loveth not knoweth not God; for God is love.' },
  { category: 'When you need love', ref: '1 John 4:19', text: 'We love him, because he first loved us.' },
  { category: 'When you need love', ref: 'Jeremiah 31:3', text: 'The LORD hath appeared of old unto me, saying, Yea, I have loved thee with an everlasting love.' },
  { category: 'When you need love', ref: 'Zephaniah 3:17', text: 'The LORD thy God in the midst of thee is mighty; he will save, he will rejoice over thee with joy.' },
  { category: 'When you need love', ref: 'Psalm 36:7', text: 'How excellent is thy lovingkindness, O God! therefore the children of men put their trust under the shadow of thy wings.' },
  { category: 'When you need love', ref: 'Psalm 63:3', text: 'Because thy lovingkindness is better than life, my lips shall praise thee.' },
  { category: 'When you need love', ref: '1 John 4:16', text: 'God is love; and he that dwelleth in love dwelleth in God, and God in him.' },
  { category: 'When you need love', ref: 'Psalm 136:26', text: 'O give thanks unto the God of heaven: for his mercy endureth for ever.' },

  // — Church Theme Scriptures —
  { category: 'Our foundation', ref: 'Hebrews 13:8', text: 'Jesus Christ the same yesterday, and to day, and for ever.' },
  { category: 'Our foundation', ref: 'Hebrews 12:14', text: 'Follow peace with all men, and holiness, without which no man shall see the Lord.' },
  { category: 'Our foundation', ref: 'Ephesians 2:8', text: 'For by grace are ye saved through faith; and that not of yourselves: it is the gift of God.' },
  { category: 'Our foundation', ref: '2 Corinthians 5:17', text: 'Therefore if any man be in Christ, he is a new creature: old things are passed away; behold, all things are become new.' },
  { category: 'Our foundation', ref: 'Romans 8:28', text: 'And we know that all things work together for good to them that love God, to them who are the called according to his purpose.' },
  { category: 'Our foundation', ref: 'Matthew 5:8', text: 'Blessed are the pure in heart: for they shall see God.' },
  { category: 'Our foundation', ref: 'Psalm 121:1-2', text: 'I will lift up mine eyes unto the hills, from whence cometh my help. My help cometh from the LORD.' },
  { category: 'Our foundation', ref: 'Philippians 4:13', text: 'I can do all things through Christ which strengtheneth me.' },
];

/*
 * External social presence profile links.
 * Defines target URL endpoints and status flags (active vs placeholder).
 */
export const SOCIAL_LINKS = {
  telegram: { url: 'https://t.me/+sM41sxdtMKwzNThk', active: true },
  whatsapp: { url: 'https://wa.me/2348033128532', active: true },
  facebook: { url: '#', active: false },
  instagram: { url: '#', active: false },
  youtube: { url: '#', active: false },
  tiktok: { url: '#', active: false },
};

