# n8n demo: No-show recovery

**Win back the client who missed the appointment, the same afternoon**

**Status:** Demo build, not delivered to a client

![Demo](https://img.shields.io/badge/Demo-b45309)

[← All projects](../README.md)

## The problem

A clinic, salon or studio loses the slot when a client does not show up, and usually loses the client too, because nobody has time to call them that day. A week later the client feels awkward about it and books somewhere else.

## The workflow

11 nodes in n8n, every 15 minutes. This is the real canvas, not a drawing.

![The no-show recovery workflow on the n8n canvas: schedule, read today's appointments, find no-shows, skip already contacted, AI write rebook message with a DeepSeek model, has mobile number, send SMS with an email fallback on error, send email, mark as contacted](../assets/case-studies/13-n8n-no-show-recovery-canvas.jpg)

| Stage | What happens |
|---|---|
| **Find** | Reads today's bookings and keeps the ones still "booked" 15 to 180 minutes after the start time. A booking that was already messaged is skipped, so nobody gets two texts. |
| **Write** | An AI node writes a short, kind SMS and an email with the next free slots and the booking link. No blame, signed with the business name. |
| **Send** | SMS if there is a mobile number. If the SMS fails, the error branch sends the email instead. No number: email straight away. |
| **Log** | The booking is marked "no-show: contacted" with a follow-up date two days later. |

## What the test run produced

Four sample bookings, run once in test mode on 14 December 2026 (3.6 seconds, 777 AI tokens): two no-shows, one client already checked in, one only 5 minutes late. Only the two no-shows went on. The texts below are the real AI output of that run. Twilio and Gmail were not connected, so nothing was delivered.

![Output of the test run: the SMS written for James, 34 minutes late, and the email written for Priya, who had no mobile number](../assets/case-studies/13-n8n-no-show-recovery-output.jpg)

## Time saved (estimate)

Checking the diary, writing a message and updating the booking takes about 10 minutes per no-show. With 5 no-shows a week that is close to an hour a week, and the message goes out while the client still remembers the appointment. **This is an estimate, not a measurement:** no client uses this workflow yet.

## For a client

The booking source (Google Sheets, Calendly, Cal.com or the clinic's own system), the SMS provider, the tone of the message and the follow-up rule are set during setup. A person can still call; the workflow finds the no-show, writes the message, and logs the contact.

[← Portfolio](../README.md)
