// ═══════════════════════════════════════════════════════
// VYBE — Mock Data Layer
// Realistic data for development — swap with Supabase later
// ═══════════════════════════════════════════════════════

import type {
  Profile, VybeEvent, DailyDrop, Invite, DashboardStats,
  AnalyticsData, Report, DropStats
} from "./types";

// ─── HELPER ───────────────────────────────────────────
const ago = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString();
};

const future = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString();
};

// ─── PROFILES ─────────────────────────────────────────
export const mockProfiles: Profile[] = [
  {
    id: "u1", username: "aarav.24", fullName: "Aarav Mehta", email: "aarav@example.com", phone: "+919876543210",
    bio: "Coffee snob by day, neon bowler by night.", dateOfBirth: "2001-03-15", age: 24, gender: "male", preferredGender: "female",
    phoneVerified: true, instagramLinked: true, instagramHandle: "@aarav.vibes", livenessVerified: true,
    status: "approved", verificationStep: "review", trustScore: 98, eventsAttended: 12, eventsFlaked: 1,
    lastActive: ago(0), totalInvitesSent: 24, totalInvitesReceived: 18, totalInvitesAccepted: 15, matchRate: 62.5,
    photoCount: 6, avatarUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=100&auto=format&fit=crop",
    createdAt: ago(45), updatedAt: ago(0), approvedAt: ago(40),
  },
  {
    id: "u2", username: "priya.s", fullName: "Priya Sharma", email: "priya@example.com", phone: "+919876543211",
    bio: "Architect by trade, poet by night. Will drag you to art galleries.", dateOfBirth: "2000-07-22", age: 25, gender: "female", preferredGender: "male",
    phoneVerified: true, instagramLinked: true, instagramHandle: "@priya.builds", livenessVerified: true,
    status: "approved", verificationStep: "review", trustScore: 95, eventsAttended: 8, eventsFlaked: 0,
    lastActive: ago(1), totalInvitesSent: 10, totalInvitesReceived: 32, totalInvitesAccepted: 22, matchRate: 68.8,
    photoCount: 5, avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop",
    createdAt: ago(30), updatedAt: ago(1), approvedAt: ago(28),
  },
  {
    id: "u3", username: "rohan.k", fullName: "Rohan Kapoor", email: "rohan@example.com", phone: "+919876543212",
    bio: "Startup founder. Basketball addict. Trying to quit doom-scrolling.", dateOfBirth: "1999-11-05", age: 26, gender: "male", preferredGender: "female",
    phoneVerified: true, instagramLinked: false, livenessVerified: true,
    status: "approved", verificationStep: "review", trustScore: 82, eventsAttended: 5, eventsFlaked: 2,
    lastActive: ago(0), totalInvitesSent: 15, totalInvitesReceived: 8, totalInvitesAccepted: 6, matchRate: 40.0,
    photoCount: 4, avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop",
    createdAt: ago(20), updatedAt: ago(0), approvedAt: ago(18),
  },
  {
    id: "u4", username: "ananya.j", fullName: "Ananya Joshi", email: "ananya@example.com", phone: "+919876543213",
    bio: "Film nerd. Will rank your Letterboxd. Currently rewatching Before Sunrise for the 8th time.", dateOfBirth: "2002-01-30", age: 23, gender: "female", preferredGender: "any",
    phoneVerified: true, instagramLinked: true, instagramHandle: "@ananya.frames", livenessVerified: true,
    status: "waitlist", verificationStep: "review", trustScore: 100, eventsAttended: 0, eventsFlaked: 0,
    lastActive: ago(2), totalInvitesSent: 0, totalInvitesReceived: 0, totalInvitesAccepted: 0, matchRate: 0,
    photoCount: 7, avatarUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=100&auto=format&fit=crop",
    createdAt: ago(3), updatedAt: ago(2),
  },
  {
    id: "u5", username: "vikram.r", fullName: "Vikram Rathore", email: "vikram@example.com", phone: "+919876543214",
    bio: "Chef. Will cook you pasta and judge your spice tolerance.", dateOfBirth: "1998-06-14", age: 27, gender: "male", preferredGender: "female",
    phoneVerified: true, instagramLinked: true, instagramHandle: "@vikram.cooks", livenessVerified: false,
    status: "waitlist", verificationStep: "liveness", trustScore: 100, eventsAttended: 0, eventsFlaked: 0,
    lastActive: ago(1), totalInvitesSent: 0, totalInvitesReceived: 0, totalInvitesAccepted: 0, matchRate: 0,
    photoCount: 3, avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&auto=format&fit=crop",
    createdAt: ago(1), updatedAt: ago(1),
  },
  {
    id: "u6", username: "meera.d", fullName: "Meera Desai", email: "meera@example.com", phone: "+919876543215",
    bio: "Yoga instructor & chai connoisseur. My dog is more famous than me.", dateOfBirth: "2001-09-08", age: 24, gender: "female", preferredGender: "male",
    phoneVerified: true, instagramLinked: true, instagramHandle: "@meera.bends", livenessVerified: true,
    status: "approved", verificationStep: "review", trustScore: 91, eventsAttended: 6, eventsFlaked: 1,
    lastActive: ago(0), totalInvitesSent: 8, totalInvitesReceived: 20, totalInvitesAccepted: 14, matchRate: 70.0,
    photoCount: 5, avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop",
    createdAt: ago(35), updatedAt: ago(0), approvedAt: ago(33),
  },
  {
    id: "u7", username: "arjun.m", fullName: "Arjun Malhotra", email: "arjun@example.com", phone: "+919876543216",
    bio: "DJ on weekends. Software engineer on weekdays. Contradictions are my brand.", dateOfBirth: "2000-12-01", age: 25, gender: "male", preferredGender: "female",
    phoneVerified: true, instagramLinked: true, instagramHandle: "@arjun.drops", livenessVerified: true,
    status: "suspended", verificationStep: "review", trustScore: 35, eventsAttended: 3, eventsFlaked: 5,
    lastActive: ago(10), totalInvitesSent: 20, totalInvitesReceived: 5, totalInvitesAccepted: 2, matchRate: 10.0,
    photoCount: 4, avatarUrl: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=100&auto=format&fit=crop",
    createdAt: ago(60), updatedAt: ago(10), approvedAt: ago(55),
  },
  {
    id: "u8", username: "kavya.n", fullName: "Kavya Nair", email: "kavya@example.com", phone: "+919876543217",
    bio: "Stand-up comic in the making. Will roast you lovingly.", dateOfBirth: "2001-04-19", age: 24, gender: "female", preferredGender: "any",
    phoneVerified: true, instagramLinked: true, instagramHandle: "@kavya.laughs", livenessVerified: true,
    status: "approved", verificationStep: "review", trustScore: 88, eventsAttended: 9, eventsFlaked: 1,
    lastActive: ago(0), totalInvitesSent: 12, totalInvitesReceived: 25, totalInvitesAccepted: 18, matchRate: 72.0,
    photoCount: 6, avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=100&auto=format&fit=crop",
    createdAt: ago(25), updatedAt: ago(0), approvedAt: ago(23),
  },
  {
    id: "u9", username: "dev.p", fullName: "Dev Patel", email: "dev@example.com", phone: "+919876543218",
    bio: "Photographer. Will make you look good in bad lighting.", dateOfBirth: "1999-02-28", age: 27, gender: "male", preferredGender: "female",
    phoneVerified: true, instagramLinked: false, livenessVerified: false,
    status: "waitlist", verificationStep: "instagram", trustScore: 100, eventsAttended: 0, eventsFlaked: 0,
    lastActive: ago(5), totalInvitesSent: 0, totalInvitesReceived: 0, totalInvitesAccepted: 0, matchRate: 0,
    photoCount: 2, avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop",
    createdAt: ago(5), updatedAt: ago(5),
  },
  {
    id: "u10", username: "isha.t", fullName: "Isha Trivedi", email: "isha@example.com", phone: "+919876543219",
    bio: "Travel blogger. Currently manifesting a Bali trip. Poha supremacist.", dateOfBirth: "2000-10-12", age: 25, gender: "female", preferredGender: "male",
    phoneVerified: true, instagramLinked: true, instagramHandle: "@isha.wanders", livenessVerified: true,
    status: "approved", verificationStep: "review", trustScore: 93, eventsAttended: 7, eventsFlaked: 0,
    lastActive: ago(0), totalInvitesSent: 6, totalInvitesReceived: 28, totalInvitesAccepted: 20, matchRate: 71.4,
    photoCount: 8, avatarUrl: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=100&auto=format&fit=crop",
    createdAt: ago(40), updatedAt: ago(0), approvedAt: ago(38),
  },
];

