# NOTESTAT — préparation de l'application Android

Ce dossier contient le projet source préparé pour transformer le prototype NOTESTAT V1 en application Android installable. Il s'appuie sur Capacitor 8 : l'interface HTML/CSS/JavaScript fonctionne localement dans l'application, sans serveur Internet.

## Décisions fonctionnelles conservées

- Une classe et une matière à la fois.
- Ajout manuel des élèves ou import d'une liste Excel/CSV.
- Six évaluations indépendantes, avec statistiques séparées.
- Barème et traitement des absences configurables pour chaque évaluation.
- Cases vides = notes en attente, et non zéro.
- Rapport d'une évaluation et bilan des six évaluations, format A4 imprimable/enregistrable en PDF.
- Données conservées localement sur l'appareil ; aucune connexion à un serveur n'est nécessaire pour saisir et calculer les notes.

## Ce que cette préparation ajoute au prototype

- Structure de projet Capacitor Android (`package.json`, `capacitor.config.json`, code source web).
- Lecture directe des fichiers `.xlsx` et `.xls` avec SheetJS, en plus du CSV.
- Lecture des colonnes « Matricule », « Nom et prénoms » et, si elles existent, « Note 1 » à « Note 6 ».
- Pont d'impression natif Android pour ouvrir le service d'impression du téléphone et permettre l'enregistrement en PDF.
- Export et restauration d'une sauvegarde complète JSON.

## Prérequis sur l'ordinateur qui fera la compilation

1. Node.js 22 ou plus récent.
2. Android Studio 2025.2.1 ou plus récent.
3. Android SDK installé dans Android Studio (SDK Platform API 24 ou supérieur ; installer aussi les outils de compilation proposés par Android Studio).
4. Une connexion Internet pendant la première installation des dépendances (`npm install`) et la première synchronisation Gradle. Après compilation, l'application elle-même fonctionne hors connexion.

Le présent environnement de préparation dispose de Node.js 22 et de Java 21, mais ne contient pas Android Studio ni Android SDK (`ANDROID_HOME`/`ANDROID_SDK_ROOT` absents). Il ne peut donc pas produire ni vérifier un APK ici.

## Première compilation sur Windows

1. Décompresser le dossier `NOTESTAT_Android_Packaging`.
2. Installer Node.js 22+ et Android Studio.
3. Ouvrir PowerShell dans le dossier du projet.
4. Exécuter :

```powershell
npm install
npm run build:web
npm run android:add
npm run android:open
```

5. Dans Android Studio, attendre la synchronisation Gradle, puis connecter un téléphone Android avec le débogage USB activé (ou créer un émulateur).
6. Appuyer sur **Run** pour installer et tester l'application.
7. Pour produire un APK de test depuis Android Studio : **Build > Build Bundle(s) / APK(s) > Build APK(s)**. Le fichier debug est généralement placé dans `android/app/build/outputs/apk/debug/`.

Pour reconstruire après modification de l'interface :

```powershell
npm run android:sync
```

Puis relancer l'application dans Android Studio.

## Première compilation sur Linux/macOS

Dans un terminal ouvert à la racine du projet :

```bash
npm install
npm run build:web
npm run android:add
npm run android:open
```

Pour produire un APK debug en ligne de commande après génération du dossier `android/` :

```bash
cd android
./gradlew assembleDebug
```

Résultat attendu : `android/app/build/outputs/apk/debug/app-debug.apk`.

## Vérifications à faire sur un vrai téléphone

- Lancer NOTESTAT en mode avion : l'écran et les calculs doivent rester disponibles.
- Créer une classe de test et ajouter plusieurs élèves.
- Importer une copie du classeur Excel : vérifier matricules, noms et notes éventuelles.
- Vérifier les six onglets, les barèmes et les deux règles d'absence.
- Fermer puis rouvrir l'application : vérifier que les données sont toujours là.
- Exporter une sauvegarde JSON, effacer les données de test, puis restaurer cette sauvegarde.
- Imprimer un rapport individuel et le bilan global en choisissant « Enregistrer au format PDF » dans le service d'impression Android.

## Important : sauvegarde et sécurité

Les données restent dans le stockage local de l'application. Une désinstallation, une réinitialisation du téléphone ou un effacement des données de l'application peut les supprimer. Utiliser régulièrement **Exporter une sauvegarde complète** et conserver le fichier ailleurs (par exemple dans Documents ou sur une clé USB). Ne pas communiquer le fichier de sauvegarde s'il contient des notes nominatives.

## État exact du livrable

Le dossier est un **projet source prêt à installer ses dépendances et à générer le projet Android**. Ce n'est pas encore un APK compilé. Aucun APK n'est annoncé comme disponible tant qu'Android Studio/SDK n'aura pas effectué la compilation et qu'un APK réel n'aura pas été vérifié.
