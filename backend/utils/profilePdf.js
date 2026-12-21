const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');

const LEFT = 40;
const RIGHT = 555;
const WIDTH = RIGHT - LEFT;
const PAGE_BOTTOM = 780;

function textValue(value) {
  if (value === null || value === undefined || value === '') return '-';
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (Array.isArray(value)) return value.length ? value.join(', ') : '-';
  return String(value);
}

function formatDate(value) {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return textValue(value);
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

function isPdfImage(buffer) {
  if (!buffer || buffer.length < 8) return false;
  const jpeg = buffer[0] === 0xff && buffer[1] === 0xd8;
  const png = buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47;
  return jpeg || png;
}

async function loadPhoto(photographUrl) {
  if (!photographUrl) return null;

  try {
    let buffer = null;

    if (photographUrl.startsWith('data:')) {
      const comma = photographUrl.indexOf(',');
      if (comma === -1) return null;
      buffer = Buffer.from(photographUrl.slice(comma + 1), 'base64');
    } else if (photographUrl.startsWith('http')) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);
      try {
        const response = await fetch(photographUrl, { signal: controller.signal });
        if (!response.ok) return null;
        buffer = Buffer.from(await response.arrayBuffer());
      } finally {
        clearTimeout(timeout);
      }
    } else {
      const filePath = path.join(__dirname, '..', photographUrl.replace(/^\//, ''));
      if (!fs.existsSync(filePath)) return null;
      buffer = fs.readFileSync(filePath);
    }

    return isPdfImage(buffer) ? buffer : null;
  } catch {
    return null;
  }
}

function ensureSpace(doc, height) {
  if (doc.y + height > PAGE_BOTTOM) {
    doc.addPage();
  }
}

function sectionTitle(doc, title) {
  ensureSpace(doc, 32);
  doc.moveDown(0.35);
  const y = doc.y;
  doc.font('Helvetica-Bold').fontSize(11).fillColor('#c2410c').text(title, LEFT, y, { width: WIDTH });
  const lineY = doc.y + 2;
  doc.moveTo(LEFT, lineY).lineTo(RIGHT, lineY).strokeColor('#fdba74').lineWidth(1).stroke();
  doc.y = lineY + 8;
}

function fieldHeight(doc, value, width) {
  doc.font('Helvetica-Bold').fontSize(9);
  const valueHeight = doc.heightOfString(textValue(value), { width });
  return 12 + valueHeight + 6;
}

function drawField(doc, label, value, x, y, width) {
  doc.font('Helvetica-Bold').fontSize(7).fillColor('#94a3b8').text(String(label).toUpperCase(), x, y, { width });
  doc.font('Helvetica-Bold').fontSize(9).fillColor('#1e293b').text(textValue(value), x, y + 11, { width });
}

function drawFields(doc, fields) {
  const colWidth = WIDTH / 2;
  for (let i = 0; i < fields.length; i += 2) {
    const left = fields[i];
    const right = fields[i + 1];
    const rowHeight = Math.max(
      fieldHeight(doc, left[1], colWidth - 12),
      right ? fieldHeight(doc, right[1], colWidth - 12) : 0,
      26
    );
    ensureSpace(doc, rowHeight);
    const y = doc.y;
    drawField(doc, left[0], left[1], LEFT, y, colWidth - 12);
    if (right) drawField(doc, right[0], right[1], LEFT + colWidth, y, colWidth - 12);
    doc.y = y + rowHeight;
  }
}

function drawTable(doc, headers, rows) {
  if (!rows.length) {
    ensureSpace(doc, 16);
    doc.font('Helvetica').fontSize(9).fillColor('#94a3b8').text('No records.', LEFT, doc.y, { width: WIDTH });
    doc.moveDown(0.3);
    return;
  }

  const colWidth = WIDTH / headers.length;

  const drawHeader = () => {
    ensureSpace(doc, 18);
    const y = doc.y;
    doc.rect(LEFT, y, WIDTH, 16).fill('#fff7ed');
    headers.forEach((header, index) => {
      doc.font('Helvetica-Bold').fontSize(7).fillColor('#9a3412')
        .text(String(header).toUpperCase(), LEFT + index * colWidth + 3, y + 4, { width: colWidth - 6 });
    });
    doc.y = y + 18;
  };

  drawHeader();

  rows.forEach((row) => {
    doc.font('Helvetica').fontSize(8);
    const heights = row.map((cell) => doc.heightOfString(textValue(cell), { width: colWidth - 6 }));
    const rowHeight = Math.max(...heights, 12) + 6;
    if (doc.y + rowHeight > PAGE_BOTTOM) {
      doc.addPage();
      drawHeader();
    }
    const y = doc.y;
    row.forEach((cell, index) => {
      doc.font('Helvetica').fontSize(8).fillColor('#1e293b')
        .text(textValue(cell), LEFT + index * colWidth + 3, y + 2, { width: colWidth - 6 });
    });
    doc.y = y + rowHeight;
    doc.moveTo(LEFT, doc.y).lineTo(RIGHT, doc.y).strokeColor('#f1f5f9').lineWidth(0.5).stroke();
    doc.y += 2;
  });
}

function collectPdf(doc) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);
  });
}

