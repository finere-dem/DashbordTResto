/**
 * Mappers pour l'authentification
 * Conversion entre DTO backend et types frontend
 */

import { ProfileDTO } from '@/lib/types/backend';
import { User, UserRole } from '@/lib/types/frontend';

/**
 * Mappe le rôle backend vers le rôle frontend
 * @param userType Le type d'utilisateur du backend
 * @param roleLibelle Le libellé du rôle
 * @returns Le rôle frontend (manager ou cashier)
 */
function mapUserRole(userType: string, roleLibelle: string): UserRole {
  // Si RESTAURANT, c'est un manager
  if (userType === 'RESTAURANT') {
    return 'manager';
  }
  // Sinon, par défaut cashier (ou on peut ajouter une logique plus complexe)
  return 'cashier';
}

/**
 * Convertit ProfileDTO (backend) vers User (frontend)
 * @param profile Le profil DTO du backend
 * @returns L'utilisateur frontend
 */
export function mapProfileToUser(profile: ProfileDTO): User {
  return {
    id: profile.id.toString(),
    name: profile.nom,
    email: profile.email,
    phone: profile.phone,
    role: mapUserRole(profile.userType, profile.role.libelle),
    // restaurantId sera ajouté séparément si disponible dans le profil
  };
}
