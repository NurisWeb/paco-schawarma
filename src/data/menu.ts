export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  badge?: string;
  featured?: boolean;
  image?: string;
  vegetarian?: boolean;
}

export interface MenuCategory {
  id: string;
  title: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: 'signature',
    title: 'Signature',
    items: [
      {
        id: 'classic-wrap',
        name: 'PACO Classic Wrap',
        description: 'Kalbfleisch, dünnes Say Brot, Toum, Pickles, Granatapfel & Petersilie. Getoastet im Fleischsaft.',
        price: 7.50,
        badge: 'SIGNATURE',
        featured: true,
        image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=1200&q=80',
      },
      {
        id: 'arabi-teller',
        name: 'Arabi Teller',
        description: 'Gegrilltes Schwarma, Knoblauchcreme Dip, Hummus & Frischer Salat.',
        price: 12.00,
        badge: 'ZUM TEILEN',
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
      },
    ],
  },
  {
    id: 'snacks',
    title: 'Snacks',
    items: [
      {
        id: 'falafel-wrap',
        name: 'Falafel Wrap',
        description: 'Hausgemachte Kichererbsen-Bällchen, Hummus, Tahini, Mimos.',
        price: 6.50,
        vegetarian: true,
        badge: 'VEGAN',
      },
      {
        id: 'paco-fries',
        name: 'PACO Fries',
        description: 'Mit Meersalz & PACO Gewürzmischung.',
        price: 3.50,
        vegetarian: true,
      },
    ],
  },
  {
    id: 'extras',
    title: 'Extra Saucen & Dips',
    items: [
      {
        id: 'saucen',
        name: 'Saucen & Dips',
        description: 'Toum (Knoblauch), Harissa (Scharf), Hummus, Tahini',
        price: 1.00,
        vegetarian: true,
      },
    ],
  },
  {
    id: 'drinks',
    title: 'Getränke / Ayran',
    items: [
      {
        id: 'drinks',
        name: 'Getränke',
        description: 'Hausgemachter Zitronen-Minz-Eistee, Dosen-Soda, Frischer Ayran',
        price: 2.50,
        vegetarian: true,
      },
    ],
  },
];

// ─── Zusätzliche Menü-Kategorien (für "Mehr laden") ──────────────────────────
export const menuCategoriesExtra: MenuCategory[] = [
  {
    id: 'teller',
    title: 'Teller',
    items: [
      {
        id: 'schwarma-teller',
        name: 'Schwarma Teller',
        description: 'Reichhaltiger Teller mit Fleisch, Reis, gegrilltem Gemüse und Joghurt-Dip.',
        price: 14.00,
        image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=800&q=80',
      },
      {
        id: 'mix-teller',
        name: 'Mix Teller',
        description: 'Kombination aus Schwarma & Falafel, Tabbouleh, Baba Ganoush & Pita.',
        price: 16.00,
        badge: 'BELIEBT',
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
      },
    ],
  },
  {
    id: 'beilagen',
    title: 'Beilagen',
    items: [
      {
        id: 'hummus',
        name: 'Hummus Bowl',
        description: 'Selbstgemachter Hummus, Olivenöl, Gewürze, Pita.',
        price: 5.00,
        vegetarian: true,
      },
      {
        id: 'fattoush',
        name: 'Fattoush Salat',
        description: 'Frischer Sommersalat mit Granatapfel-Dressing & Pita-Croutons.',
        price: 4.50,
        vegetarian: true,
      },
    ],
  },
];

export const faqItems = [
  {
    question: 'Kann ich vorbestellen?',
    answer: 'Ja! Nutze unser Bestellformular auf dieser Seite. Gib deine Abholzeit an und wir bereiten alles frisch für dich vor. Bei kurzfristigen Bestellungen ruf uns kurz an.',
  },
  {
    question: 'Gibt es vegetarische Optionen?',
    answer: 'Ja – unser Falafel Wrap und die PACO Fries sind vollständig vegetarisch. Auf Wunsch auch vegan (ohne Tahini-Soße).',
  },
  {
    question: 'Welches Fleisch verwendet ihr?',
    answer: 'Ausschließlich 100% Kalbfleisch. Kein Hack, kein Mixspieß. Über Nacht in 14 Gewürzen mariniert und täglich frisch aufgesetzt.',
  },
  {
    question: 'Liefert ihr auch?',
    answer: 'Aktuell bieten wir nur Abholung an. Wir wollen, dass du dein Essen frisch und heiß bekommst – das geht am besten vor Ort.',
  },
  {
    question: 'Wo kann ich parken?',
    answer: 'Am Wollhaus gibt es öffentliche Parkplätze direkt vor dem Laden. Das Parkhaus Wollhaus ist ebenfalls fußläufig erreichbar.',
  },
  {
    question: 'Sind Allergene gekennzeichnet?',
    answer: 'Ja. Unsere vollständige Allergenliste liegt im Laden aus und ist auf Anfrage per E-Mail erhältlich. Bei schweren Allergien bitte persönlich ansprechen.',
  },
  {
    question: 'Gibt es Gruppenrabatte?',
    answer: 'Ab 10 Personen sprechen wir gerne über ein Catering-Angebot. Einfach per E-Mail oder Telefon melden.',
  },
];
