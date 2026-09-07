
// import { ConflictError, ExternalServiceError, NotFoundError, UnAuthorizedError, ValidationError } from "@/util/errors"

import { UnAuthorizedError } from "@/src/util/errors"
import { User, UserRole, type IUser } from "../../models"
import type { registerInput } from "../../validators/auth.validator"
import { passwordService } from "./password-service"
import {  tokenService, TokenService, type TokenPayload } from "./token.service"




export class AuthService{


    async registerUser(input:registerInput):Promise<{user:IUser}>{

        const normalizedEmail= this.normalizeEmail(input.email)


        const checkemail= this. checkUSerExists(input.email)

         const hashedPassword= await  passwordService.hashpassword(input.password)
   



         // Generate verification token


          // Generate verification token

    // const verificationToken = verificationservice.generateToken()
    // const verificationTokenExpires =verificationservice.generateExpirationDate()
    

   

    // Create user

    const user = await User.create({
      email: normalizedEmail,
      password: hashedPassword,
      name: input.name,
      phone:input.phone,
      // emailVerificationToken: verificationToken,
      // emailVerificationExpires: verificationTokenExpires,
      // isEmailVerified: false,
      role: UserRole.USER,
    });


   
  


      return {
      user,
    };
        

    }

    
  






  async login(
    email: string,
    password: string
  ): Promise<{ user: IUser; accessToken: string; refreshToken: string }> {
    // normalize email to lowercase
    const normalizedEmail = this.normalizeEmail(email);
    // find user by email
    const user = await User.findOne({ email: normalizedEmail }).select(
      "+password"
    );

    if (!user) {
       throw new UnAuthorizedError("Invalid email or password");
    
 // throw new Error("Invalid email or password");
    }

   

   
    // compare password

       const isPasswordValid = await passwordService.comparePassword(
      password,
      user.password
    );

    if (!isPasswordValid) {
       throw new UnAuthorizedError("Invalid email or password");
 
      //throw new Error("Invalid email or password")
    }


     // generate access token

    const tokenPayload: TokenPayload = {
      userId: user._id.toString(),
      email: normalizedEmail,
      role: user.role,
    };

    const { accessToken, refreshToken } =
      tokenService.generateTokenPair(tokenPayload);

    user.refreshToken = refreshToken;
    await user.save();

    return {
      user,
      accessToken,
      refreshToken,
    };
  }

 async getCurrentUser(userId: string): Promise<IUser> {
    const user = await User.findById(userId);
    if (!user) {
      // throw new NotFoundError("User not found");
      throw new Error ("User not found")
    }
    return user;
  }


  async refreshAccessToken(
    refreshToken: string
  ): Promise<{ accessToken: string; refreshToken: string }> {
    // verify refresh token

    const payload = tokenService.verifyRefreshToken(refreshToken);

    // find user by id

    const user = await User.findById(payload.userId).select("+refreshToken");

    if (!user || user.refreshToken !== refreshToken) {
      // throw new UnAuthorizedError("Invalid refresh token");
      throw new Error("Invalid refresh token")
    }

    // // is Active
    // if (!user.isActive) {
    //   throw new UnAuthorizedError(
    //     "Your account has been deactivated. Please contact support."
    //   );
    // }

    // Generate new access token

    const newPayload: TokenPayload = {
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    };

    const tokens = tokenService.generateTokenPair(newPayload);

    user.refreshToken = tokens.refreshToken;
    await user.save();

    return {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    };
  }


   async logout(userId: string): Promise<void> {
    // refresh token
    await User.findByIdAndUpdate(userId, { refreshToken: null });


    
  }

     private async checkUSerExists(email: string): Promise<void> {
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      // throw new ConflictError(
      //   `User already exists with this email address ${email}`
      // );
      throw new Error(`User already exists with this email address ${email}`)
    }
  }




    private normalizeEmail(email:string): string{
        const useremail= email.toLocaleLowerCase().trim()
        return useremail
    }
}

export const authService= new AuthService()


