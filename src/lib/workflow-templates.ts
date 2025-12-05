export type WorkflowTemplate = {
  id: string;
  name: string;
  description: string;
  initialSteps: {
    type: 'AI_ACTION' | 'USER_INPUT' | 'INTEGRATION';
    description: string;
  }[];
};

export const WORKFLOW_TEMPLATES: WorkflowTemplate[] = [
  {
    id: 'social-media-post-01',
    name: 'Automated Social Media Post',
    description: 'Generates and schedules a social media post automatically when a product is launched.',
    initialSteps: [
      {
        type: 'AI_ACTION',
        description: 'Generate post content based on product details.',
      },
      {
        type: 'INTEGRATION',
        description: 'Schedule post via a social media platform.',
      },
    ],
  },
  {
    id: 'low-inventory-alert-01',
    name: 'Simple Low Inventory Alert',
    description: 'Sends an email notification when product inventory drops below a specified threshold.',
    initialSteps: [
      {
        type: 'USER_INPUT',
        description: 'Set low inventory threshold (e.g., 20 units).',
      },
      {
        type: 'INTEGRATION',
        description: 'Monitor inventory levels and send email alert.',
      },
    ],
  },
];
