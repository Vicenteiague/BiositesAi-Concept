import { CatalogCategoryId, CatalogModel, formatBRL } from '../data/biositesData';

export type CatalogSortOption = 'relevance' | 'price-asc' | 'price-desc';
export type CatalogViewMode = 'grid' | 'list';

export function filterAndSortCatalogModels(
  models: CatalogModel[],
  category: CatalogCategoryId,
  sort: CatalogSortOption
): CatalogModel[] {
  const filtered =
    category === 'tudo'
      ? [...models]
      : models.filter((item) => item.category === category);

  if (sort === 'price-asc') {
    return filtered.sort((a, b) => a.price - b.price);
  }
  if (sort === 'price-desc') {
    return filtered.sort((a, b) => b.price - a.price);
  }
  return filtered.sort((a, b) => a.relevanceOrder - b.relevanceOrder);
}

export function formatSixInstallments(price: number): string {
  return `ou 6x de ${formatBRL(price / 6)}`;
}
