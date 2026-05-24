const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Team = require('./models/Team');
const Player = require('./models/Player');
const Match = require('./models/Match');
const Commentary = require('./models/Commentary');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/cricket_dashboard';

const seedData = async () => {
  try {
    console.log('Connecting to database...');
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB. Clearing existing data...');

    // Clear existing collections
    await User.deleteMany({});
    await Team.deleteMany({});
    await Player.deleteMany({});
    await Match.deleteMany({});
    await Commentary.deleteMany({});

    console.log('Collections cleared. Inserting seed data...');

    // 1. Create a Default Admin/User for login
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);
    await User.create({
      name: 'Professor / External Examiner',
      email: 'admin@cricket.com',
      password: hashedPassword
    });
    console.log('User admin created (Email: admin@cricket.com, Password: admin123)');

    // 2. Create Teams
    const teams = [
      { teamName: 'Mumbai Mavericks', logo: 'MM', captain: 'Rohit Sharma', wins: 5, losses: 3 },
      { teamName: 'Bangalore Blasters', logo: 'BB', captain: 'Virat Kohli', wins: 4, losses: 4 },
      { teamName: 'Chennai Champions', logo: 'CC', captain: 'MS Dhoni', wins: 6, losses: 2 },
      { teamName: 'Kolkata Knights', logo: 'KK', captain: 'Shreyas Iyer', wins: 3, losses: 5 },
      { teamName: 'Rajasthan Royals', logo: 'RR', captain: 'Sanju Samson', wins: 4, losses: 4 }
    ];
    await Team.insertMany(teams);
    console.log('Teams seeded successfully.');

    // 3. Create Players
    const players = [
      // Mumbai Mavericks
      { playerName: 'Rohit Sharma', team: 'Mumbai Mavericks', role: 'Batsman', runs: 320, wickets: 0, matches: 8, strikeRate: 135.5 },
      { playerName: 'Ishan Kishan', team: 'Mumbai Mavericks', role: 'Wicket-Keeper', runs: 280, wickets: 0, matches: 8, strikeRate: 142.1 },
      { playerName: 'Suryakumar Yadav', team: 'Mumbai Mavericks', role: 'Batsman', runs: 410, wickets: 0, matches: 8, strikeRate: 165.4 },
      { playerName: 'Hardik Pandya', team: 'Mumbai Mavericks', role: 'All-Rounder', runs: 195, wickets: 10, matches: 8, strikeRate: 152.8 },
      { playerName: 'Jasprit Bumrah', team: 'Mumbai Mavericks', role: 'Bowler', runs: 12, wickets: 15, matches: 8, strikeRate: 90.0 },

      // Bangalore Blasters
      { playerName: 'Virat Kohli', team: 'Bangalore Blasters', role: 'Batsman', runs: 450, wickets: 0, matches: 8, strikeRate: 138.9 },
      { playerName: 'Faf du Plessis', team: 'Bangalore Blasters', role: 'Batsman', runs: 310, wickets: 0, matches: 8, strikeRate: 136.2 },
      { playerName: 'Glenn Maxwell', team: 'Bangalore Blasters', role: 'All-Rounder', runs: 220, wickets: 6, matches: 8, strikeRate: 172.5 },
      { playerName: 'Dinesh Karthik', team: 'Bangalore Blasters', role: 'Wicket-Keeper', runs: 180, wickets: 0, matches: 8, strikeRate: 158.3 },
      { playerName: 'Mohammed Siraj', team: 'Bangalore Blasters', role: 'Bowler', runs: 8, wickets: 11, matches: 8, strikeRate: 75.0 },

      // Chennai Champions
      { playerName: 'Ruturaj Gaikwad', team: 'Chennai Champions', role: 'Batsman', runs: 380, wickets: 0, matches: 8, strikeRate: 140.0 },
      { playerName: 'Devon Conway', team: 'Chennai Champions', role: 'Wicket-Keeper', runs: 290, wickets: 0, matches: 8, strikeRate: 132.8 },
      { playerName: 'Shivam Dube', team: 'Chennai Champions', role: 'Batsman', runs: 340, wickets: 0, matches: 8, strikeRate: 160.5 },
      { playerName: 'Ravindra Jadeja', team: 'Chennai Champions', role: 'All-Rounder', runs: 150, wickets: 12, matches: 8, strikeRate: 138.2 },
      { playerName: 'MS Dhoni', team: 'Chennai Champions', role: 'Wicket-Keeper', runs: 110, wickets: 0, matches: 8, strikeRate: 185.0 },
      { playerName: 'Matheesha Pathirana', team: 'Chennai Champions', role: 'Bowler', runs: 2, wickets: 14, matches: 8, strikeRate: 60.0 }
    ];
    await Player.insertMany(players);
    console.log('Players seeded successfully.');

    // 4. Create Matches
    // Live Match
    const liveMatch = new Match({
      teamA: 'Mumbai Mavericks',
      teamB: 'Bangalore Blasters',
      teamALogo: 'MM',
      teamBLogo: 'BB',
      scoreA: '172/6',
      scoreB: '148/4',
      oversA: '20.0',
      oversB: '16.4',
      currentBatting: 'Bangalore Blasters',
      status: 'Live',
      matchStatusText: 'Bangalore Blasters need 25 runs in 20 balls',
      venue: 'Wankhede Stadium, Mumbai',
      winProbability: 40, // 40% chance for Team A (Mavericks), 60% for Team B (Blasters)
      batsmen: [
        { playerName: 'Virat Kohli', runs: 72, balls: 48, strikeRate: 150.0, isStriker: true },
        { playerName: 'Glenn Maxwell', runs: 18, balls: 10, strikeRate: 180.0, isStriker: false }
      ],
      bowlers: [
        { playerName: 'Jasprit Bumrah', overs: '3.4', wickets: 2, runsConceded: 24, economy: 6.54 },
        { playerName: 'Hardik Pandya', overs: '3.0', wickets: 1, runsConceded: 32, economy: 10.66 }
      ]
    });
    const savedLiveMatch = await liveMatch.save();

    // Completed Match
    const completedMatch = new Match({
      teamA: 'Chennai Champions',
      teamB: 'Rajasthan Royals',
      teamALogo: 'CC',
      teamBLogo: 'RR',
      scoreA: '192/4',
      scoreB: '165/8',
      oversA: '20.0',
      oversB: '20.0',
      currentBatting: 'Completed',
      status: 'Completed',
      matchStatusText: 'Chennai Champions won by 27 runs',
      venue: 'M. A. Chidambaram Stadium, Chennai',
      winProbability: 100,
      batsmen: [],
      bowlers: []
    });
    await completedMatch.save();

    // Upcoming Match
    const upcomingMatch = new Match({
      teamA: 'Kolkata Knights',
      teamB: 'Rajasthan Royals',
      teamALogo: 'KK',
      teamBLogo: 'RR',
      scoreA: '0/0',
      scoreB: '0/0',
      oversA: '0.0',
      oversB: '0.0',
      currentBatting: 'Upcoming',
      status: 'Upcoming',
      matchStatusText: 'Match starts tomorrow at 7:30 PM IST',
      venue: 'Eden Gardens, Kolkata',
      winProbability: 50,
      batsmen: [],
      bowlers: []
    });
    await upcomingMatch.save();

    console.log('Matches seeded successfully.');

    // 5. Create Commentary for the Live Match
    const commentaries = [
      {
        matchId: savedLiveMatch._id,
        over: '16.4',
        text: 'Bumrah to Kohli, 1 run. Tucked away softly to deep mid-wicket. Kohli retains strike.',
        type: 'normal'
      },
      {
        matchId: savedLiveMatch._id,
        over: '16.3',
        text: 'Bumrah to Maxwell, 2 runs. Slashed away through the covers, excellent double by Maxwell and Kohli.',
        type: 'normal'
      },
      {
        matchId: savedLiveMatch._id,
        over: '16.2',
        text: 'Bumrah to Maxwell, SIX! Out of the ground! Bumrah goes short, Maxwell swivels and pulls it over the deep backward square boundary! What a hit!',
        type: 'six'
      },
      {
        matchId: savedLiveMatch._id,
        over: '16.1',
        text: 'Bumrah to Kohli, 1 run. Yorker on the off stump, Kohli digs it out to third man.',
        type: 'normal'
      },
      {
        matchId: savedLiveMatch._id,
        over: '15.6',
        text: 'Pandya to Maxwell, FOUR! Stand and deliver. Slower ball wide outside off, Maxwell extends his arms and smashes it over extra cover!',
        type: 'four'
      },
      {
        matchId: savedLiveMatch._id,
        over: '15.5',
        text: 'Pandya to Maxwell, dot ball. Smart change of pace from Pandya. Maxwell swings but is completely beaten.',
        type: 'normal'
      },
      {
        matchId: savedLiveMatch._id,
        over: '15.4',
        text: 'Pandya to Dinesh Karthik, WICKET! Caught at deep long-off! Karthik goes for a straight drive but fails to time it. Jasprit Bumrah takes a simple catch. Massive moment in this match!',
        type: 'wicket'
      }
    ];

    await Commentary.insertMany(commentaries);
    console.log('Commentary seeded successfully.');

    console.log('Database seeding completed successfully.');
    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
