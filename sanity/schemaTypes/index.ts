import { type SchemaTypeDefinition } from 'sanity';
import { postType } from './postType';
import { categoryType } from './categoryType';
import { authorType } from './authorType';
import { landingPageType } from './landingPageType';

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [postType, categoryType, authorType, landingPageType],
};
