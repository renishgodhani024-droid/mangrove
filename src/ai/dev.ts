import { config } from 'dotenv';
config();

import '@/ai/flows/validate-mangrove-photo.ts';
import '@/ai/flows/flag-suspicious-reports.ts';