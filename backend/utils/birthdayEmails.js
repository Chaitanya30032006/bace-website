const prisma = require('../lib/prisma');
const { sendBirthdayEmail } = require('./email');
const { pickQuote } = require('./prabhupadaQuotes');

function getIstDateParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(date);

  const map = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return {
    year: Number(map.year),
    month: Number(map.month),
    day: Number(map.day)
  };
}

function getDobMonthDay(dob) {
  const date = dob instanceof Date ? dob : new Date(dob);
  return {
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate()
  };
}

async function sendTodaysBirthdayEmails() {
  if (!process.env.SMTP_EMAIL || !process.env.SMTP_PASSWORD) {
    console.warn('Birthday emails skipped: SMTP_EMAIL or SMTP_PASSWORD is not configured.');
    return { sent: 0, skipped: 0, failed: 0 };
  }

  const today = getIstDateParts();
  const profiles = await prisma.devoteeProfile.findMany({
    where: {
      personalInformation: { dob: { not: null } },
      user: { status: 'Approved' }
    },
    include: {
      user: { select: { id: true, name: true, email: true, status: true } },
      personalInformation: { select: { dob: true, spiritualName: true } }
    }
  });

  const birthdayProfiles = profiles.filter((profile) => {
    if (!profile.personalInformation?.dob || !profile.user?.email) return false;
    const dob = getDobMonthDay(profile.personalInformation.dob);
    return dob.month === today.month && dob.day === today.day;
  });

  let sent = 0;
  let skipped = 0;
  let failed = 0;

  for (const profile of birthdayProfiles) {
    const alreadySent = await prisma.birthdayEmailLog.findUnique({
      where: { userId_year: { userId: profile.user.id, year: today.year } }
    });

    if (alreadySent) {
      skipped += 1;
      continue;
    }

    const quote = pickQuote(`${profile.user.id}-${today.year}`);
    const displayName = profile.personalInformation.spiritualName || profile.user.name;

    try {
      await sendBirthdayEmail({
        toEmail: profile.user.email,
        userName: displayName,
        quote: quote.text,
        quoteSource: quote.source
      });

      await prisma.birthdayEmailLog.create({
        data: {
          userId: profile.user.id,
          year: today.year,
          quote: quote.text
        }
      });

      await prisma.notification.create({
        data: {
          userId: profile.user.id,
          type: 'birthday',
          message: `Happy Birthday, ${displayName}! Hare Krishna from Mayapur BACE.`
        }
      });

      sent += 1;
      console.log(`Birthday email sent to ${profile.user.email} (${profile.devoteeId})`);
    } catch (error) {
      failed += 1;
      console.error(`Failed to send birthday email to ${profile.user.email}:`, error.message);
    }
  }

  if (birthdayProfiles.length > 0) {
    console.log(`Birthday emails for ${today.year}-${String(today.month).padStart(2, '0')}-${String(today.day).padStart(2, '0')}: sent=${sent}, skipped=${skipped}, failed=${failed}`);
  }

  return { sent, skipped, failed, total: birthdayProfiles.length };
}

function startBirthdayEmailJob() {
  const run = () => {
    sendTodaysBirthdayEmails().catch((error) => {
      console.error('Birthday email job failed:', error.message);
    });
  };

  run();
  setInterval(run, 60 * 60 * 1000);
}

module.exports = { sendTodaysBirthdayEmails, startBirthdayEmailJob, getIstDateParts };
