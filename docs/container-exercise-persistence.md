# Container Exercise — one saved demo jar per account

Each account has one saved jar containing multiple envelopes. Starting the exercise automatically restores that jar with the lid closed, when a saved jar exists. The user can open the lid, read existing envelopes, add more and explicitly save changes to that same jar. Unsubmitted drafts and unsaved changes are cleared when the exercise ends, restarts, or the page is left or reloaded.

## Enable the saved jar in Supabase

1. Complete the [authentication setup](supabase-authentication.md).
2. Open Supabase Dashboard > SQL Editor > New query and run [20261222010000_saved_containers.sql](../supabase/migrations/20261222010000_saved_containers.sql) once. It adds the saved-container table, owner index, revision trigger and individual RLS policies. Then run [20261223000000_single_saved_container.sql](../supabase/migrations/20261223000000_single_saved_container.sql). It enforces the single-jar rule for new inserts without destroying existing encrypted rows. If older accounts already have several jars, the application brings envelopes into the same jar where space permits and combines the records atomically when the user saves. Older envelopes which exceed the current 18-slot capacity remain saved, and can be brought into the jar by freeing space, saving and reloading. The application uses the existing publishable key and authenticated session.
3. Set a stable, private server-only `CONTAINER_ENCRYPTION_KEY` containing 64 hexadecimal characters. A key can be generated using `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`. The local environment already has its own key. For a protected Vercel preview, store the corresponding key in Project Settings > Environment Variables, scoped to the intended environment. Use different keys and databases for development and production. Keep the encryption key available across deployments and backups; losing it means the saved ciphertext cannot be decrypted. Do not put it in a NEXT_PUBLIC variable, commit it, or share it.
4. Restart the development server after adding environment variables. Open the Container Exercise with an authorized fictional test account, add a neutral example, select Save jar, and confirm. Reload the exercise, open the lid of the restored jar and select the envelope. Add more envelopes and save changes to the same jar. Test permanent deletion. Confirm a second authorized test account cannot access that saved jar.

## Data and access boundaries

The database stores account UUID, jar UUID, timestamps, revision, slip count and authenticated AES-256-GCM ciphertext. The server binds the ciphertext to the account, jar and revision, verifies the signed-in user's identity on each operation and scopes database queries to that account. RLS provides an independent database access boundary. Saved slip contents are decrypted only when the owner starts the exercise or reloads the saved jar. They remain concealed in the closed illustration until the user opens and selects an envelope. No slip content is included in analytics or activity metadata. No browser storage is used for slip contents.

Saving is optional and requires explicit confirmation. Updates compare the record revision before writing, so stale tabs cannot overwrite newer saves. Deletion deletes the database record, with recovery from provider backups subject to the provider's backup retention. Unsaved changes are discarded when restarting or leaving; the saved jar persists until explicitly deleted or the owning account is deleted.

## Validation

The migration was executed in an isolated PostgreSQL runtime with two fictional authenticated identities. Owner-only reads and writes, anonymous denial, revision conflicts, deletion and account-deletion cascade passed. Encryption round trips, modified ciphertext rejection, account/jar/revision binding and slip shape validation passed. A production-mode browser test against a fictional local Supabase backend verified explicit save, encrypted payload persistence, reload, closed-lid restoration, selection and reading, updates, mobile layout, account switching and deletion. The single-jar migration also passed duplicate prevention, legacy-row preservation, stale-revision rejection and atomic combination in isolated PostgreSQL. Repeat the workflow on the configured Supabase project after applying the migrations.

## Clinical-data boundary

This is account-level demonstration saving for neutral or fictional examples. Real clinical information remains outside the scope of the current prototype. Before using this feature for actual patients, establish client-specific access, verified therapist identity, appropriate consent and retention policies, key management and rotation, backup and deletion procedures, and a clinical privacy/security review. Authentication alone does not establish therapist authorization to access a particular client's record.

[Supabase Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
