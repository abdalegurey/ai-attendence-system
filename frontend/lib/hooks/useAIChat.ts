// lib/hooks/useAIChat.ts

import { useMutation } from "@tanstack/react-query";
import { aiService } from "../services/ai.service";

// export const useChat = () => {
//   return useMutation({
//     mutationFn: (data: { message: string }) =>
//       aiService.sendMessage(data),
//   });
// };




export const useChat = () => {
  return useMutation({
    mutationFn: (data: { message: string }) =>
      aiService.sendMessage(data),
  });
};
