import { z } from 'zod';
import { createEndpoint, Tours, Submissions, Applications, Email, ZiteError } from 'zite-integrations-backend-sdk';

const LOGO_URL = 'https://images.fillout.com/orgid-726598/flowpublicid-cd7lksb6iw/widgetid-default/nKWGQrHBLi5fxsVtBUFmcn/IMG_0923.jpeg';
const LANDLORD_EMAIL = 'lease@viviaproperty.com';

export default createEndpoint({
  description: 'Process access code issued by Invitation Homes, send prospect access email, and send application link',
  inputSchema: z.object({
    tourId: z.string(),
    accessCode: z.string(),
    confirmationNumber: z.string(),
    scheduledDateTime: z.string(),
  }),
  outputSchema: z.object({
    success: z.boolean(),
    tourId: z.string(),
  }),
  execute: async ({ input }) => {
    const tour = await Tours.findOne({ id: input.tourId });
    if (!tour) throw new ZiteError({ code: 'NOT_FOUND', message: 'Tour not found' });

    const propertyId = Array.isArray(tour.property) ? tour.property[0] : tour.property;
    const property = propertyId ? await Submissions.findOne({ id: propertyId }) : undefined;
    const propertyAddr = property ? [property.streetAddress, property.city, property.state, property.zipCode].filter(Boolean).join(', ') : 'Property';
    const propertyTitle = property?.propertyTitle || propertyAddr;

    // Parse scheduled date/time for display
    const dt = new Date(input.scheduledDateTime);
    const tourDate = dt.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    const tourTime = dt.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

    // Update tour record
    await Tours.update({
      id: input.tourId,
      record: {
        accessCode: input.accessCode,
        confirmationNumber: input.confirmationNumber,
        scheduledDateTime: input.scheduledDateTime,
        tourStatus: 'Access Code Issued',
        accessCodeVerified: true,
      },
    });

    const appUrl = process.env.ZITE_APP_URL;
    const applicationLink = `${appUrl}/apply/${propertyId}`;

    // Send access code email to prospect
    await Email.send({
      to: tour.prospectEmail!,
      subject: 'Self-Tour Access Confirmed',
      logo: { url: LOGO_URL, width: 120, height: 120 },
      body: [
        { type: 'text', content: `Hello ${tour.prospectName},\n\nYour self-tour has been confirmed.\n\n<strong>Property:</strong> ${propertyTitle}\n<strong>Tour Date:</strong> ${tourDate}\n<strong>Tour Time:</strong> ${tourTime}\n<strong>Access Code:</strong> ${input.accessCode}\n\nPlease keep this code confidential and use it only during your scheduled tour window.\n\nAfter viewing the property, complete your application using the link below.` },
        { type: 'button', label: 'Continue Application', href: applicationLink },
        { type: 'text', content: `Thank you,\nVIVIA Property Management` },
      ],
    });

    // Send landlord notification
    await Email.send({
      to: LANDLORD_EMAIL,
      subject: 'Self-Tour Scheduled — Access Code Issued',
      logo: { url: LOGO_URL, width: 120, height: 120 },
      body: [
        { type: 'text', content: `<strong>Property:</strong> ${propertyTitle}\n\n<strong>Prospect:</strong> ${tour.prospectName}\n<strong>Email:</strong> ${tour.prospectEmail}\n<strong>Phone:</strong> ${tour.prospectPhone}\n\n<strong>Tour Date:</strong> ${tourDate}\n<strong>Tour Time:</strong> ${tourTime}\n<strong>Access Code:</strong> ${input.accessCode}\n<strong>Confirmation #:</strong> ${input.confirmationNumber}\n\n<strong>Status:</strong> Access Code Issued` },
      ],
    });

    return { success: true, tourId: input.tourId };
  },
});
