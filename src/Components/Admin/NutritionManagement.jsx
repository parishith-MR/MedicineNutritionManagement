import React, { useState } from "react";
import {
   PieChart,
   Pie,
   Cell,
   BarChart,
   Bar,
   XAxis,
   YAxis,
   CartesianGrid,
   Tooltip,
   Legend,
   ResponsiveContainer,
} from "recharts";
import { Plus, Trash2, Activity } from "lucide-react";

const NutritionManagement = () => {
   const [selectedFood, setSelectedFood] = useState("");
   const [quantity, setQuantity] = useState(1);
   const [consumedFoods, setConsumedFoods] = useState([]);

   const foodDatabase = {
      // Original Items (Verified & Formatted)
      apple: {
         name: "Apple",
         calories: 95,
         protein: 0.5,
         fat: 0.3,
         carbs: 25,
         fiber: 4.4,
         sugar: 19,
         vitaminA: 3, // mcg
         vitaminC: 8.4, // mg
         vitaminD: 0, // mcg
         vitaminE: 0.3, // mg
         vitaminK: 4, // mcg
         calcium: 11, // mg
         iron: 0.2, // mg
         potassium: 195, // mg
         magnesium: 9, // mg
         zinc: 0.1, // mg
         sodium: 2, // mg
      },
      banana: {
         name: "Banana",
         calories: 105,
         protein: 1.3,
         fat: 0.4,
         carbs: 27,
         fiber: 3.1,
         sugar: 14,
         vitaminA: 1, // mcg
         vitaminC: 10.3, // mg
         vitaminD: 0, // mcg
         vitaminE: 0.1, // mg
         vitaminK: 0.6, // mcg
         calcium: 6, // mg
         iron: 0.3, // mg
         potassium: 422, // mg
         magnesium: 32, // mg
         zinc: 0.2, // mg
         sodium: 1, // mg
      },
      chicken: {
         name: "Chicken (100g)",
         calories: 165,
         protein: 31,
         fat: 3.6,
         carbs: 0,
         fiber: 0,
         sugar: 0,
         vitaminA: 5, // mcg
         vitaminC: 0, // mg
         vitaminD: 0.1, // mcg
         vitaminE: 0.3, // mg
         vitaminK: 0.3, // mcg
         calcium: 15, // mg
         iron: 1, // mg
         potassium: 256, // mg
         magnesium: 29, // mg
         zinc: 1.1, // mg
         sodium: 74, // mg
      },
      brown_rice: {
         name: "Brown Rice (1 cup cooked)",
         calories: 216,
         protein: 5,
         fat: 1.8,
         carbs: 45,
         fiber: 3.5,
         sugar: 0.7,
         vitaminA: 0, // mcg
         vitaminC: 0, // mg
         vitaminD: 0, // mcg
         vitaminE: 0.2, // mg
         vitaminK: 1.2, // mcg
         calcium: 20, // mg
         iron: 1, // mg
         potassium: 154, // mg
         magnesium: 86, // mg
         zinc: 1.2, // mg
         sodium: 10, // mg
      },
      broccoli: {
         name: "Broccoli (1 cup)",
         calories: 31,
         protein: 2.6,
         fat: 0.3,
         carbs: 6,
         fiber: 2.4,
         sugar: 1.5,
         vitaminA: 60, // mcg
         vitaminC: 81, // mg
         vitaminD: 0, // mcg
         vitaminE: 0.7, // mg
         vitaminK: 92, // mcg
         calcium: 43, // mg
         iron: 0.7, // mg
         potassium: 288, // mg
         magnesium: 19, // mg
         zinc: 0.4, // mg
         sodium: 30, // mg
      },
      salmon: {
         name: "Salmon (100g)",
         calories: 208,
         protein: 20,
         fat: 13,
         carbs: 0,
         fiber: 0,
         sugar: 0,
         vitaminA: 12, // mcg
         vitaminC: 0, // mg
         vitaminD: 11, // mcg
         vitaminE: 1.2, // mg
         vitaminK: 0.5, // mcg
         calcium: 13, // mg
         iron: 0.3, // mg
         potassium: 363, // mg
         magnesium: 27, // mg
         zinc: 0.4, // mg
         sodium: 59, // mg
      },
      eggs: {
         name: "Egg (1 large)",
         calories: 72,
         protein: 6.3,
         fat: 4.8,
         carbs: 0.4,
         fiber: 0,
         sugar: 0.2,
         vitaminA: 80, // mcg
         vitaminC: 0, // mg
         vitaminD: 1.1, // mcg
         vitaminE: 0.5, // mg
         vitaminK: 0.3, // mcg
         calcium: 28, // mg
         iron: 0.9, // mg
         potassium: 69, // mg
         magnesium: 6, // mg
         zinc: 0.6, // mg
         sodium: 71, // mg
      },
      oatmeal: {
         name: "Oatmeal (1 cup cooked)",
         calories: 166,
         protein: 5.9,
         fat: 3.6,
         carbs: 28,
         fiber: 4,
         sugar: 0.6,
         vitaminA: 0, // mcg
         vitaminC: 0, // mg
         vitaminD: 0, // mcg
         vitaminE: 0.2, // mg
         vitaminK: 2, // mcg
         calcium: 21, // mg
         iron: 2.1, // mg
         potassium: 164, // mg
         magnesium: 61, // mg
         zinc: 1.4, // mg
         sodium: 9, // mg
      },
      spinach: {
         name: "Spinach (1 cup raw)",
         calories: 7,
         protein: 0.9,
         fat: 0.1,
         carbs: 1.1,
         fiber: 0.7,
         sugar: 0.1,
         vitaminA: 141, // mcg
         vitaminC: 8.4, // mg
         vitaminD: 0, // mcg
         vitaminE: 0.6, // mg
         vitaminK: 145, // mcg
         calcium: 30, // mg
         iron: 0.8, // mg
         potassium: 167, // mg
         magnesium: 24, // mg
         zinc: 0.2, // mg
         sodium: 24, // mg
      },
      almonds: {
         name: "Almonds (1 oz / 28g)",
         calories: 164,
         protein: 6,
         fat: 14,
         carbs: 6,
         fiber: 3.5,
         sugar: 1.2,
         vitaminA: 0, // mcg
         vitaminC: 0, // mg
         vitaminD: 0, // mcg
         vitaminE: 7.3, // mg
         vitaminK: 0, // mcg
         calcium: 76, // mg
         iron: 1.1, // mg
         potassium: 208, // mg
         magnesium: 76, // mg
         zinc: 0.9, // mg
         sodium: 0, // mg
      },

      // --- Fruits Added Previously ---
      orange: {
         name: "Orange (1 medium)",
         calories: 62,
         protein: 1.2,
         fat: 0.2,
         carbs: 15,
         fiber: 3.1,
         sugar: 12,
         vitaminA: 14, // mcg
         vitaminC: 70, // mg
         vitaminD: 0, // mcg
         vitaminE: 0.2, // mg
         vitaminK: 0, // mcg
         calcium: 52, // mg
         iron: 0.1, // mg
         potassium: 237, // mg
         magnesium: 13, // mg
         zinc: 0.1, // mg
         sodium: 0, // mg
      },
      strawberries: {
         name: "Strawberries (1 cup)",
         calories: 49,
         protein: 1,
         fat: 0.5,
         carbs: 12,
         fiber: 3,
         sugar: 7,
         vitaminA: 1, // mcg
         vitaminC: 89, // mg
         vitaminD: 0, // mcg
         vitaminE: 0.4, // mg
         vitaminK: 3.3, // mcg
         calcium: 24, // mg
         iron: 0.6, // mg
         potassium: 233, // mg
         magnesium: 20, // mg
         zinc: 0.2, // mg
         sodium: 2, // mg
      },
      blueberries: {
         name: "Blueberries (1 cup)",
         calories: 84,
         protein: 1.1,
         fat: 0.5,
         carbs: 21,
         fiber: 3.6,
         sugar: 15,
         vitaminA: 3, // mcg
         vitaminC: 14.4, // mg
         vitaminD: 0, // mcg
         vitaminE: 0.8, // mg
         vitaminK: 28.6, // mcg
         calcium: 9, // mg
         iron: 0.4, // mg
         potassium: 114, // mg
         magnesium: 9, // mg
         zinc: 0.2, // mg
         sodium: 1, // mg
      },
      avocado: {
         name: "Avocado (100g)",
         calories: 160,
         protein: 2,
         fat: 15,
         carbs: 9,
         fiber: 7,
         sugar: 0.7,
         vitaminA: 7, // mcg
         vitaminC: 10, // mg
         vitaminD: 0, // mcg
         vitaminE: 2.1, // mg
         vitaminK: 21, // mcg
         calcium: 12, // mg
         iron: 0.6, // mg
         potassium: 485, // mg
         magnesium: 29, // mg
         zinc: 0.6, // mg
         sodium: 7, // mg
      },

      // --- More Fruits Added ---
      grapes: {
         name: "Grapes (1 cup)",
         calories: 104,
         protein: 1.1,
         fat: 0.2,
         carbs: 27,
         fiber: 1.4,
         sugar: 23,
         vitaminA: 3, // mcg
         vitaminC: 4.8, // mg
         vitaminD: 0, // mcg
         vitaminE: 0.3, // mg
         vitaminK: 22, // mcg
         calcium: 15, // mg
         iron: 0.5, // mg
         potassium: 288, // mg
         magnesium: 11, // mg
         zinc: 0.1, // mg
         sodium: 3, // mg
      },
      watermelon: {
         name: "Watermelon (1 cup)",
         calories: 46,
         protein: 0.9,
         fat: 0.2,
         carbs: 11.5,
         fiber: 0.6,
         sugar: 9.4,
         vitaminA: 43, // mcg
         vitaminC: 12.3, // mg
         vitaminD: 0, // mcg
         vitaminE: 0.1, // mg
         vitaminK: 0.2, // mcg
         calcium: 11, // mg
         iron: 0.4, // mg
         potassium: 170, // mg
         magnesium: 15, // mg
         zinc: 0.2, // mg
         sodium: 2, // mg
      },
      pineapple: {
         name: "Pineapple (1 cup)",
         calories: 83,
         protein: 0.9,
         fat: 0.2,
         carbs: 22,
         fiber: 2.3,
         sugar: 16,
         vitaminA: 3, // mcg
         vitaminC: 79, // mg
         vitaminD: 0, // mcg
         vitaminE: 0.1, // mg
         vitaminK: 1.2, // mcg
         calcium: 21, // mg
         iron: 0.5, // mg
         potassium: 180, // mg
         magnesium: 20, // mg
         zinc: 0.2, // mg
         sodium: 2, // mg
      },
      kiwi: {
         name: "Kiwi (1 medium)",
         calories: 42,
         protein: 0.8,
         fat: 0.4,
         carbs: 10,
         fiber: 2.1,
         sugar: 6,
         vitaminA: 3, // mcg
         vitaminC: 64, // mg
         vitaminD: 0, // mcg
         vitaminE: 1, // mg
         vitaminK: 28, // mcg
         calcium: 23, // mg
         iron: 0.2, // mg
         potassium: 215, // mg
         magnesium: 12, // mg
         zinc: 0.1, // mg
         sodium: 2, // mg
      },
   };

   const addFood = () => {
      if (!selectedFood || quantity <= 0) return;

      const food = foodDatabase[selectedFood];
      const newItem = {
         id: Date.now(),
         name: food.name,
         quantity: quantity,
         ...Object.keys(food).reduce((acc, key) => {
            if (key !== "name") {
               acc[key] = food[key] * quantity;
            }
            return acc;
         }, {}),
      };

      setConsumedFoods([...consumedFoods, newItem]);
      setSelectedFood("");
      setQuantity(1);
   };

   const removeFood = (id) => {
      setConsumedFoods(consumedFoods.filter((item) => item.id !== id));
   };

   const getTotals = () => {
      return consumedFoods.reduce(
         (acc, food) => ({
            calories: acc.calories + food.calories,
            protein: acc.protein + food.protein,
            fat: acc.fat + food.fat,
            carbs: acc.carbs + food.carbs,
            fiber: acc.fiber + food.fiber,
            sugar: acc.sugar + food.sugar,
            vitaminA: acc.vitaminA + food.vitaminA,
            vitaminC: acc.vitaminC + food.vitaminC,
            vitaminD: acc.vitaminD + food.vitaminD,
            vitaminE: acc.vitaminE + food.vitaminE,
            vitaminK: acc.vitaminK + food.vitaminK,
            calcium: acc.calcium + food.calcium,
            iron: acc.iron + food.iron,
            potassium: acc.potassium + food.potassium,
            magnesium: acc.magnesium + food.magnesium,
            zinc: acc.zinc + food.zinc,
            sodium: acc.sodium + food.sodium,
         }),
         {
            calories: 0,
            protein: 0,
            fat: 0,
            carbs: 0,
            fiber: 0,
            sugar: 0,
            vitaminA: 0,
            vitaminC: 0,
            vitaminD: 0,
            vitaminE: 0,
            vitaminK: 0,
            calcium: 0,
            iron: 0,
            potassium: 0,
            magnesium: 0,
            zinc: 0,
            sodium: 0,
         }
      );
   };

   const totals = getTotals();

   const macroData = [
      { name: "Protein", value: totals.protein, color: "#3b82f6" },
      { name: "Fat", value: totals.fat, color: "#f59e0b" },
      { name: "Carbs", value: totals.carbs, color: "#10b981" },
   ];

   const vitaminData = [
      { name: "Vit A", value: totals.vitaminA, unit: "µg" },
      { name: "Vit C", value: totals.vitaminC, unit: "mg" },
      { name: "Vit D", value: totals.vitaminD, unit: "µg" },
      { name: "Vit E", value: totals.vitaminE, unit: "mg" },
      { name: "Vit K", value: totals.vitaminK, unit: "µg" },
   ];

   const mineralData = [
      { name: "Calcium", value: totals.calcium, unit: "mg" },
      { name: "Iron", value: totals.iron, unit: "mg" },
      { name: "Potassium", value: totals.potassium, unit: "mg" },
      { name: "Magnesium", value: totals.magnesium, unit: "mg" },
      { name: "Zinc", value: totals.zinc, unit: "mg" },
   ];

   return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 p-6">
         <div className="w-full max-w-full">
            {/* Header */}
            <div className="text-center mb-8">
               <div className="flex items-center justify-center gap-3 mb-2">
                  <Activity className="w-10 h-10 text-blue-600" />
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                     Admin Nutrition Analysis
                  </h1>
               </div>
               <p className="text-gray-600">
                  Track your daily nutrition intake with detailed insights
               </p>
            </div>

            {/* Input Section */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
               <h2 className="text-2xl font-semibold mb-4 text-gray-800">
                  Add Food Item
               </h2>
               <div className="flex flex-wrap gap-4">
                  <select
                     value={selectedFood}
                     onChange={(e) => setSelectedFood(e.target.value)}
                     className="flex-1 min-w-[200px] px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none">
                     <option value="">Select a food...</option>
                     {Object.keys(foodDatabase).map((key) => (
                        <option key={key} value={key}>
                           {foodDatabase[key].name}
                        </option>
                     ))}
                  </select>
                  <input
                     type="number"
                     min="0.5"
                     step="0.5"
                     value={quantity}
                     onChange={(e) => setQuantity(parseFloat(e.target.value))}
                     className="w-32 px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
                     placeholder="Quantity"
                  />
                  <button
                     onClick={addFood}
                     className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all flex items-center gap-2 font-medium shadow-md">
                     <Plus className="w-5 h-5" />
                     Add Food
                  </button>
               </div>
            </div>

            {/* Consumed Foods List */}
            {consumedFoods.length > 0 && (
               <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                  <h2 className="text-2xl font-semibold mb-4 text-gray-800">
                     Today's Foods
                  </h2>
                  <div className="space-y-2">
                     {consumedFoods.map((food) => (
                        <div
                           key={food.id}
                           className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg border border-gray-200">
                           <div>
                              <span className="font-semibold text-gray-800">
                                 {food.name}
                              </span>
                              <span className="text-gray-600 ml-2">
                                 x {food.quantity}
                              </span>
                              <span className="text-blue-600 ml-4 font-medium">
                                 {food.calories.toFixed(0)} cal
                              </span>
                           </div>
                           <button
                              onClick={() => removeFood(food.id)}
                              className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                              <Trash2 className="w-5 h-5" />
                           </button>
                        </div>
                     ))}
                  </div>
               </div>
            )}

            {/* Summary Cards */}
            {consumedFoods.length > 0 && (
               <>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                     <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg p-6 text-white">
                        <div className="text-sm opacity-90 mb-1">
                           Total Calories
                        </div>
                        <div className="text-4xl font-bold">
                           {totals.calories.toFixed(0)}
                        </div>
                        <div className="text-sm opacity-90">kcal</div>
                     </div>
                     <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl shadow-lg p-6 text-white">
                        <div className="text-sm opacity-90 mb-1">Protein</div>
                        <div className="text-4xl font-bold">
                           {totals.protein.toFixed(1)}
                        </div>
                        <div className="text-sm opacity-90">grams</div>
                     </div>
                     <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl shadow-lg p-6 text-white">
                        <div className="text-sm opacity-90 mb-1">Carbs</div>
                        <div className="text-4xl font-bold">
                           {totals.carbs.toFixed(1)}
                        </div>
                        <div className="text-sm opacity-90">grams</div>
                     </div>
                     <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl shadow-lg p-6 text-white">
                        <div className="text-sm opacity-90 mb-1">Fat</div>
                        <div className="text-4xl font-bold">
                           {totals.fat.toFixed(1)}
                        </div>
                        <div className="text-sm opacity-90">grams</div>
                     </div>
                  </div>

                  {/* Charts Section */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                     {/* Macronutrients Pie Chart */}
                     <div className="bg-white rounded-2xl shadow-lg p-6">
                        <h3 className="text-xl font-semibold mb-4 text-gray-800">
                           Macronutrient Distribution
                        </h3>
                        <ResponsiveContainer width="100%" height={400}>
                           <PieChart>
                              <Pie
                                 data={macroData}
                                 cx="50%"
                                 cy="50%"
                                 labelLine={false}
                                 label={({ name, percent }) =>
                                    `${name} ${(percent * 100).toFixed(0)}%`
                                 }
                                 outerRadius={140}
                                 fill="#8884d8"
                                 dataKey="value">
                                 {macroData.map((entry, index) => (
                                    <Cell
                                       key={`cell-${index}`}
                                       fill={entry.color}
                                    />
                                 ))}
                              </Pie>
                              <Tooltip />
                           </PieChart>
                        </ResponsiveContainer>
                     </div>

                     {/* Vitamins Bar Chart */}
                     <div className="bg-white rounded-2xl shadow-lg p-6">
                        <h3 className="text-xl font-semibold mb-4 text-gray-800">
                           Vitamin Content
                        </h3>
                        <ResponsiveContainer width="100%" height={300}>
                           <BarChart data={vitaminData}>
                              <CartesianGrid strokeDasharray="3 3" />
                              <XAxis dataKey="name" />
                              <YAxis />
                              <Tooltip />
                              <Bar
                                 dataKey="value"
                                 fill="#8b5cf6"
                                 radius={[8, 8, 0, 0]}
                              />
                           </BarChart>
                        </ResponsiveContainer>
                     </div>
                  </div>

                  {/* Minerals Bar Chart */}
                  <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                     <h3 className="text-xl font-semibold mb-4 text-gray-800">
                        Mineral Content
                     </h3>
                     <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={mineralData}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis dataKey="name" />
                           <YAxis />
                           <Tooltip />
                           <Legend />
                           <Bar
                              dataKey="value"
                              fill="#06b6d4"
                              radius={[8, 8, 0, 0]}
                           />
                        </BarChart>
                     </ResponsiveContainer>
                  </div>

                  {/* Detailed Nutrition Table */}
                  <div className="bg-white rounded-2xl shadow-lg p-6">
                     <h3 className="text-xl font-semibold mb-4 text-gray-800">
                        Complete Nutritional Breakdown
                     </h3>
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div className="p-4 bg-blue-50 rounded-lg">
                           <div className="text-sm text-gray-600">Fiber</div>
                           <div className="text-2xl font-bold text-blue-600">
                              {totals.fiber.toFixed(1)} g
                           </div>
                        </div>
                        <div className="p-4 bg-orange-50 rounded-lg">
                           <div className="text-sm text-gray-600">Sugar</div>
                           <div className="text-2xl font-bold text-orange-600">
                              {totals.sugar.toFixed(1)} g
                           </div>
                        </div>
                        <div className="p-4 bg-red-50 rounded-lg">
                           <div className="text-sm text-gray-600">Sodium</div>
                           <div className="text-2xl font-bold text-red-600">
                              {totals.sodium.toFixed(0)} mg
                           </div>
                        </div>
                     </div>
                  </div>
               </>
            )}

            {/* Empty State */}
            {consumedFoods.length === 0 && (
               <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
                  <Activity className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">
                     No foods added yet
                  </h3>
                  <p className="text-gray-500">
                     Start tracking your nutrition by adding food items above
                  </p>
               </div>
            )}
         </div>
      </div>
   );
};

export default NutritionManagement;
