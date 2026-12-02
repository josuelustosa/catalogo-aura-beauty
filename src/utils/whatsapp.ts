import type { Product } from "../types/product.type";
import { formatPrice } from "./format-price";

/**
 * Número da consultora, em formato internacional apenas com dígitos
 * (ex.: 5511999999999). Definido em `.env` como VITE_WHATSAPP_NUMBER.
 * Sem o número, o link abre o WhatsApp com a mensagem pronta e deixa o
 * contato a ser escolhido.
 */
export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER ?? "";

export const WHATSAPP_SEND_URL = "https://api.whatsapp.com/send";

/** Início da mensagem do "Comprar agora"; o build o procura no HTML. */
export const PRODUCT_MESSAGE_PREFIX =
  "Olá! Vim pelo site e me interessei por esse produto:\n";

const GENERIC_MESSAGE =
  "Olá! Tudo bem? Vim pelo site da *Aura Beauty*! ✨\n\n" +
  "_Estou com uma dúvida e gostaria de falar com o atendimento._ 💬";

export type WhatsAppProduct = Pick<
  Product,
  "title" | "brand" | "price" | "promoPrice"
>;

/** O preço é o que o card destaca: o promocional, se houver, senão o cheio. */
function productMessageOf(product: WhatsAppProduct): string {
  const price = formatPrice(product.promoPrice ?? product.price);

  return (
    `${PRODUCT_MESSAGE_PREFIX}` +
    `🛍️ *${product.title}* | *${product.brand}*\n` +
    `💰 *${price}*\n\n` +
    "_Ainda está disponível? Gostaria de fazer o pedido! ✨_"
  );
}

/** Sem produto, a mensagem é genérica: botão flutuante, banners e hero. */
export function buildWhatsAppLink(product?: WhatsAppProduct): string {
  const message = product?.title ? productMessageOf(product) : GENERIC_MESSAGE;

  // Não use wa.me: o redirecionamento dele troca os emojis por "�".
  return `${WHATSAPP_SEND_URL}?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`;
}
