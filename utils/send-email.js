import dayjs from "dayjs";
import { emailTemplates } from "./email-template.js";
import transporter, { accountEmail } from "../config/nodemailer.js";

export const sendReminderEmail = async ({ to, type, subscription }) => {
    try {
        const template = emailTemplates.find((t) => t.label === type);
        if (!template) {
            throw new Error('Invalid email type');
        }

        const mailInfo = {
            userName: subscription.user.name,
            subscriptionName: subscription.name,
            renewalDate: dayjs(subscription.renewalDate).format('MMMM D, YYYY'),
            planName: subscription.plan.name,
            price: `${subscription.currency} ${subscription.price} (${subscription.frequency})`, // Fixed: backticks for template literal
            paymentMethod: subscription.paymentMethod
        }

        const message = template.generateBody(mailInfo);
        const subject = template.generateSubject(mailInfo);

        const mailOptions = {
            from: accountEmail, 
            to: to,
            subject: subject,
            html: message
        }

        const info = await transporter.sendMail(mailOptions);
        console.log('✓ Reminder email sent:', info.response);
        return info;
    } catch (error) {
        console.error('✗ Reminder email failed:', error.message);
        throw error;
    }
}

export const sendEmail = async ({ to, subject, html }) => {
    try {
        console.log('Attempting to send email to:', to);
        console.log('From:', accountEmail);
        
        const info = await transporter.sendMail({
            from: accountEmail,
            to,
            subject,
            html
        });
        
        console.log('✓ Email sent successfully:', info.response);
        return info;
    } catch (error) {
        console.error('✗ Email send failed:', error.message);
        throw error;
    }
};