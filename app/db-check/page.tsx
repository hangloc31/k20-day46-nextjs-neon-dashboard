import { sql } from "@/app/lib/db";

export default async function DbCheckPage() {
  const result = await sql`
    SELECT
      NOW() AS current_time,
      current_database() AS database_name;
  `;

  const customers = await sql`
    SELECT COUNT(*) AS total
    FROM customers;
  `;

  const invoices = await sql`
    SELECT COUNT(*) AS total
    FROM invoices;
  `;

  return (
    <main className="p-10">
      <h1 className="mb-5 text-2xl font-bold">Neon Database Connection</h1>

      <pre className="rounded-lg bg-gray-100 p-5 text-blue-500">
        {JSON.stringify(
          {
            connection: "SUCCESS",
            database: result[0].database_name,
            currentTime: result[0].current_time,
            totalCustomers: customers[0].total,
            totalInvoices: invoices[0].total,
          },
          null,
          2,
        )}
      </pre>
    </main>
  );
}
