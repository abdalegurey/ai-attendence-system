// ai.service.ts

import { api } from "../api/client";



// export const aiService = {
//   sendMessage: async (data: { message: string }) => {
//     const res = await api.post("/chat", data);

//     return res; // 🔥 IMPORTANT FIX
//   },
// };



export const aiService = {
  sendMessage: async (data: { message: string }) => {
    const res = await api.post("/chat", data);
    console.log("AXIOS RES:", res);

    return res; // ✅ IMPORTANT FIX
  },
};
