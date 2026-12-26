import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.0.3:0',
  releaseNotes: {
    en_US:
      'Update to AdGuard Home 1.0.3, a security release: the contents of the DNS upstream file no longer leak to the web interface and logs, and Go is updated. Allowed and disallowed ClientIDs are now matched regardless of letter case, and several issues in the new web interface are fixed. See the [upstream release notes](https://github.com/AdguardTeam/AdGuardHome/releases/tag/v1.0.3).',
    es_ES:
      'Actualización a AdGuard Home 1.0.3, una versión de seguridad: el contenido del archivo de servidores DNS de upstream ya no se filtra a la interfaz web ni a los registros, y se actualiza Go. Los ClientID permitidos y bloqueados ahora se comparan sin distinguir mayúsculas y minúsculas, y se corrigen varios problemas de la nueva interfaz web. Consulte las [notas de la versión de upstream](https://github.com/AdguardTeam/AdGuardHome/releases/tag/v1.0.3).',
    de_DE:
      'Update auf AdGuard Home 1.0.3, ein Sicherheits-Release: Der Inhalt der Upstream-DNS-Datei gelangt nicht mehr in die Weboberfläche und die Protokolle, und Go wurde aktualisiert. Erlaubte und gesperrte ClientIDs werden jetzt ohne Beachtung der Groß- und Kleinschreibung verglichen, und mehrere Fehler der neuen Weboberfläche sind behoben. Siehe die [Upstream-Versionshinweise](https://github.com/AdguardTeam/AdGuardHome/releases/tag/v1.0.3).',
    pl_PL:
      'Aktualizacja do AdGuard Home 1.0.3, wydanie bezpieczeństwa: zawartość pliku serwerów DNS upstream nie wycieka już do interfejsu WWW ani do logów, a Go zostało zaktualizowane. Dozwolone i zablokowane ClientID są teraz porównywane bez rozróżniania wielkości liter, a kilka problemów nowego interfejsu WWW zostało naprawionych. Zobacz [informacje o wydaniu upstream](https://github.com/AdguardTeam/AdGuardHome/releases/tag/v1.0.3).',
    fr_FR:
      "Mise à jour vers AdGuard Home 1.0.3, une version de sécurité : le contenu du fichier des serveurs DNS upstream ne fuit plus vers l'interface web ni vers les journaux, et Go est mis à jour. Les ClientID autorisés et refusés sont désormais comparés sans tenir compte de la casse, et plusieurs problèmes de la nouvelle interface web sont corrigés. Consultez les [notes de version upstream](https://github.com/AdguardTeam/AdGuardHome/releases/tag/v1.0.3).",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
