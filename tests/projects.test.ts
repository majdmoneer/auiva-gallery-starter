import { test } from 'node:test';
import { equal, deepEqual } from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { filterProjects, findProject, projects } from '../src/app/projects.ts';

test('shows the full catalog with no filters', () => equal(filterProjects('All', '').length, 3));
test('filters by category and case-insensitive search text', () => deepEqual(filterProjects('Architecture', '  LIBRARY ').map(p => p.id), ['courtyard-library']));
test('recognizes Arabic project titles', () => equal(filterProjects('All', 'حديقة')[0]?.id, 'rain-garden'));
test('combines filters and returns an empty result for no matches', () => equal(filterProjects('Landscape', 'library').length, 0));
test('looks up project IDs and handles an unknown ID', () => { equal(findProject('rain-garden')?.name, 'Rain Garden Walk'); equal(findProject('missing'), undefined); });
test('every unique slug has a local sample image', () => { equal(new Set(projects.map(p=>p.id)).size, projects.length); for (const p of projects) equal(existsSync(new URL('../public/'+p.image, import.meta.url)), true); });
