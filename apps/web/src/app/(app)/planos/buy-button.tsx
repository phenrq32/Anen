"use client";

import type { Messages } from "@anen/i18n";
import { ActionForm, SubmitButton } from "@/components/forms";
import { startCheckoutAction } from "./actions";
import { startBankTransferAction } from "./bank-actions";
import { openStripePortalAction, startStripeCheckoutAction } from "./stripe-actions";

export function BuyButton({
  m,
  plan,
  months,
  label,
  confirmMessage,
  bank = false,
  stripeCurrency,
}: {
  m: Messages;
  plan: string;
  months: number;
  label: string;
  confirmMessage?: string;
  /** Portugal: transferência por IBAN em vez do checkout da InfinitePay. */
  bank?: boolean;
  /** Assinatura pelo Stripe nesta moeda (quando o Stripe está configurado). */
  stripeCurrency?: "EUR" | "BRL";
}) {
  const action = stripeCurrency ? startStripeCheckoutAction : bank ? startBankTransferAction : startCheckoutAction;
  return (
    <ActionForm action={action} {...(confirmMessage ? { confirmMessage } : {})}>
      {() => (
        <>
          {stripeCurrency ? <input type="hidden" name="currency" value={stripeCurrency} /> : null}
          <input type="hidden" name="plan" value={plan} />
          <input type="hidden" name="months" value={String(months)} />
          <SubmitButton pendingLabel={m.billing.opening} className="w-full">
            {label}
          </SubmitButton>
        </>
      )}
    </ActionForm>
  );
}

/** Abre o portal do Stripe para gerir a assinatura (cartão, faturas, plano, cancelar). */
export function ManageSubscriptionButton({ m }: { m: Messages }) {
  return (
    <ActionForm action={openStripePortalAction}>
      {() => (
        <SubmitButton pendingLabel={m.billing.opening} variant="secondary">
          {m.billing.manage}
        </SubmitButton>
      )}
    </ActionForm>
  );
}
