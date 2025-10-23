
'use server';
/**
 * @fileOverview A flow for sending a task assignment email notification.
 *
 * - sendTaskEmail - A function that handles sending the task email.
 * - SendTaskEmailInput - The input type for the sendTaskEmail function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { sendEmailTool } from '../tools/send-email';
import { render } from '@react-email/render';
import TaskAssignedEmail from '../email-templates/task-assigned-email';

export const SendTaskEmailInputSchema = z.object({
  email: z.string().email().describe('The email address of the recipient.'),
  taskDescription: z.string().describe('The description of the assigned task.'),
});

export type SendTaskEmailInput = z.infer<typeof SendTaskEmailInputSchema>;

export async function sendTaskEmail(input: SendTaskEmailInput): Promise<void> {
    const sendTaskEmailFlow = ai.defineFlow(
      {
        name: 'sendTaskEmailFlow',
        inputSchema: SendTaskEmailInputSchema,
        outputSchema: z.void(),
      },
      async (input) => {
        const emailHtml = render(TaskAssignedEmail({ taskDescription: input.taskDescription }));

        await sendEmailTool({
            to: input.email,
            subject: 'New Task Assigned to You',
            html: emailHtml,
        });
      }
    );

    await sendTaskEmailFlow(input);
}
