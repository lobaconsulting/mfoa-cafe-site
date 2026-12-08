# Déploiement — mfoa.lobaconsulting.fr

Le site est servi par un conteneur nginx isolé sur le **KVM 2** (`srv2229247.hstgr.cloud`,
`187.7.25.60`), derrière le Traefik du serveur (réseau `proxy`, certificat Let's Encrypt
renouvelé automatiquement). Le contenu déployé est le build Vite : rien n'est compilé sur le serveur.

## En un geste

```powershell
# depuis la racine du dépôt
.\scripts\deploy.ps1
```

Le script construit `dist/`, l'envoie en archive, le dépose dans
`/docker/mfoa-cafe-site/html/` et vérifie la réponse HTTPS publique.

## Ce qui tourne sur le serveur

```
/docker/mfoa-cafe-site/
├── docker-compose.yml     nginx:1.27-alpine + labels Traefik (Host mfoa.lobaconsulting.fr)
└── html/                  build Vite (index.html, assets/, images/, favicon.svg)
```

La source du `docker-compose.yml` est versionnée dans le dépôt : `deploy/docker-compose.yml`.
Le contenu n'est pas construit sur le serveur ; le dossier `html/` n'est que le `dist/` copié.

La configuration nginx est la configuration commune des vitrines du serveur
(`/docker/nginx-site.conf`) : cache long sur les assets fingerprintés, `index.html` revalidé à
chaque visite, en-têtes de sécurité (CSP, HSTS, nosniff…), repli SPA.

## Accès

- Clé SSH dédiée : `~/.ssh/mfoa_deploy` (clé publique déposée dans hPanel → VPS → Clés SSH).
- DNS : enregistrement `A` `mfoa` → `187.7.25.60` sur la zone `lobaconsulting.fr`.

## Vérifications manuelles

```bash
curl -I https://mfoa.lobaconsulting.fr/            # 200
curl -s https://mfoa.lobaconsulting.fr/ | head     # HTML du build
ssh -i ~/.ssh/mfoa_deploy root@187.7.25.60 \
  'docker ps --filter name=mfoa-cafe-site'         # conteneur Up
```
