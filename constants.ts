import { MenuItem, Testimonial } from './types';

export const WHATSAPP_NUMBER = "5511999999999"; 
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Olá!%20Vim%20pelo%20site%20e%20gostaria%20de%20fazer%20um%20pedido.`;
export const MAPS_LINK = "https://www.google.com/maps/dir//Av.+Alberto+Jafet,+767+-+Jardim+Marilene,+Diadema+-+SP";

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: "O Lendário do Truck",
    description: "Nosso clássico que começou tudo! 180g de blend da casa, queijo cheddar derretido, cebola caramelizada no shoyu e maionese verde secreta no pão brioche.",
    price: "R$ 32,90",
    imageAlt: "Hamburguer artesanal classico food truck diadema",
    imageUrl: "https://picsum.photos/id/163/600/600", // Placeholder for specific burger
    isPopular: true
  },
  {
    id: 2,
    name: "Bacon Blast Marilene",
    description: "Para os amantes de bacon! Burger de costela 200g, fatias generosas de bacon crocante, queijo prato, alface americana e molho barbecue rústico.",
    price: "R$ 36,90",
    imageAlt: "Hamburguer com bacon crocante jardim marilene",
    imageUrl: "https://picsum.photos/id/488/600/600",
  },
  {
    id: 3,
    name: "Duplo Diadema",
    description: "Fome de leão? Dois hambúrgueres de 150g smash prensados na chapa, dobro de cheddar, picles artesanal e molho especial da casa.",
    price: "R$ 42,90",
    imageAlt: "Hamburguer duplo smash burger diadema",
    imageUrl: "https://picsum.photos/id/292/600/600",
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Carlos Eduardo",
    location: "Jardim Marilene",
    text: "Acompanho desde a época do food truck. A loja ficou linda e o sabor continua o melhor de Diadema!",
    rating: 5
  },
  {
    id: 2,
    name: "Fernanda Souza",
    location: "Centro de Diadema",
    text: "O delivery chegou super rápido e quentinho. A maionese verde é viciante. Recomendo demais!",
    rating: 5
  },
  {
    id: 3,
    name: "João Miguel",
    location: "Vila Nogueira",
    text: "Finalmente um burger artesanal de verdade no bairro. O ambiente é super aconchegante pra ir com a família.",
    rating: 5
  }
];