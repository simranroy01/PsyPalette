# Demo authentication

Open the app in a fresh tab to see the sign-in screen. Use fictional information for sign-in, account creation, recovery previews, and profile edits.

## Session and privacy

- `components/account/demo-session.tsx` owns the tab-scoped session marker and fictional profile. The marker contains the word `active`. A refresh in the same tab keeps the marker, and profile edits reset from memory on a full reload.
- The auth forms validate locally and clear their inputs. They do not name credential fields, send submissions to a server, or store what was entered. The profile starts as Jamie Reed regardless of the form inputs. The recovery screen never sends email.
- The route gate keeps the workspace out of view until the browser session is resolved. Logout clears the marker and profile, then reloads at sign-in to discard cached views and temporary exercise inputs. Resource favourites remain in local storage.

## Connecting real authentication

Reuse the forms, garden, account menu, profile layout, and settings layout. Replace the demo session context and its route gate with verified server sessions and authorization at data and route boundaries. Connect sign-in, account creation, recovery, and profile management to the real account service. Remove arbitrary-credential acceptance, the tab marker, fictional identity, and demo copy before using the app with real accounts.

The demo gate is a navigation aid. It provides no access control. Protect any hosted review environment containing unpublished client resources separately.
