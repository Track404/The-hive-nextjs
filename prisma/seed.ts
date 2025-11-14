import { PrismaClient } from '../lib/generated/prisma/client';
import { faker } from '@faker-js/faker';
import { generateId } from 'better-auth';
import { hashPassword } from 'better-auth/crypto';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Clean existing data (optional - comment out if you want to keep existing data)
  await prisma.message.deleteMany();
  await prisma.chatParticipant.deleteMany();
  await prisma.chat.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.user.deleteMany();

  console.log('✅ Cleaned existing data');

  // Create 10 users
  const users = [];
  for (let i = 0; i < 10; i++) {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const email = faker.internet.email({ firstName, lastName }).toLowerCase();
    const hashedPassword = await hashPassword('password123');

    // Generate better-auth compatible IDs
    const userId = generateId();
    const accountId = generateId();

    const user = await prisma.user.create({
      data: {
        id: userId,
        name: `${firstName} ${lastName}`,
        email: email,
        emailVerified: faker.datatype.boolean({ probability: 0.8 }),
        image: faker.image.avatar(),
        accounts: {
          create: {
            id: generateId(),
            accountId: accountId,
            providerId: 'credential',
            password: hashedPassword,
          },
        },
      },
    });

    users.push(user);
    console.log(`✅ Created user: ${user.name} (${user.email})`);
  }

  // Create 5 one-on-one chats
  console.log('\n💬 Creating one-on-one chats...');
  for (let i = 0; i < 5; i++) {
    const [user1, user2] = faker.helpers.arrayElements(users, 2);

    const chat = await prisma.chat.create({
      data: {
        isGroup: false,
        participants: {
          create: [
            {
              id: generateId(),
              userId: user1.id,
            },
            {
              id: generateId(),
              userId: user2.id,
            },
          ],
        },
      },
    });

    // Create 3-8 messages in each chat
    const messageCount = faker.number.int({ min: 3, max: 8 });
    for (let j = 0; j < messageCount; j++) {
      const sender = faker.helpers.arrayElement([user1, user2]);
      await prisma.message.create({
        data: {
          id: generateId(),
          content: faker.lorem.sentence({ min: 3, max: 15 }),
          senderId: sender.id,
          chatId: chat.id,
          createdAt: faker.date.recent({ days: 7 }),
        },
      });
    }

    console.log(
      `✅ Created chat between ${user1.name} and ${user2.name} with ${messageCount} messages`
    );
  }

  // Create 3 group chats
  console.log('\n👥 Creating group chats...');
  for (let i = 0; i < 3; i++) {
    const groupSize = faker.number.int({ min: 3, max: 6 });
    const groupMembers = faker.helpers.arrayElements(users, groupSize);
    const adminUser = groupMembers[0];

    const chat = await prisma.chat.create({
      data: {
        isGroup: true,
        name: faker.helpers.arrayElement([
          `${faker.word.adjective()} ${faker.word.noun()} Group`,
          `Team ${faker.company.buzzNoun()}`,
          `${faker.location.city()} Squad`,
          `The ${faker.color.human()} ${faker.animal.type()}s`,
        ]),
        image: faker.image.urlLoremFlickr({ category: 'abstract' }),
        participants: {
          create: groupMembers.map((user, index) => ({
            id: generateId(),
            userId: user.id,
            role: index === 0 ? 'admin' : 'member',
            joinedAt: faker.date.recent({ days: 30 }),
          })),
        },
      },
    });

    // Create 10-20 messages in each group chat
    const messageCount = faker.number.int({ min: 10, max: 20 });
    for (let j = 0; j < messageCount; j++) {
      const sender = faker.helpers.arrayElement(groupMembers);
      await prisma.message.create({
        data: {
          id: generateId(),
          content: faker.lorem.sentence({ min: 3, max: 20 }),
          senderId: sender.id,
          chatId: chat.id,
          createdAt: faker.date.recent({ days: 7 }),
        },
      });
    }

    console.log(
      `✅ Created group chat "${chat.name}" with ${groupMembers.length} members and ${messageCount} messages`
    );
  }

  console.log('\n🎉 Seed completed successfully!');
  console.log(`\n📊 Summary:`);
  console.log(`   Users: ${users.length}`);
  console.log(`   Total chats: 8 (5 one-on-one + 3 groups)`);
  console.log(`\n🔐 All users have password: password123`);
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
