
import React from 'react';
import ParticleCanvas from './components/ParticleCanvas';
import RecipeGenerator from './components/RecipeGenerator';
import GalleryItem from './components/GalleryItem';
import RecipeAccordion from './components/RecipeAccordion';
import { LeafIcon, PanIcon, UtensilsIcon, ScrollIcon, BrainCircuitIcon } from './components/icons';

const App: React.FC = () => {

  const galleryItems = [
    { id: 1, src: "https://picsum.photos/seed/dish1/600/800", alt: "Gourmet dish 1", title: "Ragoût d'Automne" },
    { id: 2, src: "https://picsum.photos/seed/dish2/600/800", alt: "Gourmet dish 2", title: "Sole Meunière Réinventée" },
    { id: 3, src: "https://picsum.photos/seed/dish3/600/800", alt: "Gourmet dish 3", title: "Symphonie de Légumes Racines" },
    { id: 4, src: "https://picsum.photos/seed/dish4/600/800", alt: "Gourmet dish 4", title: "Volaille Dorée aux Herbes" },
  ];

  const philosophyItems = [
    { title: "Ingrédients d'Exception", content: "Chaque plat commence par une quête : celle des meilleurs produits. Nous privilégions les ingrédients locaux, de saison, issus de l'agriculture biologique et durable.", icon: <LeafIcon /> },
    { title: "Technique & Créativité", content: "Nos techniques, héritées de la grande cuisine française, sont mises au service de la créativité. Chaque recette est une toile où nous peignons avec les saveurs et les textures.", icon: <PanIcon /> },
    { title: "L'Art de Recevoir", content: "Plus qu'un repas, nous offrons une expérience. L'ambiance, le service, chaque détail est pensé pour créer un moment inoubliable et chaleureux.", icon: <UtensilsIcon /> },
  ];

  return (
    <div className="relative min-h-screen bg-[#FDF5E6] text-[#3A352F] overflow-x-hidden">
      <ParticleCanvas />
      
      <header className="relative z-10 text-center py-24 md:py-32 bg-gradient-to-b from-black/50 to-transparent">
        <h1 className="text-5xl md:text-8xl font-bold text-white tracking-wider leading-tight">
          Chef Cuisinier
        </h1>
        <p className="text-xl md:text-2xl text-white mt-4 font-light tracking-wide">Une expérience culinaire organique et tactile.</p>
      </header>

      <main className="relative z-10 px-4 sm:px-8">
        <section id="philosophy" className="max-w-4xl mx-auto py-20 text-center">
          <h2 className="text-4xl md:text-5xl font-semibold mb-4 text-[#B91C1C]">Notre Philosophie</h2>
          <p className="text-lg text-gray-700 mb-12 max-w-2xl mx-auto">
            La cuisine est un art qui se vit avec tous les sens. Elle se déroule, étape par étape, comme une recette précieuse.
          </p>
          <div className="space-y-4">
            {philosophyItems.map((item, index) => (
              <RecipeAccordion key={index} title={item.title} content={item.content} icon={item.icon} />
            ))}
          </div>
        </section>

        <section id="gallery" className="max-w-7xl mx-auto py-20">
          <h2 className="text-4xl md:text-5xl font-semibold text-center mb-12 text-[#166534]">Galerie des Saveurs</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {galleryItems.map(item => (
              <GalleryItem key={item.id} src={item.src} alt={item.alt} title={item.title} />
            ))}
          </div>
        </section>

        <section id="generator" className="py-20 bg-white/50 rounded-lg shadow-lg mb-20">
            <div className="max-w-4xl mx-auto text-center px-4">
                <div className="flex justify-center items-center gap-4 mb-4">
                    <BrainCircuitIcon className="w-12 h-12 text-[#D4AF37]" />
                    <h2 className="text-4xl md:text-5xl font-semibold text-[#3A352F]">Générateur de Recettes IA</h2>
                </div>
                <p className="text-lg text-gray-700 mb-8">
                    À court d'idées ? Indiquez vos ingrédients et laissez notre chef IA composer une recette unique pour vous.
                </p>
                <RecipeGenerator />
            </div>
        </section>
      </main>

      <footer className="relative z-10 text-center p-8 bg-[#3A352F] text-[#FDF5E6]">
        <ScrollIcon className="w-8 h-8 mx-auto mb-2 opacity-70" />
        <p>&copy; {new Date().getFullYear()} Chef Cuisinier. L'art de la gastronomie.</p>
      </footer>
    </div>
  );
};

export default App;
