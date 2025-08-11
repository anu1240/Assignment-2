// Indian Art Forms Timeline Data
// Comprehensive historical data for the interactive timeline

const timelineData = [
    {
        id: 1,
        period: "Ancient Period",
        date: "3300 BCE - 500 BCE",
        title: "Indus Valley Civilization",
        description: "The earliest known urban culture of the Indian subcontinent, known for sophisticated city planning and artistic achievements.",
        artifacts: [
            {
                id: "dancing-girl",
                name: "Dancing Girl",
                icon: "fas fa-female",
                image: "src/assets/dancing girl.webp",
                description: "A bronze statuette discovered in Mohenjo-daro, representing a young female dancer. This artifact showcases the advanced metallurgical skills and artistic sensibilities of the Indus Valley people.",
                details: {
                    "Material": "Bronze",
                    "Height": "10.5 cm",
                    "Location": "Mohenjo-daro, Pakistan",
                    "Significance": "One of the finest examples of Indus Valley art, demonstrating sophisticated casting techniques and artistic expression."
                }
            },
            {
                id: "priest-king",
                name: "Priest-King",
                icon: "fas fa-crown",
                image: "src/assets/priest king.webp",
                description: "A steatite bust of a bearded man wearing a headband and armband, believed to represent a priest-king or deity. This artifact exemplifies the sophisticated stone carving techniques of the period.",
                details: {
                    "Material": "Steatite",
                    "Height": "17.5 cm",
                    "Location": "Mohenjo-daro, Pakistan",
                    "Significance": "Represents the social hierarchy and religious practices of the Indus Valley Civilization."
                }
            },
            {
                id: "seals",
                name: "Indus Valley Seals",
                icon: "fas fa-stamp",
                image: "src/assets/indus valley seals.webp",
                description: "Small stone seals with engraved designs, often featuring animals and undeciphered script. These seals were used for trade and administrative purposes.",
                details: {
                    "Material": "Steatite, Agate",
                    "Size": "2-3 cm",
                    "Purpose": "Trade, Administration",
                    "Significance": "Evidence of a sophisticated writing system and organized trade networks."
                }
            }
        ]
    },
    {
        id: 2,
        period: "Mauryan Period",
        date: "322 BCE - 185 BCE",
        title: "Mauryan Empire Art",
        description: "The first major empire in ancient India, known for monumental stone architecture and the spread of Buddhist art.",
        artifacts: [
            {
                id: "ashoka-pillar",
                name: "Ashoka Pillars",
                icon: "fas fa-columns",
                image: "src/assets/ashoka pillars.webp",
                description: "Monolithic stone pillars erected by Emperor Ashoka across the empire, featuring his edicts and the famous lion capital. These pillars represent the pinnacle of Mauryan stone carving.",
                details: {
                    "Material": "Sandstone",
                    "Height": "12-15 meters",
                    "Purpose": "Royal Edicts",
                    "Significance": "Symbol of imperial authority and the spread of Buddhist teachings."
                }
            },
            {
                id: "sanchi-stupa",
                name: "Sanchi Stupa",
                icon: "fas fa-dharmachakra",
                image: "src/assets/sanchi stupa.webp",
                description: "A hemispherical Buddhist monument containing relics of the Buddha. The stupa features elaborate gateways (toranas) with intricate carvings depicting Jataka tales.",
                details: {
                    "Material": "Stone, Brick",
                    "Diameter": "36.6 meters",
                    "Location": "Sanchi, Madhya Pradesh",
                    "Significance": "One of the oldest and most important Buddhist monuments in India."
                }
            },
            {
                id: "yakshi",
                name: "Didarganj Yakshi",
                icon: "fas fa-venus",
                image: "src/assets/didarganj yakshi.webp",
                description: "A life-size stone sculpture of a yakshi (nature spirit) discovered in Didarganj, Patna. This masterpiece demonstrates the refined sculptural techniques of the Mauryan period.",
                details: {
                    "Material": "Chunar Sandstone",
                    "Height": "1.63 meters",
                    "Style": "Mauryan Polish",
                    "Significance": "Exemplifies the distinctive Mauryan polish technique and naturalistic representation."
                }
            }
        ]
    },
    {
        id: 3,
        period: "Gupta Period",
        date: "320 CE - 550 CE",
        title: "Golden Age of Indian Art",
        description: "Considered the classical period of Indian art, marked by refined aesthetics, naturalistic forms, and the development of Hindu temple architecture.",
        artifacts: [
            {
                id: "buddha-sarnath",
                name: "Sarnath Buddha",
                icon: "fas fa-om",
                image: "src/assets/sarnath buddha.webp",
                description: "A seated Buddha statue from Sarnath, representing the Buddha's first sermon. This sculpture exemplifies the Gupta style with its serene expression and flowing drapery.",
                details: {
                    "Material": "Sandstone",
                    "Height": "1.6 meters",
                    "Location": "Sarnath, Uttar Pradesh",
                    "Significance": "Represents the ideal of the Gupta Buddha image, influencing Buddhist art across Asia."
                }
            },
            {
                id: "deogarh-temple",
                name: "Dashavatara Temple",
                icon: "fas fa-om",
                image: "src/assets/dashaavtara temple.webp",
                description: "One of the earliest Hindu temples with a shikhara (tower), dedicated to Vishnu. The temple features exquisite relief sculptures depicting the ten avatars of Vishnu.",
                details: {
                    "Material": "Stone",
                    "Style": "Nagara Architecture",
                    "Location": "Deogarh, Uttar Pradesh",
                    "Significance": "Prototype for later Hindu temple architecture in North India."
                }
            },
            {
                id: "ajanta-caves",
                name: "Ajanta Cave Paintings",
                icon: "fas fa-paint-brush",
                image: "src/assets/ajanta cave paintings.webp",
                description: "Rock-cut Buddhist cave temples with elaborate fresco paintings depicting Jataka tales and scenes from the Buddha's life. These paintings represent the pinnacle of ancient Indian painting.",
                details: {
                    "Material": "Fresco on Rock",
                    "Period": "2nd century BCE - 6th century CE",
                    "Location": "Ajanta, Maharashtra",
                    "Significance": "UNESCO World Heritage Site, masterpieces of ancient Indian painting."
                }
            }
        ]
    },
    {
        id: 4,
        period: "Medieval Period",
        date: "600 CE - 1200 CE",
        title: "Temple Architecture & Sculpture",
        description: "A period of magnificent temple construction across India, with regional styles developing distinct characteristics in architecture and sculpture.",
        artifacts: [
            {
                id: "khajuraho",
                name: "Khajuraho Temples",
                icon: "fas fa-landmark",
                image: "src/assets/khajuraho temple.webp",
                description: "A group of Hindu and Jain temples known for their intricate sculptures and erotic art. The temples showcase the Chandela dynasty's architectural and artistic achievements.",
                details: {
                    "Material": "Sandstone",
                    "Style": "Nagara Architecture",
                    "Location": "Khajuraho, Madhya Pradesh",
                    "Significance": "UNESCO World Heritage Site, famous for elaborate sculptural decoration."
                }
            },
            {
                id: "ellora-caves",
                name: "Ellora Caves",
                icon: "fas fa-mountain",
                image: "src/assets/ellora caves.webp",
                description: "Rock-cut cave temples representing Buddhist, Hindu, and Jain traditions. The Kailasa Temple, carved from a single rock, is the largest monolithic structure in the world.",
                details: {
                    "Material": "Basalt Rock",
                    "Period": "6th-11th centuries CE",
                    "Location": "Ellora, Maharashtra",
                    "Significance": "UNESCO World Heritage Site, showcases religious harmony and architectural genius."
                }
            },
            {
                id: "konark-sun",
                name: "Konark Sun Temple",
                icon: "fas fa-sun",
                image: "src/assets/konark sun temple.webp",
                description: "A 13th-century temple dedicated to the Sun God, designed as a colossal chariot with twelve pairs of wheels. The temple is renowned for its architectural grandeur and sculptural excellence.",
                details: {
                    "Material": "Chlorite Stone",
                    "Height": "229 feet",
                    "Style": "Kalinga Architecture",
                    "Significance": "UNESCO World Heritage Site, architectural marvel representing cosmic symbolism."
                }
            }
        ]
    },
    {
        id: 5,
        period: "Mughal Period",
        date: "1526 CE - 1857 CE",
        title: "Mughal Art & Architecture",
        description: "A period of cultural synthesis, combining Persian, Central Asian, and Indian artistic traditions to create a unique Indo-Islamic style.",
        artifacts: [
            {
                id: "taj-mahal",
                name: "Taj Mahal",
                icon: "fas fa-mosque",
                image: "src/assets/taj mahal.webp",
                description: "A white marble mausoleum built by Emperor Shah Jahan in memory of his wife Mumtaz Mahal. The Taj Mahal represents the pinnacle of Mughal architecture and is considered one of the world's most beautiful buildings.",
                details: {
                    "Material": "White Marble",
                    "Height": "73 meters",
                    "Architect": "Ustad Ahmad Lahauri",
                    "Significance": "UNESCO World Heritage Site, symbol of eternal love and architectural perfection."
                }
            },
            {
                id: "miniature-painting",
                name: "Mughal Miniatures",
                icon: "fas fa-palette",
                image: "src/assets/mughal miniatures.webp",
                description: "Intricate paintings on paper, often depicting court scenes, portraits, and historical events. Mughal miniatures combined Persian and Indian artistic traditions.",
                details: {
                    "Material": "Paper, Natural Pigments",
                    "Style": "Persian-Indian Fusion",
                    "Subjects": "Court Life, Portraits, Nature",
                    "Significance": "Represents cultural synthesis and artistic refinement of the Mughal court."
                }
            },
            {
                id: "red-fort",
                name: "Red Fort",
                icon: "fas fa-fort-awesome",
                image: "src/assets/red fort.webp",
                description: "A massive red sandstone fort complex in Delhi, serving as the main residence of Mughal emperors. The fort showcases the grandeur and architectural sophistication of Mughal power.",
                details: {
                    "Material": "Red Sandstone, Marble",
                    "Area": "254 acres",
                    "Architect": "Ustad Ahmad Lahauri",
                    "Significance": "UNESCO World Heritage Site, symbol of Mughal imperial power."
                }
            }
        ]
    },
    {
        id: 6,
        period: "Colonial & Modern",
        date: "1857 CE - Present",
        title: "Modern Indian Art",
        description: "A period of artistic evolution, from colonial influences to contemporary expressions, reflecting India's journey through independence and globalization.",
        artifacts: [
            {
                id: "bengal-school",
                name: "Bengal School of Art",
                icon: "fas fa-paint-brush",
                image: "src/assets/bengal school of art.webp",
                description: "An art movement that emerged in early 20th century Bengal, seeking to revive Indian artistic traditions while incorporating modern techniques. Led by artists like Abanindranath Tagore.",
                details: {
                    "Period": "Early 20th Century",
                    "Style": "Revivalist Nationalist",
                    "Influence": "Traditional Indian Art",
                    "Significance": "First modern Indian art movement, foundation for contemporary Indian art."
                }
            },
            {
                id: "contemporary-art",
                name: "Contemporary Indian Art",
                icon: "fas fa-palette",
                image: "src/assets/contemporaray indian art.webp",
                description: "Modern Indian artists working across various media including painting, sculpture, installation, and digital art, addressing contemporary social, political, and cultural issues.",
                details: {
                    "Media": "Mixed Media, Digital",
                    "Themes": "Social Issues, Identity, Globalization",
                    "Artists": "MF Husain, Anish Kapoor, Subodh Gupta",
                    "Significance": "Global recognition of Indian contemporary art."
                }
            },
            {
                id: "street-art",
                name: "Indian Street Art",
                icon: "fas fa-spray-can",
                image: "src/assets/modern art.webp",
                description: "Modern street art and murals across Indian cities, blending traditional motifs with contemporary themes, creating public art that engages with social issues and cultural identity.",
                details: {
                    "Medium": "Murals, Graffiti",
                    "Location": "Urban Centers",
                    "Artists": "Daku, Yantr, Various Collectives",
                    "Significance": "Democratization of art, public engagement with contemporary issues."
                }
            }
        ]
    }
];

// Export the data for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = timelineData;
} 