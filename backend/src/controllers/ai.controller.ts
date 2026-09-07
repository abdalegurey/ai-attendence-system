import  type{ Request, Response } from "express";
import { generateAIStream } from "../services/ai.service";

// export const askAI =
//   async (
//     req: Request,
//     res: Response
//   ) => {
//     try {
//       const userId =
//         req.user?.userId;

//       const { message } =
//         req.body;

//       const stream =
//         await generateAIStream(
//           userId as string,
//           message
//         );

//       res.setHeader(
//         "Content-Type",
//         "text/plain; charset=utf-8"
//       );

//       for await (const chunk of stream) {
//         const text =
//           chunk.choices[0]
//             ?.delta
//             ?.content || "";

//         res.write(text);
//       }

//       res.end();
//     } catch (error) {
//       res.status(500).send(
//         "AI failed"
//       );
//     }
//   };


// export const askAI = async (req: Request, res: Response) => {
//   try {
//     const userId = req.user?.userId;
//     const { message } = req.body;

//     const stream = await generateAIStream(userId as string, message);

//     let fullText = "";

//     for await (const chunk of stream) {
//       fullText += chunk.choices[0]?.delta?.content || "";
//     }

//     return res.json({
//       success: true,
//       reply: fullText,
//     });

//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: "AI failed",
//     });
//   }
// };

// export const askAI = async (req: Request, res: Response) => {
//   try {
//     const userId = req.user?.userId;
//     const { message } = req.body;

//     const reply = await generateAIStream(userId as string, message);

//     let fullText = "";

//     for await (const chunk of reply) {
//       fullText += chunk.choices[0]?.delta?.content || "";
//     }

//     return res.json({
//       success: true,
//       reply: fullText,
//     });

//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: "AI failed",
//     });
//   }
// };


export const askAI = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId;
    const { message } = req.body;

    const stream = await generateAIStream(userId as string, message);

    let fullText = "";

    for await (const chunk of stream) {
      fullText += chunk.choices[0]?.delta?.content || "";
    }

    return res.json({
      success: true,
      reply: fullText,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "AI failed",
    });
  }
};