// ─── EVENTS ───────────────────────────────────────────
export const mockEvents: VybeEvent[] = [
  {
    id: "e1", title: "Neon Bowling Night", description: "Glow-in-the-dark bowling + retro cocktails", venueName: "Phoenix Citadel",
    address: "AB Road, Indore", latitude: 22.7196, longitude: 75.8577, startTime: future(3), endTime: future(3),
    coverImageUrl: "https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?q=80&w=400&auto=format&fit=crop",
    isVerified: true, status: "upcoming", totalRSVPs: 24, totalCheckins: 0, attendanceRate: 0, totalInvitesSent: 18, createdAt: ago(5),
  },
  {
    id: "e2", title: "Sunday Sundowner", description: "Rooftop sunset vibes, live acoustic set", venueName: "Sayaji Hotel Rooftop",
    address: "Vijay Nagar, Indore", latitude: 22.7533, longitude: 75.8937, startTime: future(7), endTime: future(7),
    coverImageUrl: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=400&auto=format&fit=crop",
    isVerified: true, status: "upcoming", totalRSVPs: 32, totalCheckins: 0, attendanceRate: 0, totalInvitesSent: 28, createdAt: ago(3),
  },
  {
    id: "e3", title: "Chai & Chill Comedy Night", description: "Open mic standup + artisanal chai tasting", venueName: "Café Manik",
    address: "Sapna Sangeeta, Indore", latitude: 22.7230, longitude: 75.8680, startTime: ago(2), endTime: ago(2),
    coverImageUrl: "https://images.unsplash.com/photo-1527224857830-43a7acc85260?q=80&w=400&auto=format&fit=crop",
    isVerified: true, status: "completed", totalRSVPs: 20, totalCheckins: 16, attendanceRate: 80, totalInvitesSent: 14, createdAt: ago(10),
  },
  {
    id: "e4", title: "Art Walk & Wine", description: "Gallery hop across 3 Indore galleries + wine tasting", venueName: "Art Hub Indore",
    address: "Palasia, Indore", latitude: 22.7240, longitude: 75.8680, startTime: ago(7), endTime: ago(7),
    coverImageUrl: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=400&auto=format&fit=crop",
    isVerified: true, status: "completed", totalRSVPs: 15, totalCheckins: 12, attendanceRate: 80, totalInvitesSent: 10, createdAt: ago(14),
  },
  {
    id: "e5", title: "Midnight Cycling Indore", description: "Night cycling from Rajwada to C21 Mall and back", venueName: "Rajwada Palace",
    address: "Rajwada, Indore", latitude: 22.7185, longitude: 75.8573, startTime: future(10), endTime: future(10),
    coverImageUrl: "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=400&auto=format&fit=crop",
    isVerified: true, status: "upcoming", totalRSVPs: 18, totalCheckins: 0, attendanceRate: 0, totalInvitesSent: 12, createdAt: ago(1),
  },
  {
    id: "e6", title: "Pottery Date Night", description: "Learn pottery together. Ghost reference mandatory.", venueName: "Clay Studio Indore",
    address: "Scheme 78, Indore", latitude: 22.7312, longitude: 75.8880, startTime: future(5), endTime: future(5),
    coverImageUrl: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?q=80&w=400&auto=format&fit=crop",
    isVerified: true, status: "upcoming", totalRSVPs: 10, totalCheckins: 0, attendanceRate: 0, totalInvitesSent: 8, createdAt: ago(2),
  },
];

