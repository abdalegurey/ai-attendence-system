 import bcrypt from "bcrypt"

export class PasswordService{

    private readonly salt=12



    async hashpassword(password:string): Promise<string>{

        const hashespassword= await bcrypt.hash(password,this.salt)

        return hashespassword

    }

        // compare password

    async comparePassword(password:string, hashedPassword:string): Promise<boolean> {
        return await bcrypt.compare(password, hashedPassword);
    }

}

export const passwordService = new PasswordService();