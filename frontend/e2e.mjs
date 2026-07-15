import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

async function runTests() {
  try {
    console.log('--- STARTING E2E TEST ---');
    
    // 1. Register a new student
    const timestamp = Date.now();
    const studentData = {
      name: `Test Student ${timestamp}`,
      email: `student${timestamp}@campus.edu`,
      password: 'password123',
      role: 'student',
      registrationNo: `REG${timestamp}`
    };
    
    console.log(`[1] Registering student: ${studentData.email}`);
    let res = await axios.post(`${API_URL}/auth/register`, studentData);
    const studentToken = res.data.token;
    console.log('✓ Student registered and token received.');

    // 2. Student logs a complaint
    console.log('[2] Student raising a complaint (Category: Hostel)');
    res = await axios.post(`${API_URL}/complaints`, {
      title: 'Water leaking in Room 402',
      description: 'There is a severe water leak from the ceiling in Hostel A, Room 402.',
      category: 'Hostel'
    }, {
      headers: { Authorization: `Bearer ${studentToken}` }
    });
    const complaintId = res.data._id;
    console.log(`✓ Complaint raised successfully. ID: ${complaintId}`);
    
    // Check who it was assigned to
    if (res.data.assignedTo) {
      console.log(`✓ Complaint assigned to staff ID: ${res.data.assignedTo}`);
    } else {
      throw new Error("Complaint was not assigned to any staff!");
    }

    // 3. Login as Hostel Staff
    console.log('[3] Logging in as Hostel Staff (hostel.staff@campus.edu)');
    res = await axios.post(`${API_URL}/auth/login`, {
      email: 'hostel.staff@campus.edu',
      password: 'staff123'
    });
    const staffToken = res.data.token;
    console.log('✓ Staff logged in and token received.');

    // 4. Staff fetches assigned complaints
    console.log('[4] Staff checking assigned complaints');
    res = await axios.get(`${API_URL}/complaints/assigned`, {
      headers: { Authorization: `Bearer ${staffToken}` }
    });
    const assignedComplaint = res.data.find(c => c._id === complaintId);
    if (!assignedComplaint) {
      throw new Error("Staff could not find the assigned complaint!");
    }
    console.log(`✓ Staff found the complaint: "${assignedComplaint.title}"`);

    // 5. Staff moves it to "In Review"
    console.log('[5] Staff moving complaint to "In Review"');
    res = await axios.put(`${API_URL}/complaints/${complaintId}/status`, {
      status: 'In Review'
    }, {
      headers: { Authorization: `Bearer ${staffToken}` }
    });
    console.log(`✓ Status updated to: ${res.data.status}`);

    // 6. Staff resolves it with a note
    console.log('[6] Staff resolving the complaint');
    res = await axios.put(`${API_URL}/complaints/${complaintId}/status`, {
      status: 'Resolved',
      note: 'Plumber visited and fixed the pipe in the ceiling.'
    }, {
      headers: { Authorization: `Bearer ${staffToken}` }
    });
    console.log(`✓ Status updated to: ${res.data.status}, Note: "${res.data.resolutionNote}"`);

    // 7. Student checks their complaints to see resolution
    console.log('[7] Student checking their complaints');
    res = await axios.get(`${API_URL}/complaints/mine`, {
      headers: { Authorization: `Bearer ${studentToken}` }
    });
    const myComplaint = res.data.find(c => c._id === complaintId);
    if (myComplaint.status !== 'Resolved') {
      throw new Error("Student does not see the complaint as resolved!");
    }
    console.log(`✓ Student confirms complaint is Resolved with note: "${myComplaint.resolutionNote}"`);

    // 8. Student leaves feedback
    console.log('[8] Student leaving feedback rating');
    res = await axios.put(`${API_URL}/complaints/${complaintId}/feedback`, {
      rating: 5,
      feedback: 'Very fast resolution! Thanks.'
    }, {
      headers: { Authorization: `Bearer ${studentToken}` }
    });
    console.log(`✓ Feedback submitted. Rating: ${res.data.rating}/5`);

    // 9. Admin checks analytics
    console.log('[9] Admin checking analytics overview');
    res = await axios.post(`${API_URL}/auth/login`, {
      email: 'admin@campus.edu',
      password: 'admin123'
    });
    const adminToken = res.data.token;
    
    res = await axios.get(`${API_URL}/analytics/overview`, {
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    console.log('✓ Admin analytics fetched successfully.');
    console.log(`  Total Complaints: ${res.data.totalComplaints}`);
    console.log(`  Resolved Complaints: ${res.data.resolvedComplaints}`);
    console.log(`  Average Satisfaction: ${res.data.avgRating}`);

    console.log('\n✅ ALL TESTS COMPLETED SUCCESSFULLY!');
  } catch (error) {
    console.error('\n❌ TEST FAILED:');
    if (error.response) {
      console.error(error.response.data);
    } else {
      console.error(error.message);
    }
  }
}

runTests();
