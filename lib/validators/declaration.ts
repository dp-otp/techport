import { z } from 'zod'

export const createDeclarationSchema = z.object({
  type: z.enum(['H1', 'H2', 'H3', 'H4', 'ENS', 'EXS', 'T1', 'T2', 'CW', 'IP', 'TA']).default('H1'),
  declarantEori: z.string().optional(),
  consigneeEori: z.string().optional(),
  consigneeName: z.string().optional(),
  consigneeAddress: z.string().optional(),
  commodityCode: z.string().optional(),
  goodsDescription: z.string().optional(),
  grossWeight: z.number().positive().optional(),
  netWeight: z.number().positive().optional(),
  itemCount: z.number().int().positive().optional(),
  packageCount: z.number().int().positive().optional(),
  packageType: z.string().optional(),
  countryOfOrigin: z.string().length(2).optional(),
  countryOfDest: z.string().length(2).optional(),
  exportCountry: z.string().length(2).optional(),
  transportMode: z.enum(['sea', 'air', 'road', 'rail', 'post', 'multimodal', 'pipeline', 'inland_waterway']).optional(),
  transportId: z.string().optional(),
  containerNumber: z.string().optional(),
  invoiceValue: z.number().positive().optional(),
  currency: z.string().length(3).default('GBP'),
  statisticalValue: z.number().positive().optional(),
  dutyAmount: z.number().min(0).optional(),
  vatAmount: z.number().min(0).optional(),
  cpcCode: z.string().optional(),
  additionalCpc: z.string().optional(),
  preferenceCode: z.string().optional(),
  previousDocRef: z.string().optional(),
  documentCodes: z.string().optional(),
})

export const updateDeclarationSchema = createDeclarationSchema.partial()

export const signDeclarationSchema = z.object({
  signatureData: z.string().min(1, 'Signature is required'),
})

export type CreateDeclarationInput = z.infer<typeof createDeclarationSchema>
export type UpdateDeclarationInput = z.infer<typeof updateDeclarationSchema>
