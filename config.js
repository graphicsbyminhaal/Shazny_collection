// EDIT THIS FILE to change shop details and products. price: null shows "Price on request".
const SHOP = {
  whatsapp: "923011234567",
  instagram: "https://www.instagram.com/shazny_collection/",
  tiktok: "https://www.tiktok.com/@Shazny_collection",
  address: "Rawalpindi, Pakistan",
  mapQuery: "Rawalpindi, Pakistan",        // put the exact shop address here
  hours: "Add opening hours",
  raast: "Add Raast ID",
  bank: "Add bank name, account title and IBAN"
};
const TBC = "Fabric details to be added";
const P = (id, name, cats, desc, colors) => ({ id, name, cats, desc, colors, image:`${id}.jpg`,
  price:{teal:4999, navy:4999, pastel:4999, mauve:4999, "navy-pearl":4999}[id], fabric:TBC, sizes:["XS","S","M","L","XL"], stock:"Ask for availability" });
const PRODUCTS = [
  P("teal","Graceful Serenity",["Formal Wear","Luxury Pret","New Arrivals"],"Aqua long shirt and flared trousers with a deep teal dupatta.",["Aqua"]),
  P("navy","Royal Blue Elegance",["Casual Wear","Everyday Wear","New Arrivals"],"Navy straight suit with embellished edges and a sky-blue net dupatta.",["Navy"]),
  P("pastel","Dreamy Pastel",["Party Wear","Luxury Pret"],"Powder-blue embellished outfit with a lilac net dupatta.",["Powder blue"]),
  P("mauve","Blush Beauty",["Party Wear","Formal Wear"],"Mauve open-front outfit with embellished borders and dupatta.",["Mauve"]),
  P("navy-pearl","Classic Navy Grace",["Casual Wear","Everyday Wear"],"Navy square-neck outfit with pearl-style trim and dupatta.",["Navy"])
];
