// Full Dataset of all 175 verified Indian Knowledge Systems (IKS) questions across Modules 1 to 3
const RAW_QUESTIONS = [
  {
    "id": "IKS-001",
    "sec": 1,
    "q": "What is mathematics generally called in the Indian tradition mentioned in the notes?",
    "a": "Ganita",
    "options": [
      "Rasayan",
      "Ganita",
      "Jyotisa",
      "Khagol"
    ],
    "correct_letter": "B",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-002",
    "sec": 1,
    "q": "What does “Bija Ganita” refer to?",
    "a": "Algebra",
    "options": [
      "Arithmetic",
      "Algebra",
      "Geometry",
      "Astronomy"
    ],
    "correct_letter": "B",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-003",
    "sec": 1,
    "q": "Who wrote the Shulbasutra?",
    "a": "Baudhayana",
    "options": [
      "Aryabhata",
      "Brahmagupta",
      "Baudhayana",
      "Bhaskaracharya"
    ],
    "correct_letter": "C",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-004",
    "sec": 1,
    "q": "The Shulbasutra contains concepts similar to which theorem?",
    "a": "Pythagorean theorem",
    "options": [
      "Newton's theorem",
      "Pythagorean theorem",
      "Binomial theorem",
      "Fermat's theorem"
    ],
    "correct_letter": "B",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-005",
    "sec": 1,
    "q": "Who wrote Aryabhatiya around 499 AD?",
    "a": "Aryabhata",
    "options": [
      "Brahmagupta",
      "Aryabhata",
      "Mahaviracharya",
      "Bhaskara-I"
    ],
    "correct_letter": "B",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-006",
    "sec": 1,
    "q": "Which section of Aryabhatiya deals with mensuration, arithmetic and geometry?",
    "a": "Ganitapada",
    "options": [
      "Gitikapada",
      "Ganitapada",
      "Kalakriyapada",
      "Golapada"
    ],
    "correct_letter": "B",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-007",
    "sec": 1,
    "q": "According to Aryabhata, the Earth:",
    "a": "Is round and rotates on its own axis",
    "options": [
      "Is flat",
      "Is round and rotates on its own axis",
      "Does not move",
      "Rotates around the Moon"
    ],
    "correct_letter": "B",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-008",
    "sec": 1,
    "q": "Who mentioned zero as a number in Brahmasputa Siddhanta?",
    "a": "Brahmagupta",
    "options": [
      "Aryabhata",
      "Brahmagupta",
      "Bhaskaracharya",
      "Nagarjuna"
    ],
    "correct_letter": "B",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-009",
    "sec": 1,
    "q": "Who wrote Ganit Sara Sangraha?",
    "a": "Mahaviracharya",
    "options": [
      "Mahaviracharya",
      "Brahmagupta",
      "Baudhayana",
      "Varahamihira"
    ],
    "correct_letter": "A",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-010",
    "sec": 1,
    "q": "Siddhanta Shiromani was written by:",
    "a": "Bhaskaracharya",
    "options": [
      "Aryabhata",
      "Bhaskaracharya",
      "Brahmagupta",
      "Bhaskara-I"
    ],
    "correct_letter": "B",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-011",
    "sec": 1,
    "q": "Which section of Siddhanta Shiromani deals with arithmetic?",
    "a": "Lilavati",
    "options": [
      "Bijganita",
      "Goladhyaya",
      "Lilavati",
      "Grahaganita"
    ],
    "correct_letter": "C",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-012",
    "sec": 1,
    "q": "Who is referred to as the Father of Ayurveda in the notes?",
    "a": "Charak",
    "options": [
      "Sushruta",
      "Charak",
      "Dhanvantari",
      "Patanjali"
    ],
    "correct_letter": "B",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-013",
    "sec": 1,
    "q": "Which Veda contains references to diseases, cures and medicines?",
    "a": "Atharva Veda",
    "options": [
      "Rig Veda",
      "Sama Veda",
      "Yajur Veda",
      "Atharva Veda"
    ],
    "correct_letter": "D",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-014",
    "sec": 1,
    "q": "What is described as the earliest codified document on Ayurveda?",
    "a": "Charaka Samhita",
    "options": [
      "Sushruta Samhita",
      "Charaka Samhita",
      "Rasaratnakara",
      "Rasarnava"
    ],
    "correct_letter": "B",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-015",
    "sec": 1,
    "q": "Sushruta Samhita mainly deals with:",
    "a": "Surgery",
    "options": [
      "Mathematics",
      "Surgery",
      "Astronomy",
      "Metallurgy"
    ],
    "correct_letter": "B",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-016",
    "sec": 1,
    "q": "Sushruta was particularly known for:",
    "a": "Rhinoplasty and ophthalmology",
    "options": [
      "Algebra and geometry",
      "Rhinoplasty and ophthalmology",
      "Shipbuilding",
      "Astrology"
    ],
    "correct_letter": "B",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-017",
    "sec": 1,
    "q": "According to Charaka Samhita, the three Doshas are:",
    "a": "Bile, phlegm and wind",
    "options": [
      "Earth, water and fire",
      "Bile, phlegm and wind",
      "Blood, flesh and marrow",
      "Mind, body and energy"
    ],
    "correct_letter": "B",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-018",
    "sec": 1,
    "q": "Yoga was propounded by:",
    "a": "Patanjali",
    "options": [
      "Patanjali",
      "Charak",
      "Sushruta",
      "Nagarjuna"
    ],
    "correct_letter": "A",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-019",
    "sec": 1,
    "q": "In which year was Yoga inscribed by UNESCO on the Representative List of Intangible Cultural Heritage?",
    "a": "2016",
    "options": [
      "2006",
      "2010",
      "2016",
      "2020"
    ],
    "correct_letter": "C",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-020",
    "sec": 1,
    "q": "Which system of medicine has a Greek/Hellenistic origin?",
    "a": "Unani",
    "options": [
      "Ayurveda",
      "Siddha",
      "Unani",
      "Sowa-Rigpa"
    ],
    "correct_letter": "C",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-021",
    "sec": 1,
    "q": "Siddha medicine is largely practised in:",
    "a": "Tamil Nadu",
    "options": [
      "Kerala",
      "Tamil Nadu",
      "Bihar",
      "Gujarat"
    ],
    "correct_letter": "B",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-022",
    "sec": 1,
    "q": "Sowa-Rigpa is commonly known as the:",
    "a": "Amchi system",
    "options": [
      "Hakim system",
      "Amchi system",
      "Siddhar system",
      "Rasayana system"
    ],
    "correct_letter": "B",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-023",
    "sec": 1,
    "q": "Which of the following is NOT one of the Panchbhootas?",
    "a": "Metal",
    "options": [
      "Earth",
      "Fire",
      "Water",
      "Metal"
    ],
    "correct_letter": "D",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-024",
    "sec": 1,
    "q": "What was chemistry called in ancient India according to the notes?",
    "a": "Rasayan Shastra",
    "options": [
      "Rasayan Shastra",
      "Ganita Shastra",
      "Jyotisha Shastra",
      "Khagol Shastra"
    ],
    "correct_letter": "A",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-025",
    "sec": 1,
    "q": "Which is an important evidence of Indian metallurgy mentioned in the notes?",
    "a": "Iron Pillar of Mehrauli",
    "options": [
      "Iron Pillar of Mehrauli",
      "Sanchi Stupa",
      "Nalanda University",
      "Ajanta Caves"
    ],
    "correct_letter": "A",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-026",
    "sec": 1,
    "q": "Nagarjuna was famous as a:",
    "a": "Metallurgist and alchemist",
    "options": [
      "Mathematician",
      "Metallurgist and alchemist",
      "Surgeon",
      "Astronomer"
    ],
    "correct_letter": "B",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-027",
    "sec": 1,
    "q": "Who contributed to geology, hydrology and ecology and wrote Brihat Samhita?",
    "a": "Varahamihira",
    "options": [
      "Aryabhata",
      "Varahamihira",
      "Nagarjuna",
      "Brahmagupta"
    ],
    "correct_letter": "B",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-028",
    "sec": 1,
    "q": "Yukti Kalpa Taru deals with:",
    "a": "Shipbuilding",
    "options": [
      "Ayurveda",
      "Mathematics",
      "Shipbuilding",
      "Astronomy"
    ],
    "correct_letter": "C",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-029",
    "sec": 1,
    "q": "What was the ancient Indian term for a ship's compass or “Fish Machine”?",
    "a": "Machayantra",
    "options": [
      "Nava Tala",
      "Vata Vastra",
      "Machayantra",
      "Jeni Pata"
    ],
    "correct_letter": "C",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-030",
    "sec": 1,
    "q": "Kalaripayattu originated in:",
    "a": "Kerala",
    "options": [
      "Kerala",
      "Tamil Nadu",
      "Maharashtra",
      "Rajasthan"
    ],
    "correct_letter": "A",
    "source": "MCQ 1- IKS.docx"
  },
  {
    "id": "IKS-031",
    "sec": 2,
    "q": "What does IKS stand for?",
    "a": "Indian Knowledge Systems",
    "options": [
      "Indian Knowledge Studies",
      "Indian Knowledge Systems",
      "Indian Knowledge Sciences",
      "Indian Cultural Studies"
    ],
    "correct_letter": "B",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-032",
    "sec": 2,
    "q": "Indian Knowledge Systems developed over:",
    "a": "Many thousands of years",
    "options": [
      "A few centuries",
      "About 500 years",
      "Many thousands of years",
      "Only the modern period"
    ],
    "correct_letter": "C",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-033",
    "sec": 2,
    "q": "Which of the following is mentioned as a field contributed to by IKS?",
    "a": "All of the above",
    "options": [
      "Medicine",
      "Astronomy",
      "Mathematics",
      "All of the above"
    ],
    "correct_letter": "D",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-034",
    "sec": 2,
    "q": "Ancient Indians acquired knowledge through:",
    "a": "All of the above",
    "options": [
      "Observation and experimentation",
      "Discussions and implementation",
      "Practical application",
      "All of the above"
    ],
    "correct_letter": "D",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-035",
    "sec": 2,
    "q": "Which was an important method of transmitting knowledge in ancient India?",
    "a": "Teacher-student parampara",
    "options": [
      "Teacher-student parampara",
      "Television",
      "Printed textbooks only",
      "Digital databases"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-036",
    "sec": 2,
    "q": "Which of the following falls within the scope of IKS?",
    "a": "All of the above",
    "options": [
      "Mathematics",
      "Astronomy",
      "Ayurveda",
      "All of the above"
    ],
    "correct_letter": "D",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-037",
    "sec": 2,
    "q": "Ganita refers to:",
    "a": "Mathematics",
    "options": [
      "Philosophy",
      "Mathematics",
      "Medicine",
      "Architecture"
    ],
    "correct_letter": "B",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-038",
    "sec": 2,
    "q": "Which area of IKS includes Vedanta, Nyaya and Samkhya?",
    "a": "Philosophy",
    "options": [
      "Philosophy",
      "Medicine",
      "Engineering",
      "Fine arts"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-039",
    "sec": 2,
    "q": "Kautilya's Arthashastra is associated mainly with:",
    "a": "Statecraft",
    "options": [
      "Statecraft",
      "Astronomy",
      "Medicine",
      "Linguistics"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-040",
    "sec": 2,
    "q": "Vastu and Shilpa Shastra are related to:",
    "a": "Spatial design and structural building",
    "options": [
      "Mathematics",
      "Spatial design and structural building",
      "Medicine",
      "Agriculture"
    ],
    "correct_letter": "B",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-041",
    "sec": 2,
    "q": "One key objective of IKS is preservation of:",
    "a": "Ancient manuscripts and oral traditions",
    "options": [
      "Only modern technology",
      "Ancient manuscripts and oral traditions",
      "Foreign literature",
      "Industrial techniques"
    ],
    "correct_letter": "B",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-042",
    "sec": 2,
    "q": "Integration of IKS aims to:",
    "a": "Blend traditional insights with modern education",
    "options": [
      "Reject modern education",
      "Blend traditional insights with modern education",
      "Replace science",
      "Remove traditional practices"
    ],
    "correct_letter": "B",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-043",
    "sec": 2,
    "q": "Traditional ecological knowledge can contribute to:",
    "a": "Sustainability",
    "options": [
      "Sustainability",
      "Industrialisation only",
      "Urbanisation only",
      "Commercialisation"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-044",
    "sec": 2,
    "q": "The objective of critical and holistic thinking is to connect science with:",
    "a": "Both A and B",
    "options": [
      "Ethics and philosophy",
      "Human values",
      "Both A and B",
      "Neither A nor B"
    ],
    "correct_letter": "C",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-045",
    "sec": 2,
    "q": "Which system is mentioned as a holistic health practice?",
    "a": "Both A and B",
    "options": [
      "Ayurveda",
      "Yoga",
      "Both A and B",
      "None of these"
    ],
    "correct_letter": "C",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-046",
    "sec": 2,
    "q": "IKS seeks to understand the relationship between:",
    "a": "Individual, society, nature and universe",
    "options": [
      "Individual, society, nature and universe",
      "Only individuals",
      "Only society and government",
      "Only nature"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-047",
    "sec": 2,
    "q": "Which of the following is associated with linguistic knowledge in IKS?",
    "a": "Sanskrit grammar",
    "options": [
      "Sanskrit grammar",
      "Metallurgy",
      "Agriculture",
      "Architecture"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-048",
    "sec": 2,
    "q": "Which area includes classical Indian dance and music?",
    "a": "Fine arts",
    "options": [
      "Fine arts",
      "Statecraft",
      "Astronomy",
      "Medicine"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-049",
    "sec": 2,
    "q": "The preservation objective of IKS is important because traditional knowledge may:",
    "a": "Be lost",
    "options": [
      "Become too modern",
      "Be lost",
      "Become scientific",
      "Become digital"
    ],
    "correct_letter": "B",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-050",
    "sec": 2,
    "q": "The overall approach of IKS attempts to combine ancient wisdom with:",
    "a": "Modern sustainable solutions",
    "options": [
      "Modern sustainable solutions",
      "Only religious practices",
      "Political systems",
      "Foreign traditions"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-051",
    "sec": 2,
    "q": "Which stream includes Vedas, Upanishads and Darshanas?",
    "a": "Vedic, Philosophical and Cognitive Sciences",
    "options": [
      "Medical Sciences",
      "Vedic, Philosophical and Cognitive Sciences",
      "Agricultural Sciences",
      "Performing Arts"
    ],
    "correct_letter": "B",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-052",
    "sec": 2,
    "q": "Historical and Civilizational Sciences include:",
    "a": "Indian history and archaeology",
    "options": [
      "Indian history and archaeology",
      "Chemistry only",
      "Yoga only",
      "Food traditions only"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-053",
    "sec": 2,
    "q": "Mathematics, astronomy and geometry belong to:",
    "a": "Mathematical, Physical and Astronomical Sciences",
    "options": [
      "Mathematical, Physical and Astronomical Sciences",
      "Medical Sciences",
      "Political Sciences",
      "Fine Arts"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-054",
    "sec": 2,
    "q": "Which of the following is included under Language and Linguistics?",
    "a": "All of the above",
    "options": [
      "Sanskrit",
      "Prakrit",
      "Pali",
      "All of the above"
    ],
    "correct_letter": "D",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-055",
    "sec": 2,
    "q": "Political, Economic and Strategic Sciences include:",
    "a": "All of the above",
    "options": [
      "Governance",
      "Diplomacy",
      "Statecraft",
      "All of the above"
    ],
    "correct_letter": "D",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-056",
    "sec": 2,
    "q": "Ayurveda belongs to which stream?",
    "a": "Medical and Health Sciences",
    "options": [
      "Medical and Health Sciences",
      "Fine Arts",
      "Linguistics",
      "Strategic Sciences"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-057",
    "sec": 2,
    "q": "Traditional farming and water management are included under:",
    "a": "Agriculture, Veterinary and Animal Husbandry",
    "options": [
      "Agriculture, Veterinary and Animal Husbandry",
      "Performing Arts",
      "Linguistics",
      "Philosophy"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-058",
    "sec": 2,
    "q": "Music, dance and theatre belong to:",
    "a": "Performing and Fine Arts",
    "options": [
      "Performing and Fine Arts",
      "Medical Sciences",
      "Mathematical Sciences",
      "Political Sciences"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-059",
    "sec": 2,
    "q": "Traditional architecture and town planning are part of:",
    "a": "Architecture, Engineering and Material Sciences",
    "options": [
      "Architecture, Engineering and Material Sciences",
      "Medical Sciences",
      "Culinary Sciences",
      "Cognitive Sciences"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-060",
    "sec": 2,
    "q": "Food traditions and nutrition are included under:",
    "a": "Culinary, Nutritional and Pharmacological Sciences",
    "options": [
      "Culinary, Nutritional and Pharmacological Sciences",
      "Historical Sciences",
      "Political Sciences",
      "Astronomical Sciences"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-061",
    "sec": 2,
    "q": "Which of the following is an example of a cognitive science within IKS?",
    "a": "All of the above",
    "options": [
      "Logic",
      "Consciousness",
      "Methods of inquiry",
      "All of the above"
    ],
    "correct_letter": "D",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-062",
    "sec": 2,
    "q": "Which languages are specifically mentioned under IKS linguistics?",
    "a": "Both A and B",
    "options": [
      "Sanskrit and Prakrit",
      "Pali and Tamil",
      "Both A and B",
      "Only Sanskrit"
    ],
    "correct_letter": "C",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-063",
    "sec": 2,
    "q": "The Arthashastra tradition is associated with:",
    "a": "Political, Economic and Strategic Sciences",
    "options": [
      "Political, Economic and Strategic Sciences",
      "Medical Sciences",
      "Performing Arts",
      "Architecture"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-064",
    "sec": 2,
    "q": "Traditional animal care is associated with:",
    "a": "Agriculture, Veterinary and Animal Husbandry",
    "options": [
      "Agriculture, Veterinary and Animal Husbandry",
      "Linguistics",
      "Philosophy",
      "Astronomy"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-065",
    "sec": 2,
    "q": "Sculpture and painting are included under:",
    "a": "Performing and Fine Arts",
    "options": [
      "Performing and Fine Arts",
      "Medical Sciences",
      "Political Sciences",
      "Mathematical Sciences"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-066",
    "sec": 2,
    "q": "Metallurgy is included in:",
    "a": "Architecture, Engineering and Material Sciences",
    "options": [
      "Architecture, Engineering and Material Sciences",
      "Linguistics",
      "Health Sciences",
      "Fine Arts"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-067",
    "sec": 2,
    "q": "Herbs and spices are particularly relevant to:",
    "a": "Culinary, Nutritional and Pharmacological Sciences",
    "options": [
      "Culinary, Nutritional and Pharmacological Sciences",
      "Political Sciences",
      "Astronomy",
      "Historical Sciences"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-068",
    "sec": 2,
    "q": "The present IKS framework is described as:",
    "a": "Interdisciplinary",
    "options": [
      "Single-disciplinary",
      "Interdisciplinary",
      "Exclusively religious",
      "Exclusively scientific"
    ],
    "correct_letter": "B",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-069",
    "sec": 2,
    "q": "The IKS framework covers knowledge ranging from philosophy and history to:",
    "a": "All of the above",
    "options": [
      "Mathematics and health",
      "Agriculture and arts",
      "Engineering and architecture",
      "All of the above"
    ],
    "correct_letter": "D",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-070",
    "sec": 2,
    "q": "Which statement best describes the different streams of IKS?",
    "a": "They form a broad and interconnected body of knowledge",
    "options": [
      "They are completely separate",
      "They form a broad and interconnected body of knowledge",
      "They focus only on religion",
      "They focus only on science"
    ],
    "correct_letter": "B",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-071",
    "sec": 2,
    "q": "IKS influenced Indian society by connecting knowledge with:",
    "a": "All of the above",
    "options": [
      "Everyday life",
      "Ethical conduct",
      "Community welfare",
      "All of the above"
    ],
    "correct_letter": "D",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-072",
    "sec": 2,
    "q": "Traditional Indian education emphasized intellectual development along with:",
    "a": "All of the above",
    "options": [
      "Character and discipline",
      "Values",
      "Practical skills",
      "All of the above"
    ],
    "correct_letter": "D",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-073",
    "sec": 2,
    "q": "The Gurukula tradition emphasized:",
    "a": "All of the above",
    "options": [
      "Close interaction between teacher and student",
      "Observation",
      "Practice and dialogue",
      "All of the above"
    ],
    "correct_letter": "D",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-074",
    "sec": 2,
    "q": "Scientific and mathematical thinking in IKS demonstrates the importance of:",
    "a": "All of the above",
    "options": [
      "Observation",
      "Reasoning",
      "Systematic study",
      "All of the above"
    ],
    "correct_letter": "D",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-075",
    "sec": 2,
    "q": "Ayurveda and Yoga contributed to approaches connecting:",
    "a": "Both A and B",
    "options": [
      "Physical well-being and mental balance",
      "Lifestyle and preventive care",
      "Both A and B",
      "Neither A nor B"
    ],
    "correct_letter": "C",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-076",
    "sec": 2,
    "q": "Which value influenced social thought and conduct?",
    "a": "All of the above",
    "options": [
      "Dharma",
      "Self-discipline",
      "Compassion",
      "All of the above"
    ],
    "correct_letter": "D",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-077",
    "sec": 2,
    "q": "Traditional agricultural practices often responded to:",
    "a": "Local climate and available resources",
    "options": [
      "Local climate and available resources",
      "Foreign industrial requirements",
      "Modern technology only",
      "Urban lifestyles"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-078",
    "sec": 2,
    "q": "Traditional water-management practices contributed to:",
    "a": "Sustainable living",
    "options": [
      "Sustainable living",
      "Industrial production only",
      "Urbanisation only",
      "Political governance only"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-079",
    "sec": 2,
    "q": "Music, dance, theatre and literature helped preserve:",
    "a": "Collective memory and cultural identity",
    "options": [
      "Collective memory and cultural identity",
      "Only scientific knowledge",
      "Only political traditions",
      "Only economic systems"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-080",
    "sec": 2,
    "q": "NEP 2020 encourages the integration of IKS into:",
    "a": "Education",
    "options": [
      "Education",
      "Agriculture only",
      "Industry only",
      "Foreign policy"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-081",
    "sec": 2,
    "q": "The integration of IKS under NEP 2020 is intended to use:",
    "a": "Both A and B",
    "options": [
      "Scientifically studied approaches",
      "Interdisciplinary approaches",
      "Both A and B",
      "Neither A nor B"
    ],
    "correct_letter": "C",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-082",
    "sec": 2,
    "q": "Which of the following is mentioned as an area through which IKS can be integrated into education?",
    "a": "All of the above",
    "options": [
      "Indian languages",
      "Arts and culture",
      "Mathematics and astronomy",
      "All of the above"
    ],
    "correct_letter": "D",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-083",
    "sec": 2,
    "q": "Traditional Indian education was concerned with:",
    "a": "All of the above",
    "options": [
      "Social responsibility",
      "Character development",
      "Practical skills",
      "All of the above"
    ],
    "correct_letter": "D",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-084",
    "sec": 2,
    "q": "IKS contributed to health and well-being through:",
    "a": "Both A and B",
    "options": [
      "Ayurveda",
      "Yoga",
      "Both A and B",
      "Neither"
    ],
    "correct_letter": "C",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-085",
    "sec": 2,
    "q": "Sustainable living in traditional Indian society involved:",
    "a": "All of the above",
    "options": [
      "Agriculture",
      "Water management",
      "Architecture and ecology",
      "All of the above"
    ],
    "correct_letter": "D",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-086",
    "sec": 2,
    "q": "The teacher-student tradition placed importance on knowledge:",
    "a": "All of the above",
    "options": [
      "Transmission",
      "Observation and practice",
      "Dialogue",
      "All of the above"
    ],
    "correct_letter": "D",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-087",
    "sec": 2,
    "q": "Which of the following is an example of a social and ethical value associated with IKS?",
    "a": "All of the above",
    "options": [
      "Collective welfare",
      "Compassion",
      "Responsibility",
      "All of the above"
    ],
    "correct_letter": "D",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-088",
    "sec": 2,
    "q": "Arts and cultural traditions helped preserve Indian:",
    "a": "Cultural identity",
    "options": [
      "Cultural identity",
      "Industrial technology only",
      "Political power",
      "Economic systems only"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-089",
    "sec": 2,
    "q": "IKS influenced education by encouraging learning that was connected to:",
    "a": "All of the above",
    "options": [
      "Real-life experience",
      "Society",
      "Values",
      "All of the above"
    ],
    "correct_letter": "D",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-090",
    "sec": 2,
    "q": "According to the material, IKS has contributed to:",
    "a": "All of the above",
    "options": [
      "Education and health",
      "Agriculture and governance",
      "Arts and scientific inquiry",
      "All of the above"
    ],
    "correct_letter": "D",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-091",
    "sec": 2,
    "q": "In a globalised knowledge society, IKS should be studied:",
    "a": "Critically and accurately",
    "options": [
      "Uncritically",
      "Critically and accurately",
      "Without documentation",
      "Only as religious knowledge"
    ],
    "correct_letter": "B",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-092",
    "sec": 2,
    "q": "Traditional agricultural knowledge can inspire:",
    "a": "All of the above",
    "options": [
      "Resource-conscious solutions",
      "Sustainable solutions",
      "Locally appropriate solutions",
      "All of the above"
    ],
    "correct_letter": "D",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-093",
    "sec": 2,
    "q": "Yoga and Ayurveda can provide perspectives on:",
    "a": "Holistic well-being",
    "options": [
      "Holistic well-being",
      "Industrial production",
      "Political administration only",
      "Astronomy only"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-094",
    "sec": 2,
    "q": "Combining IKS with modern science can encourage:",
    "a": "Both A and B",
    "options": [
      "Innovation",
      "Interdisciplinary research",
      "Both A and B",
      "Neither A nor B"
    ],
    "correct_letter": "C",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-095",
    "sec": 2,
    "q": "Understanding India's intellectual heritage can strengthen:",
    "a": "Cultural awareness and identity",
    "options": [
      "Cultural awareness and identity",
      "Industrialisation only",
      "Political power",
      "Economic competition only"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-096",
    "sec": 2,
    "q": "IKS can participate in global academic dialogue when its concepts are:",
    "a": "All of the above",
    "options": [
      "Documented",
      "Researched",
      "Evaluated through rigorous scholarly methods",
      "All of the above"
    ],
    "correct_letter": "D",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-097",
    "sec": 2,
    "q": "Digital preservation of IKS can involve:",
    "a": "All of the above",
    "options": [
      "Digitisation",
      "Databases",
      "Language technologies",
      "All of the above"
    ],
    "correct_letter": "D",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-098",
    "sec": 2,
    "q": "Online learning can help preserve:",
    "a": "All of the above",
    "options": [
      "Manuscripts",
      "Oral traditions",
      "Arts and local knowledge",
      "All of the above"
    ],
    "correct_letter": "D",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-099",
    "sec": 2,
    "q": "IKS can contribute to contemporary problem-solving by combining traditional perspectives with:",
    "a": "Contemporary knowledge",
    "options": [
      "Contemporary knowledge",
      "Only ancient texts",
      "Only religious practices",
      "Only traditional technology"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-100",
    "sec": 2,
    "q": "Which modern challenge is associated with environmental sustainability?",
    "a": "Both A and B",
    "options": [
      "Climate change",
      "Biodiversity loss",
      "Both A and B",
      "Neither A nor B"
    ],
    "correct_letter": "C",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-101",
    "sec": 2,
    "q": "IKS emphasizes responsible use of:",
    "a": "All of the above",
    "options": [
      "Planetary resources",
      "Biodiversity",
      "The environment",
      "All of the above"
    ],
    "correct_letter": "D",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-102",
    "sec": 2,
    "q": "Yoga and meditation are particularly relevant to modern concerns about:",
    "a": "Stress and emotional well-being",
    "options": [
      "Stress and emotional well-being",
      "Metallurgy",
      "Architecture",
      "Trade"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-103",
    "sec": 2,
    "q": "Indian Knowledge Systems can provide approaches to modern lifestyle diseases through emphasis on:",
    "a": "All of the above",
    "options": [
      "Physical activity",
      "Healthy diet and routines",
      "Body-mind harmony",
      "All of the above"
    ],
    "correct_letter": "D",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-104",
    "sec": 2,
    "q": "According to the material, IKS and modern science are:",
    "a": "Capable of working together",
    "options": [
      "Rivals",
      "Completely unrelated",
      "Capable of working together",
      "Mutually exclusive"
    ],
    "correct_letter": "C",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-105",
    "sec": 2,
    "q": "IKS is NOT intended to:",
    "a": "Replace modern science and technology",
    "options": [
      "Replace modern science and technology",
      "Provide historical insights",
      "Offer perspectives on current challenges",
      "Contribute to sustainable solutions"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-106",
    "sec": 2,
    "q": "Sustainable development involves considering the relationship between:",
    "a": "All of the above",
    "options": [
      "Individuals",
      "Societies",
      "The planet's environment",
      "All of the above"
    ],
    "correct_letter": "D",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-107",
    "sec": 2,
    "q": "Preservation of biodiversity by Indian communities demonstrates the relevance of IKS to:",
    "a": "Environmental protection",
    "options": [
      "Environmental protection",
      "Industrial competition",
      "Political administration",
      "Linguistics"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-108",
    "sec": 2,
    "q": "Ethical considerations in IKS may help address challenges related to:",
    "a": "Technology and the information age",
    "options": [
      "Technology and the information age",
      "Only agriculture",
      "Only architecture",
      "Only traditional medicine"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-109",
    "sec": 2,
    "q": "One major benefit of studying IKS in the modern world is:",
    "a": "Generating innovative and sustainable solutions",
    "options": [
      "Generating innovative and sustainable solutions",
      "Rejecting modern science",
      "Avoiding global knowledge",
      "Ending technological development"
    ],
    "correct_letter": "A",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-110",
    "sec": 2,
    "q": "The overall relevance of IKS lies in its ability to:",
    "a": "Provide historical insights and contribute to present and future challenges",
    "options": [
      "Preserve heritage only",
      "Provide historical insights and contribute to present and future challenges",
      "Replace all modern knowledge",
      "Focus exclusively on spirituality"
    ],
    "correct_letter": "B",
    "source": "MCQ 2-IKS.docx"
  },
  {
    "id": "IKS-111",
    "sec": 3,
    "q": "The Indian Knowledge System (IKS) is described as:",
    "a": "One of the oldest and most enduring knowledge traditions",
    "options": [
      "A modern educational framework",
      "One of the oldest and most enduring knowledge traditions",
      "A system developed only during the medieval period",
      "A purely religious tradition"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-112",
    "sec": 3,
    "q": "The evolution of IKS occurred through:",
    "a": "Observation, practical experience, rational inquiry, debate and ethical reflection",
    "options": [
      "Observation, practical experience, rational inquiry, debate and ethical reflection",
      "Military expansion alone",
      "Foreign influence alone",
      "Written texts only"
    ],
    "correct_letter": "A",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-113",
    "sec": 3,
    "q": "The earliest foundations of Indian knowledge traditions can be traced to:",
    "a": "Indus Valley Civilization",
    "options": [
      "Vedic Period",
      "Classical Period",
      "Indus Valley Civilization",
      "Medieval Period"
    ],
    "correct_letter": "C",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-114",
    "sec": 3,
    "q": "The Indus Valley Civilization flourished approximately between:",
    "a": "2500 BCE–1700 BCE",
    "options": [
      "5000 BCE–3000 BCE",
      "2500 BCE–1700 BCE",
      "1500 BCE–600 BCE",
      "600 BCE–600 CE"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-115",
    "sec": 3,
    "q": "Which sites provide archaeological evidence of the Indus Valley Civilization?",
    "a": "Harappa and Mohenjo-daro",
    "options": [
      "Nalanda and Takṣaśilā",
      "Harappa and Mohenjo-daro",
      "Pataliputra and Ujjain",
      "Varanasi and Taxila"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-116",
    "sec": 3,
    "q": "The grid pattern of Indus Valley cities demonstrates knowledge of:",
    "a": "Geometry and urban design",
    "options": [
      "Philosophy and ethics",
      "Geometry and urban design",
      "Surgery and medicine",
      "Linguistics"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-117",
    "sec": 3,
    "q": "Covered drains connecting houses to main drainage lines demonstrate knowledge of:",
    "a": "Public health and civil engineering",
    "options": [
      "Astronomy",
      "Public health and civil engineering",
      "Philosophy",
      "Music"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-118",
    "sec": 3,
    "q": "Standardized brick sizes in the Indus Valley Civilization indicate an understanding of:",
    "a": "Measurement and quality control",
    "options": [
      "Measurement and quality control",
      "Music and literature",
      "Metaphysics",
      "Ritual interpretation"
    ],
    "correct_letter": "A",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-119",
    "sec": 3,
    "q": "The Vedic Period is roughly dated between:",
    "a": "1500 BCE–600 BCE",
    "options": [
      "2500 BCE–1700 BCE",
      "1500 BCE–600 BCE",
      "600 BCE–600 CE",
      "600 CE–1700 CE"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-120",
    "sec": 3,
    "q": "The term Śruti means:",
    "a": "That which is heard",
    "options": [
      "That which is written",
      "That which is debated",
      "That which is heard",
      "That which is observed"
    ],
    "correct_letter": "C",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-121",
    "sec": 3,
    "q": "Knowledge during the Vedic period was primarily preserved through:",
    "a": "Oral tradition and structured chanting",
    "options": [
      "Printed books",
      "Oral tradition and structured chanting",
      "Digital records",
      "Stone inscriptions"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-122",
    "sec": 3,
    "q": "The Guru–Śiṣya Parampara refers to:",
    "a": "A teacher–student tradition",
    "options": [
      "A system of taxation",
      "A teacher–student tradition",
      "A system of urban planning",
      "A medical system"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-123",
    "sec": 3,
    "q": "In the Guru–Śiṣya tradition, education included:",
    "a": "Moral conduct, self-discipline and social responsibility",
    "options": [
      "Only intellectual learning",
      "Only physical training",
      "Moral conduct, self-discipline and social responsibility",
      "Only religious rituals"
    ],
    "correct_letter": "C",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-124",
    "sec": 3,
    "q": "Which of the following is NOT one of the four Vedas?",
    "a": "Yoga Veda",
    "options": [
      "Ṛig Veda",
      "Yajur Veda",
      "Sāma Veda",
      "Yoga Veda"
    ],
    "correct_letter": "D",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-125",
    "sec": 3,
    "q": "The Ṛig Veda primarily contains:",
    "a": "Hymns",
    "options": [
      "Hymns",
      "Rituals",
      "Music",
      "Surgical procedures"
    ],
    "correct_letter": "A",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-126",
    "sec": 3,
    "q": "The Yajur Veda is mainly associated with:",
    "a": "Rituals",
    "options": [
      "Music",
      "Rituals",
      "Health knowledge",
      "Logic"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-127",
    "sec": 3,
    "q": "The Sāma Veda is associated with:",
    "a": "Music",
    "options": [
      "Music",
      "Surgery",
      "Mathematics",
      "Astronomy"
    ],
    "correct_letter": "A",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-128",
    "sec": 3,
    "q": "The Atharva Veda contains knowledge related to:",
    "a": "Social and health matters",
    "options": [
      "Social and health matters",
      "Only geometry",
      "Only music",
      "Metallurgy"
    ],
    "correct_letter": "A",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-129",
    "sec": 3,
    "q": "The auxiliary disciplines developed to preserve and correctly interpret the Vedas are called:",
    "a": "Vedāṅgas",
    "options": [
      "Darśanas",
      "Vedāṅgas",
      "Doṣas",
      "Saṃhitās"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-130",
    "sec": 3,
    "q": "Which of the following was a Vedāṅga?",
    "a": "Phonetics",
    "options": [
      "Phonetics",
      "Surgery",
      "Metallurgy",
      "Architecture"
    ],
    "correct_letter": "A",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-131",
    "sec": 3,
    "q": "The Classical Period of IKS approximately spanned:",
    "a": "600 BCE–600 CE",
    "options": [
      "2500 BCE–1700 BCE",
      "1500 BCE–600 BCE",
      "600 BCE–600 CE",
      "600 CE–1700 CE"
    ],
    "correct_letter": "C",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-132",
    "sec": 3,
    "q": "The Classical Period was particularly important for:",
    "a": "Systematization and expansion of knowledge",
    "options": [
      "The decline of knowledge",
      "Systematization and expansion of knowledge",
      "The beginning of the Indus Valley Civilization",
      "The replacement of all Indian traditions"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-133",
    "sec": 3,
    "q": "The term Darśana means:",
    "a": "Way of seeing reality",
    "options": [
      "Science of life",
      "Way of seeing reality",
      "That which is heard",
      "Knowledge of medicine"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-134",
    "sec": 3,
    "q": "How many major schools constitute the Ṣaḍ-Darśanas?",
    "a": "Six",
    "options": [
      "Four",
      "Five",
      "Six",
      "Eight"
    ],
    "correct_letter": "C",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-135",
    "sec": 3,
    "q": "Which of the following is one of the Ṣaḍ-Darśanas?",
    "a": "Nyāya",
    "options": [
      "Nyāya",
      "Ayurveda",
      "Śulba",
      "Caraka"
    ],
    "correct_letter": "A",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-136",
    "sec": 3,
    "q": "Nyāya is primarily associated with:",
    "a": "Logic and reasoning",
    "options": [
      "Logic and reasoning",
      "Music",
      "Surgery",
      "Atomic theory"
    ],
    "correct_letter": "A",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-137",
    "sec": 3,
    "q": "Vaiśeṣika is associated with:",
    "a": "Atomic theory",
    "options": [
      "Mind control",
      "Atomic theory",
      "Ritual interpretation",
      "Ultimate reality"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-138",
    "sec": 3,
    "q": "Sāṃkhya is associated with:",
    "a": "Dualism of matter and consciousness",
    "options": [
      "Dualism of matter and consciousness",
      "Surgery",
      "Geometry",
      "Grammar"
    ],
    "correct_letter": "A",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-139",
    "sec": 3,
    "q": "Yoga primarily focuses on:",
    "a": "Mind control and discipline",
    "options": [
      "Ritual interpretation",
      "Mind control and discipline",
      "Atomic theory",
      "Metallurgy"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-140",
    "sec": 3,
    "q": "Mīmāṃsā is primarily concerned with:",
    "a": "Ritual interpretation",
    "options": [
      "Ultimate reality",
      "Ritual interpretation",
      "Astronomy",
      "Medicine"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-141",
    "sec": 3,
    "q": "Vedānta primarily deals with:",
    "a": "Ultimate reality",
    "options": [
      "Ultimate reality",
      "Urban planning",
      "Surgery",
      "Standardized measurements"
    ],
    "correct_letter": "A",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-142",
    "sec": 3,
    "q": "The Nyāya system contributed particularly to:",
    "a": "Formal logic, inference and debate",
    "options": [
      "Formal logic, inference and debate",
      "Surgical instruments",
      "Steel production",
      "Urban drainage"
    ],
    "correct_letter": "A",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-143",
    "sec": 3,
    "q": "The Śulba Sūtras presented precise:",
    "a": "Geometric principles",
    "options": [
      "Medical principles",
      "Geometric principles",
      "Musical principles",
      "Political principles"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-144",
    "sec": 3,
    "q": "The geometric principles of the Śulba Sūtras included concepts equivalent to:",
    "a": "Pythagorean theorem",
    "options": [
      "Newton's laws",
      "Pythagorean theorem",
      "Laws of thermodynamics",
      "Theory of relativity"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-145",
    "sec": 3,
    "q": "Āryabhaṭa is associated with the work:",
    "a": "Āryabhaṭīya",
    "options": [
      "Caraka Saṃhitā",
      "Āryabhaṭīya",
      "Suśruta Saṃhitā",
      "Śulba Sūtra"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-146",
    "sec": 3,
    "q": "According to the file, Āryabhaṭa contributed to:",
    "a": "Place-value notation, approximation of π and understanding Earth's rotation",
    "options": [
      "Place-value notation, approximation of π and understanding Earth's rotation",
      "Surgical instruments only",
      "Urban drainage only",
      "Ritual interpretation only"
    ],
    "correct_letter": "A",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-147",
    "sec": 3,
    "q": "Takṣaśilā and Nālandā were:",
    "a": "Ancient centers of higher education",
    "options": [
      "Ancient centers of higher education",
      "Military centers",
      "Trading ports",
      "Medical instruments"
    ],
    "correct_letter": "A",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-148",
    "sec": 3,
    "q": "Takṣaśilā and Nālandā offered:",
    "a": "Multidisciplinary education",
    "options": [
      "Only religious education",
      "Multidisciplinary education",
      "Only military training",
      "Only agricultural education"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-149",
    "sec": 3,
    "q": "Ayurveda literally means:",
    "a": "Science of life",
    "options": [
      "Science of mathematics",
      "Science of life",
      "Science of astronomy",
      "Science of philosophy"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-150",
    "sec": 3,
    "q": "Ayurveda is based on balance among:",
    "a": "Three Doṣas",
    "options": [
      "Three Doṣas",
      "Four Vedas",
      "Six Darśanas",
      "Five elements only"
    ],
    "correct_letter": "A",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-151",
    "sec": 3,
    "q": "Which Doṣa is associated with movement?",
    "a": "Vāta",
    "options": [
      "Pitta",
      "Kapha",
      "Vāta",
      "Sāma"
    ],
    "correct_letter": "C",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-152",
    "sec": 3,
    "q": "Pitta is associated with:",
    "a": "Metabolism",
    "options": [
      "Structure",
      "Movement",
      "Metabolism",
      "Logic"
    ],
    "correct_letter": "C",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-153",
    "sec": 3,
    "q": "Kapha is associated with:",
    "a": "Structure",
    "options": [
      "Structure",
      "Metabolism",
      "Movement",
      "Reasoning"
    ],
    "correct_letter": "A",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-154",
    "sec": 3,
    "q": "The Caraka Saṃhitā focused mainly on:",
    "a": "Internal medicine, diagnosis, pharmacology and preventive healthcare",
    "options": [
      "Internal medicine, diagnosis, pharmacology and preventive healthcare",
      "Urban planning",
      "Metallurgy",
      "Astronomy"
    ],
    "correct_letter": "A",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-155",
    "sec": 3,
    "q": "The Suśruta Saṃhitā focused mainly on:",
    "a": "Surgery, anatomy and surgical instruments",
    "options": [
      "Music and chanting",
      "Surgery, anatomy and surgical instruments",
      "Logic and reasoning",
      "Ritual interpretation"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-156",
    "sec": 3,
    "q": "Which surgical procedure was described by Suśruta according to the file?",
    "a": "Rhinoplasty",
    "options": [
      "Rhinoplasty",
      "Heart transplantation",
      "Robotic surgery",
      "Laser surgery"
    ],
    "correct_letter": "A",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-157",
    "sec": 3,
    "q": "The medieval period of IKS was approximately:",
    "a": "600 CE–1700 CE",
    "options": [
      "1500 BCE–600 BCE",
      "600 BCE–600 CE",
      "600 CE–1700 CE",
      "1700 CE–1947 CE"
    ],
    "correct_letter": "C",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-158",
    "sec": 3,
    "q": "The medieval period was characterized by interaction between Indian knowledge traditions and:",
    "a": "Persian, Arabic and Islamic scholarship",
    "options": [
      "Only Greek scholarship",
      "Persian, Arabic and Islamic scholarship",
      "Only European scholarship",
      "Only Chinese scholarship"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-159",
    "sec": 3,
    "q": "During the medieval period, Indian texts were translated particularly into:",
    "a": "Arabic and Persian",
    "options": [
      "Latin and Greek",
      "Arabic and Persian",
      "French and German",
      "Chinese and Japanese"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-160",
    "sec": 3,
    "q": "Wootz steel was:",
    "a": "A high-carbon steel developed in India",
    "options": [
      "A low-carbon wooden material",
      "A high-carbon steel developed in India",
      "A type of medicine",
      "A type of manuscript"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-161",
    "sec": 3,
    "q": "Wootz steel was used in the making of:",
    "a": "Damascus swords",
    "options": [
      "Roman shields",
      "Damascus swords",
      "Indian temples",
      "Musical instruments"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-162",
    "sec": 3,
    "q": "The medieval period demonstrates that IKS:",
    "a": "Was open to exchange and synthesis with other cultures",
    "options": [
      "Was completely isolated",
      "Was open to exchange and synthesis with other cultures",
      "Rejected all foreign knowledge",
      "Had no scientific development"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-163",
    "sec": 3,
    "q": "The colonial period particularly caused:",
    "a": "Disruption in the continuity of Indian Knowledge Systems",
    "options": [
      "Expansion of gurukul education",
      "Disruption in the continuity of Indian Knowledge Systems",
      "Development of Vedic oral traditions",
      "Growth of ancient universities"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-164",
    "sec": 3,
    "q": "Macaulay’s Minute on Education was introduced in:",
    "a": "1835",
    "options": [
      "1757",
      "1835",
      "1857",
      "1947"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-165",
    "sec": 3,
    "q": "Macaulay’s Minute on Education prioritized:",
    "a": "English education and Western curricula",
    "options": [
      "Sanskrit education",
      "English education and Western curricula",
      "Gurukul education",
      "Traditional medicine"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-166",
    "sec": 3,
    "q": "During the colonial period, traditional institutions such as ______ declined.",
    "a": "Gurukuls",
    "options": [
      "Universities",
      "Gurukuls",
      "Laboratories",
      "Museums"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-167",
    "sec": 3,
    "q": "After independence in 1947, efforts were made to:",
    "a": "Rediscover, preserve and reassess IKS",
    "options": [
      "Eliminate Indian knowledge traditions",
      "Rediscover, preserve and reassess IKS",
      "Stop research into classical texts",
      "Replace all traditional knowledge"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-168",
    "sec": 3,
    "q": "In recent years, IKS has increasingly been integrated into:",
    "a": "Higher education curricula",
    "options": [
      "Higher education curricula",
      "Only primary education",
      "Only military education",
      "Only informal education"
    ],
    "correct_letter": "A",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-169",
    "sec": 3,
    "q": "Contemporary IKS revival emphasizes:",
    "a": "Scientific validation and interdisciplinary research",
    "options": [
      "Scientific validation and interdisciplinary research",
      "Rejection of modern science",
      "Preservation without research",
      "Avoiding engineering education"
    ],
    "correct_letter": "A",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-170",
    "sec": 3,
    "q": "Which of the following is identified as a modern challenge where traditional knowledge may offer insights?",
    "a": "All of the above",
    "options": [
      "Sustainability",
      "Healthcare",
      "Ethical technology development",
      "All of the above"
    ],
    "correct_letter": "D",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-171",
    "sec": 3,
    "q": "Which sequence correctly represents the broad historical evolution described in the file?",
    "a": "Indus Valley → Vedic → Classical → Medieval → Colonial → Post-Independence",
    "options": [
      "Colonial → Vedic → Indus Valley → Medieval → Classical",
      "Indus Valley → Vedic → Classical → Medieval → Colonial → Post-Independence",
      "Vedic → Indus Valley → Colonial → Classical → Medieval",
      "Classical → Vedic → Medieval → Indus Valley → Colonial"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-172",
    "sec": 3,
    "q": "The Indus Valley Civilization represents the earliest ______ layer of IKS.",
    "a": "Applied",
    "options": [
      "Philosophical",
      "Applied",
      "Literary",
      "Digital"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-173",
    "sec": 3,
    "q": "Which period saw knowledge increasingly codified into written texts?",
    "a": "Classical Period",
    "options": [
      "Indus Valley Period",
      "Classical Period",
      "Colonial Period",
      "Post-Independence Period"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-174",
    "sec": 3,
    "q": "Which feature best describes IKS according to the conclusion?",
    "a": "Dynamic and resilient",
    "options": [
      "Static and unchanging",
      "Dynamic and resilient",
      "Limited to religious knowledge",
      "Dependent entirely on Western traditions"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  },
  {
    "id": "IKS-175",
    "sec": 3,
    "q": "Understanding the historical context of IKS helps students recognize it as:",
    "a": "A living system of knowledge",
    "options": [
      "A purely ancient system with no modern relevance",
      "A living system of knowledge",
      "A system limited to medicine",
      "A system that ended during colonial rule"
    ],
    "correct_letter": "B",
    "source": "MCQ 3-IKS Historical context.docx"
  }
];

const SECTION_TITLES = {
  "1": "Module 1: Essence of Indian Knowledge System",
  "2": "Module 2: Streams, Role & Relevance of IKS",
  "3": "Module 3: Historical Context & Evolution of IKS"
};
const WEEK_TITLES = SECTION_TITLES;

const SPECIAL_EXPLANATIONS = {};
const DIAGRAMS = {};

// Application State
let currentQuizMode = "practice"; // practice | exam
let selectedWeeks = new Set([1, 2, 3]);
let selectedQuestionCount = 15;
let selectedSubset = "all"; // all | bookmarks | mistakes

let activeQuizQuestions = [];
let currentQIndex = 0;
let userResponses = [];
let currentStreak = 0;
let maxStreak = 0;
let quizTimerInterval = null;
let timerSeconds = 0;

// Flashcards State
let flashcardQuestions = [];
let flashcardIndex = 0;

// Sound Synthesis via Web Audio API
let audioCtx = null;
let soundEnabled = true;

function initAudio() {
    if (!audioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) audioCtx = new AudioContext();
    }
}

function playSound(type) {
    if (!soundEnabled) return;
    initAudio();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === 'correct') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(987.77, now); // B5
        osc.frequency.setValueAtTime(1318.51, now + 0.08); // E6
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        osc.start(now);
        osc.stop(now + 0.35);
    } else if (type === 'wrong') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.linearRampToValueAtTime(75, now + 0.22);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        osc.start(now);
        osc.stop(now + 0.28);
    } else if (type === 'streak') {
        const freqs = [523.25, 659.25, 783.99, 1046.50, 1318.51];
        freqs.forEach((freq, idx) => {
            const o = audioCtx.createOscillator();
            const g = audioCtx.createGain();
            o.connect(g);
            g.connect(audioCtx.destination);
            o.type = 'square';
            o.frequency.value = freq;
            g.gain.setValueAtTime(0.12, now + idx * 0.07);
            g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.25);
            o.start(now + idx * 0.07);
            o.stop(now + idx * 0.07 + 0.25);
        });
    } else if (type === 'click') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(650, now);
        osc.frequency.exponentialRampToValueAtTime(200, now + 0.04);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
        osc.start(now);
        osc.stop(now + 0.04);
    }
}

// LocalStorage Helper
function getStorage(key, defaultVal) {
    try {
        const val = localStorage.getItem('iksmaster_' + key) || localStorage.getItem('hydromaster_' + key);
        return val ? JSON.parse(val) : defaultVal;
    } catch (e) {
        return defaultVal;
    }
}
function setStorage(key, val) {
    try {
        localStorage.setItem('iksmaster_' + key, JSON.stringify(val));
    } catch (e) {}
}

let bookmarkedQuestions = new Set(getStorage('bookmarks', []));
let mistakeQuestions = new Set(getStorage('mistakes', []));

// Theme Toggle
function initTheme() {
    const savedTheme = getStorage('theme', 'light');
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcons(savedTheme);
}
function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    setStorage('theme', next);
    updateThemeIcons(next);
    playSound('click');
}
function updateThemeIcons(theme) {
    document.getElementById('theme-icon-dark').style.display = theme === 'dark' ? 'block' : 'none';
    document.getElementById('theme-icon-light').style.display = theme === 'light' ? 'block' : 'none';
}

// Sound Toggle
function initSound() {
    soundEnabled = getStorage('sound', true);
    updateSoundIcon();
}
function toggleSound() {
    soundEnabled = !soundEnabled;
    setStorage('sound', soundEnabled);
    updateSoundIcon();
    if (soundEnabled) playSound('click');
}
function updateSoundIcon() {
    document.getElementById('sound-icon-on').style.display = soundEnabled ? 'block' : 'none';
    document.getElementById('sound-icon-off').style.display = soundEnabled ? 'none' : 'block';
}

// Navigation Tabs
function showView(viewId) {
    document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
    document.querySelectorAll('.nav-tab-btn').forEach(btn => btn.classList.remove('active'));

    if (viewId === 'config') {
        document.getElementById('view-config').classList.add('active');
        document.getElementById('tab-quiz').classList.add('active');
        updateConfigCounts();
    } else if (viewId === 'arena') {
        document.getElementById('view-arena').classList.add('active');
        document.getElementById('tab-quiz').classList.add('active');
    } else if (viewId === 'flashcards') {
        document.getElementById('view-flashcards').classList.add('active');
        document.getElementById('tab-flashcards').classList.add('active');
        initFlashcards();
    } else if (viewId === 'qbank') {
        document.getElementById('view-qbank').classList.add('active');
        document.getElementById('tab-qbank').classList.add('active');
        renderQuestionBank();
    } else if (viewId === 'results') {
        document.getElementById('view-results').classList.add('active');
        document.getElementById('tab-quiz').classList.add('active');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Build Modules Selection Grid
function buildWeeksFilter() {
    const grid = document.getElementById('weeks-filter-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const sectionKeys = Object.keys(SECTION_TITLES).map(Number);
    for (let w of sectionKeys) {
        const count = RAW_QUESTIONS.filter(q => q.sec === w).length;
        const chip = document.createElement('div');
        chip.className = 'week-chip ' + (selectedWeeks.has(w) ? 'selected' : '');
        chip.id = 'week-chip-' + w;
        chip.onclick = () => toggleWeekSelection(w);

        chip.innerHTML = 
            '<div class="week-checkbox">' +
                '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="' + (selectedWeeks.has(w) ? '' : 'display:none;') + '"><polyline points="20 6 9 17 4 12"></polyline></svg>' +
            '</div>' +
            '<div class="week-chip-info">' +
                '<div class="week-chip-name">' + (SECTION_TITLES[w] || ('Module ' + w)) + '</div>' +
                '<div class="week-chip-count">' + count + ' Questions</div>' +
            '</div>';
        grid.appendChild(chip);
    }
}

function toggleWeekSelection(w) {
    if (selectedWeeks.has(w)) {
        if (selectedWeeks.size > 1) selectedWeeks.delete(w);
    } else {
        selectedWeeks.add(w);
    }
    buildWeeksFilter();
    updateConfigCounts();
    playSound('click');
}

function selectAllWeeks(select) {
    const sectionKeys = Object.keys(SECTION_TITLES).map(Number);
    if (select) {
        sectionKeys.forEach(w => selectedWeeks.add(w));
    } else {
        selectedWeeks.clear();
        selectedWeeks.add(sectionKeys[0] || 1);
    }
    buildWeeksFilter();
    updateConfigCounts();
    playSound('click');
}

function setQuizMode(mode) {
    currentQuizMode = mode;
    document.getElementById('mode-practice').classList.toggle('selected', mode === 'practice');
    document.getElementById('mode-exam').classList.toggle('selected', mode === 'exam');
    playSound('click');
}

function setQuestionCount(count, el) {
    selectedQuestionCount = count;
    document.querySelectorAll('#count-pills .filter-pill').forEach(btn => btn.classList.remove('selected'));
    el.classList.add('selected');
    playSound('click');
}

function setQuestionSubset(subset, el) {
    selectedSubset = subset;
    document.querySelectorAll('#subset-pills .filter-pill').forEach(btn => btn.classList.remove('selected'));
    el.classList.add('selected');
    updateConfigCounts();
    playSound('click');
}

function updateConfigCounts() {
    let available = RAW_QUESTIONS.filter(q => selectedWeeks.has(q.sec));
    if (selectedSubset === 'bookmarks') {
        available = available.filter(q => bookmarkedQuestions.has(q.q));
    } else if (selectedSubset === 'mistakes') {
        available = available.filter(q => mistakeQuestions.has(q.q));
    }
    const availLabel = document.getElementById('available-count-label');
    if (availLabel) availLabel.textContent = available.length;
    const starLabel = document.getElementById('starred-count-label');
    if (starLabel) starLabel.textContent = bookmarkedQuestions.size;
    const mistLabel = document.getElementById('mistakes-count-label');
    if (mistLabel) mistLabel.textContent = mistakeQuestions.size;
}

// Utility: Shuffle
function shuffle(arr) {
    const array = [...arr];
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Options Preservation
function generateOptionsForQuestion(qObj) {
    if (qObj.options && Array.isArray(qObj.options) && qObj.options.length > 0) {
        return [...qObj.options];
    }
    return [qObj.a];
}

// Session Launcher
function startQuizSession(customQuestions = null) {
    let pool = [];

    if (customQuestions) {
        pool = customQuestions;
    } else {
        pool = RAW_QUESTIONS.filter(q => selectedWeeks.has(q.sec));
        if (selectedSubset === 'bookmarks') {
            pool = pool.filter(q => bookmarkedQuestions.has(q.q));
        } else if (selectedSubset === 'mistakes') {
            pool = pool.filter(q => mistakeQuestions.has(q.q));
        }

        if (pool.length === 0) {
            alert('No questions match your current selection filter. Please select more modules or switch subsets.');
            return;
        }

        pool = shuffle(pool);
        if (selectedQuestionCount < pool.length) {
            pool = pool.slice(0, selectedQuestionCount);
        }
    }

    activeQuizQuestions = pool.map(q => ({
        ...q,
        options: generateOptionsForQuestion(q)
    }));

    currentQIndex = 0;
    currentStreak = 0;
    maxStreak = 0;
    userResponses = activeQuizQuestions.map(() => ({
        selectedOption: null,
        isCorrect: null,
        isFlagged: false
    }));

    showView('arena');
    initTimer();
    loadArenaQuestion();
    renderQuestionPalette();
    playSound('click');
}

function initTimer() {
    if (quizTimerInterval) clearInterval(quizTimerInterval);
    timerSeconds = currentQuizMode === 'exam' ? activeQuizQuestions.length * 60 : 0;

    updateTimerDisplay();
    quizTimerInterval = setInterval(() => {
        if (currentQuizMode === 'exam') {
            timerSeconds--;
            if (timerSeconds <= 0) {
                clearInterval(quizTimerInterval);
                alert("Time's up! Submitting your exam.");
                finishQuizSession();
                return;
            }
        } else {
            timerSeconds++;
        }
        updateTimerDisplay();
    }, 1000);
}

function updateTimerDisplay() {
    const timerEl = document.getElementById('arena-timer');
    if (!timerEl) return;
    const mins = Math.floor(timerSeconds / 60);
    const secs = timerSeconds % 60;
    const formatted = String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');

    timerEl.textContent = (currentQuizMode === 'exam' ? '⏳ ' : '⏱️ ') + formatted;
    if (currentQuizMode === 'exam' && timerSeconds <= 120) {
        timerEl.classList.add('urgent');
    } else {
        timerEl.classList.remove('urgent');
    }
}

function loadArenaQuestion() {
    const qData = activeQuizQuestions[currentQIndex];
    const resp = userResponses[currentQIndex];

    document.getElementById('arena-q-index').textContent = currentQIndex + 1;
    document.getElementById('arena-q-total').textContent = activeQuizQuestions.length;
    const pct = Math.round(((currentQIndex + 1) / activeQuizQuestions.length) * 100);
    document.getElementById('arena-progress-percent').textContent = pct + '%';
    document.getElementById('arena-progress-bar').style.width = pct + '%';

    document.getElementById('arena-section-title').textContent = (SECTION_TITLES[qData.sec] || ('Module ' + qData.sec)) + (qData.id ? ' • ' + qData.id : '');
    document.getElementById('arena-q-lead').textContent = 'QUESTION ' + (currentQIndex + 1) + ' OF ' + activeQuizQuestions.length;

    const arBox = document.getElementById('arena-ar-box');
    if (arBox) arBox.style.display = 'none';

    const diagBox = document.getElementById('arena-diagram-box');
    if (diagBox) {
        diagBox.style.display = 'none';
        diagBox.innerHTML = '';
    }

    const qText = document.getElementById('arena-question-text');
    qText.textContent = qData.q;

    // Render Options
    const optionsContainer = document.getElementById('arena-options-list');
    optionsContainer.innerHTML = '';

    const letters = ['A', 'B', 'C', 'D'];
    qData.options.forEach((optText, idx) => {
        const btn = document.createElement('button');
        btn.className = 'option-item';
        btn.id = 'opt-btn-' + idx;

        const isSelected = resp.selectedOption === optText;

        if (currentQuizMode === 'practice') {
            if (resp.selectedOption !== null) {
                btn.disabled = true;
                if (optText === qData.a) {
                    btn.classList.add('correct');
                } else if (isSelected) {
                    btn.classList.add('wrong');
                }
            }
        } else {
            if (isSelected) {
                btn.classList.add('selected-exam');
            }
        }

        btn.onclick = () => selectOption(optText, idx);

        btn.innerHTML = 
            '<div class="option-item-left">' +
                '<div class="option-letter">' + letters[idx] + '</div>' +
                '<div class="option-item-text">' + optText + '</div>' +
            '</div>' +
            '<div class="option-shortcut">[' + (idx + 1) + ']</div>';
        optionsContainer.appendChild(btn);
    });

    // Explanation Drawer (Practice Mode)
    const expCard = document.getElementById('arena-explanation-card');
    if (currentQuizMode === 'practice' && resp.selectedOption !== null) {
        expCard.classList.add('active');
        const letter = qData.correct_letter || letters[qData.options.indexOf(qData.a)] || '';
        document.getElementById('arena-explanation-text').innerHTML = 
            '<strong>Verified Answer: (' + letter + ') ' + qData.a + '</strong><br><br>' +
            'Course Module: <em>' + (SECTION_TITLES[qData.sec] || ('Module ' + qData.sec)) + '</em>' +
            (qData.source ? '<br>Source Reference: <em>' + qData.source + '</em>' : '') +
            (qData.id ? ' • ID: <code>' + qData.id + '</code>' : '');
    } else {
        expCard.classList.remove('active');
    }

    // Bookmarks & Flags
    const isBookmarked = bookmarkedQuestions.has(qData.q);
    document.getElementById('btn-bookmark-current').classList.toggle('active', isBookmarked);

    const flagBtn = document.getElementById('btn-flag-question');
    flagBtn.classList.toggle('flagged', resp.isFlagged);

    // Prev / Next Buttons
    document.getElementById('btn-prev-question').disabled = currentQIndex === 0;

    const nextBtnText = document.getElementById('btn-next-text');
    if (currentQIndex === activeQuizQuestions.length - 1) {
        nextBtnText.textContent = currentQuizMode === 'exam' ? 'Submit Exam' : 'View Results';
    } else {
        nextBtnText.textContent = 'Next Question';
    }

    let totalCorrect = userResponses.filter(r => r.isCorrect === true).length;
    document.getElementById('arena-score').textContent = totalCorrect;
    document.getElementById('arena-streak').textContent = currentStreak;

    renderQuestionPalette();
}

function selectOption(selectedText, optIdx) {
    const qData = activeQuizQuestions[currentQIndex];
    const resp = userResponses[currentQIndex];

    if (currentQuizMode === 'practice' && resp.selectedOption !== null) return;

    const isCorrect = selectedText === qData.a;
    resp.selectedOption = selectedText;
    resp.isCorrect = isCorrect;

    if (isCorrect) {
        currentStreak++;
        if (currentStreak > maxStreak) maxStreak = currentStreak;
        mistakeQuestions.delete(qData.q);
        setStorage('mistakes', Array.from(mistakeQuestions));
        if (currentQuizMode === 'practice') {
            if (currentStreak >= 3 && currentStreak % 3 === 0) {
                playSound('streak');
            } else {
                playSound('correct');
            }
        }
    } else {
        currentStreak = 0;
        mistakeQuestions.add(qData.q);
        setStorage('mistakes', Array.from(mistakeQuestions));
        if (currentQuizMode === 'practice') playSound('wrong');
    }

    if (currentQuizMode === 'exam') {
        playSound('click');
    }

    loadArenaQuestion();
}

function goToPrevQuestion() {
    if (currentQIndex > 0) {
        currentQIndex--;
        loadArenaQuestion();
        playSound('click');
    }
}

function handleNextOrSubmit() {
    if (currentQIndex < activeQuizQuestions.length - 1) {
        currentQIndex++;
        loadArenaQuestion();
        playSound('click');
    } else {
        if (currentQuizMode === 'exam') {
            const unanswered = userResponses.filter(r => r.selectedOption === null).length;
            if (unanswered > 0) {
                if (!confirm('You have ' + unanswered + ' unanswered question(s). Are you sure you want to submit?')) {
                    return;
                }
            }
        }
        finishQuizSession();
    }
}

function toggleCurrentBookmark() {
    const qData = activeQuizQuestions[currentQIndex];
    if (bookmarkedQuestions.has(qData.q)) {
        bookmarkedQuestions.delete(qData.q);
    } else {
        bookmarkedQuestions.add(qData.q);
    }
    setStorage('bookmarks', Array.from(bookmarkedQuestions));
    document.getElementById('btn-bookmark-current').classList.toggle('active', bookmarkedQuestions.has(qData.q));
    renderQuestionPalette();
    playSound('click');
}

function toggleCurrentFlag() {
    userResponses[currentQIndex].isFlagged = !userResponses[currentQIndex].isFlagged;
    document.getElementById('btn-flag-question').classList.toggle('flagged', userResponses[currentQIndex].isFlagged);
    renderQuestionPalette();
    playSound('click');
}

// Question Palette
function toggleQuestionPalette() {
    const overlay = document.getElementById('palette-drawer-overlay');
    overlay.classList.toggle('active');
    playSound('click');
}

function renderQuestionPalette() {
    const container = document.getElementById('palette-cells-container');
    container.innerHTML = '';

    let answeredCount = 0;

    activeQuizQuestions.forEach((q, idx) => {
        const resp = userResponses[idx];
        const cell = document.createElement('div');
        cell.className = 'palette-cell';
        cell.textContent = idx + 1;

        if (idx === currentQIndex) cell.classList.add('current');
        if (resp.isFlagged || bookmarkedQuestions.has(q.q)) cell.classList.add('flagged');

        if (currentQuizMode === 'practice') {
            if (resp.isCorrect === true) cell.classList.add('correct');
            if (resp.isCorrect === false) cell.classList.add('wrong');
        } else {
            if (resp.selectedOption !== null) cell.classList.add('answered');
        }

        if (resp.selectedOption !== null) answeredCount++;

        cell.onclick = () => {
            currentQIndex = idx;
            loadArenaQuestion();
            toggleQuestionPalette();
        };

        container.appendChild(cell);
    });

    document.getElementById('palette-count-answered').textContent = answeredCount;
    document.getElementById('palette-count-total').textContent = activeQuizQuestions.length;
}

// ==========================================================================
// Results & In-Depth Analytics Engine
// ==========================================================================
let currentResultsReviewFilter = 'all';

function finishQuizSession() {
    if (quizTimerInterval) clearInterval(quizTimerInterval);

    showView('results');

    const total = activeQuizQuestions.length;
    const correctCount = userResponses.filter(r => r.isCorrect === true).length;
    const wrongCount = userResponses.filter(r => r.selectedOption !== null && r.isCorrect === false).length;
    const skippedCount = total - (correctCount + wrongCount);
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    const correctPct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const wrongPct = total > 0 ? Math.round((wrongCount / total) * 100) : 0;
    const skippedPct = total > 0 ? Math.round((skippedCount / total) * 100) : 0;

    // Time calculations
    const timeElapsed = (currentQuizMode === 'exam') 
        ? Math.max(0, (activeQuizQuestions.length * 60) - timerSeconds) 
        : timerSeconds;
    const mins = Math.floor(timeElapsed / 60);
    const secs = timeElapsed % 60;
    const timeFormatted = (mins > 0 ? mins + 'm ' : '') + secs + 's';
    const avgSecPerQ = total > 0 ? Math.round(timeElapsed / total) : 0;

    // Top Meta bar
    const modeTag = document.getElementById('result-mode-tag');
    if (modeTag) modeTag.textContent = currentQuizMode === 'exam' ? '⏱️ Exam Simulation' : '🧪 Practice Mode';
    
    const dateTag = document.getElementById('result-date-tag');
    if (dateTag) {
        const today = new Date();
        dateTag.textContent = today.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
    }

    const totalTag = document.getElementById('result-total-tag');
    if (totalTag) totalTag.textContent = total + ' Questions';

    // Animate percentage count-up
    animateScoreCountUp(accuracy);

    // Update ratio pill
    const ratioPill = document.getElementById('result-score-ratio');
    if (ratioPill) ratioPill.textContent = correctCount + ' of ' + total + ' Correct';

    // Animate circular SVG meter (radius 76 -> circumference ~477.5)
    const circle = document.getElementById('score-meter-circle');
    const circumference = 2 * Math.PI * 76;
    circle.style.strokeDasharray = circumference;
    const offset = circumference - (accuracy / 100) * circumference;
    setTimeout(() => {
        circle.style.strokeDashoffset = offset;
    }, 100);

    // Dynamic gradient and glow styling based on performance
    const stop1 = document.getElementById('score-grad-stop-1');
    const stop2 = document.getElementById('score-grad-stop-2');
    const glow = document.getElementById('result-radial-glow');
    if (accuracy >= 90) {
        if (stop1 && stop2) { stop1.setAttribute('stop-color', '#059669'); stop2.setAttribute('stop-color', '#10b981'); }
        if (glow) glow.style.background = 'radial-gradient(circle, rgba(16, 185, 129, 0.3) 0%, transparent 70%)';
    } else if (accuracy >= 75) {
        if (stop1 && stop2) { stop1.setAttribute('stop-color', '#0284c7'); stop2.setAttribute('stop-color', '#38bdf8'); }
        if (glow) glow.style.background = 'radial-gradient(circle, rgba(56, 189, 248, 0.3) 0%, transparent 70%)';
    } else if (accuracy >= 60) {
        if (stop1 && stop2) { stop1.setAttribute('stop-color', '#0d9488'); stop2.setAttribute('stop-color', '#2563eb'); }
        if (glow) glow.style.background = 'radial-gradient(circle, rgba(37, 99, 235, 0.3) 0%, transparent 70%)';
    } else if (accuracy >= 40) {
        if (stop1 && stop2) { stop1.setAttribute('stop-color', '#d97706'); stop2.setAttribute('stop-color', '#f59e0b'); }
        if (glow) glow.style.background = 'radial-gradient(circle, rgba(245, 158, 11, 0.3) 0%, transparent 70%)';
    } else {
        if (stop1 && stop2) { stop1.setAttribute('stop-color', '#dc2626'); stop2.setAttribute('stop-color', '#f87171'); }
        if (glow) glow.style.background = 'radial-gradient(circle, rgba(239, 68, 68, 0.3) 0%, transparent 70%)';
    }

    // Rank badges & qualitative assessment
    const badge = document.getElementById('result-rank-badge');
    const certBadge = document.getElementById('result-nptel-cert');
    const titleMsg = document.getElementById('result-title-msg');
    const subMsg = document.getElementById('result-sub-msg');

    if (accuracy >= 90) {
        badge.textContent = "🏆 IKS Vidwan / Scholar";
        if (certBadge) {
            certBadge.textContent = "🥇 NPTEL ELITE + GOLD (Top Tier)";
            certBadge.className = "nptel-cert-badge gold";
        }
        titleMsg.textContent = "Spectacular Mastery!";
        subMsg.textContent = "Outstanding performance! You have thoroughly mastered the philosophical, mathematical, astronomical, and cultural traditions of Indian Knowledge Systems.";
        triggerConfetti();
        playSound('streak');
    } else if (accuracy >= 75) {
        badge.textContent = "📜 Senior Acharya";
        if (certBadge) {
            certBadge.textContent = "🥈 NPTEL ELITE + SILVER";
            certBadge.className = "nptel-cert-badge silver";
        }
        titleMsg.textContent = "Excellent Command!";
        subMsg.textContent = "Strong command of core IKS streams, classical literature, and applied indigenous sciences. Outstanding achievement!";
        triggerConfetti();
        playSound('correct');
    } else if (accuracy >= 60) {
        badge.textContent = "🪷 IKS Specialist";
        if (certBadge) {
            certBadge.textContent = "🥉 NPTEL ELITE CERTIFIED";
            certBadge.className = "nptel-cert-badge elite";
        }
        titleMsg.textContent = "Solid Score — Elite Qualified!";
        subMsg.textContent = "You met the prestigious NPTEL Elite benchmark! Review your missed concepts below to push your score into the Gold tier.";
        playSound('correct');
    } else if (accuracy >= 40) {
        badge.textContent = "🌱 Vidhyarthi";
        if (certBadge) {
            certBadge.textContent = "📜 SUCCESSFULLY QUALIFIED (≥40%)";
            certBadge.className = "nptel-cert-badge qualified";
        }
        titleMsg.textContent = "Passing Benchmark Achieved!";
        subMsg.textContent = "You cleared the official NPTEL passing qualification threshold. Use targeted module reviews to strengthen key texts and classifications.";
    } else {
        badge.textContent = "📖 Jijnasu / Knowledge Seeker";
        if (certBadge) {
            certBadge.textContent = "📚 NEEDS PRACTICE (<40% Passing)";
            certBadge.className = "nptel-cert-badge needs-practice";
        }
        titleMsg.textContent = "Keep Practicing — You've Got This!";
        subMsg.textContent = "Indian Knowledge Systems encompass deep traditions and rich terminology. Review the step-by-step solutions below and practice missed questions.";
    }

    // Populate 6 Key Stat KPI Cards
    document.getElementById('result-stat-correct').textContent = correctCount;
    document.getElementById('result-stat-correct-pct').textContent = correctPct + '% of total session';

    document.getElementById('result-stat-wrong').textContent = wrongCount;
    document.getElementById('result-stat-wrong-pct').textContent = wrongPct + '% of total session';

    document.getElementById('result-stat-skipped').textContent = skippedCount;
    document.getElementById('result-stat-skipped-pct').textContent = skippedPct + '% of total session';

    document.getElementById('result-stat-time').textContent = timeFormatted;
    document.getElementById('result-stat-mode-time').textContent = currentQuizMode === 'exam' ? 'Elapsed Exam Time' : 'Practice Duration';

    document.getElementById('result-stat-pace').textContent = avgSecPerQ + 's';
    const paceLabel = avgSecPerQ < 20 ? '⚡ Speedy Pacing' : (avgSecPerQ <= 45 ? '🎯 Optimal Exam Pace' : '⏱️ Deliberate Pacing');
    document.getElementById('result-stat-pace-label').textContent = paceLabel;

    document.getElementById('result-stat-streak').textContent = maxStreak;
    document.getElementById('result-stat-streak-sub').textContent = maxStreak >= 5 ? '🔥 High streak run!' : 'Consecutive correct';

    // Missed questions retake button
    const missedQuestions = activeQuizQuestions.filter((q, idx) => userResponses[idx].isCorrect === false || userResponses[idx].selectedOption === null);
    document.getElementById('retake-missed-count').textContent = missedQuestions.length;
    document.getElementById('btn-retake-missed').style.display = missedQuestions.length > 0 ? 'inline-flex' : 'none';

    // Render Topic Mastery Breakdown
    renderTopicMasteryBreakdown();

    // Render In-Depth Question Review
    updateReviewFilterCounts();
    filterResultsReview('all');
}

function animateScoreCountUp(targetVal) {
    const el = document.getElementById('result-score-percent');
    if (!el) return;
    const duration = 1000;
    const startTime = performance.now();
    function step(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(targetVal * ease);
        el.textContent = current + '%';
        if (progress < 1) {
            requestAnimationFrame(step);
        }
    }
    requestAnimationFrame(step);
}

function renderTopicMasteryBreakdown() {
    const breakdownContainer = document.getElementById('result-breakdown-bars');
    if (!breakdownContainer) return;
    breakdownContainer.innerHTML = '';

    const weekStats = {};
    activeQuizQuestions.forEach((q, idx) => {
        if (!weekStats[q.sec]) weekStats[q.sec] = { total: 0, correct: 0, wrong: 0, skipped: 0 };
        weekStats[q.sec].total++;
        if (userResponses[idx].isCorrect === true) {
            weekStats[q.sec].correct++;
        } else if (userResponses[idx].selectedOption === null) {
            weekStats[q.sec].skipped++;
        } else {
            weekStats[q.sec].wrong++;
        }
    });

    const weeksList = Object.keys(weekStats).sort((a,b)=>a-b);
    let masteredCount = 0;

    weeksList.forEach(w => {
        const stat = weekStats[w];
        const pct = Math.round((stat.correct / stat.total) * 100);
        let masteryClass = 'proficient';
        let masteryLabel = 'Proficient';

        if (pct >= 80) {
            masteryClass = 'mastered';
            masteryLabel = 'Mastered';
            masteredCount++;
        } else if (pct < 50) {
            masteryClass = 'weak';
            masteryLabel = 'Needs Review';
        }

        const card = document.createElement('div');
        card.className = 'breakdown-topic-card';
        card.innerHTML = 
            '<div class="breakdown-card-top">' +
                '<span class="breakdown-week-chip">Module ' + w + '</span>' +
                '<div class="breakdown-topic-title">' + (SECTION_TITLES[w] || ('Module ' + w)) + '</div>' +
                '<span class="breakdown-mastery-tag ' + masteryClass + '">' + masteryLabel + '</span>' +
            '</div>' +
            '<div class="breakdown-progress-row">' +
                '<div class="breakdown-progress-track">' +
                    '<div class="breakdown-progress-bar ' + masteryClass + '" style="width: ' + pct + '%;"></div>' +
                '</div>' +
                '<div class="breakdown-stat-ratio">' + stat.correct + ' / ' + stat.total + ' (' + pct + '%)</div>' +
            '</div>' +
            '<div class="breakdown-card-bottom">' +
                '<span class="breakdown-card-note">' + (stat.wrong > 0 ? (stat.wrong + ' missed') : (stat.skipped > 0 ? (stat.skipped + ' skipped') : 'All correct')) + '</span>' +
                '<button class="btn-practice-topic" onclick="practiceSingleWeek(' + w + ')" title="Targeted practice for Module ' + w + '">' +
                    'Practice Topic →' +
                '</button>' +
            '</div>';
        breakdownContainer.appendChild(card);
    });

    const summaryBadge = document.getElementById('breakdown-mastery-summary');
    if (summaryBadge) {
        summaryBadge.textContent = masteredCount + ' of ' + weeksList.length + ' Modules Mastered';
    }
}

function updateReviewFilterCounts() {
    const total = activeQuizQuestions.length;
    const wrongCount = userResponses.filter(r => r.selectedOption !== null && r.isCorrect === false).length;
    const correctCount = userResponses.filter(r => r.isCorrect === true).length;
    const skippedCount = userResponses.filter(r => r.selectedOption === null).length;
    const flaggedCount = userResponses.filter(r => r.isFlagged === true).length;

    const elAll = document.getElementById('rev-filter-all-cnt');
    if (elAll) elAll.textContent = total;
    const elWrong = document.getElementById('rev-filter-wrong-cnt');
    if (elWrong) elWrong.textContent = wrongCount;
    const elCorrect = document.getElementById('rev-filter-correct-cnt');
    if (elCorrect) elCorrect.textContent = correctCount;
    const elSkipped = document.getElementById('rev-filter-skipped-cnt');
    if (elSkipped) elSkipped.textContent = skippedCount;
    const elFlagged = document.getElementById('rev-filter-flagged-cnt');
    if (elFlagged) elFlagged.textContent = flaggedCount;
}

function filterResultsReview(filterType, btnElement = null) {
    currentResultsReviewFilter = filterType;

    const pills = document.querySelectorAll('.review-filter-pill');
    pills.forEach(p => p.classList.remove('active'));
    if (btnElement) {
        btnElement.classList.add('active');
    } else {
        const matchingBtn = document.querySelector('.review-filter-pill[data-filter="' + filterType + '"]');
        if (matchingBtn) matchingBtn.classList.add('active');
    }

    renderResultsReviewCards();
}

function renderResultsReviewCards() {
    const container = document.getElementById('results-review-cards');
    if (!container) return;
    container.innerHTML = '';

    const letters = ['A', 'B', 'C', 'D'];
    let renderedCount = 0;

    activeQuizQuestions.forEach((q, idx) => {
        const resp = userResponses[idx];

        if (currentResultsReviewFilter === 'wrong' && !(resp.selectedOption !== null && resp.isCorrect === false)) return;
        if (currentResultsReviewFilter === 'correct' && !(resp.isCorrect === true)) return;
        if (currentResultsReviewFilter === 'skipped' && !(resp.selectedOption === null)) return;
        if (currentResultsReviewFilter === 'flagged' && !(resp.isFlagged === true)) return;

        renderedCount++;

        let statusClass = 'status-correct';
        let statusBadgeHTML = '<span class="review-status-badge correct">✅ Correct</span>';
        if (resp.selectedOption === null) {
            statusClass = 'status-skipped';
            statusBadgeHTML = '<span class="review-status-badge skipped">⏸️ Skipped</span>';
        } else if (resp.isCorrect === false) {
            statusClass = 'status-wrong';
            statusBadgeHTML = '<span class="review-status-badge wrong">❌ Incorrect</span>';
        }

        const isBookmarked = bookmarkedQuestions.has(q.q);

        const card = document.createElement('div');
        card.className = 'review-card ' + statusClass;

        let optionsHTML = '<div class="review-options-list">';
        q.options.forEach((optText, oIdx) => {
            const isUserSelection = resp.selectedOption === optText;
            const isCorrectOption = optText === q.a;

            let rowClass = 'review-option-row';
            let badgeHTML = '';

            if (isUserSelection && isCorrectOption) {
                rowClass += ' correct-pick';
                badgeHTML = '<span class="review-opt-badge correct">Your Answer ✓</span>';
            } else if (isUserSelection && !isCorrectOption) {
                rowClass += ' wrong-pick';
                badgeHTML = '<span class="review-opt-badge wrong">Your Choice ✗</span>';
            } else if (isCorrectOption) {
                rowClass += ' official-answer';
                badgeHTML = '<span class="review-opt-badge correct">Correct Solution ✓</span>';
            } else {
                rowClass += ' dimmed';
            }

            optionsHTML += 
                '<div class="' + rowClass + '">' +
                    '<div class="review-opt-left">' +
                        '<div class="review-opt-letter">' + letters[oIdx] + '</div>' +
                        '<div class="review-opt-text">' + optText + '</div>' +
                    '</div>' +
                    badgeHTML +
                '</div>';
        });
        optionsHTML += '</div>';

        const letter = q.correct_letter || letters[q.options.indexOf(q.a)] || '';
        const explanationContent = 
            '<strong>Verified Solution: (' + letter + ') ' + q.a + '</strong><br><br>' +
            'Course Module: <strong>' + (SECTION_TITLES[q.sec] || ('Module ' + q.sec)) + '</strong>' +
            (q.id ? ' • Ref ID: <code>' + q.id + '</code>' : '') +
            (q.source ? ' • Source: <em>' + q.source + '</em>' : '');

        const cardHTML = 
            '<div class="review-card-header">' +
                '<div class="review-card-meta-left">' +
                    '<span class="review-q-num">#' + (idx + 1) + ' of ' + activeQuizQuestions.length + '</span>' +
                    '<span class="review-topic-tag">' + (SECTION_TITLES[q.sec] || ('Module ' + q.sec)) + '</span>' +
                    statusBadgeHTML +
                    (resp.isFlagged ? '<span class="review-status-badge flagged">🚩 Flagged</span>' : '') +
                '</div>' +
                '<button class="btn-review-star ' + (isBookmarked ? 'active' : '') + '" onclick="toggleReviewBookmark(' + JSON.stringify(q.q).replace(/"/g, '&quot;') + ', this)" title="Bookmark this question">' +
                    '<svg width="15" height="15" viewBox="0 0 24 24" fill="' + (isBookmarked ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>' +
                '</button>' +
            '</div>' +
            '<div class="review-question-text">' + q.q + '</div>' +
            optionsHTML +
            '<div class="review-explanation-box">' +
                '<div class="review-exp-header">' +
                    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>' +
                    'Solution & Conceptual Rationale' +
                '</div>' +
                '<div class="review-exp-body">' + explanationContent + '</div>' +
            '</div>';

        card.innerHTML = cardHTML;
        container.appendChild(card);
    });

    if (renderedCount === 0) {
        const emptyDiv = document.createElement('div');
        emptyDiv.style.padding = '32px 20px';
        emptyDiv.style.textAlign = 'center';
        emptyDiv.style.color = 'var(--text-secondary)';
        emptyDiv.innerHTML = 'No questions match the "<strong>' + currentResultsReviewFilter + '</strong>" filter.';
        container.appendChild(emptyDiv);
    }
}

function toggleReviewBookmark(qText, btnElement) {
    if (bookmarkedQuestions.has(qText)) {
        bookmarkedQuestions.delete(qText);
        if (btnElement) {
            btnElement.classList.remove('active');
            const svg = btnElement.querySelector('svg');
            if (svg) svg.setAttribute('fill', 'none');
        }
        playSound('click');
    } else {
        bookmarkedQuestions.add(qText);
        if (btnElement) {
            btnElement.classList.add('active');
            const svg = btnElement.querySelector('svg');
            if (svg) svg.setAttribute('fill', 'currentColor');
        }
        playSound('click');
    }
    setStorage('bookmarks', Array.from(bookmarkedQuestions));
    const starLabel = document.getElementById('starred-count-label');
    if (starLabel) starLabel.textContent = bookmarkedQuestions.size;
}

function retakeMissedQuestions() {
    const missed = activeQuizQuestions.filter((q, idx) => userResponses[idx].isCorrect === false || userResponses[idx].selectedOption === null);
    if (missed.length > 0) {
        startQuizSession(missed.map(q => ({ ...q })));
    }
}

function retakeCurrentSession() {
    if (activeQuizQuestions && activeQuizQuestions.length > 0) {
        startQuizSession(activeQuizQuestions.map(q => ({ ...q })));
    }
}

function practiceSingleWeek(weekNum) {
    selectedWeeks = new Set([Number(weekNum)]);
    selectedSubset = 'all';
    selectedQuestionCount = 999;
    setQuizMode('practice');
    startQuizSession();
}

function scrollToReview() {
    const reviewEl = document.getElementById('results-review-section');
    if (reviewEl) {
        reviewEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function printScorecard() {
    window.print();
}

function reviewFullTestAnswers() {
    scrollToReview();
}

// Flashcards
function initFlashcards() {
    flashcardQuestions = RAW_QUESTIONS.filter(q => selectedWeeks.has(q.sec));
    flashcardQuestions = shuffle(flashcardQuestions);
    flashcardIndex = 0;
    document.getElementById('fc-total').textContent = flashcardQuestions.length;
    renderFlashcard();
}

function renderFlashcard() {
    if (!flashcardQuestions.length) return;
    const q = flashcardQuestions[flashcardIndex];
    const card = document.getElementById('active-flashcard');
    card.classList.remove('flipped');

    document.getElementById('fc-index').textContent = flashcardIndex + 1;
    document.getElementById('fc-front-tag').textContent = (SECTION_TITLES[q.sec] || ('Module ' + q.sec)) + (q.id ? ' • ' + q.id : '');
    document.getElementById('fc-front-q').textContent = q.q;
    document.getElementById('fc-back-a').textContent = (q.correct_letter ? '(' + q.correct_letter + ') ' : '') + q.a;
}

function flipCurrentCard() {
    const card = document.getElementById('active-flashcard');
    card.classList.toggle('flipped');
    playSound('click');
}

function nextFlashcard() {
    if (flashcardIndex < flashcardQuestions.length - 1) {
        flashcardIndex++;
    } else {
        flashcardIndex = 0;
    }
    renderFlashcard();
    playSound('click');
}

function prevFlashcard() {
    if (flashcardIndex > 0) {
        flashcardIndex--;
    } else {
        flashcardIndex = flashcardQuestions.length - 1;
    }
    renderFlashcard();
    playSound('click');
}

function rateFlashcard(type) {
    const q = flashcardQuestions[flashcardIndex];
    if (type === 'mastered') {
        mistakeQuestions.delete(q.q);
        playSound('correct');
    } else {
        mistakeQuestions.add(q.q);
        playSound('wrong');
    }
    setStorage('mistakes', Array.from(mistakeQuestions));
    setTimeout(nextFlashcard, 300);
}

// Question Bank
function populateQuestionBankWeeks() {
    const sel = document.getElementById('qbank-week-select');
    sel.innerHTML = '<option value="all">All Modules (' + RAW_QUESTIONS.length + ' Questions)</option>';
    const sectionKeys = Object.keys(SECTION_TITLES).map(Number);
    for (let w of sectionKeys) {
        const opt = document.createElement('option');
        opt.value = w;
        opt.textContent = SECTION_TITLES[w];
        sel.appendChild(opt);
    }
}

function renderQuestionBank(customList = null) {
    populateQuestionBankWeeks();
    const list = customList || RAW_QUESTIONS;
    filterQuestionBank(list);
}

function filterQuestionBank(sourceList = null) {
    const term = document.getElementById('qbank-search-input').value.toLowerCase().trim();
    const selectedW = document.getElementById('qbank-week-select').value;
    const container = document.getElementById('qbank-results-container');
    container.innerHTML = '';

    const list = sourceList || RAW_QUESTIONS;

    const filtered = list.filter(item => {
        const matchWeek = selectedW === 'all' || item.sec === parseInt(selectedW, 10);
        const matchTerm = !term || item.q.toLowerCase().includes(term) || item.a.toLowerCase().includes(term) || (item.id && item.id.toLowerCase().includes(term));
        return matchWeek && matchTerm;
    });

    if (filtered.length === 0) {
        container.innerHTML = '<div style="text-align:center; padding:40px; color:var(--text-secondary);">No questions matched your search criteria.</div>';
        return;
    }

    filtered.forEach(item => {
        const el = document.createElement('div');
        el.className = 'qbank-item';
        el.innerHTML = 
            '<div class="qbank-item-header">' +
                '<span class="qbank-item-week">' + (SECTION_TITLES[item.sec] || ('Module ' + item.sec)) + (item.id ? ' • ' + item.id : '') + '</span>' +
                '<button class="text-action-btn" onclick="startSingleQuestionPractice(\'' + encodeURIComponent(item.q) + '\')">Practice This Q</button>' +
            '</div>' +
            '<div class="qbank-question-text">' + item.q + '</div>' +
            (item.options ? 
                '<div class="qbank-options-preview" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:8px; margin:12px 0; font-size:0.85rem; color:var(--text-secondary);">' +
                    item.options.map((opt, i) => {
                        const isAns = opt === item.a;
                        return '<div style="' + (isAns ? 'font-weight:700; color:var(--accent-emerald);' : '') + '"><strong>' + ['A','B','C','D'][i] + ':</strong> ' + opt + (isAns ? ' ✓' : '') + '</div>';
                    }).join('') +
                '</div>' : '') +
            '<div class="qbank-answer-box">' +
                '<span class="qbank-answer-badge">Verified Answer</span>' +
                '<span class="qbank-answer-val">' + (item.correct_letter ? '(' + item.correct_letter + ') ' : '') + item.a + '</span>' +
            '</div>';
        container.appendChild(el);
    });
}

function startSingleQuestionPractice(encodedQ) {
    const qText = decodeURIComponent(encodedQ);
    const found = RAW_QUESTIONS.find(q => q.q === qText);
    if (found) {
        startQuizSession([found]);
    }
}

// Shortcuts Modal
function openShortcutsModal() {
    document.getElementById('shortcuts-modal-overlay').classList.add('active');
    playSound('click');
}
function closeShortcutsModal() {
    document.getElementById('shortcuts-modal-overlay').classList.remove('active');
    playSound('click');
}

window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;

    const key = e.key.toLowerCase();

    if (document.getElementById('view-arena').classList.contains('active')) {
        if (['1', 'a'].includes(key)) { selectOptionByIndex(0); }
        else if (['2', 'b'].includes(key)) { selectOptionByIndex(1); }
        else if (['3', 'c'].includes(key)) { selectOptionByIndex(2); }
        else if (['4', 'd'].includes(key)) { selectOptionByIndex(3); }
        else if (key === 'enter' || key === ' ') { e.preventDefault(); handleNextOrSubmit(); }
        else if (key === 'arrowleft' || key === 'p') { goToPrevQuestion(); }
        else if (key === 'arrowright' || key === 'n') { handleNextOrSubmit(); }
        else if (key === 'b') { toggleCurrentBookmark(); }
        else if (key === 'f') { toggleCurrentFlag(); }
        else if (key === 'g') { toggleQuestionPalette(); }
    } else if (document.getElementById('view-flashcards').classList.contains('active')) {
        if (key === ' ' || key === 'enter') { e.preventDefault(); flipCurrentCard(); }
        else if (key === 'arrowleft') { prevFlashcard(); }
        else if (key === 'arrowright') { nextFlashcard(); }
        else if (key === '1') { rateFlashcard('review'); }
        else if (key === '2') { rateFlashcard('mastered'); }
    }

    if (key === 't') toggleTheme();
    if (key === 's') toggleSound();
    if (key === '?') openShortcutsModal();
    if (key === 'escape') {
        closeShortcutsModal();
        document.getElementById('palette-drawer-overlay').classList.remove('active');
    }
});

function selectOptionByIndex(idx) {
    const btn = document.getElementById('opt-btn-' + idx);
    if (btn && !btn.disabled) btn.click();
}

// HTML5 Canvas Confetti Particle Engine
function triggerConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const colors = ['#38bdf8', '#0284c7', '#818cf8', '#10b981', '#f59e0b', '#ec4899'];

    for (let i = 0; i < 120; i++) {
        particles.push({
            x: canvas.width / 2,
            y: canvas.height / 2,
            vx: (Math.random() - 0.5) * 16,
            vy: (Math.random() - 0.7) * 16,
            size: Math.random() * 8 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            rotation: Math.random() * 360,
            vRot: (Math.random() - 0.5) * 10,
            opacity: 1
        });
    }

    let animationFrame;
    function render() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let alive = false;

        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.25;
            p.vx *= 0.98;
            p.rotation += p.vRot;
            p.opacity -= 0.007;

            if (p.opacity > 0) {
                alive = true;
                ctx.save();
                ctx.globalAlpha = Math.max(0, p.opacity);
                ctx.translate(p.x, p.y);
                ctx.rotate((p.rotation * Math.PI) / 180);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
                ctx.restore();
            }
        });

        if (alive) {
            animationFrame = requestAnimationFrame(render);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }
    render();
}

// Initialize on Load
window.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initSound();
    buildWeeksFilter();
    updateConfigCounts();
});
