import { techStacks, constraints } from '../data/techStacks.js';

/**
 * Rule-based evaluation system for tech stacks
 * Scores each stack based on how well it matches user constraints
 */
export class TechStackEvaluator {
  constructor() {
    this.scoringRules = {
      // Project size matching rules
      projectSize: {
        small: {
          mern: { score: 2, reason: "MERN excels for small projects with rapid prototyping" },
          django: { score: -1, reason: "Django has overhead that's unnecessary for small projects" },
          nextjs: { score: 2, reason: "Next.js + Firebase perfect for small, quick deployments" }
        },
        medium: {
          mern: { score: 1, reason: "MERN handles medium projects well but may need architecture planning" },
          django: { score: 2, reason: "Django's structure shines in medium-complexity projects" },
          nextjs: { score: 1, reason: "Next.js works for medium projects but Firebase costs may grow" }
        },
        large: {
          mern: { score: -1, reason: "MERN can become unwieldy in large projects without careful architecture" },
          django: { score: 2, reason: "Django's batteries-included approach excels in large applications" },
          nextjs: { score: 0, reason: "Next.js can handle large projects but Firebase vendor lock-in is a concern" }
        }
      },

      // Team size matching rules
      teamSize: {
        solo: {
          mern: { score: 2, reason: "Single language (JavaScript) reduces context switching for solo developers" },
          django: { score: -1, reason: "Managing Python backend + React frontend adds complexity for solo work" },
          nextjs: { score: 2, reason: "Unified framework with managed backend services ideal for solo developers" }
        },
        "small team": {
          mern: { score: 1, reason: "Small teams can share JavaScript knowledge across full stack" },
          django: { score: 1, reason: "Small teams can specialize while maintaining communication" },
          nextjs: { score: 1, reason: "Good for small teams but Firebase learning curve for backend features" }
        },
        "large team": {
          mern: { score: 0, reason: "Large teams can manage MERN complexity but need strong architecture" },
          django: { score: 2, reason: "Django's clear separation allows large teams to work efficiently" },
          nextjs: { score: -1, reason: "Firebase's abstraction can limit large team's backend control needs" }
        }
      },

      // Budget sensitivity rules
      budgetSensitivity: {
        low: {
          mern: { score: 1, reason: "Open source with flexible hosting options" },
          django: { score: 1, reason: "Open source with predictable hosting costs" },
          nextjs: { score: 0, reason: "Firebase costs are manageable with low budget sensitivity" }
        },
        medium: {
          mern: { score: 1, reason: "Predictable costs with open source stack" },
          django: { score: 2, reason: "Very predictable costs, no vendor lock-in" },
          nextjs: { score: -1, reason: "Firebase usage-based pricing can be unpredictable" }
        },
        high: {
          mern: { score: 2, reason: "Completely open source, minimal hosting costs" },
          django: { score: 2, reason: "Open source with cheapest hosting options available" },
          nextjs: { score: -2, reason: "Firebase costs can escalate quickly with usage" }
        }
      },

      // Time to market rules
      timeToMarket: {
        fast: {
          mern: { score: 1, reason: "Fast development but requires setting up backend infrastructure" },
          django: { score: -1, reason: "Django's setup and configuration takes more initial time" },
          nextjs: { score: 2, reason: "Fastest to market with Firebase handling backend complexity" }
        },
        normal: {
          mern: { score: 1, reason: "Good development speed for normal timelines" },
          django: { score: 1, reason: "Solid choice for standard development timelines" },
          nextjs: { score: 1, reason: "Quick development fits normal timelines well" }
        }
      },

      // Scalability requirement rules
      scalabilityRequirement: {
        low: {
          mern: { score: 1, reason: "Adequate for low scalability needs" },
          django: { score: 0, reason: "Over-engineered for low scalability requirements" },
          nextjs: { score: 1, reason: "Firebase auto-scaling is convenient even for low needs" }
        },
        high: {
          mern: { score: 0, reason: "Can scale but requires significant architecture work" },
          django: { score: 2, reason: "Proven scalability in large applications" },
          nextjs: { score: 1, reason: "Firebase scales automatically but vendor lock-in is a risk" }
        }
      },

      // Backend complexity rules
      backendComplexity: {
        simple: {
          mern: { score: 1, reason: "Express.js handles simple backends well" },
          django: { score: -1, reason: "Django is overkill for simple backend needs" },
          nextjs: { score: 2, reason: "Firebase perfect for simple backend requirements" }
        },
        complex: {
          mern: { score: 0, reason: "Can handle complexity but requires careful architecture" },
          django: { score: 2, reason: "Django excels at complex business logic and data relationships" },
          nextjs: { score: -1, reason: "Firebase limitations become apparent with complex backend needs" }
        }
      }
    };
  }

