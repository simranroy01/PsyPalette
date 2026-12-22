# Supabase authentication setup

The authentication development branch uses Supabase SSR cookies, server verification, and Row Level Security for non-clinical account data. Keep this branch on a protected preview while validating the setup.

## Local configuration

1. Install dependencies with `npm install` and copy `.env.example` to `.env.local` if needed.
2. In Supabase Project Settings > API, copy the project URL and publishable key into `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
3. Generate a separate server-only recovery signing secret using `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"` and set `AUTH_RECOVERY_SECRET`. Keep the generated value private. It signs short-lived recovery authorizations bound to the verified Supabase session ID.
4. Run `npm run dev` and open `http://localhost:3000/login`. `.env.local` is ignored by Git.

## Required Supabase dashboard settings

Open the intended Supabase project, then Authentication > URL Configuration. For local development set Site URL to `http://localhost:3000`. Add these exact redirect URLs:

| Environment | Allowed redirect URLs |
| --- | --- |
| Local | `http://localhost:3000/auth/confirm`, `http://localhost:3000/auth/callback` |
| Vercel production | `https://psy-palette.vercel.app/auth/confirm`, `https://psy-palette.vercel.app/auth/callback` |
| Protected Vercel preview | `<exact preview origin>/auth/confirm`, `<exact preview origin>/auth/callback` |

Only add the actual protected preview origin once it is assigned. When production is approved, change Site URL to `https://psy-palette.vercel.app`. Avoid wildcard redirect URLs.

In Authentication > Providers > Email, enable email/password authentication and enable Confirm email. Restrict new accounts to the authorized tester workflow during preview testing, for example using invite-only registration once tester accounts are created or Vercel Deployment Protection. This application has no clinical records or administrator roles. Configure the project password minimum to at least 12 characters so direct API requests follow the same requirement as the UI.

In Authentication > Email Templates, configure the following templates. Preserve the subject and any desired branded prose. `RedirectTo` is the exact `/auth/confirm` URL supplied by the app for recovery and validated by Supabase's redirect allowlist.

**Confirm signup (email OTP)**

```html
<h2>Confirm your PsyPalette email</h2>
<p>Enter this verification code in PsyPalette:</p>
<p style="font-size: 24px; font-weight: bold; letter-spacing: 4px;">{{ .Token }}</p>
```

**Reset password**

```html
<a href="{{ .RedirectTo }}?token_hash={{ .TokenHash }}&amp;type=recovery">Reset your PsyPalette password</a>
```

Replace the entire old signup link template with the code template above. The signup form then asks the user to enter the emailed code and verifies it with Supabase before entering the workspace. The resend flow requests a fresh code. Supabase controls code expiration and rate limits.

For reset emails, the token-hash template above allows a link to work even when opened in another browser. The default Supabase reset template using `{{ .ConfirmationURL }}` is also supported when the latest link is opened in the same browser as the recovery request. Both `/auth/confirm` and `/auth/callback` process recovery codes. The server signs the browser's recovery verifier at request time and checks it before exchanging a PKCE code. After a successful recovery, the server issues a signed, HttpOnly, 15-minute cookie bound to the verified session. A normal sign-in session alone cannot load the password-reset form. Request a new reset email after updating the application or templates. Links are single-use; check email link rewriting or security scanners with the chosen mail provider before production.

Configure custom SMTP under Authentication > SMTP Settings when needed. Supabase's built-in email service is restricted and rate-limited. Use an authorized sender/domain and provider credentials stored only in Supabase. Verify deliveries and template links with authorized fictional accounts.

## Database migration

Use Supabase Dashboard > SQL Editor > New query. Copy the complete version-controlled migration [20261222000000_auth_workspace.sql](../supabase/migrations/20261222000000_auth_workspace.sql) into the editor and run once on the intended development project. Inspect any existing same-named tables before execution. The transaction fails atomically if tables already exist. It creates profiles, a stable resource-ID lookup, favourites and recently used records. The signup trigger creates profiles and backfills existing auth users. RLS and column-level grants constrain the user-specific tables. Additional activity IDs require a migration for the lookup table.

