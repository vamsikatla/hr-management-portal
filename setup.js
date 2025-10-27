#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up HR Management Portal...\n');

// Check if .env.local exists
if (!fs.existsSync('.env.local')) {
  console.log('📝 Creating .env.local file...');
  const envContent = `# Database
DATABASE_URL="file:./dev.db"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="hr-portal-secret-key-change-in-production"

# Email (Optional - for notifications)
EMAIL_SERVER_HOST="smtp.gmail.com"
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER="your-email@gmail.com"
EMAIL_SERVER_PASSWORD="your-app-password"
EMAIL_FROM="noreply@hrportal.com"

# File Upload (Optional - Cloudinary)
CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"
`;
  fs.writeFileSync('.env.local', envContent);
  console.log('✅ .env.local created\n');
}

try {
  console.log('📦 Installing dependencies...');
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Dependencies installed\n');

  console.log('🗄️  Setting up database...');
  execSync('npx prisma generate', { stdio: 'inherit' });
  execSync('npx prisma db push', { stdio: 'inherit' });
  console.log('✅ Database setup complete\n');

  console.log('🌱 Seeding database with demo data...');
  execSync('npx tsx prisma/seed.ts', { stdio: 'inherit' });
  console.log('✅ Database seeded with demo data\n');

  console.log('🎉 Setup complete! You can now run:');
  console.log('   npm run dev');
  console.log('\n📋 Demo accounts:');
  console.log('   Admin: admin@company.com / admin123');
  console.log('   HR: hr@company.com / hr123');
  console.log('   Employee: employee@company.com / emp123');
  console.log('\n🌐 Open http://localhost:3000 in your browser');

} catch (error) {
  console.error('❌ Setup failed:', error.message);
  process.exit(1);
}