  /**
   * Evaluate selected tech stacks against user constraints
   * @param {Array} selectedStacks - Array of stack keys to evaluate
   * @param {Object} userConstraints - User's project constraints
   * @returns {Array} Evaluated stacks with scores and explanations
   */
  evaluate(selectedStacks, userConstraints) {
    const results = selectedStacks.map(stackKey => {
      const stack = techStacks[stackKey];
      const evaluation = this.evaluateStack(stackKey, userConstraints);
      
      return {
        key: stackKey,
        name: stack.name,
        description: stack.description,
        score: evaluation.totalScore,
        pros: evaluation.pros,
        cons: evaluation.cons,
        tradeOffs: evaluation.tradeOffs,
        bestFitFor: evaluation.bestFitFor,
        reasoning: evaluation.reasoning
      };
    });

    // Sort by score (highest first)
    results.sort((a, b) => b.score - a.score);
    
    // Mark the highest scoring stack as recommended
    if (results.length > 0) {
      results[0].recommended = true;
    }

    return results;
  }

  /**
   * Evaluate a single tech stack against constraints
   * @param {string} stackKey - The stack to evaluate
   * @param {Object} userConstraints - User constraints
   * @returns {Object} Evaluation results
   */
  evaluateStack(stackKey, userConstraints) {
    let totalScore = 0;
    const reasoning = [];
    const pros = [];
    const cons = [];
    const tradeOffs = [];

    // Evaluate each constraint
    Object.entries(userConstraints).forEach(([constraintType, constraintValue]) => {
      if (this.scoringRules[constraintType] && this.scoringRules[constraintType][constraintValue]) {
        const rule = this.scoringRules[constraintType][constraintValue][stackKey];
        if (rule) {
          const weight = constraints[constraintType][constraintValue].weight || 1;
          const weightedScore = rule.score * weight;
          totalScore += weightedScore;
          
          reasoning.push({
            constraint: `${constraintType}: ${constraintValue}`,
            score: weightedScore,
            reason: rule.reason
          });

          // Categorize into pros/cons based on score
          if (rule.score > 0) {
            pros.push(rule.reason);
          } else if (rule.score < 0) {
            cons.push(rule.reason);
          }
        }
      }
    });

    // Generate trade-offs based on stack characteristics
    const stackTradeOffs = this.generateTradeOffs(stackKey, userConstraints);
    tradeOffs.push(...stackTradeOffs);

    // Generate "best fit for" description
    const bestFitFor = this.generateBestFitFor(stackKey, userConstraints, totalScore);

    return {
      totalScore: Math.round(totalScore * 10) / 10, // Round to 1 decimal
      pros,
      cons,
      tradeOffs,
      bestFitFor,
      reasoning
    };
  }

  /**
   * Generate trade-offs explanation for a stack
   * @param {string} stackKey - The stack key
   * @param {Object} userConstraints - User constraints
   * @returns {Array} Array of trade-off descriptions
   */
  generateTradeOffs(stackKey, userConstraints) {
    const tradeOffs = [];
    const stack = techStacks[stackKey];

    switch (stackKey) {
      case 'mern':
        tradeOffs.push("You gain: Full JavaScript ecosystem, rapid prototyping, large community");
        tradeOffs.push("You lose: Type safety (unless using TypeScript), potential for inconsistent code structure");
        if (userConstraints.budgetSensitivity === 'high') {
          tradeOffs.push("Trade-off: Lower costs but higher maintenance effort for scaling");
        }
        break;

      case 'django':
        tradeOffs.push("You gain: Robust architecture, excellent documentation, built-in admin interface");
        tradeOffs.push("You lose: Development speed for simple projects, need for Python/JavaScript expertise");
        if (userConstraints.timeToMarket === 'fast') {
          tradeOffs.push("Trade-off: Slower initial setup but more stable long-term development");
        }
        break;

      case 'nextjs':
        tradeOffs.push("You gain: Fastest development, managed infrastructure, automatic scaling");
        tradeOffs.push("You lose: Backend control, potential vendor lock-in, unpredictable costs");
        if (userConstraints.backendComplexity === 'complex') {
          tradeOffs.push("Trade-off: Rapid development but limited customization for complex backend logic");
        }
        break;
    }

    return tradeOffs;
  }

