# DeepTrace AI
Experimental browser-based media forensics dashboard. Deploy the files at the root of a GitHub Pages repository. No API key or backend required. Internet access is needed for first-time model and library downloads. Use HTTPS or a local development server (not file://).

Features: image/video upload, sampled-frame classification, diagnostic filters, radial discrete Fourier power spectrum, optional MediaPipe face mesh, SHA-256, JSON report. Face mesh and filters are not manipulation localization. Video scores average eight frames; no dedicated temporal model. Verdict thresholds are heuristic, not calibrated. External model availability, compatibility, licenses and accuracy must be verified before release. No live browser inference test has been performed in this build.
