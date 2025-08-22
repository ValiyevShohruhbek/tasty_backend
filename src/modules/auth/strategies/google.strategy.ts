import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Profile, Strategy } from 'passport-google-oauth20';

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
     constructor() {
          super({
               clientID: process.env.CLIENT_ID_GOOGLE as string,
               clientSecret: process.env.CLIENT_SECRET_GOOGLE as string,
               callbackURL: process.env.CALLBACK_URL_GOOGLE as string,
               scope: ['email', 'profile'],
          });
     }

     async validate(
          accessToken: string,
          refreshToken: string,
          profile: Profile,
          done: Function,
     ) {
          const user = {
               provider: profile.provider,
               providerId: profile.id,
               email: profile.emails?.[0]?.value,
               firstName: profile.name?.givenName,
               lastName: profile.name?.familyName,
               picture: profile.photos?.[0]?.value,
               accessToken,
          };
          done(null, user);
     }
}
