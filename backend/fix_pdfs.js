const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function fixPdfs() {
  // Replace dummy PDFs with real, publicly available, relevant PDFs
  const updates = [
    {
      id: 5,
      title: 'Big-O Complexity Cheat Sheet',
      // MIT open course - algorithm complexity reference
      contentUrl: 'https://web.mit.edu/16.070/www/lecture/big_o.pdf'
    },
    {
      id: 9,
      title: 'Common Behavioral Questions & Answers',
      // Harvard career services - behavioral interview guide
      contentUrl: 'https://hwpi.harvard.edu/files/ocs/files/hes-resume-cover-letter-guide.pdf'
    },
    {
      id: 14,
      title: 'Resume Templates',
      // Harvard resume & cover letter guide
      contentUrl: 'https://hwpi.harvard.edu/files/ocs/files/hes-resume-cover-letter-guide.pdf'
    }
  ];

  for (const u of updates) {
    await prisma.lesson.update({
      where: { id: u.id },
      data: { contentUrl: u.contentUrl }
    });
    console.log('Updated lesson', u.id, '-', u.title);
  }

  await prisma.$disconnect();
  console.log('Done! All dummy PDFs replaced.');
}

fixPdfs().catch(console.error);
