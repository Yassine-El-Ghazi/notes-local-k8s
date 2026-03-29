# Avant / Après — Hardening MongoDB

## 1. Avant
- Authentification MongoDB : 
- Exposition réseau : 
- Gestion des secrets : 
- Compte utilisé par l'application : 
- Risque principal observé : 

## 2. Après
- Authentification MongoDB : activée via utilisateur root initial + utilisateur applicatif dédié.
- Exposition réseau : MongoDB publié uniquement comme `ClusterIP` dans Kubernetes.
- Gestion des secrets : secrets GitHub Actions puis Kubernetes Secrets.
- Compte utilisé par l'application : compte `notes_app` limité à `notesdb`.
- Réduction de surface d'attaque : 

## 3. Preuves
- Capture 1 : 
- Capture 2 : 
- Capture 3 : 

## 4. Tests autorisés / refusés
- Autorisé : 
- Refusé : 

## 5. Limites restantes
- MongoDB uses `emptyDir`, so data is not persistent across pod recreation.
- TLS is not enabled between app and database.
- A custom role narrower than `readWrite` could further reduce privileges.
