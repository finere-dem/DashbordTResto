/**
 * Source de vérité unique pour la base URL API.
 * IMPORTANT: On refuse tout fallback implicite (localhost/prod) pour éviter les bugs de concat.
 */

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, '') ?? '';

// Fail fast: si l'env n'est pas configurée, on veut une erreur claire dès le chargement.
if (!API_BASE_URL) {
  throw new Error('NEXT_PUBLIC_API_URL is missing');
}

