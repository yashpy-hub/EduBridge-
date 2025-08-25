'use server';

/**
 * @fileOverview This file defines a Genkit flow to generate alt text and descriptions for images using AI.
 *
 * - generateImageDescriptions - A function that takes an image data URI as input and returns alt text and a description for the image.
 * - GenerateImageDescriptionsInput - The input type for the generateImageDescriptions function.
 * - GenerateImageDescriptionsOutput - The return type for the generateImageDescriptions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateImageDescriptionsInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo to generate alt text and a description for, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type GenerateImageDescriptionsInput = z.infer<
  typeof GenerateImageDescriptionsInputSchema
>;

const GenerateImageDescriptionsOutputSchema = z.object({
  altText: z.string().describe('The generated alt text for the image.'),
  description: z.string().describe('The generated description for the image.'),
});
export type GenerateImageDescriptionsOutput = z.infer<
  typeof GenerateImageDescriptionsOutputSchema
>;

export async function generateImageDescriptions(
  input: GenerateImageDescriptionsInput
): Promise<GenerateImageDescriptionsOutput> {
  return generateImageDescriptionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateImageDescriptionsPrompt',
  input: {schema: GenerateImageDescriptionsInputSchema},
  output: {schema: GenerateImageDescriptionsOutputSchema},
  prompt: `You are an expert in generating alt text and descriptions for images for websites.

  Given the following image, generate alt text and a description for the image.

  Image: {{media url=photoDataUri}}
  
  The alt text should be concise and descriptive, suitable for use in the alt attribute of an HTML img tag.
  The description should be a short paragraph that provides more detail about the image.
  `,
});

const generateImageDescriptionsFlow = ai.defineFlow(
  {
    name: 'generateImageDescriptionsFlow',
    inputSchema: GenerateImageDescriptionsInputSchema,
    outputSchema: GenerateImageDescriptionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
