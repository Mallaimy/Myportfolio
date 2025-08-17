// Database seeding script - run this to add sample data
import { db } from "./server/db.js";
import { skills, certifications, projects } from "./shared/schema.js";

async function seedDatabase() {
  console.log("🌱 Seeding database with sample data...");

  try {
    // Add sample skills
    const sampleSkills = [
      {
        name: "AWS",
        category: "Cloud",
        level: 85,
        description: "Expert in AWS services including EC2, S3, Lambda, and CloudFormation",
        icon: "Cloud",
        featured: true
      },
      {
        name: "Docker",
        category: "DevOps", 
        level: 80,
        description: "Containerization and orchestration with Docker and Kubernetes",
        icon: "Package",
        featured: true
      },
      {
        name: "React",
        category: "Frontend",
        level: 90,
        description: "Building modern web applications with React, TypeScript, and modern tooling",
        icon: "Code",
        featured: false
      },
      {
        name: "Python",
        category: "Backend",
        level: 85,
        description: "Data analysis, automation scripts, and backend development",
        icon: "Code2",
        featured: false
      },
      {
        name: "Terraform",
        category: "Infrastructure",
        level: 75,
        description: "Infrastructure as Code for cloud resource management",
        icon: "Settings",
        featured: false
      }
    ];

    // Add sample certifications
    const sampleCertifications = [
      {
        name: "AWS Solutions Architect Associate",
        issuer: "Amazon Web Services",
        issueDate: "March 2024",
        expiryDate: "March 2027", 
        credentialId: "AWS-SAA-2024-001",
        credentialUrl: "https://aws.amazon.com/verification",
        badgeUrl: "https://images.credly.com/images/0e284c3f-5164-4b21-8660-0d84737941bc/image.png",
        description: "Validates expertise in designing distributed systems on AWS platform",
        category: "professional",
        skills: ["AWS", "Cloud Architecture", "System Design"],
        featured: true
      },
      {
        name: "Docker Certified Associate",
        issuer: "Docker Inc",
        issueDate: "January 2024",
        expiryDate: "January 2026",
        credentialId: "DCA-2024-002", 
        credentialUrl: "https://docker.com/certification",
        description: "Demonstrates proficiency in Docker containerization and orchestration",
        category: "professional",
        skills: ["Docker", "Kubernetes", "DevOps"],
        featured: true
      },
      {
        name: "React Developer Certificate",
        issuer: "Meta",
        issueDate: "December 2023",
        expiryDate: "",
        credentialId: "META-REACT-2023",
        credentialUrl: "https://coursera.org/verify/certificate",
        description: "Comprehensive React development including hooks, state management, and testing",
        category: "online_course", 
        skills: ["React", "JavaScript", "Frontend Development"],
        featured: false
      }
    ];

    // Add sample projects
    const sampleProjects = [
      {
        title: "Cloud Infrastructure Automation",
        description: "Automated cloud infrastructure deployment using Terraform and AWS. Implemented CI/CD pipelines for scalable microservices architecture with monitoring and logging. Reduced deployment time by 70% and improved system reliability.",
        organization: "MSF Holland Chad",
        period: "2023-2024",
        technologies: ["AWS", "Terraform", "Docker", "Kubernetes", "Jenkins", "Prometheus"],
        category: "Infrastructure",
        imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500&h=300&fit=crop",
        projectUrl: "https://github.com/abakar/cloud-automation",
        githubUrl: "https://github.com/abakar/cloud-automation", 
        featured: true
      },
      {
        title: "Humanitarian Data Management System",
        description: "Developed a comprehensive data management system for humanitarian operations. Features real-time data collection, analysis dashboards, and automated reporting. Supports multiple languages and offline functionality.",
        organization: "MSF Holland Chad",
        period: "2022-2023",
        technologies: ["React", "Node.js", "PostgreSQL", "Docker", "AWS"],
        category: "Web Development",
        imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
        projectUrl: "https://github.com/abakar/humanitarian-data",
        githubUrl: "https://github.com/abakar/humanitarian-data",
        featured: true
      },
      {
        title: "Network Monitoring Dashboard",
        description: "Built a real-time network monitoring solution with alerting capabilities. Monitors network performance, bandwidth usage, and security threats. Includes predictive analytics for capacity planning.",
        organization: "Tech Solutions Inc",
        period: "2021-2022", 
        technologies: ["Python", "Grafana", "InfluxDB", "Docker", "Ansible"],
        category: "Monitoring",
        imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=500&h=300&fit=crop",
        projectUrl: "https://github.com/abakar/network-monitor",
        githubUrl: "https://github.com/abakar/network-monitor",
        featured: false
      }
    ];

    // Insert skills
    console.log("Adding skills...");
    await db.insert(skills).values(sampleSkills);
    console.log(`✅ Added ${sampleSkills.length} skills`);

    // Insert certifications
    console.log("Adding certifications...");
    await db.insert(certifications).values(sampleCertifications);
    console.log(`✅ Added ${sampleCertifications.length} certifications`);

    // Insert projects  
    console.log("Adding projects...");
    await db.insert(projects).values(sampleProjects);
    console.log(`✅ Added ${sampleProjects.length} projects`);

    console.log("\n🎉 Database seeded successfully!");
    console.log("\nNow you can:");
    console.log("1. Visit your portfolio at http://localhost:5000/");
    console.log("2. Visit the admin panel at http://localhost:5000/admin");
    console.log("3. Add more content using the admin interface");

  } catch (error) {
    console.error("❌ Error seeding database:", error);
  }
}

seedDatabase();