// ─── INVITES ──────────────────────────────────────────
export const mockInvites: Invite[] = [
  { id: "inv1", senderId: "u1", senderName: "Aarav Mehta", senderAvatar: mockProfiles[0].avatarUrl, receiverId: "u2", receiverName: "Priya Sharma", receiverAvatar: mockProfiles[1].avatarUrl, eventId: "e1", eventTitle: "Neon Bowling Night", status: "accepted", message: "Let's see who bowls worse 🎳", createdAt: ago(1) },
  { id: "inv2", senderId: "u6", senderName: "Meera Desai", senderAvatar: mockProfiles[5].avatarUrl, receiverId: "u3", receiverName: "Rohan Kapoor", receiverAvatar: mockProfiles[2].avatarUrl, eventId: "e2", eventTitle: "Sunday Sundowner", status: "pending", createdAt: ago(0) },
  { id: "inv3", senderId: "u8", senderName: "Kavya Nair", senderAvatar: mockProfiles[7].avatarUrl, receiverId: "u1", receiverName: "Aarav Mehta", receiverAvatar: mockProfiles[0].avatarUrl, eventId: "e1", eventTitle: "Neon Bowling Night", status: "accepted", message: "Bringing my A-game", createdAt: ago(2) },
  { id: "inv4", senderId: "u10", senderName: "Isha Trivedi", senderAvatar: mockProfiles[9].avatarUrl, receiverId: "u3", receiverName: "Rohan Kapoor", receiverAvatar: mockProfiles[2].avatarUrl, eventId: "e6", eventTitle: "Pottery Date Night", status: "declined", createdAt: ago(3) },
  { id: "inv5", senderId: "u2", senderName: "Priya Sharma", senderAvatar: mockProfiles[1].avatarUrl, receiverId: "u1", receiverName: "Aarav Mehta", receiverAvatar: mockProfiles[0].avatarUrl, eventId: "e5", eventTitle: "Midnight Cycling Indore", status: "pending", message: "Night ride? 🚲", createdAt: ago(0) },
];

