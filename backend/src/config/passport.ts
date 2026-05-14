import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { Strategy as JwtStrategy, ExtractJwt } from "passport-jwt";
import { User } from "../models/User";

export function configurePassport(): void {
  const jwtSecret = process.env.JWT_SECRET;
  if (jwtSecret) {
    passport.use(
      new JwtStrategy(
        {
          jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
          secretOrKey: jwtSecret,
        },
        async (payload: { sub: string }, done) => {
          try {
            const user = await User.findById(payload.sub);
            if (!user) return done(null, false);
            return done(null, user);
          } catch (e) {
            return done(e, false);
          }
        },
      ),
    );
  }

  const clientID = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const callbackURL = process.env.GOOGLE_CALLBACK_URL;

  if (clientID && clientSecret && callbackURL) {
    passport.use(
      new GoogleStrategy(
        {
          clientID,
          clientSecret,
          callbackURL,
        },
        async (_accessToken, _refreshToken, profile, done) => {
          try {
            const email = profile.emails?.[0]?.value?.toLowerCase();
            if (!email) return done(new Error("No email from Google"), undefined);

            let user = await User.findOne({ googleId: profile.id });
            if (!user) {
              user = await User.findOne({ email });
              if (user) {
                user.googleId = profile.id;
                if (profile.photos?.[0]?.value) user.avatar = profile.photos[0].value;
                await user.save();
              } else {
                user = await User.create({
                  name: profile.displayName || email.split("@")[0],
                  email,
                  googleId: profile.id,
                  avatar: profile.photos?.[0]?.value,
                  waterTarget: 2500,
                });
              }
            }
            return done(null, user);
          } catch (err) {
            return done(err as Error, undefined);
          }
        },
      ),
    );
  }
}
