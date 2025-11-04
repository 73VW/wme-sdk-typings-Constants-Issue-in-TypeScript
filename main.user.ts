/**
 * Démonstration du problème avec les constantes de wme-sdk-typings
 * 
 * Ce fichier démontre qu'il est impossible d'utiliser les constantes
 * exportées par wme-sdk-typings (comme ObjectType) en TypeScript car
 * elles sont définies uniquement dans les types (.d.ts) sans implémentation
 * JavaScript correspondante.
 */

import { ObjectType } from "wme-sdk-typings";

// Tentative d'utilisation de la constante ObjectType
// TypeScript compile sans erreur, mais le code généré échoue à runtime
// car ObjectType n'existe pas dans le JavaScript final.

function demonstrateIssue() {
  console.log("Tentative d'utilisation d'ObjectType...");
  
  // Cette ligne compile en TypeScript mais échoue à runtime
  // car ObjectType n'a pas d'implémentation JavaScript
  try {
    console.log("ObjectType.SEGMENT =", ObjectType.SEGMENT);
    console.log("ObjectType.VENUE =", ObjectType.VENUE);
    console.log("ObjectType.NODE =", ObjectType.NODE);
  } catch (error) {
    console.error("Erreur lors de l'utilisation d'ObjectType:", error);
  }
  
  // Exemple de comparaison qui ne peut pas fonctionner
  const someType = "segment";
  if (someType === ObjectType.SEGMENT) {
    console.log("Ce code ne sera jamais exécuté car ObjectType n'existe pas");
  }
}

// Appel de la fonction de démonstration
demonstrateIssue();
