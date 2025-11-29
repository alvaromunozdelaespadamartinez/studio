# **App Name**: FBIA Workflow Tool

## Core Features:

- Niche Identification: AI analyzes market trends and proposes three low-risk niches using Google Search as a tool to ground its suggestions in current data.
- Compliance Analysis: The AI conducts a regulatory audit for a selected product, identifying mandatory certifications, labeling, and import restrictions.
- Workflow Management: A step-by-step workflow guides users through launching an Amazon FBA product, ensuring sequential completion of each stage.
- Structured Data Output: The AI agent's output for niche identification is structured in a JSON format, facilitating interpretation and storage.
- Real-time Data Display: Displays market analysis results in structured cards that update in real-time.
- Data Persistence with Firestore: Project data, including niche analysis results and compliance checks, is saved in Firestore for persistence.
- Error Handling: Implement exponential backoff to handle temporary API errors from the AI agent, ensuring robustness and preventing service disruption.

## Style Guidelines:

- Primary color: Dark moderate blue (#5A72D1) to convey a sense of reliability and innovation.
- Background color: Light grayish-blue (#DDE2F4) to maintain a clean and professional interface.
- Accent color: Soft orange (#D1865A) to highlight key actions and important information.
- Body font: 'PT Sans' for readability and a touch of warmth.
- Headline font: 'Space Grotesk' as header for a modern, tech-forward appearance; for longer text use 'Inter'.
- Code font: 'Source Code Pro' for clear presentation of code snippets.
- Use clean, line-based icons to represent different stages and actions in the workflow.
- Implement a card-based layout for displaying niche analysis results and compliance information.
- Use subtle transition animations when moving between workflow stages for a smooth user experience.