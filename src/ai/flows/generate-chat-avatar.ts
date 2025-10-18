
'use server';

/**
 * @fileOverview Generates a unique avatar for chat users based on their name.
 *
 * - generateChatAvatar - A function that generates an avatar data URI.
 * - GenerateChatAvatarInput - The input type for the generateChatAvatar function.
 * - GenerateChatAvatarOutput - The return type for the generateChatAvatar function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateChatAvatarInputSchema = z.object({
  userName: z.string().describe('The user name to base the avatar on.'),
});
export type GenerateChatAvatarInput = z.infer<typeof GenerateChatAvatarInputSchema>;

const GenerateChatAvatarOutputSchema = z.object({
  avatarDataUri: z
    .string() 
    .describe("A data URI of the generated avatar image, that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."),
});
export type GenerateChatAvatarOutput = z.infer<typeof GenerateChatAvatarOutputSchema>;

export async function generateChatAvatar(input: GenerateChatAvatarInput): Promise<GenerateChatAvatarOutput> {
  return generateChatAvatarFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateChatAvatarPrompt',
  input: {schema: GenerateChatAvatarInputSchema},
  output: {schema: GenerateChatAvatarOutputSchema},
  prompt: `Generate a simple, colorful avatar image for a chat user with the name '{{userName}}'. The avatar should be abstract and not depict a real person. The background should be a solid color that complements the shapes in the avatar. The avatar must be returned as data URI.`,  
});

const generateChatAvatarFlow = ai.defineFlow(
  {
    name: 'generateChatAvatarFlow',
    inputSchema: GenerateChatAvatarInputSchema,
    outputSchema: GenerateChatAvatarOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Generate a simple, colorful abstract avatar for a user named "${input.userName}". It should be geometric, modern, and suitable for a tech community chat. Do not include any text or faces.`,
    });

    if (!media) {
      throw new Error('Image generation failed to return media.');
    }

    return {
      avatarDataUri: media.url,
    };
  }
);
