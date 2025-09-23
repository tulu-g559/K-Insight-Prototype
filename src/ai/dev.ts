import { config } from 'dotenv';
config();

import '@/ai/flows/classify-document-department-tags.ts';
import '@/ai/flows/summarize-document-and-extract-actionables.ts';
import '@/ai/flows/semantic-document-search.ts';