import { z } from 'zod';

export const propertySchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title must be less than 200 characters'),
  description: z
    .string()
    .min(10, 'Description must be at least 10 characters')
    .max(2000, 'Description must be less than 2000 characters'),
  price: z
    .number()
    .positive('Price must be greater than 0')
    .max(100000000, 'Price must be less than 100 million'),
  location: z
    .string()
    .min(1, 'Location is required')
    .max(100, 'Location must be less than 100 characters'),
  bedrooms: z.number().int().min(0, 'Bedrooms must be 0 or greater').max(20),
  bathrooms: z
    .number()
    .min(0, 'Bathrooms must be 0 or greater')
    .max(20)
    .multipleOf(0.5, 'Bathrooms must be in increments of 0.5'),
  sqft: z.number().int().positive('Square feet must be greater than 0').max(1000000),
  type: z.enum(['house', 'apartment', 'condo', 'land'], {
    message: 'Property type is required',
  }),
  imageUrls: z
    .array(z.string().url('Must be a valid URL'))
    .min(1, 'At least one image URL is required')
    .max(20, 'Maximum 20 images allowed'),
});

export type PropertyFormData = z.infer<typeof propertySchema>;

