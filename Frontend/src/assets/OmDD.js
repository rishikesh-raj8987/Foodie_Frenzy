import AvocadoToast from './AvocadoToast.png'
import BreakfastBurrito from './BreakfastBurrito.png'
import FrenchToast from './FrenchToast.png'
import SunnyOats from './SunnyOats.png'
import MargheritaPizza from './MargheritaPizza.png'
import SpicyBeefTacos from './SpicyBeefTacos.png'
import ChickenParmesan from './ChickenParmesan.png'
import ChickenQuesadilla from './ChickenQuesadilla.png'
import ChocolateLavaCake from './ChocolateLavaCake.png'
import Cheesecake from './Cheesecake.png'
import TiramisuCake from './TiramisuCake.png'
import StrawberryMilkshake from './StrawberryMilkshake.png'
import MochaFrappuccino from './MochaFrappuccino.png'

export const dummyMenuData = {
  Breakfast: [
    {
      id: 'b1',
      name: 'Sunny Oats',
      price: 180,
      description: 'Crunchy granola bowl with berries and honey drizzle.',
      image: SunnyOats,
      rating: 4.8,
    },
    {
      id: 'b2',
      name: 'Avocado Toast',
      price: 220,
      description: 'Toasted bread topped with avocado and chili flakes.',
      image: AvocadoToast,
      rating: 4.7,
    },
    {
      id: 'b3',
      name: 'French Toast',
      price: 250,
      description: 'Fluffy toast with caramelized banana and maple syrup.',
      image: FrenchToast,
      rating: 4.9,
    },
    {
      id: 'b4',
      name: 'Breakfast Burrito',
      price: 260,
      description: 'Stuffed tortilla with egg, cheese, and salsa.',
      image: BreakfastBurrito,
      rating: 4.6,
    },
  ],
  Pizza: [
    {
      id: 'p1',
      name: 'Margherita Pizza',
      price: 350,
      description: 'Classic tomato basil pizza with gooey mozzarella.',
      image: MargheritaPizza,
      rating: 4.8,
    },
    {
      id: 'p2',
      name: 'Chicken Parmesan',
      price: 420,
      description: 'Crispy chicken crusted pizza with rich tomato sauce.',
      image: ChickenParmesan,
      rating: 4.7,
    },
    {
      id: 'p3',
      name: 'Chicken Quesadilla',
      price: 300,
      description: 'Folded tortilla with seasoned chicken and melted cheese.',
      image: ChickenQuesadilla,
      rating: 4.6,
    },
    {
      id: 'p4',
      name: 'Spicy Beef Tacos',
      price: 320,
      description: 'Bold taco filling with roasted peppers and herbs.',
      image: SpicyBeefTacos,
      rating: 4.8,
    },
  ],
  Desserts: [
    {
      id: 'd1',
      name: 'Chocolate Lava Cake',
      price: 220,
      description: 'Warm molten cake with a gooey chocolate center.',
      image: ChocolateLavaCake,
      rating: 4.9,
    },
    {
      id: 'd2',
      name: 'Cheesecake',
      price: 210,
      description: 'Creamy cheesecake with berry compote and crushed nuts.',
      image: Cheesecake,
      rating: 4.7,
    },
    {
      id: 'd3',
      name: 'Tiramisu Cake',
      price: 230,
      description: 'Coffee-kissed dessert layers with mascarpone cream.',
      image: TiramisuCake,
      rating: 4.8,
    },
  ],
  Beverages: [
    {
      id: 'v1',
      name: 'Strawberry Milkshake',
      price: 180,
      description: 'Creamy shake with fresh strawberry and vanilla.',
      image: StrawberryMilkshake,
      rating: 4.7,
    },
    {
      id: 'v2',
      name: 'Mocha Frappuccino',
      price: 190,
      description: 'Iced coffee topped with cocoa cream and chocolate.',
      image: MochaFrappuccino,
      rating: 4.8,
    },
  ],
}
