import emailjs from '@emailjs/browser';

// These should ideally be in environment variables, but for now we'll keep them here as placeholders
// or use import.meta.env if available.
const SERVICE_ID = 'service_id_placeholder';
const TEMPLATE_ID = 'template_id_placeholder';
const PUBLIC_KEY = 'public_key_placeholder';

export interface LeadData {
    name: string;
    email: string;
    businessNiche: string;
    package?: string;
    source?: string;
}

export const sendLeadEmail = async (data: LeadData): Promise<void> => {
    try {
        const templateParams = {
            to_name: 'Skylos Team',
            from_name: data.name,
            from_email: data.email,
            business_niche: data.businessNiche,
            package_interest: data.package || 'General Inquiry',
            source: data.source || 'Website',
            message: `New lead captured!
      
Name: ${data.name}
Email: ${data.email}
Business Niche/Core: ${data.businessNiche}
Package Interest: ${data.package || 'Not specified'}
Source: ${data.source || 'Website'}
`
        };

        // We'll log it for now since we might not have valid keys yet
        console.log('Sending email with params:', templateParams);

        // Uncomment when real keys are available
        // await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);

        // Simulate delay for better UX
        await new Promise(resolve => setTimeout(resolve, 1000));

        return Promise.resolve();
    } catch (error) {
        console.error('Error sending email:', error);
        throw error;
    }
};
