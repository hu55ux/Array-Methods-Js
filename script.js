// CUSTOMER DATA
const orders = [
  {
    id: 1,
    customer: "Alice",
    items: ["laptop", "mouse"],
    total: 1200,
    status: "pending",
  },
  { id: 2, customer: "Bob", items: ["phone"], total: 800, status: "completed" },
  {
    id: 3,
    customer: "Charlie",
    items: ["keyboard", "mouse"],
    total: 150,
    status: "pending",
  },
  {
    id: 4,
    customer: "David",
    items: ["monitor"],
    total: 300,
    status: "completed",
  },
  { id: 5, customer: "Eve", items: ["tablet"], total: 400, status: "pending" },
  {
    id: 7,
    customer: "Grace",
    items: ["smartwatch"],
    total: 250,
    status: "pending",
  },
  {
    id: 8,
    customer: "Hannah",
    items: ["camera", "memory card"],
    total: 950,
    status: "completed",
  },
  { id: 9, customer: "Ian", items: ["printer"], total: 180, status: "pending" },
  {
    id: 10,
    customer: "Jack",
    items: ["laptop stand", "mouse pad"],
    total: 75,
    status: "completed",
  },
  {
    id: 11,
    customer: "Karen",
    items: ["phone case", "charger"],
    total: 60,
    status: "pending",
  },
  {
    id: 12,
    customer: "Leo",
    items: ["gaming chair"],
    total: 320,
    status: "completed",
  },
  {
    id: 13,
    customer: "Mia",
    items: ["tablet", "stylus"],
    total: 450,
    status: "pending",
  },
  {
    id: 14,
    customer: "Nathan",
    items: ["desktop PC"],
    total: 1500,
    status: "completed",
  },
  {
    id: 15,
    customer: "Olivia",
    items: ["wireless keyboard"],
    total: 80,
    status: "pending",
  },
  {
    id: 16,
    customer: "Paul",
    items: ["external HDD"],
    total: 100,
    status: "completed",
  },
  {
    id: 17,
    customer: "Quinn",
    items: ["router", "ethernet cable"],
    total: 90,
    status: "pending",
  },
  {
    id: 18,
    customer: "Rachel",
    items: ["monitor arm"],
    total: 130,
    status: "completed",
  },
  {
    id: 19,
    customer: "Steve",
    items: ["graphics card"],
    total: 600,
    status: "pending",
  },
  {
    id: 20,
    customer: "Tina",
    items: ["webcam", "ring light"],
    total: 220,
    status: "completed",
  },
];

// REAL LIFE USE
// 1. You received a refund for all orders under $200.
// Use filter() to find them and forEach() to log:
// "Refund issued for <customer>".

console.log("Customer Orders Data Manipulation");
console.log("\t\tTask 1");
console.log("Add a new order:");
orders.push({
  id: 6,
  customer: "Frank",
  items: ["headphones"],
  total: 250,
  status: "pending",
});
console.log(orders);

console.log("\t\tTask 2");
console.log("The order with ID 3 got canceled");

let indexRemove = orders.filter((order) => order.id === 3);
orders.splice(indexRemove, 1);
console.log(orders);

console.log("\t\tTask 3");
console.log("Display the total number of orders.");
console.log("Total number of orders: " + orders.length);

console.log("\t\tTask 4");
console.log("Find the first completed order.");
let completedOrder = orders.find((order) => order.status === "completed");
console.log(completedOrder);

console.log("\t\tTask 5");
console.log(
  "Create a new array pendingOrders that contains only orders with status pending"
);

const pendingOrders = orders.filter((order) => order.status === "pending");
console.log(pendingOrders);

console.log("\t\tTask 6");
console.log("Create a list of customers who bought a mouse.");

const customersBoughtMouse = orders
  .filter((order) => order.items.includes("mouse"))
  .map((order) => order.customer);
console.log(customersBoughtMouse);

console.log("\t\tTask 7");
console.log("Get the total sales amount (sum of all totals).");
let sumOfOrders = orders.reduce((sum, order) => sum + order.total, 0);
console.log("Total sales amount: " + sumOfOrders);

console.log("\t\tTask 8");
console.log("Check if all orders are completed.");
let everyOrderCompleted = orders.every((order) => order.status === "completed");

console.log("\t\tTask 9");
console.log("Create a new array orderSummaries that looks");

const summaries = orders.map(
  (order) =>
    order.customer +
    " ordered " +
    order.items.length +
    (order.items.length > 1 ? " items worth " : " item worth ") +
    order.total +
    "$ " +
    "."
);
console.log(summaries);

console.log("\t\tTask 10");
console.log("Sort all orders by total amount (highest to lowest).");
orders.sort((a, b) => b.total - a.total);
console.log(orders);

console.log("\t\tTask 11");
console.log("Create a string of all customer names separated by commas.");

const customers = orders.map((order) => order.customer).join(" ,");
console.log(customers);

console.log("\t\tTask 12");
console.log("You received a refund for all orders under $200.");

orders
  .filter((order) => order.total < 200)
  .forEach((order) =>
    console.log(
      "Refund issued for " +
        order.customer +
        "." +
        "( total: " +
        order.total +
        ")"
    )
  );
