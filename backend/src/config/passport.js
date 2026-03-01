const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;
const bcrypt = require('bcryptjs');
const prisma = require('./database');

// ─── Google Strategy ─────────────────────────────────────────────────────────
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL:
        process.env.GOOGLE_CALLBACK_URL ||
        'http://localhost:5000/api/auth/google/callback',
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails?.[0]?.value;
        if (!email) return done(new Error('No email found in Google profile'), null);

        const name = profile.displayName || 'Google User';

        let user = await prisma.user.findUnique({ where: { email } });

        if (!user) {
          const placeholder = await bcrypt.hash(
            `oauth_${Math.random().toString(36)}_${Date.now()}`,
            10
          );
          user = await prisma.user.create({
            data: { name, email, password: placeholder, role: 'LEARNER' },
          });
          await prisma.points.create({ data: { userId: user.id } });
        }

        return done(null, user);
      } catch (error) {
        return done(error, null);
      }
    }
  )
);

// ─── GitHub Strategy ──────────────────────────────────────────────────────────
passport.use(
  new GitHubStrategy(
    {
      clientID: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
      callbackURL:
        process.env.GITHUB_CALLBACK_URL ||
        'http://localhost:5000/api/auth/github/callback',
      scope: ['user:email'],
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const email =
          profile.emails?.[0]?.value ||
          `${profile.username}@github-noreply.local`;
        const name = profile.displayName || profile.username || 'GitHub User';

        let user = await prisma.user.findUnique({ where: { email } });

        if (!user) {
          const placeholder = await bcrypt.hash(
            `oauth_${Math.random().toString(36)}_${Date.now()}`,
            10
          );
          user = await prisma.user.create({
            data: { name, email, password: placeholder, role: 'LEARNER' },
          });
          await prisma.points.create({ data: { userId: user.id } });
        }

        return done(null, user);
      } catch (error) {
        return done(error, null);
      }
    }
  )
);

// Required by passport (session unused — we use JWT)
passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser(async (id, done) => {
  try {
    const user = await prisma.user.findUnique({ where: { id } });
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

module.exports = passport;
