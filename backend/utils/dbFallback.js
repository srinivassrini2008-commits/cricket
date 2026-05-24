const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

const MOCK_FILE_PATH = path.join(__dirname, '../mock_db.json');

// Structured seed data matching MongoDB collections
const initialMockData = {
  users: [
    {
      _id: "664b5f884f09d84f88888881",
      name: "Tournament Admin",
      email: "admin@cricket.com",
      password: "$2a$10$6hB5snWhKg69Mt1s/EuvJ.FhEd09Jv8qWNS6ygZeTMYyPlWd4pgoC" // admin123 hashed
    }
  ],
  teams: [
    { _id: "664b5f884f09d84f88888801", teamName: "Royal Challengers", logo: "RC", captain: "Virat Kohli", wins: 6, losses: 4 },
    { _id: "664b5f884f09d84f88888802", teamName: "Mumbai Indians", logo: "MI", captain: "Rohit Sharma", wins: 5, losses: 5 },
    { _id: "664b5f884f09d84f88888803", teamName: "Chennai Super Kings", logo: "CSK", captain: "MS Dhoni", wins: 7, losses: 3 },
    { _id: "664b5f884f09d84f88888804", teamName: "Kolkata Knight Riders", logo: "KKR", captain: "Shreyas Iyer", wins: 4, losses: 6 }
  ],
  players: [
    { _id: "664b5f884f09d84f88888821", playerName: "Virat Kohli", team: "Royal Challengers", role: "Batsman", runs: 642, wickets: 0, matches: 10, strikeRate: 142.5 },
    { _id: "664b5f884f09d84f88888822", playerName: "Glenn Maxwell", team: "Royal Challengers", role: "All-Rounder", runs: 284, wickets: 6, matches: 10, strikeRate: 172.4 },
    { _id: "664b5f884f09d84f88888823", playerName: "Jasprit Bumrah", team: "Mumbai Indians", role: "Bowler", runs: 12, wickets: 18, matches: 10, strikeRate: 85.0 },
    { _id: "664b5f884f09d84f88888824", playerName: "Rohit Sharma", team: "Mumbai Indians", role: "Batsman", runs: 412, wickets: 0, matches: 10, strikeRate: 135.2 },
    { _id: "664b5f884f09d84f88888825", playerName: "MS Dhoni", team: "Chennai Super Kings", role: "Wicket-Keeper", runs: 210, wickets: 0, matches: 10, strikeRate: 180.6 },
    { _id: "664b5f884f09d84f88888826", playerName: "Ravindra Jadeja", team: "Chennai Super Kings", role: "All-Rounder", runs: 189, wickets: 12, matches: 10, strikeRate: 130.0 },
    { _id: "664b5f884f09d84f88888827", playerName: "Shreyas Iyer", team: "Kolkata Knight Riders", role: "Batsman", runs: 380, wickets: 0, matches: 10, strikeRate: 128.4 },
    { _id: "664b5f884f09d84f88888828", playerName: "Sunil Narine", team: "Kolkata Knight Riders", role: "All-Rounder", runs: 320, wickets: 14, matches: 10, strikeRate: 185.0 }
  ],
  matches: [
    {
      _id: "664b5f884f09d84f88888851",
      teamA: "Royal Challengers",
      teamB: "Mumbai Indians",
      teamALogo: "RC",
      teamBLogo: "MI",
      scoreA: "182/4",
      scoreB: "154/8",
      oversA: "20.0",
      oversB: "17.4",
      currentBatting: "Mumbai Indians",
      status: "Live",
      matchStatusText: "Mumbai Indians need 29 runs in 14 balls to win.",
      venue: "M. Chinnaswamy Stadium, Bengaluru",
      winProbability: 72,
      batsmen: [
        { playerName: "Virat Kohli", runs: 72, balls: 48, strikeRate: 150.0, isStriker: true },
        { playerName: "Glenn Maxwell", runs: 18, balls: 10, strikeRate: 180.0, isStriker: false }
      ],
      bowlers: [
        { playerName: "Jasprit Bumrah", overs: "3.4", wickets: 2, runsConceded: 24, economy: 6.54 },
        { playerName: "Hardik Pandya", overs: "3.0", wickets: 1, runsConceded: 32, economy: 10.66 }
      ]
    },
    {
      _id: "664b5f884f09d84f88888852",
      teamA: "Chennai Super Kings",
      teamB: "Kolkata Knight Riders",
      teamALogo: "CSK",
      teamBLogo: "KKR",
      scoreA: "165/9",
      scoreB: "166/4",
      oversA: "20.0",
      oversB: "18.2",
      currentBatting: "Kolkata Knight Riders",
      status: "Completed",
      matchStatusText: "Kolkata Knight Riders won by 6 wickets.",
      venue: "MA Chidambaram Stadium, Chennai",
      winProbability: 0,
      batsmen: [],
      bowlers: []
    },
    {
      _id: "664b5f884f09d84f88888853",
      teamA: "Royal Challengers",
      teamB: "Chennai Super Kings",
      teamALogo: "RC",
      teamBLogo: "CSK",
      scoreA: "0/0",
      scoreB: "0/0",
      oversA: "0.0",
      oversB: "0.0",
      currentBatting: "Royal Challengers",
      status: "Upcoming",
      matchStatusText: "Match starts tomorrow at 19:30 IST.",
      venue: "M. Chinnaswamy Stadium, Bengaluru",
      winProbability: 50,
      batsmen: [],
      bowlers: []
    }
  ],
  commentaries: [
    {
      _id: "664b5f884f09d84f88888871",
      matchId: "664b5f884f09d84f88888851",
      text: "Siraj to Rohit Sharma, FOUR! Short ball outside off, Rohit cuts it brilliantly through point for a boundary!",
      over: "17.4",
      type: "four",
      createdAt: new Date().toISOString()
    },
    {
      _id: "664b5f884f09d84f88888872",
      matchId: "664b5f884f09d84f88888851",
      text: "Siraj to Rohit Sharma, 1 run, pushed to deep cover for a single.",
      over: "17.3",
      type: "normal",
      createdAt: new Date().toISOString()
    },
    {
      _id: "664b5f884f09d84f88888873",
      matchId: "664b5f884f09d84f88888851",
      text: "Siraj to Hardik Pandya, WICKET! Hardik tries to pull but gets a top edge. Taken comfortably by keeper!",
      over: "17.2",
      type: "wicket",
      createdAt: new Date().toISOString()
    }
  ]
};

// Initialize file database if not present
if (!fs.existsSync(MOCK_FILE_PATH)) {
  fs.writeFileSync(MOCK_FILE_PATH, JSON.stringify(initialMockData, null, 2));
}

const getMockData = () => {
  try {
    const raw = fs.readFileSync(MOCK_FILE_PATH, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    return initialMockData;
  }
};

const saveMockData = (data) => {
  fs.writeFileSync(MOCK_FILE_PATH, JSON.stringify(data, null, 2));
};

const isMongooseConnected = () => {
  // 1 means Mongoose is fully connected to MongoDB
  return mongoose.connection.readyState === 1;
};

module.exports = {
  isMongooseConnected,
  getMockData,
  saveMockData
};
