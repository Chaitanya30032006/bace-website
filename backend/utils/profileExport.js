const fs = require('fs');
const path = require('path');

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function display(value) {
  if (value === null || value === undefined || value === '') return '-';
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (Array.isArray(value)) return value.length ? escapeHtml(value.join(', ')) : '-';
  return escapeHtml(value);
}

function formatDate(value) {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return display(value);
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

function field(label, value) {
  return `<div class="field"><div class="label">${escapeHtml(label)}</div><div class="value">${display(value)}</div></div>`;
}

function dateField(label, value) {
  return `<div class="field"><div class="label">${escapeHtml(label)}</div><div class="value">${escapeHtml(formatDate(value))}</div></div>`;
}

async function photoToDataUri(photographUrl) {
  if (!photographUrl) return null;

  try {
    if (photographUrl.startsWith('http')) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);
      try {
        const response = await fetch(photographUrl, { signal: controller.signal });
        if (!response.ok) return photographUrl;
        const buffer = Buffer.from(await response.arrayBuffer());
        const mime = response.headers.get('content-type') || 'image/jpeg';
        return `data:${mime};base64,${buffer.toString('base64')}`;
      } finally {
        clearTimeout(timeout);
      }
    }

    const relative = photographUrl.replace(/^\//, '');
    const filePath = path.join(__dirname, '..', relative);
    if (!fs.existsSync(filePath)) return null;
    const buffer = fs.readFileSync(filePath);
    const ext = path.extname(filePath).toLowerCase();
    const mime = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : ext === '.gif' ? 'image/gif' : 'image/jpeg';
    return `data:${mime};base64,${buffer.toString('base64')}`;
  } catch {
    return photographUrl.startsWith('http') ? photographUrl : null;
  }
}

function table(headers, rows) {
  if (!rows.length) return '<p class="empty">No records.</p>';
  return `
    <table>
      <thead><tr>${headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
      <tbody>
        ${rows.map((row) => `<tr>${row.map((cell) => `<td>${display(cell)}</td>`).join('')}</tr>`).join('')}
      </tbody>
    </table>
  `;
}

