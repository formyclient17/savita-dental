import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'src', 'data');
const DATA_FILE = path.join(DATA_DIR, 'appointments.json');

// Ensure directory and file exist
function initDB() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  
  if (!fs.existsSync(DATA_FILE)) {
    // const mockAppointments = [
    //   {
    //     id: "apt-101",
    //     name: "Rajesh Kumar",
    //     phone: "9876543210",
    //     email: "rajesh.kumar@email.com",
    //     date: "2026-06-22",
    //     time: "10:00 AM",
    //     doctor: "Dr. Suhag Patel",
    //     symptoms: "Severe toothache in upper left molar",
    //     status: "Pending",
    //     createdAt: new Date(Date.now() - 3600000 * 5).toISOString()
    //   },
    //   {
    //     id: "apt-102",
    //     name: "Priyanka Patel",
    //     phone: "9988776655",
    //     email: "priyanka.p@email.com",
    //     date: "2026-06-22",
    //     time: "11:30 AM",
    //     doctor: "Dr. Rohit Patel",
    //     symptoms: "Routine dental cleaning and polishing",
    //     status: "Confirmed",
    //     createdAt: new Date(Date.now() - 3600000 * 24).toISOString()
    //   },
    //   {
    //     id: "apt-103",
    //     name: "Amit Shah",
    //     phone: "9123456789",
    //     email: "amit.shah@email.com",
    //     date: "2026-06-23",
    //     time: "04:30 PM",
    //     doctor: "Dr. Simmi Patel",
    //     symptoms: "Consultation for braces / aligners",
    //     status: "Confirmed",
    //     createdAt: new Date(Date.now() - 3600000 * 12).toISOString()
    //   },
    //   {
    //     id: "apt-104",
    //     name: "Meena Mehta",
    //     phone: "9898989898",
    //     email: "meena.mehta@email.com",
    //     date: "2026-06-24",
    //     time: "09:30 AM",
    //     doctor: "Dr. Suhag Patel",
    //     symptoms: "Dental implant follow-up",
    //     status: "Completed",
    //     createdAt: new Date(Date.now() - 3600000 * 48).toISOString()
    //   },
    //   {
    //     id: "apt-105",
    //     name: "Vikram Rathore",
    //     phone: "8877665544",
    //     email: "vikram.r@email.com",
    //     date: "2026-06-24",
    //     time: "05:00 PM",
    //     doctor: "Dr. Rohit Patel",
    //     symptoms: "Bleeding gums during brushing",
    //     status: "Cancelled",
    //     createdAt: new Date(Date.now() - 3600000 * 3).toISOString()
    //   }
    // ];
    fs.writeFileSync(DATA_FILE, JSON.stringify(mockAppointments, null, 2), 'utf-8');
  }
}

export function getAppointments() {
  initDB();
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading appointments database:", error);
    return [];
  }
}

export function saveAppointments(appointments) {
  initDB();
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(appointments, null, 2), 'utf-8');
    return true;
  } catch (error) {
    console.error("Error writing to appointments database:", error);
    return false;
  }
}
