
'use server';

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { Resend } from 'resend';

// IMPORTANT: You must set the RESEND_API_KEY environment variable for this to work.
const resend = new Resend(process.env.RESEND_API_KEY);

const SendEmailSchema = z.object({
    to: z.string().email(),
    subject: z.string(),
    html: z.string(),
});

export const sendEmailTool = ai.defineTool(
    {
        name: 'sendEmailTool',
        description: 'Sends an email to a specified recipient.',
        inputSchema: SendEmailSchema,
        outputSchema: z.void(),
    },
    async (input) => {
        // In a real application, this is where you would integrate with an email service
        // like Resend, SendGrid, etc. For this example, we'll log to the console.
        console.log('--- SENDING EMAIL ---');
        console.log(`To: ${input.to}`);
        console.log(`Subject: ${input.subject}`);
        console.log('---------------------');
        
        if (!process.env.RESEND_API_KEY) {
            console.warn("RESEND_API_KEY is not set. Skipping actual email sending. Email content logged to console.");
            return;
        }

        try {
            await resend.emails.send({
                from: 'Tinkerers Hub <onboarding@resend.dev>', // You must verify this domain with Resend
                to: input.to,
                subject: input.subject,
                html: input.html,
            });
             console.log(`Email sent successfully to ${input.to}`);
        } catch (error) {
            console.error("Failed to send email:", error);
            // We don't throw the error to the user, just log it.
            // The user will see a success message, but the email will fail silently on the backend.
        }
    }
);
