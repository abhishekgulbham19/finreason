import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";
import { checkUser } from "@/lib/checkUser";
import { revalidatePath } from "next/cache";
import { Decimal } from "@prisma/client/runtime/library";

const sanitizeDescription = (input) => {
  if (!input) return "Transaction";
  const cleaned = String(input)
    .replace(/[^A-Za-z0-9 .,&'()\\/:-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned.length >= 3 ? cleaned.slice(0, 255) : "Transaction";
};

const sanitizeCounterparty = (input) => {
  if (!input) return null;
  const cleaned = String(input)
    .replace(/[^A-Za-z0-9 .,&'()\\/:-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned.length >= 2 ? cleaned.slice(0, 120) : null;
};

export async function POST(req) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    const user = await checkUser();
    if (!user) {
      return new Response(JSON.stringify({ error: "User not found" }), {
        status: 404,
        headers: { "Content-Type": "application/json" },
      });
    }

    const { transactions } = await req.json();

    if (!Array.isArray(transactions) || transactions.length === 0) {
      return new Response(JSON.stringify({ error: "No transactions provided" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Get default account if none specified
    const defaultAccount = await db.account.findFirst({
      where: { userId: user.id, isDefault: true },
    });

    const results = [];
    let successCount = 0;

    for (const tx of transactions) {
      try {
        // Validate required fields
        if (!tx.amount || !tx.date || !tx.description) {
          results.push({
            success: false,
            description: tx.description || "Unknown",
            error: "Missing required fields (amount, date, description)",
          });
          continue;
        }

        // Parse and validate amount
        const amount = parseFloat(String(tx.amount).replace(/[^\d.]/g, ""));
        if (isNaN(amount) || amount <= 0) {
          results.push({
            success: false,
            description: tx.description,
            error: "Invalid amount",
          });
          continue;
        }

        // Parse date
        let date = new Date(tx.date);
        if (isNaN(date.getTime())) {
          date = new Date();
        }

        // Get account ID
        let accountId = tx.accountId;
        if (!accountId && defaultAccount) {
          accountId = defaultAccount.id;
        }

        if (!accountId) {
          results.push({
            success: false,
            description: tx.description,
            error: "No account specified",
          });
          continue;
        }

        // Verify account belongs to user
        const account = await db.account.findUnique({
          where: { id: accountId },
        });

        if (!account || account.userId !== user.id) {
          results.push({
            success: false,
            description: tx.description,
            error: "Invalid account",
          });
          continue;
        }

        // Create transaction
        const created = await db.transaction.create({
          data: {
            amount: new Decimal(amount.toFixed(2)),
            date,
            description: sanitizeDescription(tx.description),
            counterparty:
              sanitizeCounterparty(tx.counterparty) ||
              sanitizeCounterparty(tx.description),
            category: String(tx.category || "other-expense").substring(0, 50),
            type: tx.type || "EXPENSE",
            status: "COMPLETED",
            userId: user.id,
            accountId,
          },
        });

        // Update account balance
        const balanceChange = tx.type === "INCOME" ? amount : -amount;
        await db.account.update({
          where: { id: accountId },
          data: {
            balance: {
              increment: new Decimal(balanceChange.toFixed(2)),
            },
          },
        });

        results.push({
          success: true,
          description: tx.description,
          id: created.id,
        });
        successCount++;
      } catch (err) {
        results.push({
          success: false,
          description: tx.description || "Unknown",
          error: err.message,
        });
      }
    }

    // Revalidate related pages
    revalidatePath("/dashboard");
    revalidatePath("/account");
    revalidatePath("/insights");

    return new Response(
      JSON.stringify({
        success: true,
        results,
        summary: {
          total: transactions.length,
          successful: successCount,
          failed: transactions.length - successCount,
        },
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Bulk create error:", error);
    return new Response(
      JSON.stringify({
        error: error.message || "Internal server error",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
