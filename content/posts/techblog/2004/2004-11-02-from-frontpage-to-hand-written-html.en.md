---
title: From FrontPage to Hand-Written HTML
date: 2004-11-02T14:45:00+00:00
description: Microsoft FrontPage and CoffeeCup make early web publishing easy, but learning clean HTML still pays off.
layout: single
author_profile: true
url: 2004/11/02/from-frontpage-to-hand-written-html/
shortlink: https://g.omid.dev/5hcKpYB
tags:
  - Web Development
  - HTML
  - FrontPage
  - CoffeeCup

categories:
  - TechBlog
---
My first websites did not start in a text editor. They started with **Microsoft FrontPage 2003**, **CoffeeCup HTML Editor**, and a lot of trial and error in Internet Explorer 6. A visual editor makes it possible to put a personal page or a small company site online by the weekend, which is exactly why so many of us use one.

The programs are getting better, but it is still worth knowing what they are doing behind the scenes.

## Why I Still Use FrontPage

FrontPage and similar tools are useful when you are learning how a page is put together, when you need to show a quick layout to a client, or when you want to publish a simple site by FTP without opening a command prompt. If all you need is a contact page, a photo gallery, and a download link, a WYSIWYG editor is perfectly reasonable. There is no prize for making the first version harder than it needs to be.

## Where the Trouble Starts

The trouble begins when the editor becomes the only thing you understand. It can leave you with bloated HTML, nested tables, spacer GIFs, and a long collection of inline `<font>` tags. FrontPage also adds its own markup, which does not always behave the same way in another browser. When the first redesign comes along, a site made entirely by clicking can feel like an archaeological dig. You change one page, publish it, and hope you never have to update the header on the other twelve.

## Do Not Test Only in Internet Explorer

**Internet Explorer 6** is still the browser most people use, especially in offices. That does not mean it is the only browser worth testing. **Mozilla Firefox** is approaching its 1.0 release, and the preview builds have already attracted plenty of attention. A page that works only because of an IE quirk is going to cause trouble sooner or later.

I run pages through the W3C validator from time to time, avoid IE-only JavaScript when possible, and make sure navigation and forms still work when scripts are turned off. Compressing images is also a better idea than using transparent spacer GIFs to hold a layout together.

## Read the HTML You Generate

You do not need to abandon FrontPage. You need to read what it generates:

```html
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"
  "http://www.w3.org/TR/html4/loose.dtd">
<html lang="en">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
  <title>Company Services</title>
  <link rel="stylesheet" type="text/css" href="main.css">
</head>
<body>
  <h1>Services</h1>
  <p>Clear structure now means easier redesign later.</p>
</body>
</html>
```

Even a small move toward sensible markup and external CSS makes a site easier to update. A single `main.css` file beats hunting through forty pages for inline `font color` attributes.

## Be Careful with FrontPage Extensions

Many cheap hosts still push **FrontPage Server Extensions**. They enable shared borders, web components, and publish-from-the-editor workflows. They also tie you to specific hosting configurations and older server software.

If you can avoid them, use plain FTP or SFTP where it is available, keep common templates in files or copy-and-paste regions that you control, and back up the whole site before every publish.

Publishing directly to your web site without a local copy is how one wrong click turns into a long night.

## The Way I Work

1. Sketch the page on paper — yes, paper still works.
2. Build the structure in HTML first, even if you paste it into FrontPage afterward.
3. Add CSS second, use the visual editor for content, and view the source often. That is where you actually learn.

## Cleaning Up an Old Site

If your site is already table-heavy, do not rewrite everything at once. Move the global styles into one CSS file, convert the header and footer first, and keep the old pages working while you clean up new sections. Test each changed page in IE6 and at least one other browser.

Incremental cleanup is slower to start and much faster to finish.

## In the End

FrontPage and CoffeeCup are bridges, not destinations. They help you publish early. Hand-written HTML and CSS help you publish well.

If you are building your first site, use the tools — but read the code they generate. That habit pays off the first time a client asks for a redesign and you do not have to rebuild from scratch.