The publishable key does not have schema-administration permissions. The migration must be applied through the dashboard or an authorized migration connection. Verify it in Table Editor and inspect policies before testing. Do not use a service-role key in the web application.

## Vercel

Set the following in Project > Settings > Environment Variables for the protected preview branch only, keeping existing variables:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `AUTH_RECOVERY_SECRET` (server-only, independently generated for the preview)

Use Deployment Protection and the exact preview URL in the Supabase allowlist. Confirm the build uses a supported Node runtime (Node 22 LTS recommended for the repository). Deploy the development branch to the protected preview after configuration and run the full test checklist. Do not merge into `main` or enable production deployment until the checks pass. Set production variables separately only after approval.

## Verification checklist

Use two authorized fictional test accounts with email inboxes controlled by testers. Do not enter real clinical data.

1. Register account A, verify the email, sign in, refresh, and verify the profile and personalized greeting. Test invalid email/password, wrong password, and resend links. Check duplicate registration responses do not disclose account existence.
2. Edit the profile display name, favourite several resources, and open activities. Refresh and sign out/sign back in to verify they persist.
3. Sign out, visit a private URL directly, and use back/forward. Verify the private workspace is unavailable. With account A open in another tab, switch to account B and verify no A profile or preference state is retained. Use fictional paper slips to verify temporary content clears when leaving or signing out.
4. Register and verify account B. Confirm account A's favourites/recent resources are absent. With account B's authenticated access token, attempt SELECT, UPDATE and DELETE on account A's IDs and INSERT using A's UUID through the Supabase client. Reads must return no records; unauthorized writes must fail or affect zero rows. Verify the same against profiles, favourites and recent resources. Repeat in the opposite direction. Confirm anonymous requests cannot access any user table.
5. Request a password reset, verify the recovery link, set a new password, then sign in using the new password. Test a direct visit to `/reset-password` without the recovery link, expired and reused links, and altered redirect query values. Test expired sessions and session refresh.

### Initial branch validation

- The configured project's public authentication settings responded successfully. Email/password authentication and email confirmation are enabled. Self-registration is enabled, so restrict preview access to authorized testers before sharing it.
- The profile, favourites and recent-resource tables were absent in the live project's REST schema on initial inspection. Apply the migration before testing authenticated preferences.
- The migration was executed against a separate, isolated PostgreSQL runtime with simulated `auth.users` and `auth.uid()` identities. Profile creation and backfill, known-resource foreign keys, duplicate prevention, column grants, anonymous denial and cross-account SELECT/INSERT/UPDATE/DELETE protection passed. This test verifies the SQL policies locally. Repeat the two-account checks on the configured Supabase project after applying the migration.
- A production-build browser test verified a live rejected credential request, invalid email and mismatched password validation, show/hide password, protected-route redirects, ignoring the old browser demo flag, direct invalid reset and confirmation links, fixed redirects, and desktop/tablet/mobile authentication layouts.
- A separate HTTP test supplied a fabricated Supabase JWT and verified that the dashboard, activities, account routes and protected flashcard artwork redirected to sign-in with private, no-store cache control.
- The updated OTP interface was tested with simulated provider responses for successful signup initiation, an invalid code, and resend. A real recovery request for an intentionally nonexistent fictional address verified that the server created the signed HttpOnly recovery intent and PKCE verifier. Successful email delivery, OTP verification and reset of an authorized account still require a tester inbox and the email template changes.
- Real registration, verification email delivery, password recovery and authenticated account lifecycle require authorized tester inboxes and the dashboard configuration above.

## Data boundaries

Profiles contain the display name and timestamps; email and verification status are supplied by verified Supabase Auth. Preferences contain account UUID, known resource ID and timestamps only. Existing anonymous browser preference data is not imported. The application has no persistent clinical records. Container Exercise text and other therapeutic inputs remain temporary component state. Production clinical-data storage needs its own privacy, security and regulatory review before implementation.

Reference: [Supabase SSR client setup](https://supabase.com/docs/guides/auth/server-side/creating-a-client), [Supabase Next.js user management tutorial](https://supabase.com/docs/guides/getting-started/tutorials/with-nextjs), [Supabase email templates](https://supabase.com/docs/guides/auth/auth-email-templates).
