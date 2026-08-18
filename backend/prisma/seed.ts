import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

type SeedCategory = {
  title: string;
  description: string;
  icon: string;
  color: string;
};

const CATEGORIES: SeedCategory[] = [
  { title: "Alimentação", description: "Restaurantes, delivery e refeições", icon: "utensils", color: "BLUE" },
  { title: "Entretenimento", description: "Cinema, jogos e lazer", icon: "ticket", color: "PINK" },
  { title: "Investimento", description: "Aplicações e retornos financeiros", icon: "piggy-bank", color: "GREEN" },
  { title: "Mercado", description: "Compras de supermercado e mantimentos", icon: "shopping-cart", color: "ORANGE" },
  { title: "Salário", description: "Renda mensal e bonificações", icon: "briefcase-business", color: "GREEN" },
  { title: "Saúde", description: "Medicamentos, consultas e exames", icon: "heart-pulse", color: "RED" },
  { title: "Transporte", description: "Gasolina, transporte público e viagens", icon: "car-front", color: "PURPLE" },
  { title: "Utilidades", description: "Energia, água, internet e telefone", icon: "tool-case", color: "YELLOW" },
];

async function main(): Promise<void> {
  const email = "financy@demo.com";

  await prisma.user.deleteMany({ where: { email } });

  const user = await prisma.user.create({
    data: {
      name: "Conta Teste",
      email,
      passwordHash: await bcrypt.hash("12345678", 10),
    },
  });

  const categories = await Promise.all(
    CATEGORIES.map((category) =>
      prisma.category.create({ data: { ...category, userId: user.id } })
    )
  );

  const byTitle = new Map(categories.map((c) => [c.title, c.id]));
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();

  type SeedTransaction = {
    description: string;
    monthOffset: number;
    day: number;
    amountInCents: number;
    type: "INCOME" | "EXPENSE";
    category: string;
  };

  const monthlyPattern: Omit<SeedTransaction, "monthOffset">[] = [
    { description: "Pagamento de Salário", day: 1, amountInCents: 425000, type: "INCOME", category: "Salário" },
    { description: "Aluguel", day: 5, amountInCents: 170000, type: "EXPENSE", category: "Utilidades" },
    { description: "Compras no Mercado", day: 8, amountInCents: 15680, type: "EXPENSE", category: "Mercado" },
    { description: "Jantar no Restaurante", day: 12, amountInCents: 8950, type: "EXPENSE", category: "Alimentação" },
    { description: "Posto de Gasolina", day: 15, amountInCents: 10000, type: "EXPENSE", category: "Transporte" },
    { description: "Retorno de Investimento", day: 18, amountInCents: 34025, type: "INCOME", category: "Investimento" },
    { description: "Cinema", day: 20, amountInCents: 8800, type: "EXPENSE", category: "Entretenimento" },
    { description: "Farmácia", day: 22, amountInCents: 6540, type: "EXPENSE", category: "Saúde" },
    { description: "Freelance", day: 25, amountInCents: 250000, type: "INCOME", category: "Salário" },
  ];

  const transactions: SeedTransaction[] = [0, 1, 2].flatMap((monthOffset) =>
    monthlyPattern.map((item) => ({ ...item, monthOffset }))
  );

  for (const item of transactions) {
    const date = new Date(year, month - item.monthOffset, item.day, 12);
    if (date > now) {
      // Empurra datas futuras para 3 meses antes, sem colidir com os outros meses do seed
      date.setFullYear(year, month - item.monthOffset - 3, item.day);
    }
    await prisma.transaction.create({
      data: {
        description: item.description,
        date,
        amountInCents: item.amountInCents,
        type: item.type,
        categoryId: byTitle.get(item.category)!,
        userId: user.id,
      },
    });
  }

  console.log(`Seed concluído: usuário ${email} (senha: 12345678) com ${categories.length} categorias e ${transactions.length} transações.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
