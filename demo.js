const baseUrl = 'http://localhost:5002/api/v1';

async function runDemo() {
    console.log("======================================");
    console.log("🚀 STARTING JOB PORTAL API DEMO 🚀");
    console.log("======================================\n");

    try {
        // 1. REGISTER EMPLOYER
        console.log("--> 1. Registering an Employer...");
        const empRes = await fetch(`${baseUrl}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'Tech Corp',
                email: `employer_${Date.now()}@test.com`,
                password: 'password123',
                role: 'Employer',
                companyName: 'Tech Corp Inc'
            })
        });
        const empData = await empRes.json();
        const empToken = empData.accessToken;
        console.log("✅ Employer Registered. Token received.\n");

        // 2. CREATE A JOB
        console.log("--> 2. Employer is creating a Job...");
        const jobRes = await fetch(`${baseUrl}/jobs`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${empToken}`
            },
            body: JSON.stringify({
                title: 'Senior Node.js Developer',
                description: 'Build awesome scalable backends.',
                skillsRequired: ['Node.js', 'Express', 'MongoDB'],
                salary: { min: 80000, max: 120000 },
                employmentType: 'Full-time',
                experienceLevel: 'Senior',
                deadline: '2026-12-31T00:00:00.000Z',
                location: 'Remote'
            })
        });
        const jobData = await jobRes.json();
        const jobId = jobData.data._id;
        console.log("✅ Job Created Successfully!");
        console.log(jobData.data);
        console.log("\n");

        // 3. REGISTER JOB SEEKER
        console.log("--> 3. Registering a Job Seeker...");
        const seekerRes = await fetch(`${baseUrl}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'John Doe',
                email: `seeker_${Date.now()}@test.com`,
                password: 'password123',
                role: 'Job Seeker',
                skills: ['JavaScript', 'Node.js']
            })
        });
        const seekerData = await seekerRes.json();
        const seekerToken = seekerData.accessToken;
        console.log("✅ Job Seeker Registered. Token received.\n");

        // 4. SEEKER APPLIES FOR JOB
        console.log("--> 4. Job Seeker is applying for the Job...");
        const applyRes = await fetch(`${baseUrl}/jobs/${jobId}/applications`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${seekerToken}`
            },
            body: JSON.stringify({ coverLetter: 'I am a great fit for this job!' })
        });
        const applyData = await applyRes.json();
        const appId = applyData.data._id;
        console.log("✅ Application Submitted!");
        console.log(applyData.data);
        console.log("\n");

        // 5. EMPLOYER UPDATES APPLICATION STATUS
        console.log("--> 5. Employer is shortlisting the candidate...");
        const statusRes = await fetch(`${baseUrl}/applications/${appId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${empToken}`
            },
            body: JSON.stringify({ status: 'Shortlisted' })
        });
        const statusData = await statusRes.json();
        console.log("✅ Application Status Updated!");
        console.log(`New Status: ${statusData.data.status}\n`);

        // 6. REGISTER ADMIN & GET ANALYTICS
        console.log("--> 6. Registering Admin and fetching Analytics...");
        const adminRes = await fetch(`${baseUrl}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'Super Admin',
                email: `admin_${Date.now()}@test.com`,
                password: 'password123',
                role: 'Admin'
            })
        });
        const adminData = await adminRes.json();
        const adminToken = adminData.accessToken;

        const analyticsRes = await fetch(`${baseUrl}/admin/analytics`, {
            method: 'GET',
            headers: { 'Authorization': `Bearer ${adminToken}` }
        });
        const analyticsData = await analyticsRes.json();
        console.log("✅ Admin Analytics Fetched:");
        console.dir(analyticsData.data, { depth: null });
        console.log("\n======================================");
        console.log("🎉 DEMO COMPLETED SUCCESSFULLY! 🎉");
        console.log("======================================");

    } catch (err) {
        console.error("❌ ERROR DURING DEMO:", err);
    }
}

runDemo();
