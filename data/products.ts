export type Cat = 'Comida' | 'Antojitos' | 'Bebidas' | 'Snacks';
export type Art =
  | 'burger' | 'torta' | 'soda' | 'water' | 'noodles' | 'gordita' | 'burrito' | 'chilaquiles' | 'hotdog' | 'pizzalete'
  | 'gringa' | 'bottle' | 'jar' | 'juice' | 'tea' | 'arizona' | 'chips' | 'cookies';
export type Extra = { n: string; p: number };
export type Product = {
  id: string; name: string; price: number; desc: string; cat: Cat;
  promo?: boolean;       // lo calcula la tienda: true cuando hay una promoción activa
  oldPrice?: number;     // precio original (solo con promoción activa)
  discount?: number;     // porcentaje de descuento (solo con promoción activa)
  top?: boolean;      // sale en "Lo más pedido" del inicio
  soldOut?: boolean;  // lo marca la cafetería cuando se acaba
  art?: Art;          // ilustración minimalista (components/ProductArt.tsx)
  choice?: { label: string; options: string[] }; // el alumno debe elegir una opción (guisado, sabor...)
  extras?: Extra[];   // extras opcionales con costo
};

const DRINK: Extra = { n: 'Coca-Cola de lata', p: 24 };
const BAG: Extra = { n: 'Papitas', p: 24 };
const GUISADOS = { label: 'Elige tu guisado', options: ['Deshebrada', 'Chicharrón', 'Picadillo rojo', 'Picadillo verde', 'Discada'] };
const SABORES_AGUA = { label: 'Elige tu sabor', options: ['Horchata', 'Jamaica', 'Pepino-limón', 'Fresa-limón', 'Guayaba'] };

export const PRODUCTS: Product[] = [
  // ---- Comida ----
  { id: '1', name: 'Hamburguesa con papas', price: 50, desc: 'Hamburguesa con carne, verdura y queso, acompañada de papas.', cat: 'Comida', art: 'burger', top: true, extras: [DRINK] },
  { id: '2', name: 'Torta de pierna', price: 42, desc: 'Torta de pierna, viene con papas.', cat: 'Comida', art: 'torta', top: true, extras: [DRINK] },
  { id: '3', name: 'Torta asada', price: 42, desc: 'Torta de carne asada, viene con papas.', cat: 'Comida', art: 'torta', extras: [DRINK] },
  { id: '4', name: 'Torta de pastor', price: 42, desc: 'Torta de pastor, viene con papas.', cat: 'Comida', art: 'torta', extras: [DRINK] },
  { id: '5', name: 'Lonche de jamón', price: 20, desc: 'Lonche de jamón.', cat: 'Comida', art: 'torta', extras: [DRINK, BAG] },
  { id: '6', name: 'Lonche de pollo', price: 25, desc: 'Lonche de pollo.', cat: 'Comida', art: 'torta', extras: [DRINK, BAG] },
  { id: '7', name: 'Maruchan', price: 25, desc: 'Sopa instantánea caliente.', cat: 'Comida', art: 'noodles', extras: [DRINK] },

  // ---- Antojitos ----
  { id: '8', name: 'Gorditas', price: 21, desc: 'Gordita rellena del guisado que elijas.', cat: 'Antojitos', art: 'gordita', top: true, choice: GUISADOS, extras: [DRINK, BAG] },
  { id: '9', name: 'Burrito', price: 21, desc: 'Burrito del guisado que elijas.', cat: 'Antojitos', art: 'burrito', choice: GUISADOS, extras: [DRINK, BAG] },
  { id: '10', name: 'Burrito de pollo', price: 30, desc: 'Burrito relleno de pollo.', cat: 'Antojitos', art: 'burrito', extras: [DRINK, BAG] },
  { id: '11', name: 'Chilaquiles', price: 50, desc: 'Chilaquiles con salsa.', cat: 'Antojitos', art: 'chilaquiles', extras: [DRINK] },
  { id: '12', name: 'Hot dogs (2 pzas)', price: 40, desc: 'Dos hot dogs.', cat: 'Antojitos', art: 'hotdog', extras: [DRINK, BAG] },
  { id: '13', name: 'Pizzaletes (2 pzas)', price: 44, desc: 'Dos pizzaletes.', cat: 'Antojitos', art: 'pizzalete', extras: [DRINK, BAG] },
  { id: '14', name: 'Gringas', price: 35, desc: 'Tortilla de harina con queso y carne.', cat: 'Antojitos', art: 'gringa', extras: [DRINK, BAG] },

  // ---- Bebidas ----
  { id: '15', name: 'Coca-Cola de lata', price: 24, desc: 'Refresco de lata.', cat: 'Bebidas', art: 'soda' },
  { id: '16', name: 'Refresco de botella', price: 26, desc: 'Coca-Cola, Sprite, Fanta o Fresca.', cat: 'Bebidas', art: 'bottle', choice: { label: 'Elige tu refresco', options: ['Coca-Cola', 'Sprite', 'Fanta', 'Fresca'] } },
  { id: '17', name: 'Agua de sabor 1/2 L', price: 17, desc: 'Agua fresca de medio litro.', cat: 'Bebidas', art: 'jar', choice: SABORES_AGUA },
  { id: '18', name: 'Agua de sabor 1 L', price: 25, desc: 'Agua fresca de un litro.', cat: 'Bebidas', art: 'jar', choice: SABORES_AGUA },
  { id: '19', name: 'Agua natural 1/2 L', price: 8, desc: 'Agua natural de medio litro.', cat: 'Bebidas', art: 'water' },
  { id: '20', name: 'Agua natural 1 L', price: 15, desc: 'Agua natural de un litro.', cat: 'Bebidas', art: 'water' },
  { id: '21', name: 'Agua natural 1.5 L', price: 20, desc: 'Agua natural de litro y medio.', cat: 'Bebidas', art: 'water' },
  { id: '22', name: 'Arizona', price: 23, desc: 'Té helado Arizona.', cat: 'Bebidas', art: 'arizona' },
  { id: '23', name: 'Jugo del Valle (chico)', price: 20, desc: 'Jugo del Valle.', cat: 'Bebidas', art: 'juice' },
  { id: '24', name: 'Jugo del Valle (grande)', price: 25, desc: 'Jugo del Valle, presentación grande.', cat: 'Bebidas', art: 'juice' },
  { id: '25', name: 'Fuze Tea', price: 25, desc: 'Té helado Fuze Tea.', cat: 'Bebidas', art: 'tea' },

  // ---- Snacks ----
  { id: '26', name: 'Papitas', price: 24, desc: 'Papitas de bolsa: elige tu marca.', cat: 'Snacks', art: 'chips', choice: { label: 'Elige tus papitas', options: ['Sabritas', 'Cheetos', 'Doritos', 'Ruffles', 'Takis'] } },
  { id: '27', name: 'Galletas', price: 24, desc: 'Galletas: elige tu favorita.', cat: 'Snacks', art: 'cookies', choice: { label: 'Elige tus galletas', options: ['Emperador', 'Chokis', 'Marías', 'Saladitas', 'Arcoíris'] } },
];
