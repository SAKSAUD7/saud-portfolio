import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

// Initialize Resend with API key (fallback prevents Vercel build crashes)
const resend = new Resend(process.env.RESEND_API_KEY || 're_dummy');

// Validation schema
const contactSchema = z.object({
    name: z.string().min(1, "Name is required").max(100),
    email: z.string().email("Invalid email address"),
    subject: z.string().min(1, "Subject is required").max(200),
    message: z.string().min(10, "Message must be at least 10 characters").max(5000),
});

function escapeHtml(value: string): string {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

export async function POST(request: NextRequest) {
    try {
        // Parse request body
        const body = await request.json();

        // Validate input, then escape everything that gets interpolated into HTML
        const parsed = contactSchema.parse(body);
        const validatedData = {
            name: escapeHtml(parsed.name),
            email: escapeHtml(parsed.email),
            subject: escapeHtml(parsed.subject),
            message: escapeHtml(parsed.message),
        };

        // Send email using Resend
        const { data, error } = await resend.emails.send({
            from: "Portfolio Contact <onboarding@resend.dev>", // Resend's test domain
            to: ["saksaud7411@gmail.com"],
            replyTo: parsed.email,
            subject: `Portfolio Contact: ${parsed.subject.replace(/[\r\n]+/g, " ")}`,
            html: `
                <!DOCTYPE html>
                <html>
                <head>
                    <style>
                        body {
                            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
                            line-height: 1.6;
                            color: #333;
                            max-width: 600px;
                            margin: 0 auto;
                            padding: 20px;
                        }
                        .header {
                            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                            color: white;
                            padding: 30px;
                            border-radius: 10px 10px 0 0;
                            text-align: center;
                        }
                        .content {
                            background: #f9f9f9;
                            padding: 30px;
                            border-radius: 0 0 10px 10px;
                        }
                        .field {
                            margin-bottom: 20px;
                        }
                        .label {
                            font-weight: bold;
                            color: #667eea;
                            margin-bottom: 5px;
                        }
                        .value {
                            background: white;
                            padding: 15px;
                            border-radius: 5px;
                            border-left: 4px solid #667eea;
                        }
                        .message-box {
                            background: white;
                            padding: 20px;
                            border-radius: 5px;
                            border-left: 4px solid #667eea;
                            white-space: pre-wrap;
                            word-wrap: break-word;
                        }
                        .footer {
                            text-align: center;
                            margin-top: 20px;
                            color: #666;
                            font-size: 12px;
                        }
                    </style>
                </head>
                <body>
                    <div class="header">
                        <h1 style="margin: 0;">New Contact Form Submission</h1>
                        <p style="margin: 10px 0 0 0; opacity: 0.9;">From your portfolio website</p>
                    </div>
                    <div class="content">
                        <div class="field">
                            <div class="label">From:</div>
                            <div class="value">${validatedData.name}</div>
                        </div>
                        <div class="field">
                            <div class="label">Email:</div>
                            <div class="value">
                                <a href="mailto:${validatedData.email}" style="color: #667eea; text-decoration: none;">
                                    ${validatedData.email}
                                </a>
                            </div>
                        </div>
                        <div class="field">
                            <div class="label">Subject:</div>
                            <div class="value">${validatedData.subject}</div>
                        </div>
                        <div class="field">
                            <div class="label">Message:</div>
                            <div class="message-box">${validatedData.message}</div>
                        </div>
                    </div>
                    <div class="footer">
                        <p>This email was sent from your portfolio contact form.</p>
                        <p>Reply directly to this email to respond to ${validatedData.name}.</p>
                    </div>
                </body>
                </html>
            `,
        });

        if (error) {
            console.error("Resend error:", error);
            return NextResponse.json(
                { error: "Failed to send email. Please try again later." },
                { status: 500 }
            );
        }

        return NextResponse.json(
            { success: true, message: "Email sent successfully", id: data?.id },
            { status: 200 }
        );
    } catch (error) {
        console.error("Contact form error:", error);

        if (error instanceof z.ZodError) {
            return NextResponse.json(
                { error: "Invalid form data", details: error.issues },
                { status: 400 }
            );
        }

        return NextResponse.json(
            { error: "An unexpected error occurred. Please try again." },
            { status: 500 }
        );
    }
}
