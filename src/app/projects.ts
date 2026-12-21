export const categories = ['All', 'Architecture', 'Interiors', 'Landscape'] as const;
export type Category = typeof categories[number];
export interface Project {
  id: string;
  name: string;
  arabic: string;
  category: Exclude<Category, 'All'>;
  subtitle: string;
  image: string;
  alt: string;
  brief: string;
  prompts: readonly string[];
}

export const projects: readonly Project[] = [
  { id: 'courtyard-library', name: 'Courtyard Library', arabic: 'مكتبة الفناء', category: 'Architecture', subtitle: 'A neighborhood reading room', image: 'art/courtyard.svg', alt: 'Axonometric drawing of a warm stone library around an open courtyard', brief: 'An open courtyard separates the quiet reading rooms from a street-facing workshop. Deep openings shade the study tables and let people see the garden from inside.', prompts: ['Trace the path from the street to a quiet seat.', 'Sketch one opening that shades the interior without blocking the view.'] },
  { id: 'coastal-reading-room', name: 'Coastal Reading Room', arabic: 'غرفة المطالعة الساحلية', category: 'Interiors', subtitle: 'Daylight for a small shared interior', image: 'art/reading.svg', alt: 'Interior study with a blue arch, a desk and warm low sunlight', brief: 'A long desk and a window seat give a compact room two ways to read. A soft blue arch frames the view while a warm wall reflects daylight onto the work surface.', prompts: ['Compare light at the desk and in the window seat.', 'Lay out seating without narrowing the path to the window.'] },
  { id: 'rain-garden', name: 'Rain Garden Walk', arabic: 'ممشى حديقة المطر', category: 'Landscape', subtitle: 'Planting beside a public path', image: 'art/garden.svg', alt: 'Plan drawing with a winding garden path and clusters of green planting', brief: 'A winding path moves past planted basins that hold rainwater. Small resting places break up the walk and let visitors sit beside the planting without trampling it.', prompts: ['Mark the low points that collect runoff.', 'Place two seats where they do not narrow the path.'] },
];

export function filterProjects(category: Category, input: string): readonly Project[] {
  const query = input.trim().toLocaleLowerCase();
  return projects.filter(p => (category === 'All' || p.category === category) &&
    [p.name, p.arabic, p.subtitle, p.category].some(text => text.toLocaleLowerCase().includes(query)));
}

export function findProject(id: string | null): Project | undefined {
  return projects.find(p => p.id === id);
}
