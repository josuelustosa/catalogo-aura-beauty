import { describe, expect, it } from "vitest";
import {
  buildWhatsAppLink,
  PRODUCT_MESSAGE_PREFIX,
  WHATSAPP_NUMBER,
} from "./whatsapp";

const NBSP = String.fromCharCode(0xa0);

function messageOf(link: string): string {
  return new URL(link).searchParams.get("text") ?? "";
}

describe("buildWhatsAppLink", () => {
  it("leva nome, marca e preço promocional na mensagem", () => {
    const link = buildWhatsAppLink({
      title: "Malbec 100ml & Cia",
      brand: "Boticário",
      price: 52.9,
      promoPrice: 37.03,
    });

    expect(
      link.startsWith(
        `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=`,
      ),
    ).toBe(true);
    expect(messageOf(link)).toBe(
      "Olá! Vim pelo site e me interessei por esse produto:\n" +
        "🛍️ *Malbec 100ml & Cia* | *Boticário*\n" +
        `💰 *R$${NBSP}37,03*\n\n` +
        "_Ainda está disponível? Gostaria de fazer o pedido! ✨_",
    );
    expect(messageOf(link).startsWith(PRODUCT_MESSAGE_PREFIX)).toBe(true);
  });

  it("usa o preço normal sem promoção", () => {
    const message = messageOf(
      buildWhatsAppLink({ title: "Kit", brand: "Natura", price: 52.9 }),
    );

    expect(message).toContain(`💰 *R$${NBSP}52,90*`);
  });

  it("usa a mensagem generica sem produto", () => {
    expect(messageOf(buildWhatsAppLink())).toBe(
      "Olá! Tudo bem? Vim pelo site da *Aura Beauty*! ✨\n\n" +
        "_Estou com uma dúvida e gostaria de falar com o atendimento._ 💬",
    );
  });
});
