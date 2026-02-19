import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase/config";

export const heavySeed = async (uid) => {
  const categories = [
    "Salary",
    "Freelance",
    "Rent",
    "Food",
    "Shopping",
    "Travel",
    "Bills",
    "Investment",
    "Other",
  ];

  const paymentMethods = [
    "Cash",
    "Credit Card",
    "Debit Card",
    "UPI",
    "Bank Transfer",
  ];

  const transactions = [];
  const now = new Date();

  for (let monthOffset = 7; monthOffset >= 0; monthOffset--) {
    const monthDate = new Date(
      now.getFullYear(),
      now.getMonth() - monthOffset,
      1,
    );

    // Monthly salary (growth pattern)
    const salaryAmount = 5000 + (7 - monthOffset) * 300;

    transactions.push({
      title: "Monthly Salary",
      amount: salaryAmount,
      type: "income",
      category: "Salary",
      date: monthDate.toISOString().split("T")[0],
      paymentMethod: "Bank Transfer",
      note: "Primary salary",
    });

    // 20–30 random transactions per month
    const randomCount = 20 + Math.floor(Math.random() * 10);

    for (let i = 0; i < randomCount; i++) {
      const randomCategory =
        categories[Math.floor(Math.random() * categories.length)];

      const isIncome =
        randomCategory === "Salary" ||
        randomCategory === "Freelance" ||
        randomCategory === "Investment";

      const amount = isIncome
        ? Math.floor(500 + Math.random() * 3000)
        : Math.floor(50 + Math.random() * 2000);

      const randomDay = Math.floor(Math.random() * 28) + 1;

      transactions.push({
        title: randomCategory,
        amount,
        type: isIncome ? "income" : "expense",
        category: randomCategory,
        date: new Date(monthDate.getFullYear(), monthDate.getMonth(), randomDay)
          .toISOString()
          .split("T")[0],
        paymentMethod:
          paymentMethods[Math.floor(Math.random() * paymentMethods.length)],
        note: "",
      });
    }

    // Vacation spike month
    if (monthOffset === 3) {
      transactions.push({
        title: "Vacation Trip",
        amount: 3500,
        type: "expense",
        category: "Travel",
        date: new Date(monthDate.getFullYear(), monthDate.getMonth(), 15)
          .toISOString()
          .split("T")[0],
        paymentMethod: "Credit Card",
        note: "Mid-year vacation",
      });
    }
  }

  // Insert into Firestore
  try {
    for (let tx of transactions) {
      await addDoc(collection(db, "transactions"), {
        ...tx,
        uid,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    }

    console.log("🔥 200+ heavy realistic transactions inserted!");
  } catch (error) {
    console.error("❌ Error seeding:", error);
  }
};
