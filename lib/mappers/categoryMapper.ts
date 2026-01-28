/**
 * Mappers pour les catégories
 * Conversion entre CategoryDTO (backend) et Category (frontend)
 */

import { CategoryDTO } from '@/lib/types/backend';
import { Category } from '@/lib/types/frontend';

/**
 * Mapping des slugs vers les couleurs Tailwind
 */
const COLOR_MAP: Record<string, string> = {
  burgers: 'bg-orange-500',
  pizza: 'bg-red-500',
  salads: 'bg-green-500',
  sides: 'bg-yellow-500',
  drinks: 'bg-blue-500',
  desserts: 'bg-pink-500',
  boissons: 'bg-blue-500',
  accompagnements: 'bg-yellow-500',
};

/**
 * Mapping des slugs vers les icônes emoji
 */
const ICON_MAP: Record<string, string> = {
  burgers: '🍔',
  pizza: '🍕',
  salads: '🥗',
  sides: '🍟',
  drinks: '🥤',
  boissons: '🥤',
  desserts: '🍰',
  accompagnements: '🍟',
};

/**
 * Génère une couleur depuis un slug ou retourne une valeur par défaut
 * @param slug Le slug de la catégorie
 * @returns La couleur Tailwind
 */
function getColorFromSlug(slug: string): string {
  const normalizedSlug = slug.toLowerCase().trim();
  return COLOR_MAP[normalizedSlug] || 'bg-gray-500';
}

/**
 * Génère une icône depuis un slug ou retourne une valeur par défaut
 * @param slug Le slug de la catégorie
 * @returns L'icône emoji
 */
function getIconFromSlug(slug: string): string {
  const normalizedSlug = slug.toLowerCase().trim();
  return ICON_MAP[normalizedSlug] || '📦';
}

/**
 * Convertit CategoryDTO (backend) vers Category (frontend)
 * @param category La catégorie DTO du backend
 * @param productCount Le nombre de produits dans cette catégorie (doit être calculé séparément)
 * @returns La catégorie frontend
 */
export function mapCategoryToFrontend(category: CategoryDTO, productCount: number = 0): Category {
  return {
    id: category.id.toString(),
    name: category.title, // ⚠️ "title" → "name"
    color: getColorFromSlug(category.slug), // ⚠️ Généré depuis slug
    icon: getIconFromSlug(category.slug), // ⚠️ Généré depuis slug
    productCount: productCount, // ⚠️ Doit être calculé séparément
  };
}

/**
 * Convertit Category (frontend) vers CreateCategoryDTO (backend)
 * @param category La catégorie frontend
 * @returns Le DTO de création backend
 */
export function mapCategoryToCreateDTO(category: Omit<Category, 'id' | 'productCount'>): {
  title: string;
  slug: string;
  imageUrl: string;
} {
  // Générer un slug depuis le nom
  const slug = category.name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Supprimer les accents
    .replace(/[^a-z0-9]+/g, '-') // Remplacer les caractères spéciaux par des tirets
    .replace(/^-+|-+$/g, ''); // Supprimer les tirets en début/fin

  return {
    title: category.name,
    slug: slug,
    imageUrl: category.icon || '📦', // Utiliser l'icône comme imageUrl par défaut
  };
}

/**
 * Convertit une liste de CategoryDTO vers Category[]
 * @param categories Liste des catégories DTO du backend
 * @param productCounts Map des counts par catégorie (optionnel)
 * @returns Liste des catégories frontend
 */
export function mapCategoriesToFrontend(
  categories: CategoryDTO[],
  productCounts?: Map<number, number>
): Category[] {
  return categories.map((cat) => {
    const count = productCounts?.get(cat.id) || 0;
    return mapCategoryToFrontend(cat, count);
  });
}
