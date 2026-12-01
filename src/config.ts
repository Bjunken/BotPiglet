import "dotenv/config";

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required env var: ${name}`);
  return value;
}

export const config = {
  discordToken: required("DISCORD_TOKEN"),
  discordClientId: required("DISCORD_CLIENT_ID"),
  discordGuildId: process.env.DISCORD_GUILD_ID || undefined,

  classroomChannelId: process.env.CLASSROOM_CHANNEL_ID || undefined,
  classroomCourseIds: (process.env.CLASSROOM_COURSE_IDS || "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean),
  // Courses whose name contains any of these (case-insensitive) are ignored.
  classroomIgnoredCourseNames: (process.env.CLASSROOM_IGNORED_COURSE_NAMES ?? "Studeranderåd")
    .split(",")
    .map((name) => name.trim().toLowerCase())
    .filter(Boolean),
  // Unseen posts older than this are recorded silently instead of announced.
  classroomMaxPostAgeHours: Number(process.env.CLASSROOM_MAX_POST_AGE_HOURS || 24),
  classroomPollIntervalMinutes: Number(process.env.CLASSROOM_POLL_INTERVAL_MINUTES || 10),
};
