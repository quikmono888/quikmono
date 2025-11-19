import { type User, type InsertUser, type Category, type InsertCategory, categories } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAllCategories(): Promise<Category[]>;
  getCategoryById(id: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  initializeCategories(): Promise<void>;
}

export class DbStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    return undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    throw new Error("Not implemented");
  }

  async getAllCategories(): Promise<Category[]> {
    const result = await db.select().from(categories).orderBy(categories.order);
    return result;
  }

  async getCategoryById(id: string): Promise<Category | undefined> {
    const result = await db.select().from(categories).where(eq(categories.id, id));
    return result[0];
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const result = await db.insert(categories).values(insertCategory).returning();
    return result[0];
  }

  async initializeCategories(): Promise<void> {
    const existing = await this.getAllCategories();
    if (existing.length > 0) {
      return;
    }

    const categoriesToAdd: InsertCategory[] = [
      {
        title: "Comment réinstaller Windows",
        description: "Un guide complet et détaillé pour réinstaller Windows sur votre ordinateur. Apprenez à créer une clé USB bootable, sauvegarder vos données et effectuer une installation propre de Windows.",
        content: `## Introduction
Réinstaller Windows peut sembler intimidant, mais en suivant ces étapes simples, vous pourrez effectuer une installation propre et optimisée de votre système d'exploitation.

## Préparation

1. Sauvegardez toutes vos données importantes sur un disque dur externe ou dans le cloud. Une réinstallation effacera toutes vos données.

2. Téléchargez l'outil de création de média Windows depuis le site officiel de Microsoft.

3. Préparez une clé USB d'au moins 8 Go qui sera formatée durant le processus.

## Création de la clé USB bootable

4. Lancez l'outil de création de média Windows que vous avez téléchargé.

5. Sélectionnez "Créer un support d'installation pour un autre PC".

6. Choisissez la langue, l'édition et l'architecture (64 bits recommandé).

7. Sélectionnez "Disque mémoire flash USB" et choisissez votre clé USB.

8. Attendez que l'outil télécharge Windows et crée la clé bootable (cela peut prendre 30-60 minutes).

## Installation de Windows

9. Redémarrez votre ordinateur et accédez au menu de démarrage (généralement F12, F2, ou DEL selon votre carte mère).

10. Sélectionnez votre clé USB comme périphérique de démarrage.

11. Suivez les instructions à l'écran : choisissez la langue, acceptez les conditions, et sélectionnez "Installation personnalisée".

12. Sélectionnez la partition où installer Windows (vous pouvez formater l'ancienne partition Windows).

13. Attendez que l'installation se termine (environ 20-40 minutes). Votre ordinateur redémarrera plusieurs fois.

## Configuration post-installation

14. Configurez vos préférences régionales, créez votre compte utilisateur.

15. Installez les pilotes de votre carte graphique, carte mère et autres périphériques.

16. Activez Windows avec votre clé de produit.

17. Installez vos logiciels essentiels et restaurez vos données sauvegardées.

## Conseils finaux

N'oubliez pas de créer un point de restauration système une fois que tout est configuré. Cela vous permettra de revenir à cet état stable en cas de problème futur.`,
        order: 1,
      },
      {
        title: "Comment craquer les jeux de Steam (prank)",
        description: "Attention : il s'agit d'une blague ! Découvrez pourquoi vous ne devriez jamais essayer de craquer des jeux et pourquoi acheter légalement vos jeux est la meilleure solution.",
        requiresAdmin: true,
        content: `## ATTENTION : CECI EST UNE BLAGUE !

Ce tutoriel est une parodie destinée à vous sensibiliser aux risques du piratage.

## Pourquoi ne PAS craquer les jeux Steam

1. C'est illégal ! Le piratage de logiciels est un délit dans la plupart des pays et peut entraîner des poursuites judiciaires et des amendes importantes.

2. Risques de sécurité : Les fichiers crackés contiennent souvent des malwares, virus, ransomwares ou chevaux de Troie qui peuvent compromettre votre ordinateur et vos données personnelles.

3. Pas de mises à jour : Vous ne recevrez pas les patches de sécurité, corrections de bugs ou nouveau contenu.

4. Pas de support multijoueur : La plupart des jeux crackés ne peuvent pas accéder aux fonctionnalités en ligne.

5. Problèmes de stabilité : Les jeux crackés sont souvent instables, plantent fréquemment et peuvent corrompre vos sauvegardes.

## Les vraies solutions pour jouer légalement

6. Attendez les soldes Steam : Steam organise régulièrement des soldes massives (Summer Sale, Winter Sale) avec des réductions jusqu'à 90%.

7. Utilisez des sites de clés légitimes : Des sites comme Humble Bundle, GOG, ou Green Man Gaming proposent des jeux à prix réduits de manière légale.

8. Profitez des jeux gratuits : Epic Games Store offre régulièrement des jeux AAA gratuitement. Steam propose aussi de nombreux jeux free-to-play de qualité.

9. Abonnez-vous au Xbox Game Pass : Pour un prix mensuel modique, accédez à des centaines de jeux PC de qualité.

10. Soutenez les développeurs : En achetant légalement, vous soutenez les créateurs qui travaillent dur pour créer des expériences incroyables.

## Conclusion

Le piratage peut sembler tentant, mais les risques (légaux, sécurité, expérience de jeu dégradée) ne valent absolument pas les économies à court terme. Avec toutes les options légales et abordables disponibles aujourd'hui, il n'y a aucune bonne raison de craquer des jeux.

Jouez légalement, jouez en sécurité, et profitez de la meilleure expérience de jeu possible !`,
        order: 2,
      },
      {
        title: "Comment optimiser les performances de son PC",
        description: "Boostez les performances de votre ordinateur avec ces astuces simples et efficaces. Apprenez à nettoyer votre système, gérer le démarrage et optimiser vos ressources.",
        content: `## Introduction

Un PC lent peut ruiner votre productivité. Voici des méthodes éprouvées pour améliorer les performances de votre ordinateur sans dépenser d'argent.

## Nettoyage du système

1. Supprimez les fichiers temporaires avec l'outil de nettoyage de disque Windows (Disk Cleanup).

2. Désinstallez les programmes que vous n'utilisez plus via le Panneau de configuration.

3. Videz régulièrement la corbeille et le dossier Téléchargements.

4. Utilisez un logiciel comme CCleaner pour nettoyer le registre (utilisez avec précaution).

## Optimisation du démarrage

5. Ouvrez le Gestionnaire des tâches (Ctrl + Shift + Esc) et allez dans l'onglet "Démarrage".

6. Désactivez les programmes inutiles qui se lancent au démarrage.

7. Gardez uniquement les programmes essentiels comme l'antivirus.

## Gestion de la mémoire et du stockage

8. Ajoutez plus de RAM si votre PC en a moins de 8 Go (16 Go recommandé pour le multitâche).

9. Remplacez votre disque dur par un SSD si ce n'est pas déjà fait - c'est l'amélioration la plus impactante.

10. Défragmentez votre disque dur (pas nécessaire pour les SSD).

## Mises à jour et maintenance

11. Gardez Windows à jour avec les derniers patches de sécurité et optimisations.

12. Mettez à jour vos pilotes, surtout ceux de la carte graphique.

13. Effectuez des analyses antivirus régulières pour détecter les malwares qui ralentissent votre système.

## Paramètres Windows

14. Désactivez les effets visuels inutiles : Panneau de configuration > Système > Paramètres système avancés > Performances > Ajuster afin d'obtenir les meilleures performances.

15. Limitez les applications en arrière-plan dans Paramètres > Confidentialité > Applications en arrière-plan.

## Conclusion

L'optimisation de votre PC est un processus continu. Effectuez ces étapes régulièrement pour maintenir des performances optimales.`,
        order: 3,
      },
      {
        title: "Comment protéger sa vie privée en ligne",
        description: "Guide essentiel pour sécuriser vos données personnelles sur internet. Découvrez les meilleures pratiques pour protéger votre identité numérique et naviguer en toute sécurité.",
        content: `## Introduction

À l'ère numérique, la protection de votre vie privée en ligne est cruciale. Voici les étapes essentielles pour sécuriser vos données.

## Mots de passe et authentification

1. Utilisez un gestionnaire de mots de passe comme Bitwarden, 1Password ou KeePass.

2. Créez des mots de passe uniques et complexes pour chaque compte (minimum 16 caractères).

3. Activez l'authentification à deux facteurs (2FA) sur tous vos comptes importants.

4. Utilisez une application d'authentification (Authy, Google Authenticator) plutôt que les SMS.

## Navigation sécurisée

5. Utilisez un VPN réputé pour chiffrer votre connexion internet, surtout sur les réseaux Wi-Fi publics.

6. Installez des extensions de navigateur comme uBlock Origin pour bloquer les trackers.

7. Utilisez des navigateurs axés sur la vie privée comme Firefox ou Brave.

8. Activez le mode HTTPS uniquement dans votre navigateur.

## Réseaux sociaux et données personnelles

9. Vérifiez et ajustez vos paramètres de confidentialité sur tous les réseaux sociaux.

10. Limitez les informations personnelles que vous partagez publiquement.

11. Désactivez le suivi de localisation sur vos appareils et applications quand ce n'est pas nécessaire.

## Email et communications

12. Utilisez des services d'email chiffrés comme ProtonMail ou Tutanota pour les communications sensibles.

13. Méfiez-vous des emails de phishing - vérifiez toujours l'expéditeur avant de cliquer sur des liens.

14. Utilisez des alias d'email pour les inscriptions sur des sites web (SimpleLogin, AnonAddy).

## Appareils et logiciels

15. Gardez tous vos appareils et logiciels à jour avec les derniers correctifs de sécurité.

16. Utilisez un antivirus réputé et effectuez des analyses régulières.

17. Chiffrez vos disques durs avec BitLocker (Windows) ou FileVault (Mac).

## Conclusion

La protection de votre vie privée en ligne demande de la vigilance constante, mais ces étapes vous mettront sur la bonne voie.`,
        order: 4,
      },
      {
        title: "Comment créer un site web en 2024",
        description: "Apprenez à créer votre premier site web moderne avec ce guide complet. De la planification au déploiement, découvrez toutes les étapes pour lancer votre présence en ligne.",
        content: `## Introduction

Créer un site web n'a jamais été aussi accessible. Voici un guide complet pour vous lancer, que vous soyez débutant ou que vous ayez déjà de l'expérience.

## Choisir votre approche

1. Pour les débutants : utilisez des plateformes no-code comme Wix, Squarespace ou WordPress.com.

2. Pour plus de contrôle : optez pour WordPress auto-hébergé avec des thèmes personnalisables.

3. Pour les développeurs : utilisez des frameworks modernes comme React, Next.js, ou Vue.js.

## Planification

4. Définissez l'objectif de votre site : portfolio, blog, e-commerce, vitrine d'entreprise.

5. Créez une arborescence de votre site avec toutes les pages nécessaires.

6. Esquissez le design sur papier ou avec un outil comme Figma.

## Nom de domaine et hébergement

7. Choisissez un nom de domaine mémorable et représentatif (.com, .fr, .net).

8. Enregistrez votre domaine chez un registrar (Namecheap, Google Domains, OVH).

9. Sélectionnez un hébergeur web : Netlify, Vercel (gratuit pour sites statiques), Hostinger, ou O2Switch.

## Développement

10. Si vous codez : installez un éditeur comme VS Code et configurez votre environnement.

11. Créez la structure HTML de base avec les balises sémantiques appropriées.

12. Stylisez avec CSS ou utilisez des frameworks comme Tailwind CSS pour gagner du temps.

13. Ajoutez de l'interactivité avec JavaScript si nécessaire.

## Contenu et SEO

14. Rédigez du contenu de qualité, optimisé pour les moteurs de recherche.

15. Ajoutez des balises meta (title, description) pour chaque page.

16. Optimisez vos images (compression, formats modernes comme WebP).

17. Assurez-vous que votre site est responsive (fonctionne sur mobile).

## Déploiement et maintenance

18. Testez votre site sur différents navigateurs et appareils.

19. Déployez votre site sur votre hébergeur.

20. Configurez Google Analytics pour suivre les visiteurs.

21. Mettez à jour régulièrement votre contenu et corrigez les bugs.

## Conclusion

Créer un site web est un processus itératif. Commencez simple, publiez rapidement, et améliorez continuellement basé sur les retours des utilisateurs.`,
        order: 5,
      },
    ];

    for (const category of categoriesToAdd) {
      await this.createCategory(category);
    }
  }
}

export const storage = new DbStorage();
