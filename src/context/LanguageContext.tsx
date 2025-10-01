
import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'de' | 'nl';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface Translations {
  [key: string]: {
    en: string;
    de: string;
    nl: string;
  };
}

const translations: Translations = {
  // Navigation
  'nav.catalog': { en: 'Catalog', de: 'Katalog', nl: 'Catalogus' },
  'nav.about': { en: 'About Us', de: 'Über uns', nl: 'Over ons' },
  'nav.contact': { en: 'Contact', de: 'Kontakt', nl: 'Contact' },
  'nav.cart': { en: 'Cart', de: 'Warenkorb', nl: 'Winkelwagen' },
  'nav.admin': { en: 'Admin', de: 'Admin', nl: 'Beheer' },
  
  // Product page
  'product.backToShop': { en: 'Back to shop', de: 'Zurück zum Shop', nl: 'Terug naar de winkel' },
  'product.addToCart': { en: 'Add to cart', de: 'In den Warenkorb', nl: 'Toevoegen aan winkelwagen' },
  'product.viewDetails': { en: 'VIEW DETAILS', de: 'DETAILS ANSEHEN', nl: 'BEKIJK DETAILS' },
  'product.rating': { en: 'reviews', de: 'Bewertungen', nl: 'beoordelingen' },
  'product.verified': { en: 'Verified', de: 'Verifiziert', nl: 'Geverifieerd' },
  'product.specifications': { en: 'Specifications', de: 'Spezifikationen', nl: 'Specificaties' },
  'product.detailedDescription': { en: 'Detailed Description', de: 'Detaillierte Beschreibung', nl: 'Gedetailleerde beschrijving' },
  'product.video': { en: 'Product Video', de: 'Produktvideo', nl: 'Product Video' },
  'product.quantity': { en: 'Quantity', de: 'Menge', nl: 'Hoeveelheid' },
  
  // Search and filters
  'search.placeholder': { en: 'Search products...', de: 'Produkte suchen...', nl: 'Zoek producten...' },
  'filter.allCategories': { en: 'All categories', de: 'Alle Kategorien', nl: 'Alle categorieën' },
  'sort.name': { en: 'Name', de: 'Name', nl: 'Naam' },
  'sort.priceLow': { en: 'Price: Low to High', de: 'Preis: Niedrig zu Hoch', nl: 'Prijs: Laag naar Hoog' },
  'sort.priceHigh': { en: 'Price: High to Low', de: 'Preis: Hoch zu Niedrig', nl: 'Prijs: Hoog naar Laag' },
  'sort.rating': { en: 'Rating', de: 'Bewertung', nl: 'Beoordeling' },
  
  // Admin
  'admin.title': { en: 'ADMINISTRATIVE PANEL', de: 'VERWALTUNGSPANEL', nl: 'BEHEERPANEEL' },
  'admin.products': { en: 'Products', de: 'Produkte', nl: 'Producten' },
  'admin.addProduct': { en: 'Add', de: 'Hinzufügen', nl: 'Toevoegen' },
  'admin.editProduct': { en: 'Edit Product', de: 'Produkt bearbeiten', nl: 'Product bewerken' },
  'admin.newProduct': { en: 'New Product', de: 'Neues Produkt', nl: 'Nieuw Product' },
  
  // Captcha
  'captcha.title': { en: 'SECURITY VERIFICATION', de: 'SICHERHEITSÜBERPRÜFUNG', nl: 'BEVEILIGINGSVERIFICATIE' },
  'captcha.subtitle': { en: 'Enter the code to continue', de: 'Code eingeben um fortzufahren', nl: 'Voer de code in om door te gaan' },
  'captcha.placeholder': { en: 'Enter CAPTCHA code', de: 'CAPTCHA-Code eingeben', nl: 'Voer CAPTCHA code in' },
  'captcha.new': { en: 'New', de: 'Neu', nl: 'Nieuw' },
  'captcha.verify': { en: 'Verify', de: 'Überprüfen', nl: 'Verifiëren' },
  'captcha.error': { en: 'Incorrect CAPTCHA. Try again.', de: 'Falsches CAPTCHA. Versuchen Sie es erneut.', nl: 'Onjuiste CAPTCHA. Probeer opnieuw.' }
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('nl');

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};
