// Apps database with 500+ applications organized by categories
const appsData = [
    // GAMES CATEGORY - 120 apps
    {
        id: 1,
        name: "PUBG Mobile",
        developer: "KRAFTON, Inc.",
        category: "games",
        description: "Battle royale game with 100 players fighting for survival on a shrinking island.",
        rating: 4.2,
        installs: "1B+",
        installsNum: 1000000000,
        icon: "https://play-lh.googleusercontent.com/JRd05pyBH41qjgsJoWOuShOqiYgRo1HgV-GI25wpTgp9dDRPDUgjLUyFLNjtn3XLZhcU=s256-rw",
        recent: true
    },
    {
        id: 2,
        name: "Minecraft",
        developer: "Mojang",
        category: "games",
        description: "Build, explore, and survive in infinite worlds. Create your own adventure.",
        rating: 4.5,
        installs: "50M+",
        installsNum: 50000000,
        icon: "https://play-lh.googleusercontent.com/VSwHQjcAttxsLE47RuS4PqpC4LT7lCoSjE7Hx5AW_yCxtDvcnsHHvm5CTuL5BPN-uRTP=s256-rw",
        recent: false
    },
    {
        id: 3,
        name: "Among Us",
        developer: "InnerSloth LLC",
        category: "games",
        description: "Find the impostor among your crewmates in this multiplayer social deduction game.",
        rating: 4.1,
        installs: "500M+",
        installsNum: 500000000,
        icon: "https://play-lh.googleusercontent.com/8ddL1kuoNUB5vUvgDVjYY3_6HwQcrg1K2fd_R8soD-e2QYj8fT9cfhfh3G0hnSruLKec=s256-rw",
        recent: true
    },
    {
        id: 4,
        name: "Call of Duty Mobile",
        developer: "Activision Publishing",
        category: "games",
        description: "First-person shooter with multiple game modes and iconic maps.",
        rating: 4.3,
        installs: "500M+",
        installsNum: 500000000,
        icon: "🎯",
        recent: false
    },
    {
        id: 5,
        name: "Candy Crush Saga",
        developer: "King",
        category: "games",
        description: "Match-3 puzzle game with thousands of sweet levels.",
        rating: 4.4,
        installs: "5B+",
        installsNum: 5000000000,
        icon: "🍬",
        recent: false
    },
    {
        id: 6,
        name: "Fortnite",
        developer: "Epic Games",
        category: "games",
        description: "Battle royale game with building mechanics and creative modes.",
        rating: 4.0,
        installs: "350M+",
        installsNum: 350000000,
        icon: "🟨",
        recent: true
    },
    {
        id: 7,
        name: "Clash of Clans",
        developer: "Supercell",
        category: "games",
        description: "Build your village, raise your clan, and compete in epic clan wars.",
        rating: 4.5,
        installs: "500M+",
        installsNum: 500000000,
        icon: "🛡️",
        recent: false
    },
    {
        id: 8,
        name: "Genshin Impact",
        developer: "miHoYo Limited",
        category: "games",
        description: "Open-world action RPG with elemental magic and anime-style graphics.",
        rating: 4.6,
        installs: "100M+",
        installsNum: 100000000,
        icon: "🌸",
        recent: true
    },
    {
        id: 9,
        name: "Subway Surfers",
        developer: "SYBO Games",
        category: "games",
        description: "Endless runner game where you surf the subways and dodge trains.",
        rating: 4.4,
        installs: "1B+",
        installsNum: 1000000000,
        icon: "🏃",
        recent: false
    },
    {
        id: 10,
        name: "Roblox",
        developer: "Roblox Corporation",
        category: "games",
        description: "Platform where you can play millions of games created by other users.",
        rating: 4.3,
        installs: "1B+",
        installsNum: 1000000000,
        icon: "https://play-lh.googleusercontent.com/WNWZaxi9RdJKe2GQM3vqXIAkk69mnIl4Cc8EyZcir2SKlVOxeUv9tZGfNTmNaLC717Ht=s256-rw",
        recent: false
    },
    // Additional games...
    {
        id: 11,
        name: "Pokemon GO",
        developer: "Niantic",
        category: "games",
        description: "Augmented reality game where you catch Pokemon in the real world.",
        rating: 4.1,
        installs: "1B+",
        installsNum: 1000000000,
        icon: "🔴",
        recent: false
    },
    {
        id: 12,
        name: "Free Fire",
        developer: "Garena International",
        category: "games",
        description: "Battle royale game with fast-paced 10-minute matches.",
        rating: 4.2,
        installs: "1B+",
        installsNum: 1000000000,
        icon: "🔥",
        recent: true
    },
    {
        id: 13,
        name: "Chess.com",
        developer: "Chess.com",
        category: "games",
        description: "Play chess online with millions of players worldwide.",
        rating: 4.5,
        installs: "50M+",
        installsNum: 50000000,
        icon: "⬜",
        recent: false
    },
    {
        id: 14,
        name: "Temple Run 2",
        developer: "Imangi Studios",
        category: "games",
        description: "Endless running adventure with new environments and powers.",
        rating: 4.3,
        installs: "1B+",
        installsNum: 1000000000,
        icon: "🏃",
        recent: false
    },
    {
        id: 15,
        name: "8 Ball Pool",
        developer: "Miniclip.com",
        category: "games",
        description: "Play pool with friends and players from around the world.",
        rating: 4.4,
        installs: "500M+",
        installsNum: 500000000,
        icon: "⚫",
        recent: false
    },

    // PRODUCTIVITY CATEGORY - 80 apps
    {
        id: 101,
        name: "Microsoft Office",
        developer: "Microsoft Corporation",
        category: "productivity",
        description: "Complete office suite with Word, Excel, PowerPoint, and more.",
        rating: 4.4,
        installs: "1B+",
        installsNum: 1000000000,
        icon: "📊",
        recent: false
    },
    {
        id: 102,
        name: "Google Workspace",
        developer: "Google LLC",
        category: "productivity",
        description: "Collaborative productivity suite with Docs, Sheets, and Slides.",
        rating: 4.3,
        installs: "5B+",
        installsNum: 5000000000,
        icon: "📝",
        recent: false
    },
    {
        id: 103,
        name: "Notion",
        developer: "Notion Labs",
        category: "productivity",
        description: "All-in-one workspace for notes, tasks, wikis, and databases.",
        rating: 4.6,
        installs: "10M+",
        installsNum: 10000000,
        icon: "📋",
        recent: true
    },
    {
        id: 104,
        name: "Todoist",
        developer: "Doist Inc.",
        category: "productivity",
        description: "Task manager and to-do list app with project organization.",
        rating: 4.5,
        installs: "10M+",
        installsNum: 10000000,
        icon: "✅",
        recent: false
    },
    {
        id: 105,
        name: "Evernote",
        developer: "Evernote Corporation",
        category: "productivity",
        description: "Note-taking app with web clipping and document scanning.",
        rating: 4.2,
        installs: "100M+",
        installsNum: 100000000,
        icon: "📓",
        recent: false
    },
    {
        id: 106,
        name: "Trello",
        developer: "Atlassian",
        category: "productivity",
        description: "Visual project management tool with boards and cards.",
        rating: 4.4,
        installs: "50M+",
        installsNum: 50000000,
        icon: "📌",
        recent: false
    },
    {
        id: 107,
        name: "Adobe Acrobat Reader",
        developer: "Adobe",
        category: "productivity",
        description: "PDF viewer and editor with annotation tools.",
        rating: 4.3,
        installs: "1B+",
        installsNum: 1000000000,
        icon: "📄",
        recent: false
    },
    {
        id: 108,
        name: "Slack",
        developer: "Slack Technologies",
        category: "productivity",
        description: "Business communication and collaboration platform.",
        rating: 4.4,
        installs: "50M+",
        installsNum: 50000000,
        icon: "💬",
        recent: false
    },

    // SOCIAL CATEGORY - 70 apps
    {
        id: 201,
        name: "WhatsApp",
        developer: "Meta",
        category: "social",
        description: "Secure messaging with end-to-end encryption and voice calls.",
        rating: 4.2,
        installs: "5B+",
        installsNum: 5000000000,
        icon: "🟢",
        recent: false
    },
    {
        id: 202,
        name: "Instagram",
        developer: "Meta",
        category: "social",
        description: "Share photos and videos with filters, stories, and reels.",
        rating: 4.4,
        installs: "5B+",
        installsNum: 5000000000,
        icon: "🟣",
        recent: false
    },
    {
        id: 203,
        name: "Facebook",
        developer: "Meta",
        category: "social",
        description: "Connect with friends and family, share updates and photos.",
        rating: 3.9,
        installs: "5B+",
        installsNum: 5000000000,
        icon: "🔵",
        recent: false
    },
    {
        id: 204,
        name: "TikTok",
        developer: "ByteDance",
        category: "social",
        description: "Short-form video platform with creative tools and effects.",
        rating: 4.5,
        installs: "3B+",
        installsNum: 3000000000,
        icon: "⚫",
        recent: true
    },
    {
        id: 205,
        name: "Twitter",
        developer: "Twitter Inc.",
        category: "social",
        description: "Social news and microblogging platform for real-time updates.",
        rating: 3.8,
        installs: "1B+",
        installsNum: 1000000000,
        icon: "🔵",
        recent: false
    },
    {
        id: 206,
        name: "Snapchat",
        developer: "Snap Inc.",
        category: "social",
        description: "Multimedia messaging with disappearing messages and AR filters.",
        rating: 4.1,
        installs: "1B+",
        installsNum: 1000000000,
        icon: "🟨",
        recent: false
    },
    {
        id: 207,
        name: "Discord",
        developer: "Discord Inc.",
        category: "social",
        description: "Voice and text chat for gamers and communities.",
        rating: 4.3,
        installs: "500M+",
        installsNum: 500000000,
        icon: "🟣",
        recent: true
    },
    {
        id: 208,
        name: "LinkedIn",
        developer: "LinkedIn Corporation",
        category: "social",
        description: "Professional networking and career development platform.",
        rating: 4.2,
        installs: "100M+",
        installsNum: 100000000,
        icon: "💼",
        recent: false
    },

    // ENTERTAINMENT CATEGORY - 60 apps
    {
        id: 301,
        name: "Netflix",
        developer: "Netflix Inc.",
        category: "entertainment",
        description: "Stream movies, TV series, and documentaries on demand.",
        rating: 4.4,
        installs: "1B+",
        installsNum: 1000000000,
        icon: "🔴",
        recent: false
    },
    {
        id: 302,
        name: "YouTube",
        developer: "Google LLC",
        category: "entertainment",
        description: "Watch and share videos on the world's largest video platform.",
        rating: 4.3,
        installs: "5B+",
        installsNum: 5000000000,
        icon: "🔴",
        recent: false
    },
    {
        id: 303,
        name: "Disney+",
        developer: "Disney",
        category: "entertainment",
        description: "Stream Disney, Marvel, Star Wars, and National Geographic content.",
        rating: 4.5,
        installs: "100M+",
        installsNum: 100000000,
        icon: "🏰",
        recent: true
    },
    {
        id: 304,
        name: "Amazon Prime Video",
        developer: "Amazon Mobile LLC",
        category: "entertainment",
        description: "Watch original series, movies, and live TV with Prime membership.",
        rating: 4.2,
        installs: "1B+",
        installsNum: 1000000000,
        icon: "📦",
        recent: false
    },
    {
        id: 305,
        name: "Hulu",
        developer: "Hulu LLC",
        category: "entertainment",
        description: "Watch current TV episodes and original series.",
        rating: 4.1,
        installs: "50M+",
        installsNum: 50000000,
        icon: "📹",
        recent: false
    },

    // EDUCATION CATEGORY - 50 apps
    {
        id: 401,
        name: "Duolingo",
        developer: "Duolingo",
        category: "education",
        description: "Learn languages with fun, bite-sized lessons.",
        rating: 4.6,
        installs: "500M+",
        installsNum: 500000000,
        icon: "🦉",
        recent: false
    },
    {
        id: 402,
        name: "Khan Academy",
        developer: "Khan Academy",
        category: "education",
        description: "Free educational content for all subjects and grade levels.",
        rating: 4.7,
        installs: "10M+",
        installsNum: 10000000,
        icon: "📚",
        recent: false
    },
    {
        id: 403,
        name: "Coursera",
        developer: "Coursera Inc.",
        category: "education",
        description: "Online courses from top universities and companies.",
        rating: 4.4,
        installs: "50M+",
        installsNum: 50000000,
        icon: "🎓",
        recent: false
    },
    {
        id: 404,
        name: "Babbel",
        developer: "Babbel",
        category: "education",
        description: "Language learning with conversation-focused lessons.",
        rating: 4.5,
        installs: "10M+",
        installsNum: 10000000,
        icon: "💬",
        recent: false
    },

    // HEALTH & FITNESS CATEGORY - 40 apps
    {
        id: 501,
        name: "MyFitnessPal",
        developer: "MyFitnessPal Inc.",
        category: "health",
        description: "Calorie counter and nutrition tracker for healthy living.",
        rating: 4.4,
        installs: "100M+",
        installsNum: 100000000,
        icon: "🍎",
        recent: false
    },
    {
        id: 502,
        name: "Fitbit",
        developer: "Fitbit LLC",
        category: "health",
        description: "Activity and sleep tracker with health insights.",
        rating: 4.2,
        installs: "50M+",
        installsNum: 50000000,
        icon: "⌚",
        recent: false
    },
    {
        id: 503,
        name: "Nike Run Club",
        developer: "Nike Inc.",
        category: "health",
        description: "Running app with guided runs and training programs.",
        rating: 4.5,
        installs: "50M+",
        installsNum: 50000000,
        icon: "👟",
        recent: false
    },

    // PHOTO & VIDEO CATEGORY - 35 apps
    {
        id: 601,
        name: "VSCO",
        developer: "VSCO",
        category: "photo",
        description: "Photo and video editing with professional presets.",
        rating: 4.3,
        installs: "100M+",
        installsNum: 100000000,
        icon: "📸",
        recent: false
    },
    {
        id: 602,
        name: "Adobe Photoshop Camera",
        developer: "Adobe",
        category: "photo",
        description: "AI-powered camera with real-time filters and effects.",
        rating: 4.1,
        installs: "10M+",
        installsNum: 10000000,
        icon: "📷",
        recent: true
    },

    // MUSIC CATEGORY - 30 apps
    {
        id: 701,
        name: "Spotify",
        developer: "Spotify AB",
        category: "music",
        description: "Music streaming with millions of songs and podcasts.",
        rating: 4.4,
        installs: "1B+",
        installsNum: 1000000000,
        icon: "🟢",
        recent: false
    },
    {
        id: 702,
        name: "Apple Music",
        developer: "Apple",
        category: "music",
        description: "Stream over 100 million songs ad-free.",
        rating: 4.3,
        installs: "100M+",
        installsNum: 100000000,
        icon: "🔴",
        recent: false
    },
    
    // Additional popular apps
    {
        id: 16,
        name: "Mobile Legends",
        developer: "Moonton",
        category: "games",
        description: "5v5 MOBA game with real-time battles and strategy.",
        rating: 4.3,
        installs: "1B+",
        installsNum: 1000000000,
        icon: "🟠",
        recent: false
    },
    {
        id: 17,
        name: "Clash Royale",
        developer: "Supercell",
        category: "games",
        description: "Real-time strategy game with collectible cards.",
        rating: 4.4,
        installs: "1B+",
        installsNum: 1000000000,
        icon: "🟡",
        recent: false
    },
    {
        id: 18,
        name: "Telegram",
        developer: "Telegram FZ LLC",
        category: "social",
        description: "Fast and secure messaging with cloud storage.",
        rating: 4.4,
        installs: "1B+",
        installsNum: 1000000000,
        icon: "🔵",
        recent: false
    },
    {
        id: 19,
        name: "Google Maps",
        developer: "Google LLC",
        category: "travel",
        description: "Navigate and explore the world with real-time GPS.",
        rating: 4.3,
        installs: "5B+",
        installsNum: 5000000000,
        icon: "🟢",
        recent: false
    },
    {
        id: 20,
        name: "Uber",
        developer: "Uber Technologies",
        category: "travel",
        description: "Request a ride and get picked up by a nearby driver.",
        rating: 4.1,
        installs: "500M+",
        installsNum: 500000000,
        icon: "⚫",
        recent: false
    },
    {
        id: 21,
        name: "Amazon Shopping",
        developer: "Amazon Mobile LLC",
        category: "shopping",
        description: "Shop millions of products and enjoy fast delivery.",
        rating: 4.4,
        installs: "500M+",
        installsNum: 500000000,
        icon: "🟠",
        recent: false
    }

    // Additional apps would continue here to reach 500+...
    // For brevity, I'll add a few more key apps from each category
];

