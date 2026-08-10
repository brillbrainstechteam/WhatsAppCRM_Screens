import { useNavigate } from 'react-router-dom';
import { useScopedHref } from '@/app/use-scoped-href';
import { Button, Checkbox, Textarea } from '@/design-system';
import type { FormatAvailability } from '../../domain/capabilityResolver';
import type { TemplateComponents } from '../../domain/types';
import './ComposerFields.css';

const mockProducts = [
  { id: 'product_linen_shirt', name: 'Linen Shirt — ₹999' },
  { id: 'product_summer_trouser', name: 'Summer Trouser — ₹1,299' },
  { id: 'product_footwear', name: 'Everyday Footwear — ₹799' },
];

/** TPL-S05C — Catalogue/Product Composer: hand off to a catalogue/product selector. */
export function CatalogueFields({
  components,
  setComponents,
  capability,
}: {
  components: TemplateComponents;
  setComponents: (updater: (c: TemplateComponents) => TemplateComponents) => void;
  capability: FormatAvailability;
}) {
  const navigate = useNavigate();
  const scopedHref = useScopedHref();
  const catalogue = components.catalogue ?? { connected: false, productIds: [] };

  if (!capability.available) {
    return (
      <div className="crm-composer-fields">
        <div className="crm-composer-fields__dependency">
          <p>{capability.reason}</p>
          {capability.ctaLabel && capability.ctaTo ? (
            <Button variant="secondary" size="sm" onClick={() => navigate(scopedHref(capability.ctaTo as string, { returnTo: '/templates/new' }))}>
              {capability.ctaLabel}
            </Button>
          ) : null}
        </div>
      </div>
    );
  }

  const toggleProduct = (id: string) => {
    const has = catalogue.productIds.includes(id);
    setComponents((c) => ({
      ...c,
      catalogue: {
        connected: true,
        catalogueId: 'catalogue_northline_main',
        productIds: has ? catalogue.productIds.filter((p) => p !== id) : [...catalogue.productIds, id],
      },
    }));
  };

  return (
    <div className="crm-composer-fields">
      <section id="composer-section-body" className="crm-composer-fields__section">
        <h3>Intro body</h3>
        <Textarea
          label="Body"
          hideLabel
          rows={3}
          value={components.body}
          onChange={(e) => setComponents((c) => ({ ...c, body: e.target.value }))}
          placeholder="Hi {{1}}, here are a few picks…"
        />
      </section>

      <section id="composer-section-catalogue" className="crm-composer-fields__section">
        <h3>Select products</h3>
        <p className="crm-composer-fields__helper">Products are managed in Catalogue &amp; Orders — select which ones this template attaches.</p>
        {mockProducts.map((product) => (
          <Checkbox
            key={product.id}
            label={product.name}
            checked={catalogue.productIds.includes(product.id)}
            onChange={() => toggleProduct(product.id)}
          />
        ))}
      </section>
    </div>
  );
}