// ─── REPORTS ──────────────────────────────────────────
export const mockReports: Report[] = [
  { id: "r1", reporterId: "u2", reporterName: "Priya Sharma", reportedUserId: "u7", reportedUserName: "Arjun Malhotra", reason: "spam", details: "Sending bulk invite messages that seem copy-pasted", status: "pending", createdAt: ago(2) },
  { id: "r2", reporterId: "u6", reporterName: "Meera Desai", reportedUserId: "u7", reportedUserName: "Arjun Malhotra", reason: "harassment", details: "Aggressive messaging after declined invite", status: "pending", createdAt: ago(1) },
  { id: "r3", reporterId: "u1", reporterName: "Aarav Mehta", reportedUserId: "u9", reportedUserName: "Dev Patel", reason: "fake_profile", details: "Profile photos look like stock images", status: "reviewed", createdAt: ago(5), reviewedAt: ago(3) },
];

// ─── DASHBOARD STATS ──────────────────────────────────
export const mockDashboardStats: DashboardStats = {
  totalUsers: 247,
  activeUsers: 189,
  waitlistCount: 43,
  approvedCount: 196,
  suspendedCount: 8,
  
  totalEvents: 24,
  upcomingEvents: 4,
  liveEvents: 1,
  
  totalInvites: 412,
  acceptedInvites: 267,
  inviteAcceptRate: 64.8,
  
  avgTrustScore: 86,
  avgMatchRate: 52.3,
  
  dailyActiveUsers: 142,
  weeklyActiveUsers: 189,
  monthlyActiveUsers: 231,
  
  userGrowthRate: 18.5,
  eventGrowthRate: 12.3,
  inviteGrowthRate: 24.7,
};

