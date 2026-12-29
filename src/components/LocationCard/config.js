import vegetableGrow from '../../assets/images/vegetable-grow.jpg';
import farmland from '../../assets/images/farmland-60-30.jpg';
import pieceOfLand from '../../assets/images/piece-of-a-land.jpg';

// replace with RTK Query data
export const LOCATIONS = [
  { id: 1, title: 'Green Acres Ranch', country: 'Germany', image: farmland },
  {
    id: 2,
    title: 'Sunny Fields Farm',
    country: 'Poland',
    image: vegetableGrow,
  },
  {
    id: 3,
    title: 'Riverside Gardens',
    country: 'Netherlands',
    image: pieceOfLand,
  },
  { id: 4, title: 'Golden Valley', country: 'Germany', image: vegetableGrow },
  { id: 5, title: 'Old Oak Homestead', country: 'Poland', image: farmland },
];
