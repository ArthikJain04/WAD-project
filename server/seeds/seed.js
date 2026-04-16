const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config();

const User = require('../models/User');
const Quiz = require('../models/Quiz');
const Challenge = require('../models/Challenge');
const Badge = require('../models/Badge');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Quiz.deleteMany({});
    await Challenge.deleteMany({});
    await Badge.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // ==================== BADGES ====================
    const badges = await Badge.create([
      {
        name: 'Eco Seedling',
        description: 'Welcome to your green journey! Earned by joining the platform.',
        icon: '🌱',
        category: 'special',
        criteria: 'Join the EcoQuest platform',
        requirement: { type: 'points', value: 0 },
        rarity: 'common'
      },
      {
        name: 'Quiz Starter',
        description: 'Completed your first environmental quiz!',
        icon: '📝',
        category: 'quiz',
        criteria: 'Complete 1 quiz',
        requirement: { type: 'quizzes', value: 1 },
        rarity: 'common'
      },
      {
        name: 'Knowledge Seeker',
        description: 'Completed 3 quizzes. You\'re building real knowledge!',
        icon: '📚',
        category: 'quiz',
        criteria: 'Complete 3 quizzes',
        requirement: { type: 'quizzes', value: 3 },
        rarity: 'uncommon'
      },
      {
        name: 'Quiz Master',
        description: 'Completed all 6 quizzes! True environmental scholar.',
        icon: '🎓',
        category: 'quiz',
        criteria: 'Complete 6 quizzes',
        requirement: { type: 'quizzes', value: 6 },
        rarity: 'rare'
      },
      {
        name: 'Action Taker',
        description: 'Completed your first real-world challenge!',
        icon: '💪',
        category: 'challenge',
        criteria: 'Complete 1 challenge',
        requirement: { type: 'challenges', value: 1 },
        rarity: 'common'
      },
      {
        name: 'Eco Warrior',
        description: 'Completed 3 real-world challenges. You\'re making a difference!',
        icon: '⚔️',
        category: 'challenge',
        criteria: 'Complete 3 challenges',
        requirement: { type: 'challenges', value: 3 },
        rarity: 'uncommon'
      },
      {
        name: 'Green Champion',
        description: 'Completed 5 challenges. A true environmental champion!',
        icon: '🏆',
        category: 'challenge',
        criteria: 'Complete 5 challenges',
        requirement: { type: 'challenges', value: 5 },
        rarity: 'rare'
      },
      {
        name: 'Century Club',
        description: 'Earned 100 eco-points! You\'re on fire!',
        icon: '💯',
        category: 'points',
        criteria: 'Earn 100 eco-points',
        requirement: { type: 'points', value: 100 },
        rarity: 'uncommon'
      },
      {
        name: 'Eco Legend',
        description: 'Earned 500 eco-points. You\'re a legend!',
        icon: '🌟',
        category: 'points',
        criteria: 'Earn 500 eco-points',
        requirement: { type: 'points', value: 500 },
        rarity: 'epic'
      },
      {
        name: 'Planet Savior',
        description: 'Earned 1000 eco-points. The planet thanks you!',
        icon: '🌍',
        category: 'points',
        criteria: 'Earn 1000 eco-points',
        requirement: { type: 'points', value: 1000 },
        rarity: 'legendary'
      }
    ]);
    console.log(`🎖️  Created ${badges.length} badges`);

    // ==================== QUIZZES ====================
    const quizzes = await Quiz.create([
      {
        title: 'Water Conservation Basics',
        description: 'Test your knowledge about water conservation techniques and the importance of preserving our water resources.',
        category: 'water',
        difficulty: 'easy',
        icon: '💧',
        points: 20,
        timeLimit: 300,
        questions: [
          {
            question: 'What percentage of Earth\'s water is fresh water available for human use?',
            options: ['About 70%', 'About 25%', 'Less than 1%', 'About 10%'],
            correctAnswer: 2,
            explanation: 'Less than 1% of all water on Earth is fresh water available for human use. Most water is saltwater in oceans (97%) or frozen in ice caps (2%).'
          },
          {
            question: 'Which of the following uses the MOST water in a typical Indian household?',
            options: ['Cooking', 'Toilet flushing', 'Bathing and washing', 'Drinking'],
            correctAnswer: 2,
            explanation: 'Bathing and washing (clothes, dishes) typically consume the most water in Indian households, accounting for about 50-60% of domestic water use.'
          },
          {
            question: 'What is rainwater harvesting?',
            options: ['Selling rainwater commercially', 'Collecting and storing rainwater for later use', 'Purifying river water', 'Melting snow for drinking'],
            correctAnswer: 1,
            explanation: 'Rainwater harvesting is the collection and storage of rain, rather than allowing it to run off. It can be used for irrigation, washing, and after treatment, even for drinking.'
          },
          {
            question: 'A dripping faucet can waste approximately how many liters per day?',
            options: ['1-2 liters', '5-10 liters', '20-50 liters', '100+ liters'],
            correctAnswer: 2,
            explanation: 'A dripping faucet can waste 20-50 liters per day depending on the rate of drip. That\'s thousands of liters per year wasted!'
          },
          {
            question: 'Which irrigation method is most water-efficient?',
            options: ['Flood irrigation', 'Sprinkler irrigation', 'Drip irrigation', 'Canal irrigation'],
            correctAnswer: 2,
            explanation: 'Drip irrigation is the most water-efficient method, delivering water directly to plant roots with minimal evaporation or runoff, saving up to 60% water compared to traditional methods.'
          }
        ]
      },
      {
        title: 'Waste Management & Recycling',
        description: 'Learn about proper waste segregation, recycling practices, and reducing our environmental footprint through better waste management.',
        category: 'waste',
        difficulty: 'easy',
        icon: '♻️',
        points: 20,
        timeLimit: 300,
        questions: [
          {
            question: 'What are the two main categories for waste segregation in India?',
            options: ['Paper and Plastic', 'Wet (biodegradable) and Dry (non-biodegradable)', 'Heavy and Light', 'Toxic and Non-toxic'],
            correctAnswer: 1,
            explanation: 'In India, waste is primarily segregated into wet (biodegradable/green bin) and dry (non-biodegradable/blue bin) waste as per Swachh Bharat guidelines.'
          },
          {
            question: 'How long does a plastic bottle take to decompose in a landfill?',
            options: ['10-20 years', '50-100 years', '450+ years', '1000+ years'],
            correctAnswer: 2,
            explanation: 'A plastic bottle takes approximately 450 years or more to decompose. This is why reducing plastic use and proper recycling is crucial.'
          },
          {
            question: 'What does the "3R" principle stand for?',
            options: ['Reuse, Return, Repair', 'Reduce, Reuse, Recycle', 'Refuse, Reduce, Return', 'Recycle, Repair, Resell'],
            correctAnswer: 1,
            explanation: 'The 3R principle stands for Reduce, Reuse, Recycle — in that order of priority. Reducing consumption is the most effective way to minimize waste.'
          },
          {
            question: 'Which type of waste should NOT be put in a regular dustbin?',
            options: ['Paper', 'Vegetable peels', 'Batteries and e-waste', 'Cloth scraps'],
            correctAnswer: 2,
            explanation: 'Batteries and e-waste contain hazardous materials (lead, mercury, cadmium) and should be disposed of through specialized e-waste collection centers.'
          },
          {
            question: 'What is composting?',
            options: ['Burning waste safely', 'Chemical treatment of plastic', 'Converting organic waste into nutrient-rich soil', 'Dumping waste underground'],
            correctAnswer: 2,
            explanation: 'Composting is the natural process of recycling organic matter (food scraps, leaves) into a valuable fertilizer known as compost, enriching soil and reducing landfill waste.'
          }
        ]
      },
      {
        title: 'Renewable Energy Revolution',
        description: 'Explore the world of clean energy, from solar and wind to the future of sustainable power generation.',
        category: 'energy',
        difficulty: 'medium',
        icon: '⚡',
        points: 30,
        timeLimit: 300,
        questions: [
          {
            question: 'Which country is the world\'s largest producer of solar energy?',
            options: ['USA', 'Germany', 'China', 'India'],
            correctAnswer: 2,
            explanation: 'China is the world\'s largest producer of solar energy, with massive solar farms and leading global manufacturing of solar panels.'
          },
          {
            question: 'What is India\'s renewable energy target for 2030?',
            options: ['100 GW', '250 GW', '500 GW', '750 GW'],
            correctAnswer: 2,
            explanation: 'India has set an ambitious target of 500 GW of renewable energy capacity by 2030, as part of its climate commitments under the Paris Agreement.'
          },
          {
            question: 'Which renewable energy source generates electricity from Earth\'s internal heat?',
            options: ['Solar energy', 'Wind energy', 'Geothermal energy', 'Tidal energy'],
            correctAnswer: 2,
            explanation: 'Geothermal energy harnesses heat from Earth\'s interior. Countries like Iceland generate nearly 100% of their electricity from geothermal and hydroelectric sources.'
          },
          {
            question: 'What is a carbon footprint?',
            options: ['Footprint left by coal', 'Total greenhouse gases produced by human activities', 'Amount of carbon in soil', 'Size of a coal mine'],
            correctAnswer: 1,
            explanation: 'A carbon footprint is the total amount of greenhouse gases (mainly CO2) generated by our actions, including driving, energy use, food consumption, and manufacturing.'
          },
          {
            question: 'Which household appliance typically consumes the most electricity?',
            options: ['Refrigerator', 'Air conditioner', 'Television', 'Washing machine'],
            correctAnswer: 1,
            explanation: 'Air conditioners are typically the highest electricity consumers in Indian households, especially during summer months, accounting for 40-60% of the electricity bill.'
          }
        ]
      },
      {
        title: 'Biodiversity & Ecosystems',
        description: 'Discover the incredible diversity of life on Earth and understand why protecting ecosystems is vital for our survival.',
        category: 'biodiversity',
        difficulty: 'medium',
        icon: '🦋',
        points: 30,
        timeLimit: 300,
        questions: [
          {
            question: 'India is one of the world\'s mega-biodiverse countries. How many biodiversity hotspots does India have?',
            options: ['2', '4', '6', '8'],
            correctAnswer: 1,
            explanation: 'India has 4 biodiversity hotspots: Western Ghats, Eastern Himalayas, Indo-Burma region, and Sundaland (Nicobar Islands).'
          },
          {
            question: 'What is the primary cause of species extinction today?',
            options: ['Natural disasters', 'Habitat destruction by humans', 'Disease', 'Climate change'],
            correctAnswer: 1,
            explanation: 'Habitat destruction through deforestation, urbanization, and agriculture is the #1 cause of species extinction, affecting over 85% of endangered species.'
          },
          {
            question: 'Which animal is considered an "umbrella species" for conservation in India?',
            options: ['Elephant', 'Tiger', 'Peacock', 'Cow'],
            correctAnswer: 1,
            explanation: 'The Tiger is an umbrella species — protecting tiger habitats (like Project Tiger reserves) automatically protects thousands of other species that share the same ecosystem.'
          },
          {
            question: 'What percentage of oxygen is produced by ocean phytoplankton?',
            options: ['10-20%', '30-40%', '50-80%', '90-100%'],
            correctAnswer: 2,
            explanation: 'Ocean phytoplankton produce 50-80% of Earth\'s oxygen through photosynthesis. This makes ocean health critical for all life on Earth.'
          },
          {
            question: 'What is a "keystone species"?',
            options: ['The largest animal in an ecosystem', 'A species that other species depend on disproportionately', 'An endangered species', 'A species found only in one location'],
            correctAnswer: 1,
            explanation: 'A keystone species has a disproportionately large effect on its ecosystem relative to its abundance. Removing it would drastically change the ecosystem (e.g., bees as pollinators).'
          }
        ]
      },
      {
        title: 'Climate Change Deep Dive',
        description: 'Understand the science, impacts, and solutions to the most pressing environmental challenge of our time.',
        category: 'climate',
        difficulty: 'hard',
        icon: '🌡️',
        points: 40,
        timeLimit: 360,
        questions: [
          {
            question: 'What is the primary greenhouse gas responsible for global warming?',
            options: ['Oxygen', 'Nitrogen', 'Carbon dioxide (CO2)', 'Hydrogen'],
            correctAnswer: 2,
            explanation: 'Carbon dioxide (CO2) is the primary greenhouse gas driving global warming, mainly from burning fossil fuels, deforestation, and industrial processes.'
          },
          {
            question: 'What does the Paris Agreement aim to limit global temperature rise to?',
            options: ['1°C above pre-industrial levels', '1.5°C above pre-industrial levels', '2.5°C above pre-industrial levels', '3°C above pre-industrial levels'],
            correctAnswer: 1,
            explanation: 'The Paris Agreement (2015) aims to limit global warming to 1.5°C above pre-industrial levels, with a hard cap of 2°C. Currently, we\'re at about 1.1°C above.'
          },
          {
            question: 'Which sector contributes the most to greenhouse gas emissions globally?',
            options: ['Agriculture', 'Transportation', 'Energy production (electricity & heat)', 'Manufacturing'],
            correctAnswer: 2,
            explanation: 'Energy production (electricity and heat) contributes about 25% of global emissions, making it the largest single sector. This is why transitioning to renewables is critical.'
          },
          {
            question: 'What is the "greenhouse effect"?',
            options: ['Plants growing faster in greenhouses', 'Heat trapped in Earth\'s atmosphere by greenhouse gases', 'Green coloring of polluted water', 'The effect of painting houses green'],
            correctAnswer: 1,
            explanation: 'The greenhouse effect is the process where gases in Earth\'s atmosphere (CO2, methane, etc.) trap heat from the sun, warming the planet. Without it, Earth would be -18°C, but excess gases are causing dangerous warming.'
          },
          {
            question: 'What is "carbon neutrality" or "net zero"?',
            options: ['Having zero carbon in the atmosphere', 'Balancing CO2 emissions with CO2 removal', 'Using only carbon-free products', 'Planting trees equal to carbon emitted'],
            correctAnswer: 1,
            explanation: 'Carbon neutrality means balancing the amount of CO2 emitted with an equivalent amount removed (through forests, carbon capture, etc.), resulting in net-zero emissions.'
          }
        ]
      },
      {
        title: 'Sustainable Living Guide',
        description: 'Learn practical ways to live more sustainably in your daily life — from food choices to transportation alternatives.',
        category: 'living',
        difficulty: 'easy',
        icon: '🏡',
        points: 20,
        timeLimit: 300,
        questions: [
          {
            question: 'Which food choice has the LOWEST carbon footprint?',
            options: ['Beef', 'Chicken', 'Plant-based diet (lentils, vegetables)', 'Pork'],
            correctAnswer: 2,
            explanation: 'A plant-based diet has the lowest carbon footprint. Producing 1 kg of beef emits 60 kg of CO2, while 1 kg of lentils emits only 0.9 kg of CO2.'
          },
          {
            question: 'What is "upcycling"?',
            options: ['Recycling plastics', 'Transforming waste into higher-value products', 'Selling old items online', 'Donating clothes'],
            correctAnswer: 1,
            explanation: 'Upcycling is the creative reuse of waste materials, transforming them into products of higher quality or value than the original. E.g., turning old jeans into a bag.'
          },
          {
            question: 'Which mode of transport has the lowest per-person carbon emissions?',
            options: ['Private car', 'Motorcycle', 'Public bus/metro', 'Auto-rickshaw'],
            correctAnswer: 2,
            explanation: 'Public transportation (bus/metro) has the lowest per-person carbon emissions as the emissions are shared among many passengers. A loaded bus is 10x more efficient than a private car.'
          },
          {
            question: 'What does "fast fashion" refer to?',
            options: ['Quick delivery of clothes', 'Cheaply made, trend-based clothing that\'s quickly discarded', 'Running clothing brands', 'Fashion shows'],
            correctAnswer: 1,
            explanation: 'Fast fashion refers to inexpensive, trend-driven clothing produced rapidly, leading to massive waste. The fashion industry produces 10% of global carbon emissions.'
          },
          {
            question: 'How much food is globally wasted each year?',
            options: ['About 5%', 'About 15%', 'About one-third (33%)', 'About 50%'],
            correctAnswer: 2,
            explanation: 'Approximately one-third of all food produced globally is wasted. In India, this amounts to about 40% of food production, costing ₹92,000 crores annually.'
          }
        ]
      }
    ]);
    console.log(`📝 Created ${quizzes.length} quizzes`);

    // ==================== CHALLENGES ====================
    const challenges = await Challenge.create([
      {
        title: 'Plant a Tree 🌳',
        description: 'Plant a sapling in your school, home, or local community area. Document your planting with a photo!',
        category: 'biodiversity',
        type: 'monthly',
        points: 50,
        icon: '🌳',
        impact: 'One tree absorbs ~22 kg of CO2 per year and produces enough oxygen for 2 people.',
        instructions: [
          'Choose a native tree species suitable for your local climate',
          'Find an appropriate location (school garden, home, community park)',
          'Dig a hole twice the width of the root ball',
          'Plant the sapling and water it thoroughly',
          'Take a photo with your planted tree',
          'Commit to watering it weekly for the first 3 months'
        ]
      },
      {
        title: 'Zero Waste Day ♻️',
        description: 'Go one entire day producing zero non-recyclable waste. Plan your meals, carry a reusable bottle and bag!',
        category: 'waste',
        type: 'daily',
        points: 30,
        icon: '♻️',
        impact: 'India generates 62 million tonnes of waste annually. Every zero-waste day makes a difference!',
        instructions: [
          'Carry a reusable water bottle and shopping bag',
          'Pack lunch in reusable containers (no plastic wrap)',
          'Refuse single-use plastics (straws, cups, cutlery)',
          'Segregate any waste you do produce',
          'Compost food scraps if possible',
          'Track and share your zero-waste achievements'
        ]
      },
      {
        title: 'Waste Segregation Week 🗑️',
        description: 'Practice proper waste segregation at home and school for one full week. Sort wet and dry waste consistently.',
        category: 'waste',
        type: 'weekly',
        points: 40,
        icon: '🗑️',
        impact: 'Proper waste segregation can reduce landfill volume by up to 80% and enables recycling.',
        instructions: [
          'Set up separate bins for wet and dry waste at home',
          'Learn which items go in which category',
          'Educate family members about proper segregation',
          'Maintain the practice for 7 consecutive days',
          'Keep a daily log of waste segregated',
          'Report how much recyclable material you collected'
        ]
      },
      {
        title: 'Energy Saver Challenge ⚡',
        description: 'Reduce your household electricity consumption by 20% for a week by adopting smart habits.',
        category: 'energy',
        type: 'weekly',
        points: 35,
        icon: '⚡',
        impact: 'Reducing electricity by 20% can save ~50 units/month, preventing ~40 kg of CO2 emissions.',
        instructions: [
          'Switch off lights and fans when leaving a room',
          'Unplug chargers and devices when not in use',
          'Use natural light during daytime hours',
          'Set AC temperature to 24°C or higher',
          'Use LED bulbs instead of incandescent ones',
          'Compare your electricity meter reading before and after the week'
        ]
      },
      {
        title: 'Water Conservation Drive 💧',
        description: 'Monitor and reduce your daily water usage. Take shorter showers, fix leaks, and practice mindful water use.',
        category: 'water',
        type: 'weekly',
        points: 35,
        icon: '💧',
        impact: 'An average Indian uses 135 liters/day. Reducing by 20% saves over 200 liters per week!',
        instructions: [
          'Limit showers to 5 minutes',
          'Turn off taps while brushing teeth and soaping hands',
          'Check and report any leaking taps at home and school',
          'Use a bucket instead of running water for washing',
          'Reuse water from washing vegetables for watering plants',
          'Track estimated daily water savings'
        ]
      },
      {
        title: 'Green Commute Week 🚲',
        description: 'Use eco-friendly transportation for your daily commute — walk, cycle, carpool, or use public transport.',
        category: 'climate',
        type: 'weekly',
        points: 40,
        icon: '🚲',
        impact: 'Switching from a car to cycling for 10 km saves ~2.5 kg of CO2 per trip!',
        instructions: [
          'Walk or cycle for short distances (under 3 km)',
          'Use public transport (bus/metro) for longer distances',
          'Organize carpooling with classmates or colleagues',
          'Track the distance traveled by eco-friendly means',
          'Calculate estimated CO2 saved versus regular commute',
          'Encourage at least 2 friends to join you'
        ]
      },
      {
        title: 'Plastic-Free Campus 🚫',
        description: 'Lead a plastic-free initiative in your school or college for one week. Say no to single-use plastics!',
        category: 'waste',
        type: 'weekly',
        points: 45,
        icon: '🚫',
        impact: 'India uses 14 million tonnes of plastic annually. Campus initiatives can inspire thousands of students!',
        instructions: [
          'Carry a reusable water bottle to campus every day',
          'Refuse plastic-wrapped snacks from the canteen',
          'Bring lunch in steel or glass containers',
          'Set up a "plastic collection drive" with friends',
          'Create awareness posters for your classroom',
          'Document the total plastic items refused during the week'
        ]
      },
      {
        title: 'Biodiversity Survey 🔍',
        description: 'Conduct a mini biodiversity survey of your local area. Document different species of plants, birds, and insects.',
        category: 'biodiversity',
        type: 'monthly',
        points: 50,
        icon: '🔍',
        impact: 'Citizen science biodiversity surveys help track species population health and identify conservation priorities.',
        instructions: [
          'Choose a local area (park, garden, school campus, wetland)',
          'Spend at least 2 hours observing different species',
          'Document birds, insects, plants, and trees you spot',
          'Take photos for identification if possible',
          'Use apps like iNaturalist or Google Lens for species ID',
          'Submit a list of at least 15 different species observed'
        ]
      }
    ]);
    console.log(`🌟 Created ${challenges.length} challenges`);

    // ==================== DEMO USERS ====================
    const demoUsers = await User.create([
      {
        name: 'Arjun Sharma',
        email: 'arjun@demo.com',
        password: 'demo123',
        school: 'Delhi Public School',
        role: 'student',
        ecoPoints: 280,
        level: 3,
        streak: 5
      },
      {
        name: 'Priya Patel',
        email: 'priya@demo.com',
        password: 'demo123',
        school: 'Delhi Public School',
        role: 'student',
        ecoPoints: 450,
        level: 5,
        streak: 12
      },
      {
        name: 'Rahul Kumar',
        email: 'rahul@demo.com',
        password: 'demo123',
        school: 'St. Xavier\'s College',
        role: 'student',
        ecoPoints: 180,
        level: 2,
        streak: 3
      },
      {
        name: 'Ananya Singh',
        email: 'ananya@demo.com',
        password: 'demo123',
        school: 'St. Xavier\'s College',
        role: 'student',
        ecoPoints: 620,
        level: 7,
        streak: 20
      },
      {
        name: 'Vikram Reddy',
        email: 'vikram@demo.com',
        password: 'demo123',
        school: 'IIT Bombay',
        role: 'student',
        ecoPoints: 340,
        level: 4,
        streak: 8
      },
      {
        name: 'Sneha Desai',
        email: 'sneha@demo.com',
        password: 'demo123',
        school: 'IIT Bombay',
        role: 'student',
        ecoPoints: 150,
        level: 2,
        streak: 2
      },
      {
        name: 'Dr. Meera Joshi',
        email: 'meera@demo.com',
        password: 'demo123',
        school: 'Delhi Public School',
        role: 'teacher',
        ecoPoints: 100,
        level: 2,
        streak: 0
      },
      {
        name: 'Student Demo',
        email: 'student@demo.com',
        password: 'demo123',
        school: 'Delhi Public School',
        role: 'student',
        ecoPoints: 0,
        level: 1,
        streak: 0
      }
    ]);
    console.log(`👥 Created ${demoUsers.length} demo users`);

    console.log('\n✅ Seed completed successfully!');
    console.log('\n📋 Demo Login Credentials:');
    console.log('   Student: student@demo.com / demo123');
    console.log('   Teacher: meera@demo.com / demo123');
    console.log('   Top Student: ananya@demo.com / demo123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

seedData();
