Le rapport est juste sur l'essentiel. Ce que je préconise : **migrer le formulaire vers un Worker Cloudflare** dans le même déploiement, plutôt que de garder l'API sur Vercel.

## Ce que je valide et ce que je corrige
- **Pas de règle SPA générale.** Le site est pré-rendu avec `vite-react-ssg`, donc ce que je t'avais dit sur le mode « application monopage » ne s'applique plus. Une règle qui renvoie tout vers `index.html` masquerait les vraies erreurs 404. Pour avoir une page 404 explicite, le réglage `404-page` définit clairement le comportement quand le site a un `404.html`. Vérifie que ton build en génère un.
- **`_headers` fonctionne aussi avec Workers.** On crée un fichier `_headers` sans extension dans le dossier des fichiers statiques, et ses règles remplacent les en-têtes par défaut. Son idée de le mettre dans `public/` est bonne : les fichiers de ce dossier sont copiés dans le dossier de sortie au build.
- **Workers plutôt que Pages.** Le rapport propose Pages, qui fonctionne toujours, mais comme je te l'ai dit, Cloudflare oriente les nouveaux projets vers Workers Static Assets. Si tu préfères la simplicité du tableau de bord de Pages pour la V0, ça reste acceptable, et une migration reste possible plus tard.

## Le formulaire : mon choix
Trois options :
1. **Garder l'API sur Vercel.** Je l'écarte. Hobby est réservé à un usage non commercial, donc il faudrait Pro à 20 $/mois, ce qui annule ton économie. Tu ajoutes aussi du CORS, une règle CSP et une deuxième plateforme pour une seule fonction.
2. **Fonction Supabase Edge.** Cohérent à terme (Google Meet, MonCash et autres logiques serveur y iront en V1), mais ton backend n'est pas encore en place et la requête serait entre deux domaines.
3. **Worker Cloudflare (mon choix pour la V0).** La route `/api/contact` reste sur le même domaine, donc ta CSP `connect-src 'self'` ne change pas et le code frontend non plus. Les fichiers statiques n'invoquent pas le Worker, seules les routes `/api/*` le font.

Garde l'URL `/api/contact` stable. Quand le backend Supabase arrivera en V1, tu pourras déplacer l'implémentation sans toucher au frontend, ce qui respecte ta règle que les versions s'emboîtent.

Un exemple de configuration à adapter :

```jsonc
{
  "name": "cap-marj",
  "main": "worker/index.ts",
  "compatibility_date": "2026-12-01",
  "assets": {
    "directory": "./dist",
    "binding": "ASSETS",
    "run_worker_first": ["/api/*"],
    "not_found_handling": "404-page"
  }
}
```

Tu déploies ensuite avec `npm run build` puis `npx wrangler deploy`.

## Points de sécurité à ne pas oublier
1. **Les en-têtes ne s'appliquent pas aux réponses du Worker.** Les règles de `_headers` ne touchent pas les réponses générées par du code Worker, donc ajoute les en-têtes de sécurité directement dans la réponse de `/api/contact`.
2. **CSP en V1.** `connect-src 'self'` bloquera les appels à Supabase. Il faudra y ajouter l'adresse de ton projet.
3. **`'unsafe-inline'` dans `script-src`** affaiblit la protection contre les failles XSS. Si le pré-rendu t'oblige à le garder au début, prévois de passer à des empreintes (hash) plus tard, surtout pour un site de santé mentale.
4. **Adresse workers.dev.** Ton en-tête `X-Robots-Tag: index, follow` s'applique partout. Ajoute une règle `noindex` pour l'adresse `*.workers.dev` afin qu'elle n'apparaisse pas dans les résultats de recherche.
5. **Antispam du formulaire.** Un champ piège (honeypot), une limite de fréquence et un captcha comme Turnstile de Cloudflare (à vérifier) évitent que le formulaire serve de relais de spam. Garde les clés dans les secrets du Worker, jamais dans le frontend.
6. **Envoi des messages.** Resend (offre gratuite limitée à 100 emails par jour) suffit pour un formulaire de contact. Vérifie que le domaine d'envoi est authentifié (SPF/DKIM) pour que les emails n'arrivent pas en spam.

Veux-tu que je t'écrive le code du Worker `/api/contact` (validation, antispam, envoi par Resend, en-têtes de sécurité) que tu pourras coller dans ton projet ?