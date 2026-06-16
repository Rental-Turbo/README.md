# VIVIA Self-Tour Automation

## Overview

VIVIA Self-Tour Automation provides an end-to-end leasing workflow for self-guided property tours, applicant onboarding, payment collection, tenant screening, lease processing, and landlord notifications.

## Features

* Self-Tour Scheduling
* Applicant Registration
* Identity Verification
* Stripe Payment Processing
* Application Fee Collection
* Tour Verification Fee Collection
* Tenant Screening
* Airtable Synchronization
* Slack Notifications
* Lease Preparation
* Move-In Coordination

## Workflow

Tour Scheduled
→ Self-Tour ID Generated
→ Access Code Issued
→ Tour Completed
→ Application Submitted
→ Payment Verified
→ Screening Processed
→ Approval Decision
→ Lease Generated
→ Move-In Scheduled

## Stripe Products

### Self-Tour Appointment Verification

Price: $0.50 USD

### Rental Application Fee

Price: $75.00 USD per applicant (18+)

### Security Deposit

Property-specific amount

### Monthly Rent

Property-specific amount

## Stripe Webhooks

* checkout.session.completed
* payment_intent.succeeded
* payment_intent.payment_failed
* charge.succeeded
* charge.refunded
* invoice.paid
* invoice.payment_failed

## Applicant Record Fields

* Self-Tour ID
* Application ID
* Full Name
* Email
* Phone Number
* Property Address
* Tour Status
* Payment Status
* Screening Status
* Lease Status

## Integrations

* Stripe
* Airtable
* Fillout
* Slack
* TurboTenant
* Zite

## Repository Structure

/applicant-portal
/self-tour-scheduling
/stripe-payments
/stripe-webhooks
/tenant-screening
/airtable-sync
/slack-notifications
/lease-management
/docs

## License

Internal use for VIVIA Rentals operations and leasing automation.
