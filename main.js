import { PRODUCTS } from "./data/products.js";
import { isExpired } from "./utils/date.js";

console.log("\n==================== ÉTAPE 1 ====================");
console.log("Importation des données et utilitaires");

console.log("\n==================== ÉTAPE 2 ====================");
console.log("Liste complète des produits :\n");
PRODUCTS.forEach((p) => console.log(p));

console.logitg("\n==================== ÉTAPE 3 ====================");
console.log("Noms des produits :\n");
PRODUCTS.forEach((p) => console.log(`  - ${p.name}`));

console.log("\n==================== ÉTAPE 4 ====================");
console.log("Produits expirés :\n");
const expired = PRODUCTS.filter(p => isExpired(p.expiryDate));
console.log("Nombre de produits expirés :", expired.length);
expired.forEach(p => console.log(`  - ${p.name} (Expire le: ${p.expiryDate})`));

console.log("\n==================== ÉTAPE 5 ====================");
const total = PRODUCTS.reduce(
    (somme, p) => somme + p.price * p.quantity,
    0
);
console.log("Valeur totale du stock :", total, "MAD");

console.log("\n==================== ÉTAPE 6 ====================");
const promo = PRODUCTS.filter(p => p.tags.includes("promo"));
console.log("Produits en promo :", promo.map(p => p.name));

const sorted = [...PRODUCTS].sort((a, b) => a.price - b.price);
console.log("\nTri par prix croissant :");
sorted.forEach(p => console.log(`  - ${p.name} : ${p.price} MAD`));

console.log("\n==================== ÉTAPE 7 ====================");
const delay = (ms) => new Promise(res => setTimeout(res, ms));

const addProduct = async (list, newP) => {
    await delay(300);
    const id = Math.max(...list.map(p => p.id)) + 1;
    return [...list, { id, ...newP }];
};

const newList = await addProduct(PRODUCTS, {
    name: "Savon",
    category: "Hygiène",
    price: 5,
    currency: "MAD",
    quantity: 10,
    expiryDate: "2026-01-01",
    tags: ["hygiene"]
});

console.log("Nombre de produits après ajout :", newList.length);
console.log("\nProduit ajouté :");
console.log(newList[newList.length - 1]);

console.log("\n=================================================\n");