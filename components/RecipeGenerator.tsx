
import React, { useState } from 'react';
import { generateRecipe } from '../services/geminiService';
import { Recipe } from '../types';
import { ChefHatIcon, ClockIcon, UsersIcon, ListChecksIcon, BookOpenIcon, SparklesIcon, AlertTriangleIcon } from './icons';

const RecipeGenerator: React.FC = () => {
  const [ingredients, setIngredients] = useState<string>('');
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ingredients.trim()) {
      setError('Veuillez entrer au moins un ingrédient.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setRecipe(null);

    try {
      const result = await generateRecipe(ingredients);
      setRecipe(result);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Une erreur inconnue est survenue.");
      }
    } finally {
      setIsLoading(false);
    }
  };
  
  const FormContent = (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
        <textarea
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            placeholder="Ex: poulet, champignons, crème, thym..."
            className="w-full p-4 border-2 border-gray-300 rounded-lg shadow-inner focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition duration-300 min-h-[120px] text-lg bg-white"
            disabled={isLoading}
        />
        <button
            type="submit"
            disabled={isLoading}
            className="mt-6 inline-flex items-center justify-center px-8 py-3 text-lg font-bold text-white bg-[#B91C1C] rounded-lg shadow-md hover:bg-[#a51919] active:scale-95 transform transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#B91C1C] disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
            {isLoading ? 'Création en cours...' : 'Générer la Recette'}
        </button>
    </form>
  );
  
  const RecipeDisplay = recipe && (
     <div className="mt-12 text-left bg-white p-8 rounded-lg shadow-xl animate-fade-in w-full max-w-4xl mx-auto border-t-4 border-[#D4AF37]">
        <h3 className="text-3xl md:text-4xl font-bold text-center text-[#3A352F] mb-4">{recipe.recipeName}</h3>
        <p className="text-center text-gray-600 mb-8 italic">{recipe.description}</p>
        
        <div className="flex flex-wrap justify-center gap-6 md:gap-8 mb-8 pb-6 border-b border-gray-200">
            <div className="flex items-center gap-2 text-gray-700"><ClockIcon className="w-6 h-6 text-[#166534]"/> Préparation: {recipe.prepTime}</div>
            <div className="flex items-center gap-2 text-gray-700"><ClockIcon className="w-6 h-6 text-[#B91C1C]"/> Cuisson: {recipe.cookTime}</div>
            <div className="flex items-center gap-2 text-gray-700"><UsersIcon className="w-6 h-6 text-[#D4AF37]"/> Portions: {recipe.servings}</div>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
            <div className="md:col-span-2">
                <h4 className="flex items-center gap-2 text-2xl font-semibold mb-4"><ListChecksIcon className="w-7 h-7 text-[#166534]" /> Ingrédients</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                    {recipe.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
                </ul>
            </div>
            <div className="md:col-span-3">
                <h4 className="flex items-center gap-2 text-2xl font-semibold mb-4"><BookOpenIcon className="w-7 h-7 text-[#B91C1C]" /> Instructions</h4>
                <ol className="list-decimal list-inside space-y-4 text-gray-800">
                    {recipe.instructions.map((step, i) => <li key={i} className="pl-2">{step}</li>)}
                </ol>
            </div>
        </div>

        {recipe.chefTip && (
            <div className="mt-8 pt-6 border-t border-gray-200 bg-amber-50 rounded-lg p-4">
                <h4 className="flex items-center gap-2 text-xl font-semibold mb-2"><SparklesIcon className="w-6 h-6 text-[#D4AF37]" /> Astuce du Chef</h4>
                <p className="text-gray-700">{recipe.chefTip}</p>
            </div>
        )}

     </div>
  );

  return (
    <div className="w-full">
        {FormContent}

        {isLoading && (
            <div className="mt-8 flex justify-center items-center gap-4 text-lg">
                <ChefHatIcon className="w-8 h-8 animate-bounce text-[#D4AF37]" />
                <p>Notre chef IA concocte votre recette...</p>
            </div>
        )}

        {error && (
            <div className="mt-8 flex justify-center items-center gap-3 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg max-w-md mx-auto">
                <AlertTriangleIcon className="w-6 h-6" />
                <span>{error}</span>
            </div>
        )}
        
        {RecipeDisplay}
    </div>
  );
};

export default RecipeGenerator;
