const Eris = require("eris");
const keep_alive = require('./keep_alive.js')

console.log("Starting Discord Online Forever bot...");
console.log("Keep-alive server running on port 5000");

// Check if token exists
if (!process.env.token) {
  console.error("❌ No Discord token found in environment variables!");
  process.exit(1);
}

console.log("✓ Discord token found");
console.log("Token format:", process.env.token.substring(0, 10) + "...");

// Replace TOKEN with your bot account's token
const bot = new Eris(process.env.token);

// Add connection timeout variable
let connectionTimeout;

bot.on("ready", () => {
  if (connectionTimeout) clearTimeout(connectionTimeout);
  console.log("✅ Successfully connected to Discord!");
  console.log(`Logged in as: ${bot.user.username}#${bot.user.discriminator}`);
  console.log("Your Discord account will now appear online 24/7");
});

bot.on("disconnect", () => {
  console.log("⚠️  Disconnected from Discord. Attempting to reconnect...");
});

bot.on("error", (err) => {
  if (connectionTimeout) clearTimeout(connectionTimeout);
  console.error("❌ Discord connection error:", err);
});

console.log("Connecting to Discord...");

// Set a longer, less aggressive timeout
connectionTimeout = setTimeout(() => {
  console.log("⏳ Still connecting... (this can take a while)");
  console.log("💡 If your Discord account shows as online, the connection is working!");
}, 30000);

// Clear timeout after 2 minutes and just let it run
setTimeout(() => {
  if (connectionTimeout) {
    clearTimeout(connectionTimeout);
    console.log("🔄 Connection taking longer than expected, but continuing to run...");
    console.log("✅ Check if your Discord account appears online - if yes, the bot is working!");
  }
}, 120000);

bot.connect().catch(err => {
  if (connectionTimeout) clearTimeout(connectionTimeout);
  console.error("❌ Failed to connect to Discord:", err.message);
  console.error("Error details:", err);
  console.log("🔄 Attempting to reconnect in 10 seconds...");
  setTimeout(() => {
    bot.connect().catch(console.error);
  }, 10000);
});