// ─── ANALYTICS DATA ──────────────────────────────────
export const mockAnalytics: AnalyticsData = {
  userGrowth: [
    { date: "Mar 1", value: 120 }, { date: "Mar 8", value: 138 }, { date: "Mar 15", value: 155 },
    { date: "Mar 22", value: 172 }, { date: "Mar 29", value: 190 }, { date: "Apr 5", value: 210 },
    { date: "Apr 12", value: 232 }, { date: "Apr 19", value: 247 },
  ],
  dailyActiveUsers: [
    { date: "Mon", value: 134 }, { date: "Tue", value: 142 }, { date: "Wed", value: 128 },
    { date: "Thu", value: 156 }, { date: "Fri", value: 178 }, { date: "Sat", value: 189 }, { date: "Sun", value: 165 },
  ],
  invitesPerDay: [
    { date: "Mon", value: 18 }, { date: "Tue", value: 22 }, { date: "Wed", value: 15 },
    { date: "Thu", value: 28 }, { date: "Fri", value: 35 }, { date: "Sat", value: 42 }, { date: "Sun", value: 31 },
  ],
  eventAttendance: [
    { date: "Week 1", value: 72 }, { date: "Week 2", value: 78 }, { date: "Week 3", value: 85 },
    { date: "Week 4", value: 80 }, { date: "Week 5", value: 88 }, { date: "Week 6", value: 82 },
  ],
  trustScoreDistribution: [
    { range: "0–20", count: 3 }, { range: "21–40", count: 8 }, { range: "41–60", count: 15 },
    { range: "61–80", count: 45 }, { range: "81–100", count: 176 },
  ],
  topEvents: [
    { name: "Neon Bowling Night", attendees: 24, rating: 4.8 },
    { name: "Sunday Sundowner", attendees: 32, rating: 4.6 },
    { name: "Chai & Chill Comedy", attendees: 16, rating: 4.9 },
    { name: "Art Walk & Wine", attendees: 12, rating: 4.7 },
    { name: "Midnight Cycling", attendees: 18, rating: 4.5 },
  ],
  genderDistribution: [
    { gender: "Male", count: 128, percentage: 51.8 },
    { gender: "Female", count: 112, percentage: 45.3 },
    { gender: "Non-binary", count: 7, percentage: 2.9 },
  ],
  ageDistribution: [
    { range: "18–21", count: 32 }, { range: "22–24", count: 98 },
    { range: "25–27", count: 78 }, { range: "28–30", count: 39 },
  ],
  peakActivityHours: [
    { hour: "6 PM", users: 45 }, { hour: "7 PM", users: 89 }, { hour: "8 PM", users: 178 },
    { hour: "9 PM", users: 165 }, { hour: "10 PM", users: 134 }, { hour: "11 PM", users: 98 },
    { hour: "12 AM", users: 56 },
  ],
};

// ─── DAILY DROP STATS ─────────────────────────────────
export const mockDropStats: DropStats[] = [
  { date: "Apr 13", totalDrops: 180, viewRate: 92, inviteRate: 34, passRate: 58 },
  { date: "Apr 14", totalDrops: 185, viewRate: 89, inviteRate: 38, passRate: 51 },
  { date: "Apr 15", totalDrops: 185, viewRate: 94, inviteRate: 42, passRate: 52 },
  { date: "Apr 16", totalDrops: 190, viewRate: 91, inviteRate: 36, passRate: 55 },
  { date: "Apr 17", totalDrops: 190, viewRate: 88, inviteRate: 40, passRate: 48 },
  { date: "Apr 18", totalDrops: 195, viewRate: 93, inviteRate: 44, passRate: 49 },
  { date: "Apr 19", totalDrops: 196, viewRate: 95, inviteRate: 41, passRate: 54 },
];
