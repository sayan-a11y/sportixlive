const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  try {
    console.log('Testing database connection...')
    const userCount = await prisma.user.count()
    console.log('Connection successful!')
    console.log('User count:', userCount)
    
    const streamCount = await prisma.stream.count()
    console.log('Stream count:', streamCount)
  } catch (error) {
    console.error('Database connection failed!')
    console.error(error)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

main()
