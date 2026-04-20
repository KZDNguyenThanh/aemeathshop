"use server";

import { prisma } from "@/lib/prisma";
import { Address } from "@/sanity.types";
import { CartItem } from "@/store";

export interface Metadata {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  userId?: string;
  address?: Address | null;
}

export interface GroupedCartItems {
  product: CartItem["product"];
  quantity: number;
}

export async function createCheckoutSession(
  items: GroupedCartItems[],
  metadata: Metadata,
) {
  try {
    if (!items?.length) {
      throw new Error("Cart is empty");
    }

    const normalizedEmail = metadata.customerEmail.trim().toLowerCase();
    const subtotal = items.reduce((sum, item) => {
      const price = Number(item.product?.price || 0);
      return sum + price * item.quantity;
    }, 0);
    const discountAmount = items.reduce((sum, item) => {
      const discount = Number(item.product?.discount || 0);
      return sum + discount * item.quantity;
    }, 0);
    const totalAmount = Math.max(subtotal - discountAmount, 0);

    const resolvedItems = await Promise.all(
      items.map(async (item) => {
        const productSlug = item.product?.slug?.current;
        const productName = item.product?.name || "Unknown Product";

        const product =
          (productSlug
            ? await prisma.product.findUnique({ where: { slug: productSlug } })
            : null) ||
          (productName
            ? await prisma.product.findFirst({
                where: { name: productName },
                orderBy: { createdAt: "desc" },
              })
            : null);

        if (!product) {
          throw new Error(`Product not found for item: ${productName}`);
        }

        const unitPrice = Number(product.price);
        return {
          productId: product.id,
          productName: product.name,
          unitPrice,
          quantity: item.quantity,
          lineTotal: unitPrice * item.quantity,
        };
      }),
    );

    await prisma.$transaction(async (transaction) => {
      let addressId: string | undefined;
      if (metadata.userId && metadata.address) {
        const savedAddress = await transaction.address.create({
          data: {
            userId: metadata.userId,
            name: metadata.address.name || "Shipping Address",
            email: metadata.address.email || normalizedEmail,
            line1: metadata.address.address || "",
            city: metadata.address.city || "",
            state: metadata.address.state || "",
            zip: metadata.address.zip || "",
            isDefault: Boolean(metadata.address.default),
          },
        });
        addressId = savedAddress.id;
      }

      const order = await transaction.order.create({
        data: {
          orderNumber: metadata.orderNumber,
          userId: metadata.userId,
          addressId,
          customerName: metadata.customerName || "Unknown",
          customerEmail: normalizedEmail,
          subtotal,
          discountAmount,
          totalAmount,
          currency: "USD",
          status: "PENDING",
          paymentStatus: "PENDING",
          paymentProvider: "MOCK",
          items: {
            create: resolvedItems,
          },
          payments: {
            create: {
              provider: "MOCK",
              status: "PENDING",
              amount: totalAmount,
              currency: "USD",
              metadata: {
                source: "internal-checkout",
                futurePaymentIntegrationReady: true,
              },
            },
          },
        },
      });

      for (const item of resolvedItems) {
        const updated = await transaction.product.updateMany({
          where: {
            id: item.productId,
            stock: {
              gte: item.quantity,
            },
          },
          data: {
            stock: {
              decrement: item.quantity,
            },
          },
        });

        if (updated.count === 0) {
          throw new Error(
            `Insufficient stock for ${item.productName}. Please refresh your cart.`,
          );
        }
      }

      return order;
    });

    return `/success?orderNumber=${metadata.orderNumber}`;
  } catch (error) {
    console.error("Error creating internal order", error);
    throw error;
  }
}
