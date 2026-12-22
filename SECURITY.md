# Security policy

## Scope

qr.in is a static page. It has no server, no build step, no network calls at
runtime and no analytics: the text you type is encoded by JavaScript in your own
tab and never leaves it. The only data kept is two preferences, the appearance
and the language, in `localStorage`.

That makes most of the usual web attack surface absent. What is left, and worth
reporting:

- Anything that makes the page issue a network request.
- Anything that injects into the generated SVG or the page itself.
- A QR code that encodes something other than the text that was typed.

## Reporting

Open a [private security advisory](https://github.com/kevinpradith/qr.in/security/advisories/new),
or email kevinpradithh@gmail.com. Please do not open a public issue for a
vulnerability.

The advisory is a private thread between you and the maintainer. It stays
private until a fix is live and can be published after that, so disclosure never
comes before the repair.

Expect an acknowledgement within seven days. If you have had no reply after that,
the report may not have reached anyone, so open a public issue saying only that
you are waiting on a security response. Do not put the details in it.

## Supported versions

The latest release is the only supported version.
