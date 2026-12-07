import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.0.2:0',
  releaseNotes: {
    en_US:
      'Update to AdGuard Home 1.0.2, a security and stability release that fixes a potential panic. See the [upstream release notes](https://github.com/AdguardTeam/AdGuardHome/releases/tag/v1.0.2).',
    es_ES:
      'Actualización a AdGuard Home 1.0.2, una versión de seguridad y estabilidad que corrige un posible pánico. Consulte las [notas de la versión de upstream](https://github.com/AdguardTeam/AdGuardHome/releases/tag/v1.0.2).',
    de_DE:
      'Update auf AdGuard Home 1.0.2, ein Sicherheits- und Stabilitäts-Release, das einen möglichen Panic behebt. Siehe die [Upstream-Versionshinweise](https://github.com/AdguardTeam/AdGuardHome/releases/tag/v1.0.2).',
    pl_PL:
      'Aktualizacja do AdGuard Home 1.0.2, wydanie bezpieczeństwa i stabilności naprawiające możliwą panikę. Zobacz [informacje o wydaniu upstream](https://github.com/AdguardTeam/AdGuardHome/releases/tag/v1.0.2).',
    fr_FR:
      "Mise à jour vers AdGuard Home 1.0.2, une version de sécurité et de stabilité qui corrige une panique possible. Consultez les [notes de version upstream](https://github.com/AdguardTeam/AdGuardHome/releases/tag/v1.0.2).",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
