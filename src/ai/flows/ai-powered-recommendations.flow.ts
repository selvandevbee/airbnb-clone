'use server';
/**
 * @fileOverview AI-powered recommendations for similar stays and experiences based on the current property's attributes.
 *
 * - getRecommendations - A function that handles the recommendation process.
 * - RecommendationsInput - The input type for the getRecommendations function.
 * - RecommendationsOutput - The return type for the getRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendationsInputSchema = z.object({
  propertyDescription: z
    .string()
    .describe('The description of the current property.'),
  propertyFeatures: z.array(z.string()).describe('The features of the current property.'),
  userPreferences: z.string().optional().describe('Optional user preferences.'),
});
export type RecommendationsInput = z.infer<typeof RecommendationsInputSchema>;

const RecommendationsOutputSchema = z.object({
  recommendations: z.array(z.string()).describe('A list of recommended stays and experiences.'),
});
export type RecommendationsOutput = z.infer<typeof RecommendationsOutputSchema>;

export async function getRecommendations(input: RecommendationsInput): Promise<RecommendationsOutput> {
  return recommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendationsPrompt',
  input: {schema: RecommendationsInputSchema},
  output: {schema: RecommendationsOutputSchema},
  prompt: `You are an AI travel assistant. Based on the current property's description and features, provide recommendations for similar stays and experiences.

Current Property Description: {{{propertyDescription}}}
Current Property Features: {{#each propertyFeatures}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
{{#if userPreferences}}
User Preferences: {{{userPreferences}}}
{{/if}}

Provide a list of 5-10 recommendations for similar stays and experiences. Each recommendation should be a short sentence.

Recommendations:
`,
});

const recommendationsFlow = ai.defineFlow(
  {
    name: 'recommendationsFlow',
    inputSchema: RecommendationsInputSchema,
    outputSchema: RecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
