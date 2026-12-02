import "server-only";

/** Entidade responsável pelo serviço (política de privacidade e termos). Vem do ambiente, nunca inventada. */
export interface LegalEntity {
  name: string | null;
  taxId: string | null;
  address: string | null;
  email: string | null;
}

const read = (key: string) => process.env[key]?.trim() || null;

export function getLegalEntity(): LegalEntity {
  return {
    name: read("LEGAL_ENTITY_NAME"),
    taxId: read("LEGAL_ENTITY_TAX_ID"),
    address: read("LEGAL_ENTITY_ADDRESS"),
    email: read("LEGAL_CONTACT_EMAIL"),
  };
}

/** A política só identifica o responsável quando há pelo menos o nome e o contacto. */
export function isLegalEntityComplete(e: LegalEntity): boolean {
  return Boolean(e.name && e.email);
}
