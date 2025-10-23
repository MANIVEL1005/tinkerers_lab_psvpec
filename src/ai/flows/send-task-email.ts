
'use server';
/**
 * @fileOverview A flow for sending a task assignment email notification.
 *
 * - sendTaskEmail - A function that handles sending the task email.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { sendEmailTool } from '../tools/send-email';
import { render } from '@react-email/render';
import TaskAssignedEmail from '../email-templates/task-assigned-email';

const SendTaskEmailInputSchema = z.object({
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
      async (flowInput) => {
        const emailHtml = render(TaskAssignedEmail({ taskDescription: flowInput.taskDescription }));

        await sendEmailTool({
            to: flowInput.email,
            subject: 'New Task Assigned to You',
            html: emailHtml,
        });
      }
    );

    await sendTaskEmailFlow(input);
}