  /**
   * Generate "best fit for" description
   * @param {string} stackKey - The stack key
   * @param {Object} userConstraints - User constraints
   * @param {number} score - The calculated score
   * @returns {string} Best fit description
   */
  generateBestFitFor(stackKey, userConstraints, score) {
    const { projectSize, teamSize, budgetSensitivity, timeToMarket } = userConstraints;

    switch (stackKey) {
      case 'mern':
        if (score > 3) {
          return `Perfect for ${teamSize} ${projectSize} projects where JavaScript expertise is available and budget is a concern. Ideal when you need rapid development with full control over the stack.`;
        } else if (score > 0) {
          return `Good fit for teams comfortable with JavaScript who want flexibility and don't mind managing infrastructure complexity.`;
        } else {
          return `Consider if your team has strong JavaScript skills and you need maximum flexibility, but be prepared for additional architecture work.`;
        }

      case 'django':
        if (score > 3) {
          return `Excellent choice for ${projectSize} projects with ${teamSize}s that need robust, scalable architecture. Best when backend complexity is high and long-term maintainability matters.`;
        } else if (score > 0) {
          return `Solid option for teams that value stability and have Python expertise, especially for data-heavy applications.`;
        } else {
          return `Consider if you need Django's specific strengths (admin interface, ORM, security), but may be overkill for simpler projects.`;
        }

      case 'nextjs':
        if (score > 3) {
          return `Outstanding for ${teamSize} developers who need to launch ${projectSize} projects quickly. Perfect when ${timeToMarket} time-to-market is critical and backend simplicity is acceptable.`;
        } else if (score > 0) {
          return `Great for rapid prototyping and projects where managed services outweigh vendor lock-in concerns.`;
        } else {
          return `Consider if development speed is your top priority, but evaluate Firebase costs and limitations carefully.`;
        }

      default:
        return "Evaluate based on your specific project needs and team expertise.";
    }
  }

  /**
   * Generate final recommendation explanation
   * @param {Array} results - Evaluation results
   * @param {Object} userConstraints - User constraints
   * @returns {string} Recommendation explanation
   */
  generateRecommendation(results, userConstraints) {
    if (results.length === 0) return "No stacks selected for comparison.";

    const winner = results[0];
    const runnerUp = results[1];

    let explanation = `Based on your constraints, **${winner.name}** is the best fit with a score of ${winner.score}.`;

    // Add specific reasoning based on constraints
    const keyFactors = [];
    if (userConstraints.timeToMarket === 'fast') keyFactors.push('fast time-to-market');
    if (userConstraints.budgetSensitivity === 'high') keyFactors.push('budget constraints');
    if (userConstraints.teamSize === 'solo') keyFactors.push('solo development');
    if (userConstraints.scalabilityRequirement === 'high') keyFactors.push('high scalability needs');

    if (keyFactors.length > 0) {
      explanation += ` This recommendation prioritizes your ${keyFactors.join(', ')}.`;
    }

    if (runnerUp && Math.abs(winner.score - runnerUp.score) < 1) {
      explanation += ` **${runnerUp.name}** (score: ${runnerUp.score}) is a close second and might be worth considering if your priorities change.`;
    }

    // Add a specific insight based on the winning stack
    switch (winner.key) {
      case 'mern':
        explanation += ` MERN's JavaScript-everywhere approach will minimize context switching and leverage your existing skills.`;
        break;
      case 'django':
        explanation += ` Django's mature ecosystem and built-in features will provide a solid foundation for long-term growth.`;
        break;
      case 'nextjs':
        explanation += ` Next.js + Firebase will get you to market fastest with minimal infrastructure management.`;
        break;
    }

    return explanation;
  }
}