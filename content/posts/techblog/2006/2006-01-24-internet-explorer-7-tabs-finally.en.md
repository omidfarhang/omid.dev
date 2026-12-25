---
title: Internet Explorer 7 — Tabs, Finally
date: 2006-01-24T13:00:00+00:00
description: Internet Explorer 7 is getting tabs at last. Here's a look at Quick Tabs, RSS feeds and a CSS trick worth checking when the beta arrives.
layout: single
author_profile: true
url: 2006/01/24/internet-explorer-7-tabs-finally/
shortlink: https://g.omid.dev/Xr052r5
tags:
  - Internet Explorer
  - Browsers
  - Windows
  - Security

categories:
  - TechBlog
---
How many Internet Explorer windows have you got open at the moment? If you're reading a news site in IE6, try opening half a dozen of the headlines in separate windows. Now try finding the one you started with.

In Firefox or Opera you can click each link with the middle mouse button to open it in another tab. You can carry on reading the page you're on and come back to the other tabs when you're ready.

Well, **Internet Explorer 7** is going to have tabs too. Finally!

Microsoft released the first beta to testers last July. We're still waiting for the public preview of Beta 2. If you're running Windows XP, you'll need Service Pack 2 to try it.

## Which tab was that?

Of course, once you've opened enough tabs, you run into much the same problem. How do you tell which of those little tabs marked “Google…” has the search results you want?

IE7 has a rather nice answer to this called **Quick Tabs**. You get a small picture of each of the pages you've got open. Click on the one you want and you're back on that page.

There's a search box next to the address bar now, too. And if a site has an RSS feed, IE7 lets you know. You can read the feed in the browser and subscribe to it without having to copy the address of the little orange XML button into your news reader.

Microsoft is also adding a **Phishing Filter** to warn you about sites that are trying to pass themselves off as your bank, for example. I'd still rather type the bank's address myself than follow a link in an e-mail.

## What about our web pages?

If you've ever had to write a special rule in your style sheet just for IE6, you'll probably be as interested in the changes to CSS as you are in the tabs.

Take a look at this one:

```css
* html #menu {
    width: 180px;
}
```

IE6 applies that rule to the menu. Firefox ignores it, since there's no element above `html` in the document. If you've used this trick to get the menu to fit, check it in IE7 when the preview comes out. Does it still fit without the extra rule?

If you've got a spare PC, try the beta on that one. You'll still want a copy of IE6 handy for testing, particularly if you have visitors running Windows 2000. They won't be able to install IE7.

Will it be enough to tempt people away from Firefox 1.5? I doubt many will switch just for the tabs. But if you're stuck with Internet Explorer at work, they're probably the first thing you'll try.
