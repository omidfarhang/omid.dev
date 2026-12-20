---
title: Mydoom, Email Worms, and Backups That Actually Help
date: 2004-09-21T19:15:00+00:00
description: Email worms spread quickly through small offices. A practical look at recovery, prevention, and backups for Windows users.
layout: single
author_profile: true
url: 2004/09/21/mydoom-email-worms-and-backups-that-actually-help/
shortlink: https://g.omid.dev/1xayCVx
tags:
  - Security
  - Malware
  - Email
  - Windows
  - Backup

categories:
  - TechBlog
---
If you support a home network or a small office, you already know how quickly an email worm can spread once somebody clicks the wrong attachment.

**Mydoom** was the headline name, but it lived in the same noisy ecosystem as Bagle and Netsky. Different family, same outcome: crowded mail queues, angry contacts, and half a day lost to cleanup.

## The Mydoom Outbreak

**Mydoom.A** appeared in January and spread faster than most antivirus vendors could ship signatures. Variants targeted high-profile domains, including **SCO** and **Microsoft**, with DDoS traffic from infected machines. **Mydoom.B** followed within days with changed behavior. Since then, I have seen the same question more than once: "Why is our mail server queueing ten thousand outbound messages?"

The worm did not need a vulnerability in Outlook itself. It needed a user, an attachment, and a desktop configured to hide dangerous file types.

## How the Worm Got In

The pattern was simple. The worm arrived as a believable attachment such as a `.zip`, `.scr`, or double-extension file, ran under the current Windows user, collected addresses from local files and mail clients, and sent itself through SMTP.

Some variants also opened backdoor behavior and increased network noise enough to affect normal business traffic.

## The Messages Looked Ordinary

The messages used ordinary business language: “Mail delivery failed,” “Invoice attached,” or “Please read this document.”

On Outlook Express-heavy desktops, one click was enough to convert a workstation into an email cannon.

## Check the Mail Clients

On infected machines I often find the same mistakes. **Hide extensions for known file types** is still enabled, so `report.zip.exe` appears as `report.zip`. The preview pane is open, address books are sitting in the default locations, and there is no outbound SMTP authentication, which lets a compromised PC relay freely through the ISP.

Fix the extension setting on every desktop before the next outbreak. It takes thirty seconds per machine and prevents the most common trick.

## When a Machine Is Infected

When you suspect infection, speed matters more than heroics:

Disconnect the system from the network immediately and stop outbound mail on the local relay or gateway if you have one. Update the antivirus signatures from a known-clean machine, scan in Safe Mode or with rescue media, rotate passwords after cleanup, and notify contacts briefly and clearly.

Do not start with reinstall unless cleanup fails or system integrity is uncertain.

## The First Few Hours

First isolate the PC and stop the mail flood. Then scan with updated definitions and check `%WINDIR%\System32` for dropped files and suspicious run keys. Watch the SMTP queues until they are draining, and rotate mail passwords from a clean machine. If your domain sent the worm to other people, send one short apology and explain that it was malware.

If documents are encrypted or system files are replaced, restore from last week's CD-R backup and patch before reconnecting. A tested backup turns a panic reinstall into a scheduled maintenance window.

## Backups That Are Useful

For a small office, a weekly **CD-R/DVD-R** archive of documents and accounting files is a good start. A second copy on a USB 2.0 disk is useful when available. Keep a printed list of product keys, ISP settings, and mail server settings, and restore at least one folder each month to make sure the discs are readable.

A stack of blank discs is not a backup plan. A labeled, verified disc set is.

## A Few Simple Precautions

Show full file extensions in Windows Explorer, block executable attachments at the mail gateway when possible, and turn off automatic previews for risky attachment types. Patch Windows and Office on a schedule, and leave antivirus email scanning enabled even if it slows the mail down slightly.

The tiny inconvenience of controls is cheaper than a week of infected mail.

## Explain It to Everyone

Technical controls reduce the number of messages, but user habits stop the final click. Ask people to verify unexpected attachments by phone, pause when a message sounds urgent, and never click through a security warning just to close it.

One trained receptionist can prevent more outbreaks than one extra scanner license.

## The Boring Work Wins

Mydoom makes email feel less like a productivity tool and more like a doorway into the network. The answer is not dramatic: show file extensions, patch on schedule, block dangerous attachments, and keep backups you have restored at least once.

That is the work nobody wants to do until a mail queue fills with worm traffic. Do it before the next outbreak.
