---
title: Google Chrome – A New Web Browser from Google
date: 2008-09-03T19:45:00+00:00
description: Google has released the first beta of Chrome for Windows. How does it compare with Firefox 3 and Internet Explorer 7?
layout: single
author_profile: true
url: 2008/09/03/google-chrome-a-fresh-browser-engine/
shortlink: https://g.omid.dev/3iQ8WcC
tags:
  - Google Chrome
  - Browsers
  - Web Development
  - Security

categories:
  - TechBlog
---
Google released the first beta of its own web browser, **Google Chrome**, yesterday. You can download it from [google.com/chrome](https://www.google.com/chrome/) if you're running Windows. Mac and Linux users will have to wait a bit.

{{< figure src="/images/2008/09/google-chrome-logo.png" alt="Google Chrome logo" align="center" width="160" >}}

Do we really need another web browser? It's hard enough getting a page to look the same in Internet Explorer and Firefox. But if you're Google, what do you do when you'd like Gmail and Google Maps to run a bit faster? Apparently you write your own browser.

## A first look at Chrome

Where's the menu bar? The tabs are right at the top of the window, above the address bar. There's no separate search box either. Just type an address or a few words in the same box and press Enter.

Open a new tab and you'll get little pictures of the sites you visit most often. You'll have to do a bit of browsing first, though. Here's what you get the first time you start Chrome:

{{< figure src="/images/2008/09/google-chrome-new-tab.png" alt="Google Chrome on Windows with a blank Most visited grid, a history search box and a list of recent bookmarks" align="center" >}}

If you'd rather leave a visit out of the history, open an **Incognito** window. You can have one of these open alongside your ordinary browser window. That's handy if you're using somebody else's PC.

## What's under the hood?

Google has gone to the trouble of putting out a [comic book explaining how Chrome works](https://www.google.com/googlebooks/chrome/). It's drawn by Scott McCloud and is well worth a look.

Suppose you're halfway through writing an e-mail in Gmail and a page in another tab crashes. Wouldn't it be nice if you could just close that tab and carry on writing? Chrome runs the browser and the pages in separate processes. Two tabs can share a process, but a crash in one of these processes needn't bring down the whole browser.

Chrome also runs the code that displays the pages in a sandbox. That limits what a web page can do to files on your hard disk. Plug-ins such as Flash don't have the same restrictions.

For displaying HTML, Google has gone with **WebKit**, the engine Safari uses. For JavaScript they've written their own engine, **V8**. Try dragging a map around in Google Maps or working on a spreadsheet in Google Docs. How does it feel compared with Firefox 3?

## How does your site look in Chrome?

If you've just finished getting your pages to look right in IE7 and Firefox 3, here's another browser to try. I'd start with the pages where you've had to fiddle with floats and clearing.

Don't stop at checking the layout. If your JavaScript relies on `ActiveXObject` to make an Ajax request, try submitting a form in Chrome too. You may find that the page looks fine and the button does absolutely nothing.

If you use a lot of Firefox extensions, you'll miss them in Chrome. And if your office intranet only works in IE, you'll still need that too.

It's only been out a day, so there's no hurry to make it your default browser. Still, if you spend much of the day in Gmail, give it a try. You can even put a shortcut to Gmail on your desktop and open it in a window of its own, without the address bar or the tabs.
