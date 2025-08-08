import { Customer, HumanResource } from '../types';

const specialties = [
  'General Medicine',
  'Pediatrics',
  'Emergency Care',
  'Surgery',
  'Cardiology',
  'Neurology',
  'Orthopedics',
  'Oncology',
  'Psychiatry',
  'Dermatology'
];

const languages = ['English', 'Spanish', 'French', 'Mandarin', 'Arabic', 'Hindi'];
const diagnoses = [
  'Post-surgery recovery',
  'Chronic pain management',
  'Physical therapy',
  'Cardiac rehabilitation',
  'Stroke recovery',
  'Respiratory care',
  'Diabetes management',
  'Wound care',
  'Mental health support',
  'Palliative care'
];

const hospitals = [
  { name: 'Mulago National Referral Hospital', contacts: '+256 414 554 000' },
  { name: 'Kampala International University Hospital', contacts: '+256 414 200 365' },
  { name: 'Mengo Hospital', contacts: '+256 414 270 270' },
  { name: 'Nakasero Hospital', contacts: '+256 312 531 000' }
];

const generatePhoneNumber = () => {
  return `+256 ${Math.floor(Math.random() * 900 + 700)} ${Math.floor(Math.random() * 900 + 100)} ${Math.floor(Math.random() * 900 + 100)}`;
};

const generateEmail = (name: string) => {
  const cleanName = name.toLowerCase().replace(/[^a-z]/g, '');
  return `${cleanName}@healthcare.com`;
};

// Helper function to get unique array elements
const getUniqueElements = <T>(arr: T[]): T[] => {
  return Array.from(new Set(arr));
};

export const generateMockStaff = (count: number): HumanResource[] => {
  const firstNames = ['Nakato', 'Mukasa', 'Namuli', 'Kato', 'Nabirye', 'Ssemakula', 'Nalubega', 'Wasswa', 'Namatovu', 'Kiprotich'];
  const lastNames = ['John', 'Mary', 'Peter', 'Grace', 'Paul', 'Ruth', 'David', 'Sarah', 'James', 'Rebecca'];
  
  return Array.from({ length: count }, (_, index) => {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const name = `Dr. ${firstName} ${lastName}`;
    
    // Get random skills and ensure they're unique
    const randomSkills = Array.from(
      { length: Math.floor(Math.random() * 3) + 2 },
      () => specialties[Math.floor(Math.random() * specialties.length)]
    );
    const uniqueSkills = getUniqueElements(randomSkills);
    
    return {
      id: (index + 1).toString(),
      name,
      contacts: {
        phone: generatePhoneNumber(),
        email: generateEmail(name),
        address: `${Math.floor(Math.random() * 999) + 1} Medical Road, Kampala`,
      },
      skills: uniqueSkills,
      experience: `${Math.floor(Math.random() * 15) + 3} years`,
      languages: getUniqueElements(Array.from(
        { length: Math.floor(Math.random() * 2) + 1 },
        () => languages[Math.floor(Math.random() * languages.length)]
      )),
      paymentRate: {
        amount: Math.floor(Math.random() * 300) + 200,
        period: ['day', 'week', 'month'][Math.floor(Math.random() * 3)] as 'day' | 'week' | 'month',
      },
      patientsAssigned: Array.from(
        { length: Math.floor(Math.random() * 5) + 1 },
        (_, i) => `P${String(i + 1).padStart(3, '0')}`
      ),
    };
  });
};

export const generateMockCustomers = (count: number): Customer[] => {
  const firstNames = ['Nakato', 'Wasswa', 'Kato', 'Nabirye', 'Ssemakula', 'Nalubega', 'Namuli', 'Mukasa', 'Namatovu', 'Kiprotich'];
  const lastNames = ['John', 'Mary', 'Peter', 'Grace', 'Paul', 'Ruth', 'David', 'Sarah', 'James', 'Rebecca'];
  const cities = ['Kampala', 'Entebbe', 'Jinja', 'Mbarara', 'Gulu'];
  const contractLengths = ['3 months', '6 months', '1 year', '2 years'];
  const nurses = ['Nakato John', 'Wasswa Peter', 'Nabirye Grace', 'Kato Paul', 'Nalubega Ruth', 'Namuli Mary', 'Mukasa David', 'Namatovu Sarah', 'Kiprotich James', 'Ssemakula Rebecca'];

  return Array.from({ length: count }, (_, index) => {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const name = `${firstName} ${lastName}`;
    
    return {
      id: (index + 1).toString(),
      name,
      contacts: {
        phone: generatePhoneNumber(),
        email: generateEmail(name),
        address: `${Math.floor(Math.random() * 999) + 1} Patient Street, Kampala`,
      },
      place: cities[Math.floor(Math.random() * cities.length)],
      registrationDate: new Date(
        Date.now() - Math.floor(Math.random() * 365 * 24 * 60 * 60 * 1000)
      ).toISOString().split('T')[0],
      contractLength: contractLengths[Math.floor(Math.random() * contractLengths.length)],
      diagnosis: diagnoses[Math.floor(Math.random() * diagnoses.length)],
      managingDoctor: {
        name: `Dr. ${firstNames[Math.floor(Math.random() * firstNames.length)]} ${
          lastNames[Math.floor(Math.random() * lastNames.length)]
        }`,
        contacts: generatePhoneNumber(),
      },
      attendingHospital: hospitals[Math.floor(Math.random() * hospitals.length)],
      paymentRate: {
        amount: Math.floor(Math.random() * 200) + 100,
        period: ['day', 'week', 'month'][Math.floor(Math.random() * 3)] as 'day' | 'week' | 'month',
      },
      nurseAssigned: nurses[Math.floor(Math.random() * nurses.length)],
    };
  });
};