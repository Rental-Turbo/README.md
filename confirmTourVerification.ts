import { z } from 'zod';
import { createEndpoint, Tours, Submissions, Email, ZiteError } from 'zite-integrations-backend-sdk';
import Stripe from 'stripe';

const LOGO_URL = 'https://images.fillout.com/orgid-726598/flowpublicid-cd7lksb6iw/widgetid-default/nKWGQrHBLi5fxsVtBUFmcn/IMG_0923.jpeg';
const LANDLORD_EMAIL = 'lease@viviaproperty.com';

export default createEndpoint({
  description: 'Confirm Stripe verification succeeded, update tour record, send landlord alert',
  inputSchema: z.object({
    tourId: z.string(),
    paymentIntentId: z.string(),
  }),
  outputSchema: z.object({
    success: z.boolean(),
    tourId: z.string(),
    invitationHomesLink: z.string(),
    applicationLink: z.string(),
  }),
  execute: async ({ input }) => {
    const tour = await Tours.findOne({ id: input.tourId });
    if (!tour) throw new ZiteError({ code: 'NOT_FOUND', message: 'Tour not found' });

    const stripe = new Stripe(process.env.ZITE_STRIPE_ACCESS_TOKEN!, {
      httpClient: Stripe.createFetchHttpClient(),
    });

    // Verify the payment intent succeeded
    const pi = await stripe.paymentIntents.retrieve(input.paymentIntentId);
    if (pi.status !== 'succeeded') {
      await Tours.update({ id: input.tourId, record: { verificationStatus: 'Failed', tourStatus: 'Cancelled' } });
      throw new ZiteError({ code: 'BAD_REQUEST', message: 'Payment verification failed' });
    }

    // Get payment method ID
    const paymentMethodId = typeof pi.payment_method === 'string' ? pi.payment_method : pi.payment_method?.id ?? '';

    // Look up property
    const propertyId = Array.isArray(tour.property) ? tour.property[0] : tour.property;
    const property = propertyId ? await Submissions.findOne({ id: propertyId }) : undefined;
    const propertyAddr = property ? [property.streetAddress, property.city, property.state, property.zipCode].filter(Boolean).join(', ') : 'Property';
    const propertyTitle = property?.propertyTitle || propertyAddr;

    // Update tour record — verified
    await Tours.update({
      id: input.tourId,
      record: {
        verificationStatus: 'Verified',
        stripePaymentMethodId: paymentMethodId,
        tourStatus: 'Pending Schedule',
      },
    });

    const appUrl = process.env.ZITE_APP_URL;
    const applicationLink = `${appUrl}/apply/${propertyId}`;
    const invitationHomesLink = tour.invitationHomesLink || `https://www.invitationhomes.com/self-tours/schedule-showing/${propertyId}`;

    // Send landlord notification email
    await Email.send({
      to: LANDLORD_EMAIL,
      subject: 'Verified Tour Request Received',
      logo: { url: LOGO_URL, width: 120, height: 120 },
      body: [
        { type: 'text', content: `<strong>Property:</strong> ${propertyTitle}\n<strong>Property ID:</strong> ${propertyId}\n\n<strong>Prospect Information</strong>\n\n<strong>Name:</strong> ${tour.prospectName}\n<strong>Email:</strong> ${tour.prospectEmail}\n<strong>Phone:</strong> ${tour.prospectPhone}\n\n<strong>Payment Method Status:</strong> ✓ Verified\n<strong>Verification Amount:</strong> $0.50 Authorization\n\n<strong>Tour Scheduling Link:</strong>\n${invitationHomesLink}\n\n<strong>Status:</strong> Ready for Self-Tour Scheduling` },
        { type: 'button', label: 'View Application Link', href: applicationLink },
      ],
    });

    // Send prospect confirmation email
    await Email.send({
      to: tour.prospectEmail!,
      subject: 'Your Payment Method Has Been Verified — Schedule Your Self-Tour',
      logo: { url: LOGO_URL, width: 120, height: 120 },
      body: [
        { type: 'text', content: `Hello ${tour.prospectName},\n\nYour payment method has been verified successfully.\n\nYou're now ready to schedule a self-tour at:\n<strong>${propertyTitle}</strong>\n\nClick below to choose your preferred date and time on Invitation Homes.` },
        { type: 'button', label: 'Schedule Self-Tour', href: invitationHomesLink },
        { type: 'divider' },
        { type: 'text', content: `After your tour, complete your rental application using the link below.` },
        { type: 'button', label: 'Complete Application', href: applicationLink },
        { type: 'text', content: `The $0.50 card verification authorization will be reversed automatically.\n\nThank you,\nVIVIA Property Management` },
      ],
    });

    return {
      success: true,
      tourId: input.tourId,
      invitationHomesLink,
      applicationLink,
    };
  },
});
