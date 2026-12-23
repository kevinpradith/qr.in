# Security policy

## Scope

qr.in is a static page. It has no server, no build step, no request at runtime
and no analytics: JavaScript in your own tab turns what you type into a code, and
it never leaves the tab. The browser keeps the appearance, the language and what is
in the text box, in `localStorage`. It does not keep the fields of a Wi-Fi network
or a contact.

Most of what usually goes wrong on the web cannot happen here. What is left, and
worth reporting:

- Anything that makes the page issue a network request.
- Anything that injects into the generated SVG or the page itself.
- A QR code that holds something other than what was typed.
- A password or a contact field that is kept after all.

## Reporting

Open a [private security advisory](https://github.com/kevinpradith/qr.in/security/advisories/new),
or write to <kevinpradithh@gmail.com>. Please do not open a public issue for a
vulnerability.

The advisory is a private thread between you and the maintainer. It stays
private until a fix is live and can be published after that, so disclosure never
comes before the repair.

Expect an acknowledgement within seven days. If you have had no reply after that,
the report may not have reached anyone, so open a public issue saying only that
you are waiting on a security response. Do not put the details in it.

## Supported versions

Only the current `main` gets fixes. It is what runs at
<https://qr-in.kevinpradith.my.id/>.
