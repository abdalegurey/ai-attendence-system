import { api } from "../api/client";
import { CurrentUserResponse, LoginInput, LoginResponse, RegisterInput, RegisterResponse } from "../types/auth.types";
import { User } from "../types/user.types";



export const authService={


  



register:async(data:RegisterInput):Promise<RegisterResponse>=>{

  return   api.post<RegisterResponse>("/auth/register",data)
   


    },
     // login
    login: async(data: LoginInput) : Promise<LoginResponse> => {
        return api.post<LoginResponse>('/auth/login', data)
    },

        getCurrentUser:async(): Promise< CurrentUserResponse>=>{
              return api.get<CurrentUserResponse>('/auth/me')
        },


            logout: async() : Promise<void> => {
        return api.post<void>('/auth/logout')
    },


}