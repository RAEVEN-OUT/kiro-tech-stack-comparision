// Tech stack definitions with characteristics for evaluation
export const techStacks = {
  mern: {
    name: "MERN Stack",
    description: "MongoDB, Express, React, Node.js",
    characteristics: {
      // Development speed and complexity
      developmentSpeed: "fast", // fast setup, familiar JS ecosystem
      learningCurve: "medium", // requires knowledge of multiple technologies
      
      // Team and project factors
      teamSizeOptimal: ["solo", "small"], // works well for smaller teams
      projectSizeOptimal: ["small", "medium"], // best for small to medium projects
      
      // Technical factors
      scalability: "medium", // can scale but requires effort
      backendComplexity: "medium", // flexible but can get complex
      
      // Business factors
      budgetFriendly: true, // open source, no licensing costs
      timeToMarket: "fast", // rapid prototyping and development
      
      // Infrastructure
      hostingComplexity: "medium", // requires MongoDB hosting
      maintenanceEffort: "medium"
    }
  },
  
  django: {
    name: "Django + React",
    description: "Django backend with React frontend",
    characteristics: {
      // Development speed and complexity
      developmentSpeed: "medium", // Django has some setup overhead
      learningCurve: "high", // two different languages/frameworks
      
      // Team and project factors
      teamSizeOptimal: ["small", "large"], // works well with specialized teams
      projectSizeOptimal: ["medium", "large"], // excels in larger projects
      
      // Technical factors
      scalability: "high", // Django scales very well
      backendComplexity: "complex", // handles complex business logic well
      
      // Business factors
      budgetFriendly: true, // open source
      timeToMarket: "medium", // more setup but stable foundation
      
      // Infrastructure
      hostingComplexity: "medium", // standard web hosting
      maintenanceEffort: "low" // very stable and mature
    }
  },
  
  nextjs: {
    name: "Next.js + Firebase",
    description: "Next.js with Firebase backend services",
    characteristics: {
      // Development speed and complexity
      developmentSpeed: "fast", // rapid development with Firebase services
      learningCurve: "low", // single language, good documentation
      
      // Team and project factors
      teamSizeOptimal: ["solo", "small"], // great for small teams
      projectSizeOptimal: ["small", "medium"], // optimal for smaller projects
      
      // Technical factors
      scalability: "high", // Firebase auto-scales
      backendComplexity: "simple", // Firebase handles backend complexity
      
      // Business factors
      budgetFriendly: false, // Firebase costs can grow
      timeToMarket: "fast", // fastest to market
      
      // Infrastructure
      hostingComplexity: "low", // Vercel/Firebase hosting is simple
      maintenanceEffort: "low" // managed services reduce maintenance
    }
  }
};

// Constraint definitions for scoring
export const constraints = {
  projectSize: {
    small: { description: "Simple app, few features", weight: 1 },
    medium: { description: "Multi-feature app, moderate complexity", weight: 1 },
    large: { description: "Enterprise app, many features", weight: 1 }
  },
  
  teamSize: {
    solo: { description: "Working alone", weight: 1.2 },
    "small team": { description: "2-5 developers", weight: 1 },
    "large team": { description: "6+ developers", weight: 1 }
  },
  
  budgetSensitivity: {
    low: { description: "Budget is not a major concern", weight: 0.8 },
    medium: { description: "Moderate budget constraints", weight: 1 },
    high: { description: "Very budget-conscious", weight: 1.3 }
  },
  
  timeToMarket: {
    fast: { description: "Need to launch quickly", weight: 1.2 },
    normal: { description: "Standard development timeline", weight: 1 }
  },
  
  scalabilityRequirement: {
    low: { description: "Limited user growth expected", weight: 1 },
    high: { description: "Expecting significant growth", weight: 1.2 }
  },
  
  backendComplexity: {
    simple: { description: "Basic CRUD operations", weight: 1 },
    complex: { description: "Complex business logic, integrations", weight: 1.1 }
  }
};