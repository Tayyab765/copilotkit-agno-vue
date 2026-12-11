/** Page group "declarative": Generative UI > Declarative > Components and surfaces (recorder entries, same shape
 * as PAGES in pages.config.ts). These pages sit under /agno/generative-ui/components with Vue tabs, so docPath is a
 * full URL. Numbered 18-26 so the first run's clip names (01-17) stay stable. */
import { type PageDefinition } from '../core/types';

const DOC = 'https://docs.copilotkit.ai/agno/generative-ui/components';
const P = 'my-copilot-app/src/pages/declarative';
const S = 'my-copilot-app/src/declarative';
const STANDIN = { filePath: 'backend/standin.py', startLine: 1, endLine: 16 };

export const PAGES_DECLARATIVE: PageDefinition[] = [
  {
    id: 'components', name: 'Components and surfaces (Vue)', videoName: 'Components', videoFile: '18-Components',
    docPath: DOC, route: '/components',
    ideFile: `${P}/ComponentsApp.vue`, startLine: 1, endLine: 18,
    extraTabs: [STANDIN],
    prompt: 'Compare the Starter, Team, and Enterprise plans in a table',
    // The doc's step 4 prompt verbatim; if the agent asks which product first, the reader answers it.
    prompts: ['Compare the Starter, Team, and Enterprise plans in a table', 'Any example plans are fine: make up the prices, seats and support, and render it with generative UI.'],
    waitAfterPromptMs: 6000,
    expectUi: [{ name: 'plans-table', selector: '.a2ui-surface table, [data-generative-ui-surface] table' }],
  },
  {
    id: 'components-surfaces', name: 'Surfaces (Vue)', videoName: 'ComponentsSurfaces', videoFile: '19-ComponentsSurfaces',
    docPath: `${DOC}/surfaces`, route: '/components-surfaces',
    ideFile: `${S}/components/FeaturedProducts.vue`, startLine: 1, endLine: 20,
    extraTabs: [
      { filePath: `${P}/SurfacesApp.vue`, startLine: 1, endLine: 36 },
      { filePath: `${S}/components/RetryFallback.vue`, startLine: 1, endLine: 10 },
    ],
    prompt: 'Show the featured products here: a Classic Tee for $20 (image https://picsum.photos/seed/tee/200) and a Canvas Tote for $15 (image https://picsum.photos/seed/tote/200).',
    waitAfterPromptMs: 6000,
  },
  {
    id: 'components-catalogs', name: 'Catalogs (Vue)', videoName: 'ComponentsCatalogs', videoFile: '20-ComponentsCatalogs',
    docPath: `${DOC}/catalogs`, route: '/components-catalogs',
    ideFile: `${S}/shop-ui.ts`, startLine: 1, endLine: 22,
    extraTabs: [
      { filePath: `${S}/components/ProductGrid.vue`, startLine: 1, endLine: 13 },
      { filePath: `${S}/components/ProductCard.vue`, startLine: 1, endLine: 12 },
      { filePath: `${P}/CatalogsApp.vue`, startLine: 1, endLine: 13 },
    ],
    prompt: 'Show a product grid with a Classic Tee for $20 (image https://picsum.photos/seed/tee/200) and a Canvas Tote for $15 (image https://picsum.photos/seed/tote/200).',
    waitAfterPromptMs: 6000,
  },
  {
    id: 'components-standard-catalog', name: 'Standard catalog (Vue)', videoName: 'ComponentsStandardCatalog', videoFile: '21-ComponentsStandardCatalog',
    docPath: `${DOC}/standard-catalog`, route: '/components-standard-catalog',
    ideFile: `${P}/StandardCatalogApp.vue`, startLine: 1, endLine: 14,
    extraTabs: [STANDIN],
    prompt: 'Show me a card titled Inner planets with a short list of the four inner planets.',
    waitAfterPromptMs: 6000,
  },
  {
    id: 'components-state-actions', name: 'State and actions (Vue)', videoName: 'ComponentsStateActions', videoFile: '22-ComponentsStateActions',
    docPath: `${DOC}/state-and-actions`, route: '/components-state-actions',
    ideFile: `${S}/state-actions/shop-ui.ts`, startLine: 1, endLine: 32,
    extraTabs: [
      { filePath: `${S}/state-actions/components/ProductCard.vue`, startLine: 1, endLine: 25 },
      { filePath: `${S}/state-actions/components/CartFunctions.vue`, startLine: 1, endLine: 13 },
      { filePath: `${S}/state-actions/components/CartState.vue`, startLine: 1, endLine: 10 },
      { filePath: `${P}/StateActionsApp.vue`, startLine: 1, endLine: 28 },
    ],
    prompt: 'Show me a ProductCard for product id tee named Classic Tee, with the add to cart action, so I can add it to my cart.',
    waitAfterPromptMs: 4000,
  },
  {
    id: 'components-theming', name: 'Theming (Vue)', videoName: 'ComponentsTheming', videoFile: '23-ComponentsTheming',
    docPath: `${DOC}/theming`, route: '/components-theming',
    ideFile: `${P}/ThemingApp.vue`, startLine: 1, endLine: 20,
    prompt: 'Show me a card titled Weekly report with one line of text and a button labelled Open.',
    waitAfterPromptMs: 6000,
  },
  {
    id: 'components-transports', name: 'Transports (Vue)', videoName: 'ComponentsTransports', videoFile: '24-ComponentsTransports',
    docPath: `${DOC}/transports`, route: '/components-transports',
    ideFile: `${P}/TransportsApp.vue`, startLine: 1, endLine: 13,
    extraTabs: [STANDIN],
    prompt: 'Show me a small table of three cities and their populations.',
    waitAfterPromptMs: 6000,
  },
  {
    id: 'components-markdown-mode', name: 'Markdown mode (Vue)', videoName: 'ComponentsMarkdownMode', videoFile: '25-ComponentsMarkdownMode',
    docPath: `${DOC}/markdown-mode`, route: '/components-markdown-mode',
    ideFile: `${P}/MarkdownModeApp.vue`, startLine: 1, endLine: 14,
    extraTabs: [STANDIN],
    prompt: 'Give me three tips for better sleep, and show them in a card.',
    waitAfterPromptMs: 6000,
  },
  {
    id: 'components-from-a2ui', name: 'Adopt from A2UI (Vue)', videoName: 'ComponentsFromA2ui', videoFile: '26-ComponentsFromA2ui',
    docPath: `${DOC}/from-a2ui`, route: '/components-from-a2ui',
    ideFile: `${S}/from-a2ui/app-ui.ts`, startLine: 1, endLine: 21,
    extraTabs: [{ filePath: `${P}/FromA2uiApp.vue`, startLine: 1, endLine: 14 }],
    prompt: 'Show my flight from SFO (San Francisco) to JFK (New York) with the Airport and Arrow components.',
    waitAfterPromptMs: 6000,
  },
];
