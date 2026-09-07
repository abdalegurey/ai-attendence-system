import { openai } from "../lib/openai";

import { Attendance } from "../models/attendance.model";
import { Employee } from "../models/employee.register";

export const generateAIStream =
  async (
    userId: string,
    message: string
  ) => {
    const employees =
      await Employee.find({
        userId,
      }).lean();

    const attendance =
      await Attendance.find({
        userId,
      })
        .sort({
          createdAt: -1,
        })
        .limit(30)
        .lean();

    const prompt = `
You are HR assistant.

User Employees:
${JSON.stringify(employees)}

Attendance:
${JSON.stringify(attendance)}

Question:
${message}

Answer clearly.
`;

    const stream =
      await openai.chat.completions.create(
        {
          model:
            "gpt-4o-mini",
          stream: true,
          messages: [
            {
              role: "user",
              content:
                prompt,
            },
          ],
        }
      );

    return stream;
  };
