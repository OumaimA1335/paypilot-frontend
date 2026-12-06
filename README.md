# PayPilot

Interface de gestion de la paie construite avec Next.js et organisée selon
l'architecture hexagonale.

## Structure

```text
app/                                  # Routage et layouts Next.js
src/
  modules/
    payroll/                          # Module métier de la paie
      domain/
        entities/                     # Entités métier
        value-objects/                # Objets-valeurs et règles invariantes
        services/                     # Règles métier impliquant plusieurs entités
      application/
        ports/                        # Contrats nécessaires aux cas d'utilisation
        use-cases/                    # Orchestration des scénarios métier
      infrastructure/
        api/                          # Implémentations des ports (API, stockage...)
        mappers/                      # Conversion entre DTO et modèles métier
      presentation/
        components/                   # Composants UI spécifiques à la paie
        hooks/                        # Hooks React spécifiques au module
  shared/
    infrastructure/                   # Adaptateurs réellement partagés
    presentation/
      components/                     # Composants UI réellement partagés
```

Les fichiers `app/page.tsx`, `app/layout.tsx` et les futurs fichiers de route
restent les points d'entrée Next.js. Ils affichent l'interface et délèguent les
opérations métier aux cas d'utilisation; les règles métier ne doivent pas être
placées dans les pages ou les composants React.

## Règles de dépendance

- `domain` reste indépendant de Next.js, React, du navigateur et des services externes.
- `application` orchestre les cas d'utilisation et définit dans `ports/` les
  contrats dont il a besoin.
- `infrastructure` implémente ces contrats et dépend des couches internes.
- `presentation` et les routes Next.js appellent `application`; elles ne
  contiennent pas de règles métier.
- `shared` ne contient que du code réutilisé par plusieurs modules métier.

Le projet étant actuellement un frontend sans contrat backend défini, les
adaptateurs API et les règles de calcul de paie seront ajoutés lorsque leurs
interfaces et exigences métier seront connues.

## Développement

```bash
npm run dev
```

L'application est disponible à l'adresse [http://localhost:3000](http://localhost:3000).
