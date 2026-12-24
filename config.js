// Global settings for the self-hosted Renovate run.
// Each repo's own renovate.json still controls what gets updated and when.
module.exports = {
  platform: 'github',
  repositories: [
    'Bregann/BreganTwitchBot',
    'Bregann/Clogger',
    'Bregann/CommsSender',
    'Bregann/Fledge',
    'Bregann/Orbit',
    'Bregann/ProjectMonitor',
    'Bregann/Rabbithole',
    'Bregann/RetroTrack',
    'Bregann/ShutterStream',
  ],
  // All repos already have a renovate.json; skip onboarding PRs and ignore repos without one.
  onboarding: false,
  requireConfig: 'required',
  packageRules: [
    {
      // Java is pinned to what Android builds need. One failed lookup (Adoptium answers Renovate with 403) skips the whole repo
      matchDatasources: ['java-version'],
      enabled: false,
    },
  ],
  gitAuthor: 'Renovate Bot <bot@renovateapp.com>',
};
