// Mock seed data — replace this file with real API responses when backend is ready.

export const STATUSES = ['New', 'Contacted', 'Qualified', 'Follow-Up', 'Converted', 'Lost'];

export const EMPLOYEES = [
  'Aisha Khan',
  'Rohan Mehta',
  'Priya Nair',
  'Daniel Cruz',
  'Sara Ahmed',
  'Vikram Singh'
];

const COURSES = ['Full Stack Development', 'Data Science', 'UI/UX Design', 'Digital Marketing', 'Cloud Computing', 'MBA Prep'];
const SOURCES = ['Website', 'Referral', 'Social Media', 'Walk-in', 'Cold Call', 'Event'];
const FIRST = ['Aarav', 'Meera', 'Kabir', 'Ananya', 'Ishaan', 'Diya', 'Vivaan', 'Riya', 'Arjun', 'Sneha', 'Kunal', 'Neha', 'Rahul', 'Pooja', 'Aditya', 'Simran', 'Yash', 'Tanya', 'Karan', 'Nisha'];
const LAST = ['Sharma', 'Verma', 'Gupta', 'Iyer', 'Reddy', 'Kapoor', 'Joshi', 'Malhotra', 'Bhatt', 'Chopra'];

function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomDate(daysBack) {
  const d = new Date();
  d.setDate(d.getDate() - Math.floor(Math.random() * daysBack));
  return d.toISOString();
}

function randomPhone() {
  return '9' + Math.floor(100000000 + Math.random() * 899999999);
}

function generateLeads(count) {
  const leads = [];
  for (let i = 1; i <= count; i++) {
    const first = randomFrom(FIRST);
    const last = randomFrom(LAST);
    const name = `${first} ${last}`;
    const createdDate = randomDate(120);
    const noteCount = Math.floor(Math.random() * 3);
    const notes = [];
    for (let n = 0; n < noteCount; n++) {
      notes.push({
        id: `n-${i}-${n}`,
        text: randomFrom([
          'Called, did not answer. Will retry tomorrow.',
          'Interested in weekend batch, sent brochure.',
          'Requested fee structure via email.',
          'Follow-up scheduled next week.',
          'Not interested currently, revisit in 3 months.'
        ]),
        createdBy: randomFrom(EMPLOYEES),
        createdDate: randomDate(30)
      });
    }
    leads.push({
      id: `LEAD-${1000 + i}`,
      name,
      mobile: randomPhone(),
      email: `${first.toLowerCase()}.${last.toLowerCase()}${i}@example.com`,
      address: `${Math.floor(1 + Math.random() * 200)}, ${randomFrom(['MG Road', 'Park Street', 'Ring Road', 'Church Street', 'Sector 21'])}, ${randomFrom(['Bengaluru', 'Mumbai', 'Delhi', 'Pune', 'Hyderabad'])}`,
      courseInterested: randomFrom(COURSES),
      leadSource: randomFrom(SOURCES),
      status: randomFrom(STATUSES),
      assignedEmployee: randomFrom(EMPLOYEES),
      createdDate,
      notes
    });
  }
  return leads;
}

export const MOCK_LEADS = generateLeads(87);