async function buildDevoteeProfilePdf(profile, extras = {}) {
  const user = profile.user || {};
  const personal = profile.personalInformation || {};
  const communication = profile.communicationInformation || {};
  const membership = profile.membershipInformation || {};
  const family = profile.familyInformation || {};
  const devotional = profile.devotionalInformation || {};
  const currentAddr = (profile.addresses || []).find((address) => address.type === 'Current') || {};
  const nativeAddr = (profile.addresses || []).find((address) => address.type === 'Native') || {};
  const photo = await loadPhoto(profile.photographUrl);
  const payments = extras.payments || [];
  const leaves = extras.leaves || [];

  const doc = new PDFDocument({
    size: 'A4',
    margin: 40,
    bufferPages: true,
    info: {
      Title: `${profile.devoteeId || 'Devotee'} profile`,
      Author: 'Mayapur BACE Devotee Portal'
    }
  });
  const pdfDone = collectPdf(doc);

  doc.rect(0, 0, 595, 86).fill('#c2410c');
  if (photo) {
    try {
      doc.image(photo, LEFT, 14, { width: 58, height: 58, fit: [58, 58] });
    } catch {
      // Keep the PDF download working even if the photograph cannot be drawn.
    }
  }

  const textX = photo ? LEFT + 70 : LEFT;
  doc.font('Helvetica-Bold').fontSize(16).fillColor('#ffffff')
    .text(user.name || 'Devotee', textX, 18, { width: RIGHT - textX });
  doc.font('Helvetica').fontSize(9).fillColor('#ffedd5')
    .text(`${profile.devoteeId || ''}  |  ${user.email || ''}  |  ${user.mobile || ''}`, textX, 42, { width: RIGHT - textX });
  if (personal.spiritualName) {
    doc.text(`Spiritual name: ${personal.spiritualName}`, textX, 56, { width: RIGHT - textX });
  }

  doc.y = 104;
  doc.font('Helvetica').fontSize(9).fillColor('#64748b')
    .text('Mayapur BACE Devotee Profile', LEFT, doc.y, { width: WIDTH });
  doc.moveDown(0.4);

  sectionTitle(doc, 'Basic Information');
  drawFields(doc, [
    ['BACE ID', profile.devoteeId],
    ['Legal Name', user.name],
    ['Spiritual Name', personal.spiritualName],
    ['Email', user.email],
    ['Phone', user.mobile],
    ['Center', profile.center],
    ['Gender', personal.gender],
    ['Date of Birth', formatDate(personal.dob)],
    ['Blood Group', personal.bloodGroup],
    ['Marital Status', personal.maritalStatus],
    ['Account Status', user.status],
    ['Role', user.role?.name || user.role],
    ['Additional Roles', user.additionalRoles],
    ['Service Roles', profile.serviceRoles],
    ['Registered On', formatDate(user.createdAt)],
    ['Date of Joining BACE', formatDate(devotional.dateJoined)]
  ]);

  sectionTitle(doc, 'Initiation Details');
  drawFields(doc, [
    ['Harinam Initiated', personal.harinamInitiated],
    ['Initiated Name', personal.initiatedName],
    ['Spiritual Master', personal.spiritualMaster],
    ['Initiated Date and Place', personal.initiatedDatePlace],
    ['Initiation Ceremony', personal.initiationCeremony],
    ['Brahmin Initiated', personal.brahminInitiated]
  ]);

  sectionTitle(doc, 'Personal and Background');
  drawFields(doc, [
    ['Previous Religion', personal.previousReligion],
    ['First Language', personal.firstLanguage],
    ['Languages Known', personal.languagesKnown],
    ['Citizen Of', personal.citizenOf],
    ['Native Country', personal.nativeCountry],
    ['Native State', personal.nativeState],
    ['Native City', personal.nativeCity],
    ['Caste', personal.caste],
    ['PAN Number', personal.panNumber],
    ['Aadhaar Number', personal.aadharNumber]
  ]);

  sectionTitle(doc, 'Skills and Occupation');
  drawFields(doc, [
    ['Occupation', personal.occupation],
    ['Company / Organization', personal.companyOrg],
    ['Skills', personal.skills],
    ['Interests', personal.interests],
    ['Hobbies', personal.hobbies]
  ]);

  sectionTitle(doc, 'Communication');
  drawFields(doc, [
    ['Email', user.email],
    ['Mobile', user.mobile],
    ['WhatsApp', communication.whatsappNumber],
    ['Alternate Email', communication.alternateEmail],
    ['Alternate Mobile', communication.alternateMobile]
  ]);

  sectionTitle(doc, 'Addresses');
  drawFields(doc, [
    ['Current House / Street / PO', currentAddr.houseStreetPO],
    ['Current City / District', currentAddr.cityDistrict],
    ['Current State', currentAddr.stateProvince],
    ['Current Country', currentAddr.country],
    ['Current PIN / ZIP', currentAddr.pinZip],
    ['Native House / Street / PO', nativeAddr.houseStreetPO],
    ['Native City / District', nativeAddr.cityDistrict],
    ['Native State', nativeAddr.stateProvince],
    ['Native Country', nativeAddr.country],
    ['Native PIN / ZIP', nativeAddr.pinZip]
  ]);

  sectionTitle(doc, 'Family Information');
  drawFields(doc, [
    ["Father's Name", family.fatherName],
    ["Mother's Name", family.motherName],
    ["Father's Contact", family.fatherContact],
    ["Mother's Contact", family.motherContact],
    ['Spouse Name', family.spouseName],
    ['Children Details', family.childrenDetails],
    ['Emergency Contact', family.emergencyContact]
  ]);

  sectionTitle(doc, 'Education Records');
  drawTable(
    doc,
    ['Qualification', 'School', 'College', 'Degree', 'Year', 'Status'],
    (profile.educationRecords || []).map((row) => [row.qualification, row.school, row.college, row.degree, row.passingYear, row.status])
  );

  sectionTitle(doc, 'Devotional Information');
  drawFields(doc, [
    ['Date of Joining', formatDate(devotional.dateJoined)],
    ['Spiritual Guide', devotional.spiritualGuide],
    ['First Connected Center', devotional.firstConnectedCenter],
    ['Introduced By', devotional.introducedBy],
    ['Introduced When', devotional.introducedWhen],
    ['Program Details', devotional.programDetails]
  ]);

  sectionTitle(doc, 'Membership Information');
  drawFields(doc, [
    ['Member ID', membership.memberId],
    ['Member Type', membership.memberType],
    ['Member Groups', membership.memberGroups],
    ['Sub Member Groups', membership.subMemberGroups],
    ['Member Status', membership.memberStatus],
    ['Duration Type', membership.durationType],
    ['Start Date', formatDate(membership.memberStartDate)],
    ['Expiry Date', formatDate(membership.memberExpiryDate)],
    ['Anniversary Info', membership.anniversaryInfo],
    ['Monthly Fee', profile.monthlyFee],
    ['Deposit Amount', profile.depositAmount],
    ['Deposit Paid', profile.depositPaid],
    ['Deposit Paid At', formatDate(profile.depositPaidAt)],
    ['Deposit Remarks', profile.depositRemarks]
  ]);

  sectionTitle(doc, 'Chanting Timeline');
  drawTable(
    doc,
    ['Rounds', 'Start Date'],
    (profile.chantingTimeline || []).map((row) => [row.rounds, formatDate(row.startDate)])
  );

  sectionTitle(doc, 'Devotional Courses');
  drawTable(
    doc,
    ['Course Name', 'Year', 'Status'],
    (profile.devotionalCourses || []).map((row) => [row.courseName, row.completionYear, row.status])
  );

  sectionTitle(doc, 'Book Reading Progress');
  drawTable(
    doc,
    ['Book', 'Completed', 'Total', 'Percent', 'Status'],
    (profile.bookProgress || []).map((row) => [row.bookName, row.completedChapters, row.totalChapters, `${row.readingPercentage || 0}%`, row.status])
  );

  sectionTitle(doc, 'Book Test Marks');
  drawTable(
    doc,
    ['Book', 'Marks', 'Total', 'Passing'],
    (profile.bookTestScores || []).map((row) => [row.bookTest?.bookName, row.marksObtained, row.bookTest?.totalMarks, row.bookTest?.passingMarks])
  );

  sectionTitle(doc, 'Monthly Payments');
  drawTable(
    doc,
    ['Year', 'Month', 'Status', 'Amount', 'Paid At'],
    payments.map((row) => [row.year, row.month, row.status, row.amount, formatDate(row.paidAt)])
  );

  sectionTitle(doc, 'Leave Requests');
  drawTable(
    doc,
    ['From', 'To', 'Destination', 'Reason'],
    leaves.map((row) => [formatDate(row.fromDate), formatDate(row.toDate), row.destination, row.reason])
  );

  ensureSpace(doc, 24);
  doc.moveDown(0.6);
  doc.font('Helvetica').fontSize(8).fillColor('#94a3b8')
    .text(`Downloaded from Mayapur BACE Devotee Portal on ${new Date().toLocaleString('en-IN')}.`, LEFT, doc.y, { width: WIDTH });

  const pages = doc.bufferedPageRange();
  for (let i = 0; i < pages.count; i += 1) {
    doc.switchToPage(i);
    const bottomMargin = doc.page.margins.bottom;
    doc.page.margins.bottom = 0;
    doc.font('Helvetica').fontSize(8).fillColor('#94a3b8')
      .text(`Mayapur BACE  |  Page ${i + 1} of ${pages.count}`, LEFT, 808, { width: WIDTH, align: 'center', lineBreak: false });
    doc.page.margins.bottom = bottomMargin;
  }

  doc.end();
  return pdfDone;
}

module.exports = { buildDevoteeProfilePdf };
