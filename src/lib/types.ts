// ═══════════════════════════════════════════════════════
// VYBE — Core TypeScript Types
// Zero-tolerance type system for the entire application
// ═══════════════════════════════════════════════════════

// ─── User & Profile ───────────────────────────────────

export type UserStatus = "waitlist" | "approved" | "suspended";
export type Gender = "male" | "female" | "non-binary" | "other";
export type VerificationStep = "phone" | "instagram" | "liveness" | "review";

export interface Profile {
  id: string;
  username: string;
  fullName: string;
  email: string;
  phone: string;
  bio: string;
  dateOfBirth: string;
  age: number;
  gender: Gender;
  preferredGender: Gender | "any";
  
  // Verification
  phoneVerified: boolean;
  instagramLinked: boolean;
  instagramHandle?: string;
  livenessVerified: boolean;
  status: UserStatus;
  verificationStep: VerificationStep;
  
  // Trust / Social Aura
  trustScore: number;
  eventsAttended: number;
  eventsFlaked: number;
  
  // Activity
  lastActive: string;
  totalInvitesSent: number;
  totalInvitesReceived: number;
  totalInvitesAccepted: number;
  matchRate: number; // percentage
  
  // Media
  photoCount: number;
  avatarUrl: string;
  
  // Timestamps
  createdAt: string;
  updatedAt: string;
  approvedAt?: string;
}

// ─── Events ───────────────────────────────────────────

export type EventStatus = "upcoming" | "live" | "completed" | "cancelled";

export interface VybeEvent {
  id: string;
  title: string;
  description: string;
  venueName: string;
  address: string;
  latitude: number;
  longitude: number;
  startTime: string;
  endTime: string;
  coverImageUrl: string;
  isVerified: boolean;
  status: EventStatus;
  
  // Metrics
  totalRSVPs: number;
  totalCheckins: number;
  attendanceRate: number;
  totalInvitesSent: number;
  
  createdAt: string;
}

// ─── Daily Drops ──────────────────────────────────────

export type DropInteraction = "unseen" | "viewed" | "invited" | "passed";

export interface DailyDrop {
  id: string;
  targetUserId: string;
  targetUserName: string;
  droppedProfileId: string;
  droppedProfileName: string;
  dropDate: string;
  interaction: DropInteraction;
  createdAt: string;
}

export interface DropStats {
  date: string;
  totalDrops: number;
  viewRate: number;
  inviteRate: number;
  passRate: number;
}

// ─── Invites ──────────────────────────────────────────

export type InviteStatus = "pending" | "accepted" | "declined" | "expired";

export interface Invite {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  receiverId: string;
  receiverName: string;
  receiverAvatar: string;
  eventId: string;
  eventTitle: string;
  status: InviteStatus;
  message?: string;
  createdAt: string;
}

// ─── Analytics ────────────────────────────────────────

export interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  waitlistCount: number;
  approvedCount: number;
  suspendedCount: number;
  
  totalEvents: number;
  upcomingEvents: number;
  liveEvents: number;
  
  totalInvites: number;
  acceptedInvites: number;
  inviteAcceptRate: number;
  
  avgTrustScore: number;
  avgMatchRate: number;
  
  dailyActiveUsers: number;
  weeklyActiveUsers: number;
  monthlyActiveUsers: number;
  
  // Growth
  userGrowthRate: number; // percentage change from last period
  eventGrowthRate: number;
  inviteGrowthRate: number;
}

export interface TimeSeriesPoint {
  date: string;
  value: number;
}

export interface AnalyticsData {
  userGrowth: TimeSeriesPoint[];
  dailyActiveUsers: TimeSeriesPoint[];
  invitesPerDay: TimeSeriesPoint[];
  eventAttendance: TimeSeriesPoint[];
  trustScoreDistribution: { range: string; count: number }[];
  topEvents: { name: string; attendees: number; rating: number }[];
  genderDistribution: { gender: string; count: number; percentage: number }[];
  ageDistribution: { range: string; count: number }[];
  peakActivityHours: { hour: string; users: number }[];
}

// ─── Moderation ───────────────────────────────────────

export type ReportReason = "fake_profile" | "harassment" | "inappropriate_content" | "spam" | "other";
export type ReportStatus = "pending" | "reviewed" | "action_taken" | "dismissed";

export interface Report {
  id: string;
  reporterId: string;
  reporterName: string;
  reportedUserId: string;
  reportedUserName: string;
  reason: ReportReason;
  details: string;
  status: ReportStatus;
  createdAt: string;
  reviewedAt?: string;
}

// ─── Admin Navigation ─────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
  icon: string; // lucide icon name
  badge?: number;
}
