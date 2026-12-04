/** Page group "interact": recorder entries (same shape as PAGES in pages.config.ts). */
import { type PageDefinition } from '../core/types';

const C = 'my-copilot-app/src/components/interact';
const P = 'my-copilot-app/src/pages';
const STANDIN = { filePath: 'backend/standin.py', startLine: 1, endLine: 16 };

export const PAGES_INTERACT: PageDefinition[] = [
  {
    id: 'shared-state', name: 'Shared State (Vue)', videoName: 'SharedState', videoFile: '11-SharedState',
    docPath: 'shared-state', route: '/shared-state',
    ideFile: `${C}/shared-state/SharedWorkspace.vue`, startLine: 1, endLine: 36,
    extraTabs: [
      { filePath: `${P}/SharedStateApp.vue`, startLine: 1, endLine: 12 },
      { filePath: 'backend/standin_state.py', startLine: 1, endLine: 34 },
    ],
    prompt: 'Please remember that my favourite colour is green.',
    waitAfterPromptMs: 4000,
  },
  {
    id: 'shared-state-rendering', name: 'Render agent state in your app (Vue)', videoName: 'SharedStateRendering', videoFile: '12-SharedStateRendering',
    docPath: 'shared-state/rendering-in-app', route: '/shared-state-rendering',
    ideFile: `${C}/rendering/Canvas.vue`, startLine: 1, endLine: 53,
    extraTabs: [{ filePath: `${P}/RenderingInAppApp.vue`, startLine: 1, endLine: 14 }],
    prompt: 'Mark the prototype item as done.', // the doc's own check step
    waitAfterPromptMs: 8000,
    // The doc promises the prototype item's data-done flips to true on the canvas.
    expectUi: [{ name: 'prototype-done', selector: 'li[data-done="true"]', text: 'Build a prototype' }],
  },
  {
    id: 'shared-state-readonly', name: 'Agent Read-Only Context (Vue)', videoName: 'SharedStateReadonly', videoFile: '13-SharedStateReadonly',
    docPath: 'shared-state/agent-readonly', route: '/shared-state-readonly',
    ideFile: `${C}/readonly/WorkspaceContext.vue`, startLine: 1, endLine: 15,
    extraTabs: [{ filePath: `${P}/AgentReadonlyApp.vue`, startLine: 1, endLine: 12 }],
    prompt: 'Which workspace am I in right now?',
    waitAfterPromptMs: 3000,
  },
  {
    id: 'hitl', name: 'HITL Overview (Vue)', videoName: 'HumanInTheLoop', videoFile: '14-HumanInTheLoop',
    docPath: 'human-in-the-loop', route: '/hitl',
    ideFile: `${C}/hitl/MeetingApproval.vue`, startLine: 1, endLine: 17,
    extraTabs: [
      { filePath: 'backend/pages/human-in-the-loop/main.py', startLine: 1, endLine: 23 },
      { filePath: 'backend/pages/human-in-the-loop/tools/frontend.py', startLine: 1, endLine: 12 },
      { filePath: `${C}/hitl/TimePickerCard.vue`, startLine: 1, endLine: 18 },
    ],
    prompt: 'Please schedule a meeting about the Q3 roadmap with Sam.',
    waitAfterPromptMs: 5000,
  },
  {
    id: 'governed-actions', name: 'Governed Actions (Vue)', videoName: 'GovernedActions', videoFile: '15-GovernedActions',
    docPath: 'human-in-the-loop/governed-actions', route: '/governed-actions',
    ideFile: `${C}/governed/GovernedActionTool.vue`, startLine: 1, endLine: 24,
    extraTabs: [
      { filePath: `${C}/governed/GovernedActionCard.vue`, startLine: 1, endLine: 44 },
      { filePath: `${C}/governed/GovernedActionApproval.vue`, startLine: 1, endLine: 58 },
      { filePath: `${P}/GovernedActionsApp.vue`, startLine: 1, endLine: 14 },
    ],
    prompt: 'Send an email to bob at example dot com saying hi. Before sending, call approve_governed_action with id a1, summary Send email to Bob, tool send_email, reference POL-7, verdict require_approval.',
    waitAfterPromptMs: 5000,
  },
  {
    id: 'webmcp', name: 'WebMCP (Vue)', videoName: 'WebMcp', videoFile: '16-WebMcp',
    docPath: 'webmcp', route: '/webmcp',
    ideFile: `${C}/webmcp/OrderSearch.vue`, startLine: 1, endLine: 23,
    extraTabs: [{ filePath: `${P}/WebmcpApp.vue`, startLine: 1, endLine: 13 }, STANDIN],
    prompt: 'Use the searchOrders tool to find my open orders.',
    waitAfterPromptMs: 5000,
  },
  {
    id: 'subagents', name: 'Sub-Agents (Vue)', videoName: 'SubAgents', videoFile: '17-SubAgents',
    docPath: 'multi-agent/subagents', route: '/subagents',
    ideFile: 'backend/pages/subagents/subagents.py', startLine: 40, endLine: 100,
    extraTabs: [
      { filePath: 'backend/pages/subagents/subagents.py', startLine: 190, endLine: 272 },
      { filePath: `${P}/SubagentsApp.vue`, startLine: 1, endLine: 11 },
    ],
    prompt: 'Write a short paragraph about why the sky is blue.',
    waitAfterPromptMs: 15000,
  },
];