async function buildDevoteeProfileHtml(profile, extras = {}) {
  const user = profile.user || {};
  const personal = profile.personalInformation || {};
  const communication = profile.communicationInformation || {};
  const membership = profile.membershipInformation || {};
  const family = profile.familyInformation || {};
  const devotional = profile.devotionalInformation || {};
  const currentAddr = (profile.addresses || []).find((a) => a.type === 'Current') || {};
  const nativeAddr = (profile.addresses || []).find((a) => a.type === 'Native') || {};
  const photoSrc = await photoToDataUri(profile.photographUrl);
  const payments = extras.payments || [];
  const leaves = extras.leaves || [];

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(profile.devoteeId)} - ${escapeHtml(user.name || 'Devotee Profile')}</title>
  <style>
    body { font-family: Arial, sans-serif; color: #1e293b; margin: 0; background: #fffaf3; }
    .page { max-width: 900px; margin: 0 auto; padding: 28px; }
    .header { display: flex; gap: 18px; align-items: center; border-bottom: 3px solid #ea580c; padding-bottom: 16px; margin-bottom: 20px; }
    .header img { width: 96px; height: 96px; object-fit: cover; border-radius: 16px; border: 2px solid #fdba74; background: #fff; }
    h1 { margin: 0 0 6px; font-size: 24px; }
    h2 { margin: 0 0 12px; font-size: 16px; color: #c2410c; }
    .meta { color: #64748b; font-size: 13px; }
    .section { background: #fff; border: 1px solid #fed7aa; border-radius: 12px; padding: 16px; margin-bottom: 14px; }
    .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px 16px; }
    .label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.04em; color: #94a3b8; font-weight: 700; }
    .value { font-size: 14px; font-weight: 600; margin-top: 2px; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th, td { text-align: left; padding: 6px 4px; border-bottom: 1px solid #f1f5f9; vertical-align: top; }
    th { color: #64748b; font-size: 11px; text-transform: uppercase; }
    .empty { color: #94a3b8; font-size: 13px; }
    .footer { margin-top: 18px; color: #94a3b8; font-size: 12px; }
    @media print { body { background: #fff; } .page { padding: 0; } }
  </style>
</head>
<body>
  <div class="page">
    <div class="header">
      ${photoSrc ? `<img src="${photoSrc}" alt="Photograph" />` : ''}
      <div>
        <h1>${escapeHtml(user.name || 'Devotee')}</h1>
        <div class="meta">${escapeHtml(profile.devoteeId || '')} | ${escapeHtml(user.email || '')} | ${escapeHtml(user.mobile || '')}</div>
        ${personal.spiritualName ? `<div class="meta">Spiritual name: ${escapeHtml(personal.spiritualName)}</div>` : ''}
      </div>
    </div>

    <div class="section">
      <h2>Basic Information</h2>
      <div class="grid">
        ${field('BACE ID', profile.devoteeId)}
        ${field('Legal Name', user.name)}
        ${field('Spiritual Name', personal.spiritualName)}
        ${field('Email', user.email)}
        ${field('Phone', user.mobile)}
        ${field('Center', profile.center)}
        ${field('Gender', personal.gender)}
        ${dateField('Date of Birth', personal.dob)}
        ${field('Blood Group', personal.bloodGroup)}
        ${field('Marital Status', personal.maritalStatus)}
        ${field('Account Status', user.status)}
        ${field('Role', user.role?.name || user.role)}
        ${field('Additional Roles', user.additionalRoles)}
        ${field('Service Roles', profile.serviceRoles)}
        ${dateField('Registered On', user.createdAt)}
        ${dateField('Date of Joining BACE', devotional.dateJoined)}
      </div>
    </div>

    <div class="section">
      <h2>Initiation Details</h2>
      <div class="grid">
        ${field('Harinam Initiated', personal.harinamInitiated)}
        ${field('Initiated Name', personal.initiatedName)}
        ${field('Spiritual Master', personal.spiritualMaster)}
        ${field('Initiated Date and Place', personal.initiatedDatePlace)}
        ${field('Initiation Ceremony', personal.initiationCeremony)}
        ${field('Brahmin Initiated', personal.brahminInitiated)}
      </div>
    </div>

    <div class="section">
      <h2>Personal and Background</h2>
      <div class="grid">
        ${field('Previous Religion', personal.previousReligion)}
        ${field('First Language', personal.firstLanguage)}
        ${field('Languages Known', personal.languagesKnown)}
        ${field('Citizen Of', personal.citizenOf)}
        ${field('Native Country', personal.nativeCountry)}
        ${field('Native State', personal.nativeState)}
        ${field('Native City', personal.nativeCity)}
        ${field('Caste', personal.caste)}
        ${field('PAN Number', personal.panNumber)}
        ${field('Aadhaar Number', personal.aadharNumber)}
      </div>
    </div>

    <div class="section">
      <h2>Skills and Occupation</h2>
      <div class="grid">
        ${field('Occupation', personal.occupation)}
        ${field('Company / Organization', personal.companyOrg)}
        ${field('Skills', personal.skills)}
        ${field('Interests', personal.interests)}
        ${field('Hobbies', personal.hobbies)}
      </div>
    </div>

    <div class="section">
      <h2>Communication</h2>
      <div class="grid">
        ${field('Email', user.email)}
        ${field('Mobile', user.mobile)}
        ${field('WhatsApp', communication.whatsappNumber)}
        ${field('Alternate Email', communication.alternateEmail)}
        ${field('Alternate Mobile', communication.alternateMobile)}
      </div>
    </div>

    <div class="section">
      <h2>Addresses</h2>
      <div class="grid">
        ${field('Current House / Street / PO', currentAddr.houseStreetPO)}
        ${field('Current City / District', currentAddr.cityDistrict)}
        ${field('Current State', currentAddr.stateProvince)}
        ${field('Current Country', currentAddr.country)}
        ${field('Current PIN / ZIP', currentAddr.pinZip)}
        ${field('Native House / Street / PO', nativeAddr.houseStreetPO)}
        ${field('Native City / District', nativeAddr.cityDistrict)}
        ${field('Native State', nativeAddr.stateProvince)}
        ${field('Native Country', nativeAddr.country)}
        ${field('Native PIN / ZIP', nativeAddr.pinZip)}
      </div>
    </div>

    <div class="section">
      <h2>Family Information</h2>
      <div class="grid">
        ${field("Father's Name", family.fatherName)}
        ${field("Mother's Name", family.motherName)}
        ${field("Father's Contact", family.fatherContact)}
        ${field("Mother's Contact", family.motherContact)}
        ${field('Spouse Name', family.spouseName)}
        ${field('Children Details', family.childrenDetails)}
        ${field('Emergency Contact', family.emergencyContact)}
      </div>
    </div>

    <div class="section">
      <h2>Education Records</h2>
      ${table(
        ['Qualification', 'School', 'College', 'Degree', 'Specialization', 'Year', 'Status'],
        (profile.educationRecords || []).map((row) => [row.qualification, row.school, row.college, row.degree, row.specialization, row.passingYear, row.status])
      )}
    </div>

    <div class="section">
      <h2>Devotional Information</h2>
      <div class="grid">
        ${dateField('Date of Joining', devotional.dateJoined)}
        ${field('Spiritual Guide', devotional.spiritualGuide)}
        ${field('First Connected Center', devotional.firstConnectedCenter)}
        ${field('Introduced By', devotional.introducedBy)}
        ${field('Introduced When', devotional.introducedWhen)}
        ${field('Program Details', devotional.programDetails)}
      </div>
    </div>

    <div class="section">
      <h2>Membership Information</h2>
      <div class="grid">
        ${field('Member ID', membership.memberId)}
        ${field('Member Type', membership.memberType)}
        ${field('Member Groups', membership.memberGroups)}
        ${field('Sub Member Groups', membership.subMemberGroups)}
        ${field('Member Status', membership.memberStatus)}
        ${field('Duration Type', membership.durationType)}
        ${dateField('Start Date', membership.memberStartDate)}
        ${dateField('Expiry Date', membership.memberExpiryDate)}
        ${field('Anniversary Info', membership.anniversaryInfo)}
        ${field('Monthly Fee', profile.monthlyFee)}
        ${field('Deposit Amount', profile.depositAmount)}
        ${field('Deposit Paid', profile.depositPaid)}
        ${dateField('Deposit Paid At', profile.depositPaidAt)}
        ${field('Deposit Remarks', profile.depositRemarks)}
      </div>
    </div>

    <div class="section">
      <h2>Chanting Timeline</h2>
      ${table(
        ['Rounds', 'Start Date'],
        (profile.chantingTimeline || []).map((row) => [row.rounds, formatDate(row.startDate)])
      )}
    </div>

    <div class="section">
      <h2>Devotional Courses</h2>
      ${table(
        ['Course Name', 'Year', 'Status'],
        (profile.devotionalCourses || []).map((row) => [row.courseName, row.completionYear, row.status])
      )}
    </div>

    <div class="section">
      <h2>Book Reading Progress</h2>
      ${table(
        ['Book', 'Completed', 'Total', 'Percentage', 'Status', 'Last Read'],
        (profile.bookProgress || []).map((row) => [row.bookName, row.completedChapters, row.totalChapters, `${row.readingPercentage || 0}%`, row.status, formatDate(row.lastReadDate)])
      )}
    </div>

    <div class="section">
      <h2>Book Test Marks</h2>
      ${table(
        ['Book', 'Marks Obtained', 'Total Marks', 'Passing Marks'],
        (profile.bookTestScores || []).map((row) => [row.bookTest?.bookName, row.marksObtained, row.bookTest?.totalMarks, row.bookTest?.passingMarks])
      )}
    </div>

    <div class="section">
      <h2>Monthly Payments</h2>
      ${table(
        ['Year', 'Month', 'Status', 'Amount', 'Remarks', 'Paid At'],
        payments.map((row) => [row.year, row.month, row.status, row.amount, row.remarks, formatDate(row.paidAt)])
      )}
    </div>

    <div class="section">
      <h2>Leave Requests</h2>
      ${table(
        ['From', 'To', 'Destination', 'Reason'],
        leaves.map((row) => [formatDate(row.fromDate), formatDate(row.toDate), row.destination, row.reason])
      )}
    </div>

    <div class="footer">Downloaded from Mayapur BACE Devotee Portal on ${escapeHtml(new Date().toLocaleString('en-IN'))}.</div>
  </div>
</body>
</html>`;
}

module.exports = { buildDevoteeProfileHtml };
