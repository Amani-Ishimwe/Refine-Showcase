import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import ProjectVisual from './ProjectVisual';

interface ProductsSectionProps {
  showViewAll?: boolean;
  limit?: number;
}

const ProductsSection: React.FC<ProductsSectionProps> = ({
  showViewAll = true,
  limit,
}) => {
  const displayedProducts = limit ? PRODUCTS.slice(0, limit) : PRODUCTS;

  return (
    <section id="products" className="section-padding">
      <div className="editorial-container space-y-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="label">02 · Products & Experiments</span>
            <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-fg leading-[1.12]">
              Small ideas. Useful products. Real problems.
            </h2>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              Exploring opportunities, building software products, and turning everyday problems into useful digital tools.
            </p>
          </div>

          {showViewAll && (
            <Link to="/products" className="skeuo-btn-secondary self-start lg:self-auto shrink-0">
              <span>All Products ({PRODUCTS.length})</span>
              <span>→</span>
            </Link>
          )}
        </div>

        {/* One visual feature, followed by a clean product index */}
        <div className="space-y-8">
          {displayedProducts[0] && (() => {
            const product = displayedProducts[0];
            return (
              <article className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-6 lg:gap-10 items-center" key={product.id}>
                <Link to={`/products/${product.id}`} className="block overflow-hidden rounded-2xl">
                  <ProjectVisual id={`product-${product.id}`} imageUrl={product.imageUrl} title={product.name} category={product.category} schematicType={product.schematicType} status={product.status} />
                </Link>
                <div className="space-y-4">
                  <span className="label">{product.category} · {product.status}</span>
                  <h3 className="text-3xl sm:text-4xl font-bold tracking-tight"><Link to={`/products/${product.id}`}>{product.name}</Link></h3>
                  <p className="text-sm sm:text-base text-muted leading-relaxed">{product.description}</p>
                  <p className="text-xs text-muted">{product.technologyStack.map((tech) => tech.name).join(' · ')}</p>
                  <Link to={`/products/${product.id}`} className="skeuo-btn inline-flex">Discover the product <span>↗</span></Link>
                </div>
              </article>
            );
          })()}
          {displayedProducts.length > 1 && (
            <div className="border-t border-border">
              {displayedProducts.slice(1).map((product, index) => (
                <Link key={product.id} to={`/products/${product.id}`} className="group grid grid-cols-[2.5rem_1fr_auto] sm:grid-cols-[3rem_1fr_minmax(8rem,0.5fr)_auto] gap-3 sm:gap-6 items-center py-4 border-b border-border">
                  <span className="font-mono text-xs text-muted">{String(index + 2).padStart(2, '0')}</span>
                  <span><span className="block text-base sm:text-lg font-bold group-hover:translate-x-1 transition-transform">{product.name}</span><span className="block text-xs text-muted mt-1">{product.description}</span></span>
                  <span className="hidden sm:block text-xs text-muted">{product.category} · {product.status}</span>
                  <span className="text-sm text-muted">↗</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
