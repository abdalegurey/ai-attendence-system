import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import { authService } from "../services"
import { LoginInput, RegisterInput } from "../types/auth.types"




export const authKeys={

    all:["auth"] as const,
       currentUser: () => [...authKeys.all, 'currentUser'] as const,




}

export const useRegister=()=>{
    return useMutation({
        mutationFn:(data:RegisterInput)=>authService.register(data)
    })
}








export function useLogin() {

    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: LoginInput) => authService.login(data),
        onSuccess: () => {
         queryClient.invalidateQueries({ queryKey: authKeys.currentUser() })
        }
    })
}


export function useCurrentUser(options?: { redirectOnError? : boolean}) {
    return useQuery({
        queryKey: authKeys.all,
        queryFn: () => authService.getCurrentUser(),
        staleTime: 5 * 60 * 1000, // 5 minutes
        retry: false,
        throwOnError: (error: any) => {
            // only redirect if explictly request 
            if(options?.redirectOnError && typeof window !== "undefined"){
                window.location.href ="/auth/login"
            }
            return false
        }
    })
}

export function useLogout() {
    return useMutation({
        mutationFn: () => authService.logout()
    })
}