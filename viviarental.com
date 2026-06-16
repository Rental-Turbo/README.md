# VIVIA Rentals Dashboard Flow

## 1. Rental Application

Applicant submits rental application.

```html
<div style="width:100%;height:700px;" data-zite-id="cd7lksb6iw" data-zite-embed-type="standard" data-zite-inherit-parameters></div>
<script src="https://server.fillout.com/embed/v2-zite/"></script>
```

↓

## 2. Self-Tour Verification

Applicant completes identity verification and self-tour registration.

```html
<div style="width:100%;height:500px;" data-fillout-id="jBEL4C9ByFus" data-fillout-embed-type="standard" data-fillout-inherit-parameters data-fillout-dynamic-resize></div>
<script src="https://server.fillout.com/embed/v1/"></script>
```

↓

## 3. Application Review

* Background Review
* Income Verification
* Rental History Review
* Approval Decision

↓

## 4. Payment Collection

Collect:

* Application Fee
* Security Deposit
* First Month Rent
* Last Month Rent

Stripe Integration

↓

## 5. Tenant Onboarding

```html
<div style="width:100%;height:500px;" data-fillout-id="jcHuQnv5Y5us" data-fillout-embed-type="standard" data-fillout-inherit-parameters data-fillout-dynamic-resize></div>
<script src="https://server.fillout.com/embed/v1/"></script>
```

↓

## 6. Stripe Workflow

Webhook:

https://workflows.fillout.com/public/6rcxijuigy/webhooks/stripeWebhook/3gJpH19bZVCZITPzUqnyrm3NJf14w9dd

Events:

* Payment Received
* Invoice Created
* Subscription Updated
* Customer Created
* Quote Accepted

↓

## 7. Airtable Records

Tables:

* Properties
* Applicants
* Payments
* Leases
* Maintenance
* Tenant Records

↓

## 8. Slack Notifications

Channels:

* #leasing-alerts
* #new-applications
* #payment-notifications
* #tenant-onboarding

↓

## 9. Lease Execution

* Generate Lease
* Collect Signatures
* Store Documents
* Activate Tenant Account

↓

## 10. Move-In Ready

* Property Inspection
* Utility Setup
* Key Release
* Tenant Welcome Package
* Rent Subscription Activated
