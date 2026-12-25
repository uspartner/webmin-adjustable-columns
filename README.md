# Adjustable Columns for Webmin

**In short:** in every Webmin (and Usermin) table with more than 1 column, you can make a column wider or narrower with the mouse, like in the Windows File Explorer. Long text wraps instead of running over the next column. Your widths are kept in your own browser.

> **Made with the help of an AI assistant (Claude), then tested by us on our own servers.** Please look it over before you use it on an important server.

Full guide with pictures: https://uspartner.ca/guides:columns:start

The same thing for a DokuWiki wiki: https://github.com/uspartner/dokuwiki-plugin-adjustablecolumns

## Screenshots

![The Adjustable Columns page in Webmin](screenshots/columns-page.png)

![Drag the line between two columns](screenshots/columns-how.png)

## How to use it

1. Put the mouse on the line between 2 columns: the pointer becomes ↔.
2. Hold a mouse button down and move left or right.
3. Let go: the column stays that wide, also next time.
4. Double-click the line: back to the normal width.

It changes only the look of the page in your own browser. Nothing on the server.

## What you need

Webmin 2 or newer, its normal look (the Authentic theme), the root login.

## Install, step by step

1. Download `adjustable-columns.wbm.gz` from **Releases** (on the right of this page).
2. In Webmin: **Webmin Configuration**, **Webmin Modules**, tab **Install**, **From uploaded file**, pick the file, **Install Module**.
3. Press **F5** once.
4. The page of the plugin: **Webmin**, **Adjustable Columns** (On / Off buttons).

Or in the terminal, with the file in `/root`:
```
/usr/share/webmin/install-module.pl --acl root /root/adjustable-columns.wbm.gz /etc/webmin
```

## Safe

The plugin writes its script in the file `scripts.js` of the theme, between 2 marker lines. Anything else in that file stays as it is. Turning it off, or removing it, takes out only the lines between the 2 marks. A copy of the file as it was is kept in `/etc/webmin/adjustable-columns/`.

## Remove it

In Webmin: **Webmin Modules**, tab **Delete**, pick **Adjustable Columns**, then **F5**.

## Files

- `adjustable-columns/`: the Webmin plugin (the same files as in `adjustable-columns.wbm.gz`).

## Questions

Ask on https://uspartner.ca or write to support@uspartner.ca.

Made with care by [USPartner.ca](https://uspartner.ca), free guides and tools for people who run their own websites and servers.
