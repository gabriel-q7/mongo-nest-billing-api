/**
 * Starter tenant context shape.
 * Roadmap step: upgrade this to a request-scoped provider + guard,
 * and enforce org isolation on every query.
 */
export type TenantContext = {
  organizationId?: string;
};
