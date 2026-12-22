# Container Exercise — future secure saving

The demonstration keeps written slips in component memory for the current exercise only. Completion retains an illustration made from slip identifiers, positions and colours, without written content. The activity library may record which activity was opened using its existing metadata-only behavior.

Before offering optional cross-session saving or client-specific retrieval:

- Complete and verify the Supabase authentication rollout, then establish verified therapist identity and client-specific authorization.
- Enforce server-side, client-specific authorization for every read, write, export and deletion. Apply tenant isolation and least privilege.
- Obtain clear consent for optional saving, explain access and retention, and allow the exercise to remain temporary.
- Encrypt stored content and transport, manage keys separately, and exclude written slips from analytics, telemetry and application logs.
- Establish retention periods, deletion and backup-rotation procedures, retrieval and export controls, and appropriately scoped audit records.
- Complete a privacy and clinical governance review, including threat modeling, incident response and applicable data protection requirements, before enabling the feature.

The temporary reducer and its typed slip records are the integration boundary for a future authorized persistence service. No saving controls or backend are implemented in the demo.
