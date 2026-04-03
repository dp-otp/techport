import 'dotenv/config'
import { PrismaClient } from '../app/generated/prisma/client'
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'
import bcrypt from 'bcryptjs'
import path from 'path'

const dbPath = path.join(process.cwd(), 'dev.db')
const adapter = new PrismaBetterSqlite3({ url: dbPath })
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log('Seeding database...')

  // Create demo user
  const passwordHash = await bcrypt.hash('password123', 12)

  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@techport.uk' },
    update: {},
    create: {
      email: 'demo@techport.uk',
      name: 'Demo User',
      company: 'TechPort Ltd',
      passwordHash,
      eoriNumber: 'GB123456789000',
    },
  })

  console.log(`Created demo user: ${demoUser.email}`)

  // Create sample declarations
  const declaration1 = await prisma.declaration.create({
    data: {
      userId: demoUser.id,
      status: 'draft',
      type: 'H1',
      referenceNumber: 'DEC-2026-0001',
      declarantEori: 'GB123456789000',
      consigneeName: 'Acme Imports Ltd',
      consigneeAddress: '123 Trade Street, London, EC1A 1BB',
      commodityCode: '8471300000',
      goodsDescription: 'Portable digital automatic data processing machines',
      grossWeight: 250.5,
      netWeight: 220.0,
      itemCount: 50,
      packageCount: 10,
      packageType: 'CT',
      countryOfOrigin: 'CN',
      countryOfDest: 'GB',
      exportCountry: 'CN',
      transportMode: '1',
      invoiceValue: 15000.0,
      currency: 'GBP',
    },
  })

  const declaration2 = await prisma.declaration.create({
    data: {
      userId: demoUser.id,
      status: 'validated',
      type: 'H1',
      referenceNumber: 'DEC-2026-0002',
      declarantEori: 'GB123456789000',
      consigneeName: 'Global Electronics UK',
      consigneeAddress: '45 Import Way, Manchester, M1 2AB',
      commodityCode: '8517120000',
      goodsDescription: 'Smartphones with cellular network capability',
      grossWeight: 180.0,
      netWeight: 150.0,
      itemCount: 200,
      packageCount: 5,
      packageType: 'BX',
      countryOfOrigin: 'KR',
      countryOfDest: 'GB',
      exportCountry: 'KR',
      transportMode: '4',
      invoiceValue: 45000.0,
      currency: 'GBP',
      complianceScore: 92,
    },
  })

  const declaration3 = await prisma.declaration.create({
    data: {
      userId: demoUser.id,
      status: 'accepted',
      type: 'H1',
      referenceNumber: 'DEC-2026-0003',
      declarantEori: 'GB123456789000',
      consigneeName: 'Fine Textiles Ltd',
      consigneeAddress: '78 Fabric Lane, Birmingham, B2 4QA',
      commodityCode: '6204430000',
      goodsDescription: 'Women\'s dresses of synthetic fibres',
      grossWeight: 500.0,
      netWeight: 480.0,
      itemCount: 1000,
      packageCount: 20,
      packageType: 'CT',
      countryOfOrigin: 'BD',
      countryOfDest: 'GB',
      exportCountry: 'BD',
      transportMode: '1',
      invoiceValue: 28000.0,
      currency: 'GBP',
      complianceScore: 98,
      submittedAt: new Date('2026-03-28T10:00:00Z'),
      acceptedAt: new Date('2026-03-28T14:30:00Z'),
    },
  })

  console.log(`Created ${3} sample declarations`)

  // Create audit log entries
  await prisma.auditLog.createMany({
    data: [
      {
        userId: demoUser.id,
        declarationId: declaration1.id,
        action: 'declaration.created',
        details: 'Draft declaration created for portable computing machines',
      },
      {
        userId: demoUser.id,
        declarationId: declaration2.id,
        action: 'declaration.created',
        details: 'Draft declaration created for smartphones',
      },
      {
        userId: demoUser.id,
        declarationId: declaration2.id,
        action: 'declaration.validated',
        details: 'Declaration passed compliance validation with score 92',
      },
      {
        userId: demoUser.id,
        declarationId: declaration3.id,
        action: 'declaration.created',
        details: 'Draft declaration created for textile goods',
      },
      {
        userId: demoUser.id,
        declarationId: declaration3.id,
        action: 'declaration.submitted',
        details: 'Declaration submitted to HMRC CDS',
      },
      {
        userId: demoUser.id,
        declarationId: declaration3.id,
        action: 'declaration.accepted',
        details: 'Declaration accepted by HMRC CDS',
      },
    ],
  })

  console.log('Created 6 audit log entries')
  console.log('Seeding complete.')
}

main()
  .catch((e) => {
    console.error('Seed error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