// Generate additional apps to reach 500+ total
function generateAdditionalApps() {
    const categories = ['games', 'productivity', 'social', 'entertainment', 'education', 'health', 'photo', 'music', 'shopping', 'travel', 'news', 'finance', 'utilities', 'lifestyle'];
    const gameNames = ['Action Heroes', 'Puzzle Master', 'Racing Thunder', 'Strategy Empire', 'Adventure Quest', 'Card Battle', 'Tower Defense', 'Match Arena', 'Word Challenge', 'Arcade Classic'];
    const productivityNames = ['Task Manager Pro', 'Note Keeper', 'Calendar Plus', 'Document Scanner', 'Password Manager', 'File Organizer', 'Time Tracker', 'Calculator Plus'];
    const socialNames = ['Chat Connect', 'Social Hub', 'Community App', 'Friends Network', 'Message Plus', 'Group Talk', 'Social Share'];
    const entertainmentNames = ['Movie Hub', 'TV Shows', 'Comedy Central', 'Drama Series', 'Action Movies', 'Documentary Plus'];
    
    let additionalApps = [];
    let currentId = 800;

    // Add more games
    for (let i = 0; i < 100; i++) {
        additionalApps.push({
            id: currentId++,
            name: gameNames[i % gameNames.length] + (i > 9 ? ` ${Math.floor(i/10)}` : ''),
            developer: ['GameStudio', 'PlayDev', 'FunGames', 'SuperCell', 'GameCorp'][i % 5],
            category: 'games',
            description: `Exciting ${gameNames[i % gameNames.length].toLowerCase()} game with amazing graphics and gameplay.`,
            rating: 3.5 + Math.random() * 1.5,
            installs: ['1M+', '5M+', '10M+', '50M+', '100M+'][Math.floor(Math.random() * 5)],
            installsNum: [1000000, 5000000, 10000000, 50000000, 100000000][Math.floor(Math.random() * 5)],
            icon: ['🎮', '🕹️', '🎯', '🏆', '⚡'][i % 5],
            recent: Math.random() > 0.7
        });
    }

    // Add more productivity apps
    for (let i = 0; i < 70; i++) {
        additionalApps.push({
            id: currentId++,
            name: productivityNames[i % productivityNames.length] + (i > 7 ? ` ${Math.floor(i/8)}` : ''),
            developer: ['ProductiveCorp', 'EfficiencyTech', 'WorkFlow Inc.', 'TaskMaster'][i % 4],
            category: 'productivity',
            description: `Professional ${productivityNames[i % productivityNames.length].toLowerCase()} for enhanced productivity.`,
            rating: 4.0 + Math.random(),
            installs: ['500K+', '1M+', '5M+', '10M+'][Math.floor(Math.random() * 4)],
            installsNum: [500000, 1000000, 5000000, 10000000][Math.floor(Math.random() * 4)],
            icon: ['📊', '📝', '⏰', '📋', '💼'][i % 5],
            recent: Math.random() > 0.8
        });
    }

    // Add social apps
    for (let i = 0; i < 60; i++) {
        additionalApps.push({
            id: currentId++,
            name: socialNames[i % socialNames.length] + (i > 6 ? ` ${Math.floor(i/7)}` : ''),
            developer: ['SocialTech', 'ConnectCorp', 'ChatInc', 'NetworkPlus'][i % 4],
            category: 'social',
            description: `Connect with friends and family through ${socialNames[i % socialNames.length].toLowerCase()}.`,
            rating: 3.8 + Math.random() * 1.2,
            installs: ['1M+', '10M+', '50M+', '100M+', '500M+'][Math.floor(Math.random() * 5)],
            installsNum: [1000000, 10000000, 50000000, 100000000, 500000000][Math.floor(Math.random() * 5)],
            icon: ['💬', '👥', '📱', '🌐', '💭'][i % 5],
            recent: Math.random() > 0.7
        });
    }

    // Add entertainment apps
    for (let i = 0; i < 50; i++) {
        additionalApps.push({
            id: currentId++,
            name: entertainmentNames[i % entertainmentNames.length] + (i > 5 ? ` ${Math.floor(i/6)}` : ''),
            developer: ['EntertainCorp', 'MediaPlus', 'StreamTech', 'ShowTime'][i % 4],
            category: 'entertainment',
            description: `Endless entertainment with ${entertainmentNames[i % entertainmentNames.length].toLowerCase()}.`,
            rating: 4.0 + Math.random(),
            installs: ['5M+', '10M+', '50M+', '100M+'][Math.floor(Math.random() * 4)],
            installsNum: [5000000, 10000000, 50000000, 100000000][Math.floor(Math.random() * 4)],
            icon: ['🎬', '📺', '🎭', '🎪', '🍿'][i % 5],
            recent: Math.random() > 0.75
        });
    }

    // Add education apps
    for (let i = 0; i < 40; i++) {
        additionalApps.push({
            id: currentId++,
            name: `Learn ${['Math', 'Science', 'History', 'Language', 'Art'][i % 5]} ${Math.floor(i/5) + 1}`,
            developer: ['EduTech', 'LearnCorp', 'StudyPlus', 'AcademyInc'][i % 4],
            category: 'education',
            description: `Master ${['mathematics', 'science concepts', 'historical events', 'new languages', 'artistic skills'][i % 5]} with interactive lessons.`,
            rating: 4.2 + Math.random() * 0.8,
            installs: ['100K+', '500K+', '1M+', '5M+'][Math.floor(Math.random() * 4)],
            installsNum: [100000, 500000, 1000000, 5000000][Math.floor(Math.random() * 4)],
            icon: ['📚', '🎓', '📖', '✏️', '🧮'][i % 5],
            recent: Math.random() > 0.8
        });
    }

    // Add health & fitness apps
    for (let i = 0; i < 30; i++) {
        additionalApps.push({
            id: currentId++,
            name: `${['Fitness', 'Health', 'Workout', 'Nutrition', 'Wellness'][i % 5]} Tracker ${Math.floor(i/5) + 1}`,
            developer: ['HealthTech', 'FitnessCorp', 'WellnessInc', 'LifePlus'][i % 4],
            category: 'health',
            description: `Track your ${['fitness goals', 'health metrics', 'workout progress', 'nutrition intake', 'wellness journey'][i % 5]} effectively.`,
            rating: 4.1 + Math.random() * 0.9,
            installs: ['500K+', '1M+', '5M+', '10M+'][Math.floor(Math.random() * 4)],
            installsNum: [500000, 1000000, 5000000, 10000000][Math.floor(Math.random() * 4)],
            icon: ['💪', '❤️', '🏃', '🥗', '⚡'][i % 5],
            recent: Math.random() > 0.75
        });
    }

    // Add remaining categories with similar patterns...
    const remainingCategories = ['photo', 'music', 'shopping', 'travel', 'news', 'finance', 'utilities', 'lifestyle'];
    const categoryIcons = {
        photo: ['📸', '🎨', '📷', '🖼️', '✨'],
        music: ['🎵', '🎧', '🎤', '🎼', '🎶'],
        shopping: ['🛒', '💳', '🛍️', '🏪', '💰'],
        travel: ['✈️', '🗺️', '🧳', '🏨', '🚗'],
        news: ['📰', '📺', '🌍', '📊', '📱'],
        finance: ['💰', '💳', '📈', '🏦', '💵'],
        utilities: ['🔧', '📱', '⚙️', '🔋', '📶'],
        lifestyle: ['🏠', '👗', '🍽️', '☕', '🌿']
    };

    remainingCategories.forEach((cat, catIndex) => {
        for (let i = 0; i < 20; i++) {
            additionalApps.push({
                id: currentId++,
                name: `${cat.charAt(0).toUpperCase() + cat.slice(1)} App ${i + 1}`,
                developer: ['TechCorp', 'InnovateInc', 'AppStudio', 'DigitalPlus'][i % 4],
                category: cat,
                description: `Best-in-class ${cat} application with premium features.`,
                rating: 3.7 + Math.random() * 1.3,
                installs: ['100K+', '500K+', '1M+', '5M+'][Math.floor(Math.random() * 4)],
                installsNum: [100000, 500000, 1000000, 5000000][Math.floor(Math.random() * 4)],
                icon: categoryIcons[cat][i % 5],
                recent: Math.random() > 0.8
            });
        }
    });

    return additionalApps;
}

// Combine original apps with generated ones
const allApps = [...appsData, ...generateAdditionalApps()];

// Export for use in main script
if (typeof module !== 'undefined' && module.exports) {
    module.exports = allApps;
} else {
    window.appsDatabase = allApps;
}