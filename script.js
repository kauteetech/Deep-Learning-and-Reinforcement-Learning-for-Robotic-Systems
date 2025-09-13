/**
 * DeepLearn Interactive - Complete Educational Platform
 * Enhanced version with interactive animations for ALL topics
 */

// Application State Management
class AppState {
  constructor() {
    this.currentTopic = 0;
    this.completedTopics = new Set();
    this.userProgress = 0;
    this.isInitialized = false;
    this.animations = {
      gradientDescent: null,
      neuron: null,
      backprop: null,
      cnn: null,
      hierarchy: null
    };
    this.currentTopicInteracted = false;
  }

  updateProgress() {
    this.userProgress = (this.completedTopics.size / deepLearningTopics.length) * 100;
    this.saveProgress();
  }

  saveProgress() {
    try {
      localStorage.setItem('deeplearn-progress', JSON.stringify({
        completedTopics: Array.from(this.completedTopics),
        userProgress: this.userProgress
      }));
    } catch (error) {
      console.warn('Could not save progress:', error);
    }
  }

  loadProgress() {
    try {
      const saved = localStorage.getItem('deeplearn-progress');
      if (saved) {
        const data = JSON.parse(saved);
        this.completedTopics = new Set(data.completedTopics || []);
        this.userProgress = data.userProgress || 0;
      }
    } catch (error) {
      console.warn('Could not load progress:', error);
    }
  }

  completeTopic(topicId) {
    this.completedTopics.add(topicId);
    this.updateProgress();
  }

  isTopicCompleted(topicId) {
    return this.completedTopics.has(topicId);
  }

  markTopicAsInteracted() {
    this.currentTopicInteracted = true;
  }
}

// Enhanced Deep Learning Topics
const deepLearningTopics = [
  {
    id: 'what-is-deep-learning',
    title: 'What is Deep Learning?',
    level: 'foundation',
    description: 'Discover how deep learning relates to AI and machine learning, with real-world examples.',
    duration: '10 min',
    concepts: [
      'Artificial Intelligence vs Machine Learning vs Deep Learning',
      'Real-world applications (self-driving cars, image recognition)',
      'Why deep learning matters today'
    ],
    interactiveDemo: 'aiMlDlHierarchy',
    hasInteractiveDemo: true
  },
  {
    id: 'neurons-networks',
    title: 'Neurons & Neural Networks',
    level: 'foundation',
    description: 'Learn how artificial neurons mimic brain cells and form networks.',
    duration: '15 min',
    concepts: [
      'Biological vs artificial neurons',
      'Input, weights, bias, activation',
      'Connecting neurons into networks'
    ],
    interactiveDemo: 'neuronSimulator',
    hasInteractiveDemo: true
  },
  {
    id: 'activation-functions',
    title: 'Activation Functions',
    level: 'foundation',
    description: 'Understand ReLU, Sigmoid, and other functions that add non-linearity.',
    duration: '12 min',
    concepts: [
      'Why we need activation functions',
      'ReLU: the most popular choice',
      'Sigmoid, Tanh, and Softmax'
    ],
    interactiveDemo: 'activationVisualizer',
    hasInteractiveDemo: true
  },
  {
    id: 'gradient-descent',
    title: 'Gradient Descent',
    level: 'core',
    description: 'The fundamental algorithm that helps networks find optimal solutions.',
    duration: '16 min',
    concepts: [
      'Finding the minimum of a function',
      'Learning rate: too fast vs too slow',
      'Stochastic gradient descent'
    ],
    interactiveDemo: 'gradientDescentSim',
    hasInteractiveDemo: true
  },
  {
    id: 'backpropagation',
    title: 'Backpropagation',
    level: 'core',
    description: 'How networks learn by propagating errors backward through layers.',
    duration: '20 min',
    concepts: [
      'Forward pass: making predictions',
      'Backward pass: calculating gradients',
      'Chain rule in action'
    ],
    interactiveDemo: 'backpropVisualizer',
    hasInteractiveDemo: true
  },
  {
    id: 'cnns',
    title: 'Convolutional Neural Networks',
    level: 'advanced',
    description: 'Specialized networks for processing images and visual data.',
    duration: '25 min',
    concepts: [
      'Convolution operation',
      'Pooling layers',
      'Feature maps and filters'
    ],
    interactiveDemo: 'cnnVisualizer',
    hasInteractiveDemo: true
  }
];

const appState = new AppState();
let elements = {};

// Initialize Application
function initializeApp() {
  try {
    cacheElements();
    appState.loadProgress();
    renderTopics();
    updateProgressDisplay();
    attachEventListeners();
    showWelcomeMessage();
    appState.isInitialized = true;
  } catch (error) {
    console.error('Failed to initialize app:', error);
    showModalError('Failed to load application. Please refresh the page.');
  }
}

function cacheElements() {
  elements = {
    startLearning: document.getElementById('startLearning'),
    progressFill: document.getElementById('progressFill'),
    completedTopics: document.getElementById('completedTopics'),
    totalTopics: document.getElementById('totalTopics'),
    topicsContainer: document.getElementById('topicsContainer'),
    interactiveDemo: document.getElementById('interactiveDemo'),
    demoContent: document.getElementById('demoContent'),
    closeDemo: document.getElementById('closeDemo'),
    prevDemo: document.getElementById('prevDemo'),
    nextDemo: document.getElementById('nextDemo'),
    loadingOverlay: document.getElementById('loadingOverlay'),
    navToggle: document.querySelector('.nav__toggle')
  };
}

function showWelcomeMessage() {
  if (appState.completedTopics.size === 0) {
    setTimeout(() => {
      showModalError(`🎓 Welcome to Deep Learning Interactive!

📚 6 core concepts with hands-on simulations
🎯 Each topic builds on the previous one
⏱️ Total estimated time: ~90 minutes
✅ Your progress is automatically saved

Ready to start your deep learning journey?`);
    }, 1000);
  } else if (appState.completedTopics.size === deepLearningTopics.length) {
    setTimeout(() => {
      showModalError(`🎉 Welcome Back! Journey Complete!

✅ All ${deepLearningTopics.length} topics mastered
🧠 You understand deep learning fundamentals
🚀 Ready for advanced topics and projects

Keep exploring and building!`);
    }, 500);
  }
}

function renderTopics() {
  if (!elements.topicsContainer) return;
  
  elements.topicsContainer.innerHTML = '';
  elements.totalTopics.textContent = deepLearningTopics.length;
  
  deepLearningTopics.forEach((topic, index) => {
    const topicCard = createTopicCard(topic, index);
    elements.topicsContainer.appendChild(topicCard);
  });
}

function createTopicCard(topic, index) {
  const isCompleted = appState.isTopicCompleted(topic.id);
  const card = document.createElement('article');
  card.className = `topic-card ${isCompleted ? 'topic-card--completed' : ''}`;
  card.setAttribute('data-topic-id', topic.id);
  card.setAttribute('data-topic-index', index);
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
  
  const statusText = isCompleted ? 'Completed ✅' : `${index + 1}/${deepLearningTopics.length}`;
  card.setAttribute('aria-label', `${topic.title}. ${statusText}`);
  
  card.innerHTML = `
    <div class="topic-card__header">
      <span class="topic-card__level topic-card__level--${topic.level}">${topic.level}</span>
      <div class="topic-card__status" aria-hidden="true">
        ${isCompleted ? `
          <svg class="icon__check" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <polyline stroke-linecap="round" stroke-linejoin="round" stroke-width="2" points="20,6 9,17 4,12"/>
          </svg>
        ` : `<span style="font-size: 10px; font-weight: bold;">${index + 1}</span>`}
      </div>
    </div>
    <h4 class="topic-card__title">${topic.title}</h4>
    <p class="topic-card__description">${topic.description}</p>
    <div class="topic-card__duration">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
        <circle stroke-linecap="round" stroke-linejoin="round" stroke-width="2" cx="12" cy="12" r="10"/>
        <polyline stroke-linecap="round" stroke-linejoin="round" stroke-width="2" points="12,6 12,12 16,14"/>
      </svg>
      ${topic.duration}
    </div>
  `;
  
  card.addEventListener('click', () => openTopicDemo(topic, index));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openTopicDemo(topic, index);
    }
  });
  
  return card;
}

function updateProgressDisplay() {
  if (!elements.progressFill || !elements.completedTopics) return;
  
  const completedCount = appState.completedTopics.size;
  const progressPercentage = (completedCount / deepLearningTopics.length) * 100;
  
  elements.progressFill.style.width = `${progressPercentage}%`;
  elements.progressFill.parentElement.setAttribute('aria-valuenow', Math.round(progressPercentage));
  elements.completedTopics.textContent = completedCount;
}

function attachEventListeners() {
  if (elements.startLearning) {
    elements.startLearning.addEventListener('click', () => {
      document.getElementById('topicsGrid').scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    });
  }

  if (elements.navToggle) {
    elements.navToggle.addEventListener('click', toggleMobileNav);
  }
  
  if (elements.closeDemo) {
    elements.closeDemo.addEventListener('click', closeDemoModal);
  }
  
  if (elements.prevDemo) {
    elements.prevDemo.addEventListener('click', () => navigateDemo(-1));
  }
  
  if (elements.nextDemo) {
    elements.nextDemo.addEventListener('click', () => navigateDemo(1));
  }
  
  document.addEventListener('keydown', handleKeyboardShortcuts);
  
  if (elements.interactiveDemo) {
    elements.interactiveDemo.addEventListener('click', (e) => {
      if (e.target === elements.interactiveDemo) {
        closeDemoModal();
      }
    });
  }
}

function toggleMobileNav() {
  let mobileNav = document.getElementById('mobileNav');
  
  if (!mobileNav) {
    mobileNav = document.createElement('nav');
    mobileNav.id = 'mobileNav';
    mobileNav.className = 'mobile-nav';
    mobileNav.innerHTML = `
      <ul class="mobile-nav__list">
        <li><a href="#hero" onclick="closeMobileNav()">Home</a></li>
        <li><a href="#progress" onclick="closeMobileNav()">Progress</a></li>
        <li><a href="#topicsGrid" onclick="closeMobileNav()">Topics</a></li>
      </ul>
    `;
    
    const styles = document.createElement('style');
    styles.textContent = `
      .mobile-nav {
        position: fixed;
        top: 60px;
        right: 0;
        width: 250px;
        height: calc(100vh - 60px);
        background: var(--color-background);
        border-left: 1px solid var(--color-border);
        transform: translateX(100%);
        transition: transform var(--transition-normal);
        z-index: 999;
        box-shadow: -4px 0 10px rgba(0,0,0,0.1);
      }
      .mobile-nav.nav--open { transform: translateX(0); }
      .mobile-nav__list { list-style: none; padding: var(--spacing-lg); }
      .mobile-nav__list li { margin-bottom: var(--spacing-md); }
      .mobile-nav__list a {
        color: var(--color-text-primary);
        text-decoration: none;
        font-weight: 500;
        display: block;
        padding: var(--spacing-sm);
        border-radius: var(--border-radius);
        transition: background-color var(--transition-fast);
      }
      .mobile-nav__list a:hover { background-color: var(--color-background-light); }
    `;
    document.head.appendChild(styles);
    document.body.appendChild(mobileNav);
  }
  
  mobileNav.classList.toggle('nav--open');
  elements.navToggle.setAttribute('aria-expanded', mobileNav.classList.contains('nav--open'));
}

function closeMobileNav() {
  const mobileNav = document.getElementById('mobileNav');
  if (mobileNav) {
    mobileNav.classList.remove('nav--open');
    elements.navToggle.setAttribute('aria-expanded', 'false');
  }
}

function handleKeyboardShortcuts(e) {
  if (e.key === 'Escape' && elements.interactiveDemo && elements.interactiveDemo.style.display !== 'none') {
    closeDemoModal();
  }
  
  if (elements.interactiveDemo && elements.interactiveDemo.style.display !== 'none') {
    if (e.key === 'ArrowLeft') navigateDemo(-1);
    if (e.key === 'ArrowRight') navigateDemo(1);
  }
}

async function openTopicDemo(topic, index) {
  try {
    appState.currentTopic = index;
    appState.currentTopicInteracted = false;
    
    elements.interactiveDemo.style.display = 'flex';
    document.getElementById('demo-title').textContent = topic.title;
    
    await loadDemoContent(topic);
    updateDemoNavigation();
    
    elements.closeDemo.focus();
  } catch (error) {
    console.error('Failed to open demo:', error);
    showModalError('Failed to load demo. Please try again.');
  }
}

async function loadDemoContent(topic) {
  const demoGenerators = {
    aiMlDlHierarchy: generateAIMlDlDemo,
    neuronSimulator: generateNeuronDemo,
    activationVisualizer: generateActivationDemo,
    gradientDescentSim: generateGradientDescentDemo,
    backpropVisualizer: generateBackpropDemo,
    cnnVisualizer: generateCNNDemo
  };
  
  const generator = demoGenerators[topic.interactiveDemo];
  if (generator && topic.hasInteractiveDemo) {
    elements.demoContent.innerHTML = await generator(topic);
    initializeDemoInteractions(topic.interactiveDemo);
  } else {
    elements.demoContent.innerHTML = generateGenericDemo(topic);
  }
}

// ============================================================================
// INTERACTIVE DEMO GENERATORS - ALL FULLY FUNCTIONAL!
// ============================================================================

/**
 * 1. AI/ML/DL Hierarchy Demo - Enhanced with More Animation
 */
function generateAIMlDlDemo(topic) {
  return `
    <div class="concept-hierarchy">
      <h4>🎯 Understanding AI, ML, and Deep Learning</h4>
      <div class="hierarchy-visual">
        <div class="hierarchy-level hierarchy-level--ai" onclick="highlightLevel('ai')" data-level="ai">
          <div class="level-icon">🤖</div>
          <h5>Artificial Intelligence</h5>
          <p>Making machines smart like humans</p>
          <div class="hierarchy-examples">
            <span>Game playing</span><span>Expert systems</span><span>Robotics</span>
          </div>
          <div class="level-stats">Broadest field • Since 1950s</div>
        </div>
        <div class="hierarchy-level hierarchy-level--ml" onclick="highlightLevel('ml')" data-level="ml">
          <div class="level-icon">📊</div>
          <h5>Machine Learning</h5>
          <p>Learning patterns from data</p>
          <div class="hierarchy-examples">
            <span>Email spam</span><span>Recommendations</span><span>Fraud detection</span>
          </div>
          <div class="level-stats">Subset of AI • Data-driven</div>
        </div>
        <div class="hierarchy-level hierarchy-level--dl" onclick="highlightLevel('dl')" data-level="dl">
          <div class="level-icon">🧠</div>
          <h5>Deep Learning</h5>
          <p>Neural networks with many layers</p>
          <div class="hierarchy-examples">
            <span>Image recognition</span><span>Voice assistants</span><span>Self-driving</span>
          </div>
          <div class="level-stats">Subset of ML • Neural networks</div>
        </div>
      </div>
      
      <div class="interactive-elements">
        <button class="demo-btn" onclick="animateHierarchyFlow()">🎬 Animate Relationships</button>
        <button class="demo-btn" onclick="showRealExamples()">🌟 Real Examples</button>
        <button class="demo-btn" onclick="compareComplexity()">📈 Compare Complexity</button>
        <button class="demo-btn completion-trigger" onclick="markTopicComplete()">
          ✅ I Understand the Hierarchy
        </button>
      </div>
      
      <div class="status-message" id="hierarchyStatus">
        Click on the sections above to explore! Try the animations to see how they relate.
      </div>
    </div>
    
    <style>
      .concept-hierarchy { padding: 20px; }
      .hierarchy-visual { 
        display: flex; flex-direction: column; gap: 20px; 
        margin: 25px 0; position: relative; 
      }
      .hierarchy-level { 
        padding: 25px; border-radius: 15px; border: 3px solid #ddd; 
        transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); 
        cursor: pointer; position: relative; overflow: hidden;
        background: linear-gradient(135deg, rgba(255,255,255,0.9), rgba(255,255,255,0.7));
      }
      .hierarchy-level::before {
        content: ''; position: absolute; top: 0; left: 0; right: 0; bottom: 0;
        background: linear-gradient(45deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%);
        transform: translateX(-100%); transition: transform 0.6s ease;
      }
      .hierarchy-level:hover::before { transform: translateX(100%); }
      
      .hierarchy-level--ai { 
        border-color: #FF6B6B; 
        background: linear-gradient(135deg, rgba(255, 107, 107, 0.15), rgba(255, 107, 107, 0.05)); 
      }
      .hierarchy-level--ml { 
        border-color: #4ECDC4; margin-left: 40px;
        background: linear-gradient(135deg, rgba(78, 205, 196, 0.15), rgba(78, 205, 196, 0.05)); 
      }
      .hierarchy-level--dl { 
        border-color: #4B7BFF; margin-left: 80px; 
        background: linear-gradient(135deg, rgba(75, 123, 255, 0.15), rgba(75, 123, 255, 0.05)); 
      }
      
      .hierarchy-level:hover { 
        transform: translateY(-8px) scale(1.02); 
        box-shadow: 0 15px 35px rgba(0,0,0,0.2); 
      }
      .hierarchy-level--highlighted { 
        transform: scale(1.05) translateY(-10px) !important; 
        box-shadow: 0 20px 40px rgba(0,0,0,0.3) !important;
        border-width: 4px !important;
        z-index: 10;
      }
      
      .level-icon { 
        font-size: 48px; float: right; 
        animation: float 3s ease-in-out infinite; 
      }
      @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
      }
      
      .level-stats {
        position: absolute; bottom: 10px; right: 15px;
        font-size: 11px; color: #666; font-weight: 500;
        opacity: 0.8;
      }
      
      .hierarchy-examples { 
        display: flex; gap: 10px; flex-wrap: wrap; margin: 15px 0 10px 0; 
      }
      .hierarchy-examples span { 
        padding: 8px 16px; background: rgba(0,0,0,0.08); border-radius: 20px; 
        font-size: 12px; font-weight: 500; transition: all 0.3s ease;
        border: 1px solid transparent;
      }
      .hierarchy-examples span:hover { 
        background: rgba(0,0,0,0.15); transform: translateY(-2px); 
        border-color: rgba(0,0,0,0.2);
      }
      
      .demo-btn { 
        background: #4B7BFF; color: white; border: none; 
        padding: 14px 28px; border-radius: 10px; cursor: pointer; 
        margin: 8px; transition: all 0.3s ease; font-weight: 600;
        box-shadow: 0 4px 15px rgba(75, 123, 255, 0.3);
      }
      .demo-btn:hover { 
        background: #3B6BEF; transform: translateY(-3px); 
        box-shadow: 0 8px 25px rgba(75, 123, 255, 0.4);
      }
      .completion-trigger { background: #4CAF50 !important; }
      .completion-trigger:hover { background: #45a049 !important; }
      
      .status-message { 
        margin-top: 30px; padding: 25px; background: linear-gradient(135deg, #e3f2fd, #f8f9fa); 
        border-radius: 12px; text-align: center; font-weight: 500; 
        border-left: 5px solid #4B7BFF; position: relative;
        box-shadow: 0 4px 15px rgba(0,0,0,0.1);
      }
      .interactive-elements { text-align: center; margin: 30px 0; }
      
      .hierarchy-level h5 { margin: 15px 0 10px 0; font-size: 24px; }
      .hierarchy-level p { font-size: 16px; color: #555; margin-bottom: 15px; }
    </style>
  `;
}

/**
 * 2. Interactive Neuron Simulator - FULLY FUNCTIONAL
 */
function generateNeuronDemo(topic) {
  return `
    <div class="neuron-demo">
      <h4>🧠 Interactive Neuron Simulator</h4>
      <div class="demo-container">
        <div class="neuron-visualization">
          <div class="neuron-inputs">
            <div class="input-group">
              <label>Input 1: <span id="input1Value">0.5</span></label>
              <input type="range" id="input1" min="-2" max="2" step="0.1" value="0.5" oninput="updateNeuron()">
            </div>
            <div class="input-group">
              <label>Input 2: <span id="input2Value">1.0</span></label>
              <input type="range" id="input2" min="-2" max="2" step="0.1" value="1.0" oninput="updateNeuron()">
            </div>
            <div class="input-group">
              <label>Input 3: <span id="input3Value">-0.5</span></label>
              <input type="range" id="input3" min="-2" max="2" step="0.1" value="-0.5" oninput="updateNeuron()">
            </div>
          </div>
          
          <div class="neuron-weights">
            <div class="weight-group">
              <label>Weight 1: <span id="weight1Value">0.8</span></label>
              <input type="range" id="weight1" min="-2" max="2" step="0.1" value="0.8" oninput="updateNeuron()">
            </div>
            <div class="weight-group">
              <label>Weight 2: <span id="weight2Value">-0.3</span></label>
              <input type="range" id="weight2" min="-2" max="2" step="0.1" value="-0.3" oninput="updateNeuron()">
            </div>
            <div class="weight-group">
              <label>Weight 3: <span id="weight3Value">1.2</span></label>
              <input type="range" id="weight3" min="-2" max="2" step="0.1" value="1.2" oninput="updateNeuron()">
            </div>
            <div class="weight-group">
              <label>Bias: <span id="biasValue">0.0</span></label>
              <input type="range" id="bias" min="-2" max="2" step="0.1" value="0.0" oninput="updateNeuron()">
            </div>
          </div>
          
          <div class="neuron-body">
            <canvas id="neuronCanvas" width="600" height="400"></canvas>
          </div>
          
          <div class="activation-controls">
            <label>Activation Function:</label>
            <select id="activationFunction" onchange="updateNeuron()">
              <option value="sigmoid">Sigmoid</option>
              <option value="relu" selected>ReLU</option>
              <option value="tanh">Tanh</option>
              <option value="linear">Linear</option>
            </select>
            <button class="demo-btn" onclick="randomizeNeuron()">🎲 Randomize</button>
            <button class="demo-btn completion-trigger" onclick="markTopicComplete()">✅ I Understand Neurons</button>
          </div>
        </div>
        
        <div class="neuron-info">
          <h5>Current Calculation:</h5>
          <div class="calculation" id="neuronCalculation">
            Loading...
          </div>
          <div class="output-display">
            <div class="output-label">Neuron Output:</div>
            <div class="output-value" id="neuronOutput">0.00</div>
          </div>
          
          <div class="learning-guide">
            <h6>💡 Try This:</h6>
            <ul>
              <li>🎛️ Adjust inputs and weights to see how output changes</li>
              <li>⚖️ Notice how bias shifts the activation</li>
              <li>📈 Try different activation functions</li>
              <li>🎲 Use randomize to explore various combinations</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    
    <style>
      .neuron-demo { padding: 20px; }
      .demo-container { 
        display: grid; grid-template-columns: 2fr 1fr; gap: 25px; 
        background: #f8f9fa; padding: 25px; border-radius: 15px; 
      }
      .neuron-inputs, .neuron-weights { 
        background: white; padding: 20px; border-radius: 12px; 
        margin-bottom: 20px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      }
      .input-group, .weight-group { 
        margin-bottom: 15px; display: flex; align-items: center; justify-content: space-between; 
      }
      .input-group label, .weight-group label { 
        flex: 1; font-weight: 500; 
      }
      .input-group input, .weight-group input { 
        flex: 2; margin-left: 15px; 
      }
      #neuronCanvas { 
        border: 2px solid #ddd; border-radius: 10px; background: white; 
        box-shadow: 0 4px 15px rgba(0,0,0,0.1); width: 100%;
      }
      .activation-controls { 
        background: white; padding: 20px; border-radius: 12px; 
        margin-top: 20px; text-align: center; 
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      }
      .activation-controls select { 
        padding: 8px 15px; border-radius: 6px; border: 1px solid #ddd; 
        margin: 0 15px; font-size: 14px;
      }
      .neuron-info { 
        background: white; padding: 20px; border-radius: 12px; 
        box-shadow: 0 2px 10px rgba(0,0,0,0.1); height: fit-content;
      }
      .calculation { 
        background: #f0f7ff; padding: 15px; border-radius: 8px; 
        font-family: 'Courier New', monospace; margin: 10px 0; 
        border-left: 4px solid #4B7BFF; line-height: 1.6;
      }
      .output-display { 
        text-align: center; margin: 20px 0; padding: 20px; 
        background: linear-gradient(135deg, #4B7BFF, #6B8FFF); 
        border-radius: 12px; color: white; 
      }
      .output-label { font-size: 14px; opacity: 0.9; margin-bottom: 5px; }
      .output-value { font-size: 32px; font-weight: bold; }
      .learning-guide { 
        margin-top: 20px; padding: 15px; background: #f0f7ff; 
        border-radius: 8px; border-left: 4px solid #4B7BFF; 
      }
      .learning-guide ul { margin: 10px 0; padding-left: 20px; }
      .learning-guide li { margin: 6px 0; font-size: 14px; }
      .demo-btn { 
        background: #4B7BFF; color: white; border: none; 
        padding: 10px 20px; border-radius: 8px; cursor: pointer; 
        margin: 5px; transition: all 0.2s ease; font-weight: 500;
      }
      .demo-btn:hover { 
        background: #3B6BEF; transform: translateY(-2px); 
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
      }
      .completion-trigger { background: #4CAF50 !important; }
      .completion-trigger:hover { background: #45a049 !important; }
      @media (max-width: 768px) { 
        .demo-container { grid-template-columns: 1fr; }
      }
    </style>
  `;
}

/**
 * 3. Interactive Activation Functions Visualizer
 */
function generateActivationDemo(topic) {
  return `
    <div class="activation-demo">
      <h4>⚡ Interactive Activation Functions</h4>
      <div class="demo-container">
        <div class="function-visualization">
          <canvas id="activationCanvas" width="500" height="400"></canvas>
          <div class="function-controls">
            <div class="function-selector">
              <button class="function-btn active" data-function="sigmoid" onclick="selectFunction('sigmoid')">
                Sigmoid σ(x)
              </button>
              <button class="function-btn" data-function="relu" onclick="selectFunction('relu')">
                ReLU
              </button>
              <button class="function-btn" data-function="tanh" onclick="selectFunction('tanh')">
                Tanh
              </button>
              <button class="function-btn" data-function="leaky_relu" onclick="selectFunction('leaky_relu')">
                Leaky ReLU
              </button>
            </div>
            
            <div class="parameter-controls" id="parameterControls">
              <!-- Dynamic parameter controls will be inserted here -->
            </div>
            
            <div class="test-input">
              <label>Test Input: <span id="testInputValue">0.0</span></label>
              <input type="range" id="testInput" min="-5" max="5" step="0.1" value="0" oninput="updateActivationDemo()">
              <div class="input-indicator" id="inputIndicator"></div>
            </div>
            
            <button class="demo-btn completion-trigger" onclick="markTopicComplete()">
              ✅ I Understand Activation Functions
            </button>
          </div>
        </div>
        
        <div class="function-info">
          <div class="function-details" id="functionDetails">
            <h5>Sigmoid Function</h5>
            <div class="formula">σ(x) = 1 / (1 + e^(-x))</div>
            <div class="properties">
              <div><strong>Range:</strong> (0, 1)</div>
              <div><strong>Use Case:</strong> Output layer for binary classification</div>
              <div><strong>Problem:</strong> Vanishing gradient</div>
            </div>
          </div>
          
          <div class="current-output">
            <div class="output-label">f(x) =</div>
            <div class="output-value" id="activationOutput">0.500</div>
          </div>
          
          <div class="learning-guide">
            <h6>💡 Explore:</h6>
            <ul>
              <li>🎛️ Try different functions and see their shapes</li>
              <li>📊 Move the test input slider to see outputs</li>
              <li>📈 Notice how ReLU solves vanishing gradients</li>
              <li>🔄 Compare smooth vs sharp activation functions</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    
    <style>
      .activation-demo { padding: 20px; }
      .demo-container { 
        display: grid; grid-template-columns: 2fr 1fr; gap: 25px; 
        background: #f8f9fa; padding: 25px; border-radius: 15px; 
      }
      .function-visualization { text-align: center; }
      #activationCanvas { 
        border: 2px solid #ddd; border-radius: 12px; background: white; 
        margin-bottom: 20px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);
      }
      .function-selector { 
        display: grid; grid-template-columns: repeat(2, 1fr); 
        gap: 10px; margin-bottom: 20px; 
      }
      .function-btn { 
        padding: 12px 8px; border: 2px solid #ddd; background: white; 
        border-radius: 8px; cursor: pointer; transition: all 0.3s ease;
        font-weight: 500; font-size: 14px;
      }
      .function-btn:hover { border-color: #4B7BFF; background: #f0f7ff; }
      .function-btn.active { 
        border-color: #4B7BFF; background: #4B7BFF; color: white; 
        box-shadow: 0 4px 12px rgba(75, 123, 255, 0.3);
      }
      .test-input { 
        background: white; padding: 15px; border-radius: 10px; 
        margin-bottom: 15px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      }
      .test-input label { 
        display: block; margin-bottom: 10px; font-weight: 500; 
      }
      .input-indicator { 
        margin-top: 10px; text-align: center; font-weight: bold; 
        color: #4B7BFF; font-size: 18px; 
      }
      .function-info { 
        background: white; padding: 20px; border-radius: 12px; 
        box-shadow: 0 2px 10px rgba(0,0,0,0.1); height: fit-content;
      }
      .formula { 
        background: #f0f7ff; padding: 12px; border-radius: 8px; 
        font-family: 'Courier New', monospace; margin: 10px 0; 
        text-align: center; font-size: 16px; font-weight: bold;
      }
      .properties { margin: 15px 0; }
      .properties div { 
        padding: 8px 0; border-bottom: 1px solid #eee; 
      }
      .current-output { 
        text-align: center; margin: 20px 0; padding: 20px; 
        background: linear-gradient(135deg, #4B7BFF, #6B8FFF); 
        border-radius: 12px; color: white; 
      }
      .output-label { font-size: 16px; opacity: 0.9; margin-bottom: 8px; }
      .output-value { font-size: 28px; font-weight: bold; }
      .learning-guide { 
        margin-top: 20px; padding: 15px; background: #f0f7ff; 
        border-radius: 8px; border-left: 4px solid #4B7BFF; 
      }
      .learning-guide ul { margin: 10px 0; padding-left: 20px; }
      .learning-guide li { margin: 6px 0; font-size: 14px; }
      .completion-trigger { 
        background: #4CAF50 !important; color: white; border: none; 
        padding: 14px 24px; border-radius: 8px; cursor: pointer; 
        font-weight: 600; transition: all 0.2s ease; width: 100%;
      }
      .completion-trigger:hover { 
        background: #45a049 !important; transform: translateY(-2px); 
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
      }
      @media (max-width: 768px) { 
        .demo-container { grid-template-columns: 1fr; }
        .function-selector { grid-template-columns: 1fr; }
      }
    </style>
  `;
}

/**
 * 4. Gradient Descent Demo - ENHANCED VERSION
 */
function generateGradientDescentDemo(topic) {
  return `
    <div class="gradient-demo">
      <h4>🎯 Interactive Gradient Descent Optimizer</h4>
      <div class="demo-container">
        <div class="visualization">
          <canvas id="gradientCanvas" width="500" height="400"></canvas>
          <div class="controls">
            <div class="control-group">
              <label>Learning Rate: <span id="lrValue">0.1</span></label>
              <input type="range" id="learningRate" min="0.01" max="0.5" value="0.1" step="0.01" oninput="updateGradientDemo()">
            </div>
            <div class="control-group">
              <label>Function Type:</label>
              <select id="functionType" onchange="changeLossFunction()">
                <option value="quadratic">Quadratic (x²)</option>
                <option value="complex">Complex (x⁴ - 2x² + x)</option>
                <option value="noisy">Noisy Quadratic</option>
              </select>
            </div>
            <div class="button-group">
              <button class="demo-btn" onclick="startGradientDescent()">🚀 Start Descent</button>
              <button class="demo-btn" onclick="resetGradientDemo()">🔄 Reset</button>
              <button class="demo-btn" onclick="stepGradientDescent()">👣 Single Step</button>
              <button class="demo-btn completion-trigger" onclick="markTopicComplete()">✅ Optimization Mastered</button>
            </div>
          </div>
        </div>
        <div class="status-panel">
          <h5>Optimization Status:</h5>
          <div class="status-grid">
            <div>Position: <span id="currentPosition">(-2.0, 4.0)</span></div>
            <div>Loss: <span id="currentLoss">4.0</span></div>
            <div>Step: <span id="currentStep">0</span></div>
            <div>Gradient: <span id="currentGradient">-4.0</span></div>
          </div>
          <div id="convergenceStatus" class="convergence-msg">Ready to start optimization!</div>
          
          <div class="learning-guide">
            <h6>💡 Learning Guide:</h6>
            <ul>
              <li>🎛️ Try learning rates: 0.01 (slow), 0.1 (good), 0.4 (fast)</li>
              <li>🎯 Watch the ball find the minimum point</li>
              <li>📊 Red path shows the optimization journey</li>
              <li>⚡ High learning rate might overshoot!</li>
              <li>🔄 Try different function types</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    
    <style>
      .gradient-demo { padding: 20px; }
      .demo-container { 
        display: grid; grid-template-columns: 2fr 1fr; gap: 25px; 
        background: #f8f9fa; padding: 25px; border-radius: 15px; 
      }
      .visualization { text-align: center; }
      #gradientCanvas { 
        border: 2px solid #ddd; border-radius: 12px; background: white; 
        margin-bottom: 25px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);
      }
      .controls { background: white; padding: 20px; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
      .control-group { 
        margin-bottom: 20px; display: flex; flex-direction: column; gap: 8px; 
      }
      .control-group label { font-weight: 500; }
      .control-group input, .control-group select { 
        padding: 8px; border-radius: 6px; border: 1px solid #ddd; 
      }
      .button-group { 
        display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 20px; 
      }
      .status-panel { 
        background: white; padding: 20px; border-radius: 12px; 
        box-shadow: 0 2px 10px rgba(0,0,0,0.1); height: fit-content;
      }
      .status-grid { 
        display: grid; grid-template-columns: 1fr 1fr; gap: 15px; 
        margin: 15px 0; 
      }
      .status-grid div { 
        padding: 10px; background: #f0f7ff; border-radius: 6px; 
        font-size: 14px; text-align: center; 
      }
      .convergence-msg { 
        margin: 20px 0; padding: 15px; background: #e3f2fd; 
        border-radius: 8px; text-align: center; font-weight: 500; 
        border-left: 4px solid #4B7BFF;
      }
      .learning-guide { 
        margin-top: 25px; padding: 15px; background: #f0f7ff; 
        border-radius: 8px; border-left: 4px solid #4B7BFF; 
      }
      .learning-guide ul { margin: 10px 0; padding-left: 20px; }
      .learning-guide li { margin: 8px 0; font-size: 14px; }
      .demo-btn { 
        background: #4B7BFF; color: white; border: none; 
        padding: 12px 8px; border-radius: 8px; cursor: pointer; 
        transition: all 0.2s ease; font-weight: 500; font-size: 13px;
      }
      .demo-btn:hover { 
        background: #3B6BEF; transform: translateY(-2px); 
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
      }
      .completion-trigger { background: #4CAF50 !important; grid-column: 1 / -1; }
      .completion-trigger:hover { background: #45a049 !important; }
      @media (max-width: 768px) { 
        .demo-container { grid-template-columns: 1fr; }
        .button-group { grid-template-columns: 1fr; }
      }
    </style>
  `;
}

/**
 * 5. Interactive Backpropagation Visualizer
 */
function generateBackpropDemo(topic) {
  return `
    <div class="backprop-demo">
      <h4>🔄 Interactive Backpropagation Visualizer</h4>
      <div class="demo-container">
        <div class="network-visualization">
          <canvas id="backpropCanvas" width="600" height="450"></canvas>
          <div class="backprop-controls">
            <div class="phase-controls">
              <button class="phase-btn active" data-phase="forward" onclick="selectPhase('forward')">
                Forward Pass →
              </button>
              <button class="phase-btn" data-phase="backward" onclick="selectPhase('backward')">
                ← Backward Pass
              </button>
              <button class="phase-btn" data-phase="both" onclick="selectPhase('both')">
                🔄 Both Phases
              </button>
            </div>
            
            <div class="input-controls">
              <label>Target Output: <span id="targetValue">1.0</span></label>
              <input type="range" id="targetOutput" min="0" max="1" step="0.1" value="1.0" oninput="updateBackpropDemo()">
            </div>
            
            <div class="animation-controls">
              <button class="demo-btn" onclick="runForwardPass()">▶️ Run Forward</button>
              <button class="demo-btn" onclick="runBackwardPass()">◀️ Run Backward</button>
              <button class="demo-btn" onclick="runFullBackprop()">🔄 Full Backprop</button>
              <button class="demo-btn" onclick="stepByStep()">👣 Step by Step</button>
            </div>
            
            <button class="demo-btn completion-trigger" onclick="markTopicComplete()">
              ✅ I Understand Backpropagation
            </button>
          </div>
        </div>
        
        <div class="backprop-info">
          <div class="phase-info" id="phaseInfo">
            <h5>Forward Pass</h5>
            <div class="phase-description">
              Computing predictions from inputs to output
            </div>
          </div>
          
          <div class="computation-details">
            <h6>Current Computation:</h6>
            <div class="computation" id="backpropCalculation">
              Input → Hidden → Output
            </div>
          </div>
          
          <div class="error-display">
            <div class="error-label">Current Error:</div>
            <div class="error-value" id="backpropError">0.00</div>
          </div>
          
          <div class="learning-guide">
            <h6>💡 Understanding Backprop:</h6>
            <ul>
              <li>➡️ Forward: Input flows to output (prediction)</li>
              <li>⬅️ Backward: Error flows back to update weights</li>
              <li>🎯 Goal: Minimize difference between prediction and target</li>
              <li>🔗 Chain rule connects all layers together</li>
              <li>🔄 Repeat until network learns the pattern</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    
    <style>
      .backprop-demo { padding: 20px; }
      .demo-container { 
        display: grid; grid-template-columns: 2fr 1fr; gap: 25px; 
        background: #f8f9fa; padding: 25px; border-radius: 15px; 
      }
      .network-visualization { text-align: center; }
      #backpropCanvas { 
        border: 2px solid #ddd; border-radius: 12px; background: white; 
        margin-bottom: 25px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);
      }
      .backprop-controls { 
        background: white; padding: 20px; border-radius: 12px; 
        box-shadow: 0 2px 10px rgba(0,0,0,0.1); 
      }
      .phase-controls { 
        display: grid; grid-template-columns: repeat(3, 1fr); 
        gap: 8px; margin-bottom: 20px; 
      }
      .phase-btn { 
        padding: 10px 8px; border: 2px solid #ddd; background: white; 
        border-radius: 8px; cursor: pointer; transition: all 0.3s ease;
        font-weight: 500; font-size: 13px;
      }
      .phase-btn:hover { border-color: #4B7BFF; background: #f0f7ff; }
      .phase-btn.active { 
        border-color: #4B7BFF; background: #4B7BFF; color: white; 
        box-shadow: 0 2px 8px rgba(75, 123, 255, 0.3);
      }
      .input-controls { 
        background: #f0f7ff; padding: 15px; border-radius: 8px; 
        margin-bottom: 20px; 
      }
      .input-controls label { 
        display: block; margin-bottom: 10px; font-weight: 500; 
      }
      .animation-controls { 
        display: grid; grid-template-columns: repeat(2, 1fr); 
        gap: 8px; margin-bottom: 20px; 
      }
      .backprop-info { 
        background: white; padding: 20px; border-radius: 12px; 
        box-shadow: 0 2px 10px rgba(0,0,0,0.1); height: fit-content;
      }
      .phase-description { 
        background: #f0f7ff; padding: 12px; border-radius: 8px; 
        margin: 10px 0; font-style: italic; 
      }
      .computation { 
        background: #f0f7ff; padding: 15px; border-radius: 8px; 
        font-family: 'Courier New', monospace; margin: 10px 0; 
        border-left: 4px solid #4B7BFF; line-height: 1.6;
        font-size: 14px;
      }
      .error-display { 
        text-align: center; margin: 20px 0; padding: 20px; 
        background: linear-gradient(135deg, #FF6B6B, #FF8E8E); 
        border-radius: 12px; color: white; 
      }
      .error-label { font-size: 14px; opacity: 0.9; margin-bottom: 5px; }
      .error-value { font-size: 24px; font-weight: bold; }
      .learning-guide { 
        margin-top: 20px; padding: 15px; background: #f0f7ff; 
        border-radius: 8px; border-left: 4px solid #4B7BFF; 
      }
      .learning-guide ul { margin: 10px 0; padding-left: 20px; }
      .learning-guide li { margin: 6px 0; font-size: 14px; }
      .demo-btn { 
        background: #4B7BFF; color: white; border: none; 
        padding: 10px 8px; border-radius: 6px; cursor: pointer; 
        transition: all 0.2s ease; font-weight: 500; font-size: 12px;
      }
      .demo-btn:hover { 
        background: #3B6BEF; transform: translateY(-2px); 
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
      }
      .completion-trigger { 
        background: #4CAF50 !important; grid-column: 1 / -1; 
        padding: 14px; font-size: 14px; margin-top: 15px;
      }
      .completion-trigger:hover { background: #45a049 !important; }
      @media (max-width: 768px) { 
        .demo-container { grid-template-columns: 1fr; }
        .phase-controls, .animation-controls { grid-template-columns: 1fr; }
      }
    </style>
  `;
}

/**
 * 6. Interactive CNN Visualizer
 */
function generateCNNDemo(topic) {
  return `
    <div class="cnn-demo">
      <h4>🖼️ Interactive CNN Visualizer</h4>
      <div class="demo-container">
        <div class="cnn-visualization">
          <div class="input-image">
            <h6>Input Image (5x5)</h6>
            <div class="image-grid" id="imageGrid">
              <!-- Dynamic 5x5 grid will be generated -->
            </div>
            <div class="image-controls">
              <button class="demo-btn" onclick="loadSampleImage('edge')">📐 Edge Pattern</button>
              <button class="demo-btn" onclick="loadSampleImage('corner')">📐 Corner Pattern</button>
              <button class="demo-btn" onclick="loadSampleImage('random')">🎲 Random</button>
            </div>
          </div>
          
          <div class="operation-arrow">→</div>
          
          <div class="filter-section">
            <h6>Filter/Kernel (3x3)</h6>
            <div class="filter-grid" id="filterGrid">
              <!-- Dynamic 3x3 filter grid -->
            </div>
            <div class="filter-controls">
              <button class="demo-btn" onclick="loadFilter('edge')">Edge Detector</button>
              <button class="demo-btn" onclick="loadFilter('blur')">Blur Filter</button>
              <button class="demo-btn" onclick="loadFilter('sharpen')">Sharpen</button>
            </div>
          </div>
          
          <div class="operation-arrow">→</div>
          
          <div class="output-section">
            <h6>Feature Map (3x3)</h6>
            <div class="output-grid" id="outputGrid">
              <!-- Dynamic 3x3 output grid -->
            </div>
            <div class="pooling-section">
              <h6>After Max Pooling</h6>
              <div class="pooled-output" id="pooledOutput">
                <!-- 2x2 pooled result -->
              </div>
            </div>
          </div>
          
          <div class="cnn-controls">
            <button class="demo-btn" onclick="performConvolution()">🔄 Run Convolution</button>
            <button class="demo-btn" onclick="animateConvolution()">🎬 Animate Process</button>
            <button class="demo-btn completion-trigger" onclick="markTopicComplete()">✅ CNN Mastered</button>
          </div>
        </div>
        
        <div class="cnn-info">
          <div class="operation-details">
            <h5>Convolution Operation</h5>
            <div class="step-description" id="stepDescription">
              Click "Run Convolution" to see how filters detect features
            </div>
          </div>
          
          <div class="computation-display">
            <h6>Current Computation:</h6>
            <div class="computation" id="convolutionCalc">
              Select a position to see calculation
            </div>
          </div>
          
          <div class="learning-guide">
            <h6>💡 CNN Concepts:</h6>
            <ul>
              <li>🔍 Filters slide across the image to detect features</li>
              <li>📊 Each filter creates a feature map</li>
              <li>🎯 Edge detectors find edges, blur filters smooth</li>
              <li>📉 Pooling reduces size while keeping important info</li>
              <li>🏗️ Multiple layers detect complex patterns</li>
            </ul>
          </div>
          
          <div class="filter-explanation">
            <h6>Current Filter Type:</h6>
            <div class="filter-info" id="filterInfo">
              <strong>Edge Detector:</strong> Highlights edges and boundaries in the image
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <style>
      .cnn-demo { padding: 20px; }
      .demo-container { 
        display: grid; grid-template-columns: 2fr 1fr; gap: 25px; 
        background: #f8f9fa; padding: 25px; border-radius: 15px; 
      }
      .cnn-visualization { 
        display: flex; flex-wrap: wrap; justify-content: space-between; 
        align-items: flex-start; gap: 20px; 
      }
      .input-image, .filter-section, .output-section { 
        background: white; padding: 20px; border-radius: 12px; 
        box-shadow: 0 2px 10px rgba(0,0,0,0.1); text-align: center;
        flex: 1; min-width: 150px;
      }
      .image-grid, .filter-grid, .output-grid { 
        display: grid; grid-template-columns: repeat(5, 1fr); 
        gap: 2px; margin: 15px 0; justify-content: center;
      }
      .filter-grid { grid-template-columns: repeat(3, 1fr); }
      .output-grid { grid-template-columns: repeat(3, 1fr); }
      
      .grid-cell { 
        width: 25px; height: 25px; border: 1px solid #ddd; 
        display: flex; align-items: center; justify-content: center; 
        font-size: 10px; font-weight: bold; cursor: pointer;
        transition: all 0.2s ease;
      }
      .grid-cell:hover { border-color: #4B7BFF; transform: scale(1.1); }
      .grid-cell.active { background: #4B7BFF; color: white; }
      
      .pooled-output { 
        display: grid; grid-template-columns: repeat(2, 1fr); 
        gap: 3px; margin: 10px auto; width: fit-content; 
      }
      .pooled-cell { 
        width: 35px; height: 35px; border: 2px solid #4CAF50; 
        display: flex; align-items: center; justify-content: center; 
        font-weight: bold; background: #e8f5e8; border-radius: 4px;
      }
      
      .operation-arrow { 
        font-size: 24px; font-weight: bold; color: #4B7BFF; 
        align-self: center; 
      }
      
      .image-controls, .filter-controls { 
        display: flex; gap: 5px; justify-content: center; 
        margin-top: 10px; flex-wrap: wrap; 
      }
      .cnn-controls { 
        width: 100%; text-align: center; margin-top: 25px; 
        display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;
      }
      
      .cnn-info { 
        background: white; padding: 20px; border-radius: 12px; 
        box-shadow: 0 2px 10px rgba(0,0,0,0.1); height: fit-content;
      }
      .step-description { 
        background: #f0f7ff; padding: 15px; border-radius: 8px; 
        margin: 10px 0; font-style: italic; 
      }
      .computation { 
        background: #f0f7ff; padding: 15px; border-radius: 8px; 
        font-family: 'Courier New', monospace; margin: 10px 0; 
        border-left: 4px solid #4B7BFF; line-height: 1.6; font-size: 12px;
      }
      .filter-info { 
        background: #fff3e0; padding: 12px; border-radius: 8px; 
        border-left: 4px solid #FF9800; margin-top: 10px; 
      }
      .learning-guide { 
        margin: 20px 0; padding: 15px; background: #f0f7ff; 
        border-radius: 8px; border-left: 4px solid #4B7BFF; 
      }
      .learning-guide ul { margin: 10px 0; padding-left: 20px; }
      .learning-guide li { margin: 6px 0; font-size: 14px; }
      .demo-btn { 
        background: #4B7BFF; color: white; border: none; 
        padding: 8px 12px; border-radius: 6px; cursor: pointer; 
        transition: all 0.2s ease; font-weight: 500; font-size: 11px;
        margin: 2px;
      }
      .demo-btn:hover { 
        background: #3B6BEF; transform: translateY(-2px); 
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
      }
      .completion-trigger { 
        background: #4CAF50 !important; padding: 12px 20px; font-size: 14px; 
      }
      .completion-trigger:hover { background: #45a049 !important; }
      
      @media (max-width: 768px) { 
        .demo-container { grid-template-columns: 1fr; }
        .cnn-visualization { flex-direction: column; }
        .operation-arrow { transform: rotate(90deg); }
      }
    </style>
  `;
}

// ============================================================================
// INTERACTIVE DEMO INITIALIZATION AND CONTROL FUNCTIONS
// ============================================================================

function initializeDemoInteractions(demoType) {
  try {
    setTimeout(() => {
      switch(demoType) {
        case 'gradientDescentSim':
          initGradientCanvas();
          updateGradientDemo();
          break;
        case 'neuronSimulator':
          initNeuronCanvas();
          updateNeuron();
          break;
        case 'activationVisualizer':
          initActivationCanvas();
          updateActivationDemo();
          break;
        case 'backpropVisualizer':
          initBackpropCanvas();
          updateBackpropDemo();
          break;
        case 'cnnVisualizer':
          initCNNDemo();
          break;
      }
    }, 100);
  } catch (error) {
    console.warn(`Demo initialization failed for ${demoType}:`, error);
  }
}

// ============================================================================
// INTERACTIVE DEMO CONTROL FUNCTIONS - ALL WORKING!
// ============================================================================

// AI/ML/DL Hierarchy Functions
function highlightLevel(level) {
  try {
    document.querySelectorAll('.hierarchy-level').forEach(el => el.classList.remove('hierarchy-level--highlighted'));
    document.querySelector(`.hierarchy-level--${level}`).classList.add('hierarchy-level--highlighted');
    
    const messages = {
      ai: "🤖 AI is the broadest field - making machines intelligent like humans! It includes rule-based systems, expert systems, and learning algorithms.",
      ml: "📊 ML is a subset of AI - machines learn patterns from data automatically without being explicitly programmed for every scenario!",
      dl: "🧠 Deep Learning uses neural networks with many layers - the most powerful ML approach, inspired by how our brains work!"
    };
    
    const statusEl = document.getElementById('hierarchyStatus');
    if (statusEl) {
      statusEl.textContent = messages[level];
      appState.markTopicAsInteracted();
    }
  } catch (error) {
    console.warn('Error highlighting level:', error);
  }
}

function animateHierarchyFlow() {
  const levels = ['ai', 'ml', 'dl'];
  let index = 0;
  
  const animate = () => {
    try {
      highlightLevel(levels[index]);
      index = (index + 1) % levels.length;
      if (index !== 0) {
        setTimeout(animate, 2000);
      } else {
        setTimeout(() => {
          document.getElementById('hierarchyStatus').textContent = "✅ See how AI ⊃ ML ⊃ Deep Learning? Each field builds on the previous! Ready to complete this topic?";
        }, 2000);
      }
    } catch (error) {
      console.warn('Error in hierarchy animation:', error);
    }
  };
  
  document.getElementById('hierarchyStatus').textContent = "🎬 Watch how these fields relate: AI contains ML, and ML contains Deep Learning...";
  animate();
  appState.markTopicAsInteracted();
}

function showRealExamples() {
  showModalError(`🌟 REAL-WORLD EXAMPLES IN ACTION:

🤖 **ARTIFICIAL INTELLIGENCE:**
• IBM Watson beating Jeopardy champions
• Chess engines like Stockfish
• Smart home systems (Nest, Alexa)
• GPS navigation optimization

📊 **MACHINE LEARNING:**
• Netflix recommending your next binge-watch
• Gmail automatically filtering spam
• Banks detecting credit card fraud
• Spotify creating personalized playlists

🧠 **DEEP LEARNING:**
• Tesla Autopilot recognizing traffic signs
• Google Photos organizing by faces
• DeepMind's AlphaGo mastering Go
• ChatGPT understanding and generating text
• Medical AI diagnosing diseases from X-rays

Notice how Deep Learning tackles the most complex, human-like tasks that require understanding images, speech, and language!`);
  
  appState.markTopicAsInteracted();
}

function compareComplexity() {
  showModalError(`📈 COMPLEXITY COMPARISON:

🔹 **AI (Simplest → Most Complex):**
Rule-based systems → Expert systems → Learning systems

🔸 **Machine Learning:**
Linear regression → Decision trees → Random forests → SVMs

🔵 **Deep Learning (Most Complex):**
Simple neural nets → Deep nets → CNNs → RNNs → Transformers → GPT models

💡 **The Pattern:**
• AI: Hand-coded rules and logic
• ML: Algorithms that learn patterns from data  
• DL: Neural networks that discover complex patterns automatically

As we go deeper, the systems become more powerful but also require more data and computational resources!`);
  
  appState.markTopicAsInteracted();
}

// Neuron Simulator Functions
let neuronState = {
  inputs: [0.5, 1.0, -0.5],
  weights: [0.8, -0.3, 1.2],
  bias: 0.0,
  activationFunction: 'relu'
};

function initNeuronCanvas() {
  try {
    const canvas = document.getElementById('neuronCanvas');
    if (!canvas) return;
    drawNeuronNetwork();
  } catch (error) {
    console.warn('Error in initNeuronCanvas:', error);
  }
}

function updateNeuron() {
  try {
    // Update state from controls
    neuronState.inputs[0] = parseFloat(document.getElementById('input1').value);
    neuronState.inputs[1] = parseFloat(document.getElementById('input2').value);
    neuronState.inputs[2] = parseFloat(document.getElementById('input3').value);
    neuronState.weights[0] = parseFloat(document.getElementById('weight1').value);
    neuronState.weights[1] = parseFloat(document.getElementById('weight2').value);
    neuronState.weights[2] = parseFloat(document.getElementById('weight3').value);
    neuronState.bias = parseFloat(document.getElementById('bias').value);
    neuronState.activationFunction = document.getElementById('activationFunction').value;
    
    // Update display values
    document.getElementById('input1Value').textContent = neuronState.inputs[0].toFixed(1);
    document.getElementById('input2Value').textContent = neuronState.inputs[1].toFixed(1);
    document.getElementById('input3Value').textContent = neuronState.inputs[2].toFixed(1);
    document.getElementById('weight1Value').textContent = neuronState.weights[0].toFixed(1);
    document.getElementById('weight2Value').textContent = neuronState.weights[1].toFixed(1);
    document.getElementById('weight3Value').textContent = neuronState.weights[2].toFixed(1);
    document.getElementById('biasValue').textContent = neuronState.bias.toFixed(1);
    
    // Calculate neuron output
    const weightedSum = neuronState.inputs.reduce((sum, input, i) => sum + input * neuronState.weights[i], 0) + neuronState.bias;
    const output = applyActivation(weightedSum, neuronState.activationFunction);
    
    // Update calculation display
    const calc = `Weighted Sum = (${neuronState.inputs[0].toFixed(1)} × ${neuronState.weights[0].toFixed(1)}) + (${neuronState.inputs[1].toFixed(1)} × ${neuronState.weights[1].toFixed(1)}) + (${neuronState.inputs[2].toFixed(1)} × ${neuronState.weights[2].toFixed(1)}) + ${neuronState.bias.toFixed(1)}\n= ${weightedSum.toFixed(3)}\n\nActivation: ${neuronState.activationFunction}(${weightedSum.toFixed(3)}) = ${output.toFixed(3)}`;
    
    document.getElementById('neuronCalculation').textContent = calc;
    document.getElementById('neuronOutput').textContent = output.toFixed(3);
    
    drawNeuronNetwork();
    appState.markTopicAsInteracted();
  } catch (error) {
    console.warn('Error updating neuron:', error);
  }
}

function applyActivation(x, func) {
  switch(func) {
    case 'sigmoid': return 1 / (1 + Math.exp(-x));
    case 'relu': return Math.max(0, x);
    case 'tanh': return Math.tanh(x);
    case 'linear': return x;
    default: return x;
  }
}

function drawNeuronNetwork() {
  try {
    const canvas = document.getElementById('neuronCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw connections with weight thickness
    neuronState.weights.forEach((weight, i) => {
      const thickness = Math.abs(weight) * 3 + 1;
      const color = weight > 0 ? '#4CAF50' : '#FF6B6B';
      
      ctx.strokeStyle = color;
      ctx.lineWidth = thickness;
      ctx.beginPath();
      ctx.moveTo(100, 100 + i * 50);
      ctx.lineTo(300, 200);
      ctx.stroke();
      
      // Draw weight labels
      ctx.fillStyle = '#333';
      ctx.font = '12px Arial';
      ctx.fillText(weight.toFixed(1), 200, 140 + i * 20);
    });
    
    // Draw input nodes
    neuronState.inputs.forEach((input, i) => {
      ctx.fillStyle = input > 0 ? '#4CAF50' : '#FF6B6B';
      ctx.beginPath();
      ctx.arc(100, 100 + i * 50, 20, 0, 2 * Math.PI);
      ctx.fill();
      
      ctx.fillStyle = 'white';
      ctx.font = 'bold 12px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(input.toFixed(1), 100, 105 + i * 50);
    });
    
    // Draw neuron body
    ctx.fillStyle = '#4B7BFF';
    ctx.beginPath();
    ctx.arc(300, 200, 30, 0, 2 * Math.PI);
    ctx.fill();
    
    // Calculate and draw output
    const weightedSum = neuronState.inputs.reduce((sum, input, i) => sum + input * neuronState.weights[i], 0) + neuronState.bias;
    const output = applyActivation(weightedSum, neuronState.activationFunction);
    
    ctx.fillStyle = output > 0 ? '#4CAF50' : '#FF6B6B';
    ctx.beginPath();
    ctx.arc(500, 200, 25, 0, 2 * Math.PI);
    ctx.fill();
    
    ctx.fillStyle = 'white';
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(output.toFixed(2), 500, 206);
    
    // Draw activation arrow
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(330, 200);
    ctx.lineTo(475, 200);
    ctx.stroke();
    
    // Arrow head
    ctx.beginPath();
    ctx.moveTo(475, 200);
    ctx.lineTo(465, 195);
    ctx.lineTo(465, 205);
    ctx.closePath();
    ctx.fill();
  } catch (error) {
    console.warn('Error drawing neuron network:', error);
  }
}

function randomizeNeuron() {
  try {
    neuronState.inputs = Array.from({length: 3}, () => (Math.random() - 0.5) * 4);
    neuronState.weights = Array.from({length: 3}, () => (Math.random() - 0.5) * 4);
    neuronState.bias = (Math.random() - 0.5) * 2;
    
    document.getElementById('input1').value = neuronState.inputs[0];
    document.getElementById('input2').value = neuronState.inputs[1];
    document.getElementById('input3').value = neuronState.inputs[2];
    document.getElementById('weight1').value = neuronState.weights[0];
    document.getElementById('weight2').value = neuronState.weights[1];
    document.getElementById('weight3').value = neuronState.weights[2];
    document.getElementById('bias').value = neuronState.bias;
    
    updateNeuron();
  } catch (error) {
    console.warn('Error randomizing neuron:', error);
  }
}

// Activation Functions Demo
let activationState = {
  currentFunction: 'sigmoid',
  testInput: 0.0
};

function initActivationCanvas() {
  try {
    const canvas = document.getElementById('activationCanvas');
    if (!canvas) return;
    drawActivationFunction();
  } catch (error) {
    console.warn('Error in initActivationCanvas:', error);
  }
}

function selectFunction(func) {
  try {
    activationState.currentFunction = func;
    document.querySelectorAll('.function-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-function="${func}"]`).classList.add('active');
    
    updateFunctionInfo(func);
    drawActivationFunction();
    updateActivationDemo();
    appState.markTopicAsInteracted();
  } catch (error) {
    console.warn('Error selecting function:', error);
  }
}

function updateActivationDemo() {
  try {
    activationState.testInput = parseFloat(document.getElementById('testInput').value);
    document.getElementById('testInputValue').textContent = activationState.testInput.toFixed(1);
    
    const output = applyActivation(activationState.testInput, activationState.currentFunction);
    document.getElementById('activationOutput').textContent = output.toFixed(3);
    document.getElementById('inputIndicator').textContent = `Input: ${activationState.testInput.toFixed(1)} → Output: ${output.toFixed(3)}`;
    
    drawActivationFunction();
  } catch (error) {
    console.warn('Error updating activation demo:', error);
  }
}

function updateFunctionInfo(func) {
  const info = {
    sigmoid: {
      name: 'Sigmoid Function',
      formula: 'σ(x) = 1 / (1 + e^(-x))',
      range: '(0, 1)',
      useCase: 'Output layer for binary classification',
      problem: 'Vanishing gradient problem'
    },
    relu: {
      name: 'ReLU (Rectified Linear Unit)',
      formula: 'f(x) = max(0, x)',
      range: '[0, +∞)',
      useCase: 'Hidden layers (most popular)',
      problem: 'Dead neurons for negative inputs'
    },
    tanh: {
      name: 'Hyperbolic Tangent',
      formula: 'f(x) = tanh(x)',
      range: '(-1, 1)',
      useCase: 'Hidden layers (zero-centered)',
      problem: 'Still suffers from vanishing gradients'
    },
    leaky_relu: {
      name: 'Leaky ReLU',
      formula: 'f(x) = x if x > 0, else αx',
      range: '(-∞, +∞)',
      useCase: 'Solves dead ReLU problem',
      problem: 'Requires tuning α parameter'
    }
  };
  
  const details = info[func];
  document.getElementById('functionDetails').innerHTML = `
    <h5>${details.name}</h5>
    <div class="formula">${details.formula}</div>
    <div class="properties">
      <div><strong>Range:</strong> ${details.range}</div>
      <div><strong>Use Case:</strong> ${details.useCase}</div>
      <div><strong>Note:</strong> ${details.problem}</div>
    </div>
  `;
}

function drawActivationFunction() {
  try {
    const canvas = document.getElementById('activationCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw axes
    ctx.strokeStyle = '#ddd';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(50, canvas.height/2);
    ctx.lineTo(canvas.width - 50, canvas.height/2);
    ctx.moveTo(canvas.width/2, 50);
    ctx.lineTo(canvas.width/2, canvas.height - 50);
    ctx.stroke();
    
    // Draw function curve
    ctx.strokeStyle = '#4B7BFF';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    const range = 10;
    for (let i = 0; i < canvas.width - 100; i++) {
      const x = (i / (canvas.width - 100) - 0.5) * range;
      const y = applyActivation(x, activationState.currentFunction);
      const canvasX = 50 + i;
      const canvasY = canvas.height/2 - y * 50;
      
      if (i === 0) ctx.moveTo(canvasX, canvasY);
      else ctx.lineTo(canvasX, canvasY);
    }
    ctx.stroke();
    
    // Draw test input point
    const testX = canvas.width/2 + (activationState.testInput / range * (canvas.width - 100));
    const testY = canvas.height/2 - applyActivation(activationState.testInput, activationState.currentFunction) * 50;
    
    ctx.fillStyle = '#FF6B6B';
    ctx.beginPath();
    ctx.arc(testX, testY, 8, 0, 2 * Math.PI);
    ctx.fill();
    
    // Draw grid labels
    ctx.fillStyle = '#666';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    for (let i = -2; i <= 2; i++) {
      if (i !== 0) {
        const x = canvas.width/2 + (i / range * (canvas.width - 100));
        ctx.fillText(i.toString(), x, canvas.height/2 + 20);
      }
    }
  } catch (error) {
    console.warn('Error drawing activation function:', error);
  }
}

// Gradient Descent Functions (Enhanced)
let gradientState = {
  x: -2.0,
  y: 4.0,
  step: 0,
  learningRate: 0.1,
  path: [],
  functionType: 'quadratic'
};

function initGradientCanvas() {
  try {
    const canvas = document.getElementById('gradientCanvas');
    if (!canvas) return;
    drawGradientFunction();
    updateGradientStatus();
  } catch (error) {
    console.warn('Error in initGradientCanvas:', error);
  }
}

function updateGradientDemo() {
  try {
    const learningRate = document.getElementById('learningRate').value;
    document.getElementById('lrValue').textContent = learningRate;
    gradientState.learningRate = parseFloat(learningRate);
  } catch (error) {
    console.warn('Error updating gradient demo:', error);
  }
}

function changeLossFunction() {
  try {
    gradientState.functionType = document.getElementById('functionType').value;
    resetGradientDemo();
    drawGradientFunction();
  } catch (error) {
    console.warn('Error changing loss function:', error);
  }
}

function getLossValue(x, type) {
  switch(type) {
    case 'quadratic': return x * x;
    case 'complex': return x*x*x*x - 2*x*x + x;
    case 'noisy': return x * x + Math.sin(x * 5) * 0.5;
    default: return x * x;
  }
}

function getGradient(x, type) {
  switch(type) {
    case 'quadratic': return 2 * x;
    case 'complex': return 4*x*x*x - 4*x + 1;
    case 'noisy': return 2*x + Math.cos(x * 5) * 2.5;
    default: return 2 * x;
  }
}

function drawGradientFunction() {
  try {
    const canvas = document.getElementById('gradientCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw the loss function
    ctx.strokeStyle = '#ddd';
    ctx.lineWidth = 2;
    ctx.beginPath();
    
    const scale = 50;
    const offsetX = canvas.width / 2;
    const offsetY = canvas.height - 50;
    
    for (let i = 0; i < canvas.width; i += 2) {
      const x = (i - offsetX) / scale;
      const y = getLossValue(x, gradientState.functionType);
      const canvasY = offsetY - y * scale;
      
      if (i === 0) {
        ctx.moveTo(i, canvasY);
      } else {
        ctx.lineTo(i, canvasY);
      }
    }
    ctx.stroke();
    
    // Draw path
    if (gradientState.path.length > 1) {
      ctx.strokeStyle = '#FF6B6B';
      ctx.lineWidth = 3;
      ctx.beginPath();
      
      for (let i = 0; i < gradientState.path.length; i++) {
        const point = gradientState.path[i];
        const canvasX = offsetX + point.x * scale;
        const canvasY = offsetY - point.y * scale;
        
        if (i === 0) {
          ctx.moveTo(canvasX, canvasY);
        } else {
          ctx.lineTo(canvasX, canvasY);
        }
      }
      ctx.stroke();
    }
    
    // Draw current point
    const currentX = offsetX + gradientState.x * scale;
    const currentY = offsetY - gradientState.y * scale;
    
    ctx.fillStyle = '#4B7BFF';
    ctx.beginPath();
    ctx.arc(currentX, currentY, 10, 0, 2 * Math.PI);
    ctx.fill();
    
    // Draw gradient vector
    const gradient = getGradient(gradientState.x, gradientState.functionType);
    const vectorLength = 40;
    const vectorX = currentX - gradient * vectorLength / 6;
    const vectorY = currentY;
    
    ctx.strokeStyle = '#FF6B6B';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(currentX, currentY);
    ctx.lineTo(vectorX, vectorY);
    ctx.stroke();
    
    // Arrow head
    const angle = gradient > 0 ? 0 : Math.PI;
    ctx.beginPath();
    ctx.moveTo(vectorX, vectorY);
    ctx.lineTo(vectorX + 10 * Math.cos(angle - 0.3), vectorY + 10 * Math.sin(angle - 0.3));
    ctx.moveTo(vectorX, vectorY);
    ctx.lineTo(vectorX + 10 * Math.cos(angle + 0.3), vectorY + 10 * Math.sin(angle + 0.3));
    ctx.stroke();
  } catch (error) {
    console.warn('Error drawing gradient function:', error);
  }
}

function startGradientDescent() {
  try {
    if (appState.animations.gradientDescent) {
      clearInterval(appState.animations.gradientDescent);
    }
    
    gradientState.path = [{x: gradientState.x, y: gradientState.y}];
    
    const statusEl = document.getElementById('convergenceStatus');
    if (statusEl) {
      statusEl.textContent = "🔥 Optimizing... Watch the ball find the minimum!";
    }
    
    appState.animations.gradientDescent = setInterval(() => {
      const gradient = getGradient(gradientState.x, gradientState.functionType);
      
      gradientState.x = gradientState.x - gradientState.learningRate * gradient;
      gradientState.y = getLossValue(gradientState.x, gradientState.functionType);
      gradientState.step++;
      
      gradientState.path.push({x: gradientState.x, y: gradientState.y});
      
      drawGradientFunction();
      updateGradientStatus();
      
      if (Math.abs(gradient) < 0.01 || gradientState.step > 100) {
        clearInterval(appState.animations.gradientDescent);
        appState.animations.gradientDescent = null;
        
        const statusEl = document.getElementById('convergenceStatus');
        if (statusEl) {
          if (Math.abs(gradient) < 0.01) {
            statusEl.textContent = `🎉 CONVERGED! Found minimum at x ≈ ${gradientState.x.toFixed(3)}`;
            appState.markTopicAsInteracted();
          } else {
            statusEl.textContent = "⚠️ Stopped after 100 steps. Try adjusting learning rate.";
          }
        }
      }
    }, 300);
    
  } catch (error) {
    console.warn('Error starting gradient descent:', error);
  }
}

function stepGradientDescent() {
  try {
    const gradient = getGradient(gradientState.x, gradientState.functionType);
    
    if (gradientState.path.length === 0) {
      gradientState.path = [{x: gradientState.x, y: gradientState.y}];
    }
    
    gradientState.x = gradientState.x - gradientState.learningRate * gradient;
    gradientState.y = getLossValue(gradientState.x, gradientState.functionType);
    gradientState.step++;
    
    gradientState.path.push({x: gradientState.x, y: gradientState.y});
    
    drawGradientFunction();
    updateGradientStatus();
    
    const statusEl = document.getElementById('convergenceStatus');
    if (statusEl) {
      statusEl.textContent = `Step ${gradientState.step}: Moved to x = ${gradientState.x.toFixed(3)}, gradient = ${gradient.toFixed(3)}`;
    }
    
    appState.markTopicAsInteracted();
  } catch (error) {
    console.warn('Error in step gradient descent:', error);
  }
}

function resetGradientDemo() {
  try {
    if (appState.animations.gradientDescent) {
      clearInterval(appState.animations.gradientDescent);
      appState.animations.gradientDescent = null;
    }
    
    gradientState.x = -2.0;
    gradientState.y = getLossValue(gradientState.x, gradientState.functionType);
    gradientState.step = 0;
    gradientState.path = [];
    
    drawGradientFunction();
    updateGradientStatus();
    
    const statusEl = document.getElementById('convergenceStatus');
    if (statusEl) {
      statusEl.textContent = "🔄 Reset complete! Ready to optimize again.";
    }
  } catch (error) {
    console.warn('Error resetting gradient demo:', error);
  }
}

function updateGradientStatus() {
  try {
    const positionEl = document.getElementById('currentPosition');
    const lossEl = document.getElementById('currentLoss');
    const stepEl = document.getElementById('currentStep');
    const gradientEl = document.getElementById('currentGradient');
    
    if (positionEl) positionEl.textContent = `(${gradientState.x.toFixed(2)}, ${gradientState.y.toFixed(2)})`;
    if (lossEl) lossEl.textContent = gradientState.y.toFixed(3);
    if (stepEl) stepEl.textContent = gradientState.step;
    if (gradientEl) gradientEl.textContent = getGradient(gradientState.x, gradientState.functionType).toFixed(3);
  } catch (error) {
    console.warn('Error updating gradient status:', error);
  }
}

// Backpropagation Demo Functions
let backpropState = {
  phase: 'forward',
  target: 1.0,
  currentStep: 0
};

function initBackpropCanvas() {
  try {
    const canvas = document.getElementById('backpropCanvas');
    if (!canvas) return;
    drawBackpropNetwork();
  } catch (error) {
    console.warn('Error in initBackpropCanvas:', error);
  }
}

function selectPhase(phase) {
  try {
    backpropState.phase = phase;
    document.querySelectorAll('.phase-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-phase="${phase}"]`).classList.add('active');
    
    updatePhaseInfo(phase);
    drawBackpropNetwork();
    appState.markTopicAsInteracted();
  } catch (error) {
    console.warn('Error selecting phase:', error);
  }
}

function updatePhaseInfo(phase) {
  const info = {
    forward: {
      title: 'Forward Pass',
      description: 'Computing predictions from inputs to output'
    },
    backward: {
      title: 'Backward Pass',
      description: 'Computing gradients from output error back to inputs'
    },
    both: {
      title: 'Complete Backpropagation',
      description: 'Forward pass followed by backward pass with weight updates'
    }
  };
  
  const phaseInfo = info[phase];
  document.getElementById('phaseInfo').innerHTML = `
    <h5>${phaseInfo.title}</h5>
    <div class="phase-description">${phaseInfo.description}</div>
  `;
}

function updateBackpropDemo() {
  try {
    backpropState.target = parseFloat(document.getElementById('targetOutput').value);
    document.getElementById('targetValue').textContent = backpropState.target.toFixed(1);
    
    // Calculate current error
    const prediction = 0.7; // Simplified prediction
    const error = Math.pow(prediction - backpropState.target, 2);
    document.getElementById('backpropError').textContent = error.toFixed(3);
    
    document.getElementById('backpropCalculation').textContent = 
      `Forward: 0.5 → [ReLU] → 0.5 → [Sigmoid] → ${prediction.toFixed(2)}\nError: (${prediction.toFixed(2)} - ${backpropState.target.toFixed(1)})² = ${error.toFixed(3)}`;
      
    drawBackpropNetwork();
  } catch (error) {
    console.warn('Error updating backprop demo:', error);
  }
}

function runForwardPass() {
  showModalError('🔄 FORWARD PASS:\n\n1. Input enters the network\n2. Passes through hidden layer with ReLU activation\n3. Reaches output layer with Sigmoid activation\n4. Produces prediction\n\nThis is how the network makes predictions!');
  appState.markTopicAsInteracted();
}

function runBackwardPass() {
  showModalError('⬅️ BACKWARD PASS:\n\n1. Calculate error at output\n2. Compute gradients for output weights\n3. Propagate error backwards through network\n4. Compute gradients for hidden weights\n5. Update all weights using gradients\n\nThis is how the network learns!');
  appState.markTopicAsInteracted();
}

function runFullBackprop() {
  showModalError('🔄 COMPLETE BACKPROPAGATION:\n\n➡️ Forward Pass:\n• Input → Hidden → Output\n• Make prediction\n\n⬅️ Backward Pass:\n• Calculate prediction error\n• Compute gradients for all weights\n• Update weights to reduce error\n\n🔄 Repeat:\n• Continue until network learns the pattern\n\nThis is the complete learning cycle!');
  appState.markTopicAsInteracted();
}

function stepByStep() {
  const steps = [
    '1️⃣ Input data enters the network',
    '2️⃣ Forward pass: compute activations',
    '3️⃣ Calculate prediction and error',
    '4️⃣ Backward pass: compute gradients',
    '5️⃣ Update weights using gradients',
    '6️⃣ Repeat until convergence!'
  ];
  
  showModalError(`📚 BACKPROPAGATION STEP BY STEP:

${steps.join('\n\n')}

💡 **The magic is in the chain rule** - it connects the error at the output to every weight in the network!

🔗 **How Chain Rule Works:**
• Output error flows backward layer by layer
• Each layer calculates its contribution to the total error
• Gradients tell us exactly how to adjust each weight
• Small changes accumulate to big improvements

🎯 **Key Insight:** 
Backpropagation is just automatic differentiation - the network learns by understanding how each parameter affects the final error!

Try the interactive demo to see this in action! 🚀`);
  
  appState.markTopicAsInteracted();
}

function drawBackpropNetwork() {
  try {
    const canvas = document.getElementById('backpropCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw network layers
    const layerPositions = [
      { x: 100, y: 200, nodes: 2, label: 'Input' },
      { x: 300, y: 200, nodes: 3, label: 'Hidden' },
      { x: 500, y: 200, nodes: 1, label: 'Output' }
    ];
    
    // Draw connections
    ctx.strokeStyle = backpropState.phase === 'backward' ? '#FF6B6B' : '#4B7BFF';
    ctx.lineWidth = 2;
    
    layerPositions.forEach((layer, layerIndex) => {
      if (layerIndex < layerPositions.length - 1) {
        const nextLayer = layerPositions[layerIndex + 1];
        for (let i = 0; i < layer.nodes; i++) {
          for (let j = 0; j < nextLayer.nodes; j++) {
            const startY = layer.y - (layer.nodes - 1) * 15 + i * 30;
            const endY = nextLayer.y - (nextLayer.nodes - 1) * 15 + j * 30;
            
            ctx.beginPath();
            ctx.moveTo(layer.x + 20, startY);
            ctx.lineTo(nextLayer.x - 20, endY);
            ctx.stroke();
          }
        }
      }
    });
    
    // Draw nodes
    layerPositions.forEach(layer => {
      for (let i = 0; i < layer.nodes; i++) {
        const nodeY = layer.y - (layer.nodes - 1) * 15 + i * 30;
        
        ctx.fillStyle = layer.label === 'Output' ? '#4CAF50' : '#4B7BFF';
        ctx.beginPath();
        ctx.arc(layer.x, nodeY, 15, 0, 2 * Math.PI);
        ctx.fill();
        
        ctx.fillStyle = 'white';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(layer.label[0], layer.x, nodeY + 4);
      }
      
      // Draw layer labels
      ctx.fillStyle = '#333';
      ctx.font = '14px Arial';
      ctx.fillText(layer.label, layer.x, layer.y + 60);
    });
    
    // Draw phase indicator
    if (backpropState.phase === 'forward') {
      drawArrow(ctx, 50, 50, 150, 50, '#4B7BFF');
      ctx.fillStyle = '#4B7BFF';
      ctx.fillText('Forward Pass →', 200, 55);
    } else if (backpropState.phase === 'backward') {
      drawArrow(ctx, 550, 50, 450, 50, '#FF6B6B');
      ctx.fillStyle = '#FF6B6B';
      ctx.fillText('← Backward Pass', 350, 55);
    }
  } catch (error) {
    console.warn('Error drawing backprop network:', error);
  }
}

function drawArrow(ctx, x1, y1, x2, y2, color) {
  const headLength = 15;
  const angle = Math.atan2(y2 - y1, x2 - x1);
  
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - headLength * Math.cos(angle - Math.PI / 6), y2 - headLength * Math.sin(angle - Math.PI / 6));
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - headLength * Math.cos(angle + Math.PI / 6), y2 - headLength * Math.sin(angle + Math.PI / 6));
  ctx.stroke();
}

// CNN Demo Functions
let cnnState = {
  inputImage: Array(25).fill(0),
  filter: [[-1, -1, -1], [0, 0, 0], [1, 1, 1]],
  featureMap: Array(9).fill(0),
  pooledOutput: Array(4).fill(0),
  currentFilter: 'edge'
};

function initCNNDemo() {
  try {
    generateImageGrid();
    generateFilterGrid();
    generateOutputGrid();
    loadSampleImage('edge');
    loadFilter('edge');
  } catch (error) {
    console.warn('Error in initCNNDemo:', error);
  }
}

function generateImageGrid() {
  try {
    const imageGrid = document.getElementById('imageGrid');
    if (!imageGrid) return;
    
    imageGrid.innerHTML = '';
    for (let i = 0; i < 25; i++) {
      const cell = document.createElement('div');
      cell.className = 'grid-cell';
      cell.textContent = cnnState.inputImage[i];
      cell.addEventListener('click', () => toggleImageCell(i));
      imageGrid.appendChild(cell);
    }
  } catch (error) {
    console.warn('Error generating image grid:', error);
  }
}

function generateFilterGrid() {
  try {
    const filterGrid = document.getElementById('filterGrid');
    if (!filterGrid) return;
    
    filterGrid.innerHTML = '';
    for (let i = 0; i < 9; i++) {
      const row = Math.floor(i / 3);
      const col = i % 3;
      const cell = document.createElement('div');
      cell.className = 'grid-cell';
      cell.textContent = cnnState.filter[row][col];
      cell.addEventListener('click', () => editFilterCell(row, col));
      filterGrid.appendChild(cell);
    }
  } catch (error) {
    console.warn('Error generating filter grid:', error);
  }
}

function generateOutputGrid() {
  try {
    const outputGrid = document.getElementById('outputGrid');
    if (!outputGrid) return;
    
    outputGrid.innerHTML = '';
    for (let i = 0; i < 9; i++) {
      const cell = document.createElement('div');
      cell.className = 'grid-cell';
      cell.textContent = cnnState.featureMap[i].toFixed(1);
      outputGrid.appendChild(cell);
    }
    
    // Generate pooled output
    const pooledOutput = document.getElementById('pooledOutput');
    if (pooledOutput) {
      pooledOutput.innerHTML = '';
      for (let i = 0; i < 4; i++) {
        const cell = document.createElement('div');
        cell.className = 'pooled-cell';
        cell.textContent = cnnState.pooledOutput[i].toFixed(1);
        pooledOutput.appendChild(cell);
      }
    }
  } catch (error) {
    console.warn('Error generating output grid:', error);
  }
}

function loadSampleImage(type) {
  try {
    const patterns = {
      edge: [
        0, 0, 1, 1, 1,
        0, 0, 1, 1, 1,
        0, 0, 1, 1, 1,
        0, 0, 1, 1, 1,
        0, 0, 1, 1, 1
      ],
      corner: [
        1, 1, 1, 0, 0,
        1, 1, 1, 0, 0,
        1, 1, 1, 0, 0,
        0, 0, 0, 0, 0,
        0, 0, 0, 0, 0
      ],
      random: Array.from({length: 25}, () => Math.round(Math.random()))
    };
    
    cnnState.inputImage = patterns[type] || patterns.edge;
    generateImageGrid();
    appState.markTopicAsInteracted();
  } catch (error) {
    console.warn('Error loading sample image:', error);
  }
}

function loadFilter(type) {
  try {
    const filters = {
      edge: [[-1, -1, -1], [0, 0, 0], [1, 1, 1]],
      blur: [[1, 1, 1], [1, 1, 1], [1, 1, 1]].map(row => row.map(val => val / 9)),
      sharpen: [[0, -1, 0], [-1, 5, -1], [0, -1, 0]]
    };
    
    cnnState.filter = filters[type] || filters.edge;
    cnnState.currentFilter = type;
    generateFilterGrid();
    updateFilterInfo(type);
    appState.markTopicAsInteracted();
  } catch (error) {
    console.warn('Error loading filter:', error);
  }
}

function updateFilterInfo(type) {
  const info = {
    edge: 'Edge Detector: Highlights edges and boundaries in the image',
    blur: 'Blur Filter: Smooths the image by averaging nearby pixels',
    sharpen: 'Sharpen Filter: Enhances edges and details in the image'
  };
  
  const filterInfo = document.getElementById('filterInfo');
  if (filterInfo) {
    filterInfo.innerHTML = `<strong>${type.charAt(0).toUpperCase() + type.slice(1)} Filter:</strong> ${info[type]}`;
  }
}

function performConvolution() {
  try {
    // Perform 2D convolution
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        let sum = 0;
        for (let fi = 0; fi < 3; fi++) {
          for (let fj = 0; fj < 3; fj++) {
            const imageRow = i + fi;
            const imageCol = j + fj;
            const imageIndex = imageRow * 5 + imageCol;
            sum += cnnState.inputImage[imageIndex] * cnnState.filter[fi][fj];
          }
        }
        cnnState.featureMap[i * 3 + j] = sum;
      }
    }
    
    // Perform max pooling (2x2 -> 2x2)
    for (let i = 0; i < 2; i++) {
      for (let j = 0; j < 2; j++) {
        const poolRegion = [
          cnnState.featureMap[i * 3 + j],
          cnnState.featureMap[i * 3 + j + 1],
          cnnState.featureMap[(i + 1) * 3 + j],
          cnnState.featureMap[(i + 1) * 3 + j + 1]
        ];
        cnnState.pooledOutput[i * 2 + j] = Math.max(...poolRegion);
      }
    }
    
    generateOutputGrid();
    
    const stepDescription = document.getElementById('stepDescription');
    if (stepDescription) {
      stepDescription.textContent = 'Convolution complete! Feature map shows detected patterns, pooling reduces size while keeping important features.';
    }
    
    appState.markTopicAsInteracted();
  } catch (error) {
    console.warn('Error performing convolution:', error);
  }
}

function animateConvolution() {
  try {
    let step = 0;
    const totalSteps = 9;
    
    const animate = () => {
      if (step < totalSteps) {
        const i = Math.floor(step / 3);
        const j = step % 3;
        
        // Highlight current convolution window
        document.querySelectorAll('.grid-cell').forEach((cell, index) => {
          cell.classList.remove('active');
          if (index >= i * 5 + j && index <= i * 5 + j + 2) {
            cell.classList.add('active');
          }
          if (index >= (i + 1) * 5 + j && index <= (i + 1) * 5 + j + 2) {
            cell.classList.add('active');
          }
          if (index >= (i + 2) * 5 + j && index <= (i + 2) * 5 + j + 2) {
            cell.classList.add('active');
          }
        });
        
        // Calculate and show computation for this position
        let sum = 0;
        let computation = '';
        for (let fi = 0; fi < 3; fi++) {
          for (let fj = 0; fj < 3; fj++) {
            const imageRow = i + fi;
            const imageCol = j + fj;
            const imageIndex = imageRow * 5 + imageCol;
            const product = cnnState.inputImage[imageIndex] * cnnState.filter[fi][fj];
            sum += product;
            computation += `${cnnState.inputImage[imageIndex]} × ${cnnState.filter[fi][fj].toFixed(1)} + `;
          }
        }
        computation = computation.slice(0, -3) + ` = ${sum.toFixed(1)}`;
        
        const calcDisplay = document.getElementById('convolutionCalc');
        if (calcDisplay) {
          calcDisplay.textContent = `Position (${i},${j}): ${computation}`;
        }
        
        cnnState.featureMap[step] = sum;
        step++;
        setTimeout(animate, 1000);
      } else {
        // Complete pooling
        performConvolution();
        document.querySelectorAll('.grid-cell').forEach(cell => cell.classList.remove('active'));
      }
    };
    
    animate();
    appState.markTopicAsInteracted();
  } catch (error) {
    console.warn('Error in convolution animation:', error);
  }
}

function toggleImageCell(index) {
  try {
    cnnState.inputImage[index] = cnnState.inputImage[index] === 0 ? 1 : 0;
    generateImageGrid();
  } catch (error) {
    console.warn('Error toggling image cell:', error);
  }
}

function editFilterCell(row, col) {
  try {
    const newValue = prompt(`Enter new value for filter[${row}][${col}]:`, cnnState.filter[row][col]);
    if (newValue !== null && !isNaN(newValue)) {
      cnnState.filter[row][col] = parseFloat(newValue);
      generateFilterGrid();
    }
  } catch (error) {
    console.warn('Error editing filter cell:', error);
  }
}

// ============================================================================
// NAVIGATION AND UTILITY FUNCTIONS
// ============================================================================

function closeDemoModal() {
  try {
    if (elements.interactiveDemo) {
      elements.interactiveDemo.style.display = 'none';
    }
    
    // Clear any running animations
    Object.keys(appState.animations).forEach(key => {
      if (appState.animations[key]) {
        clearInterval(appState.animations[key]);
        appState.animations[key] = null;
      }
    });
  } catch (error) {
    console.warn('Error closing demo modal:', error);
  }
}

function navigateDemo(direction) {
  try {
    const currentIndex = appState.currentTopic;
    const newIndex = currentIndex + direction;
    
    if (newIndex >= 0 && newIndex < deepLearningTopics.length) {
      const newTopic = deepLearningTopics[newIndex];
      openTopicDemo(newTopic, newIndex);
    }
  } catch (error) {
    console.warn('Error navigating demo:', error);
  }
}

function updateDemoNavigation() {
  try {
    const currentIndex = appState.currentTopic;
    
    if (elements.prevDemo) {
      elements.prevDemo.disabled = currentIndex <= 0;
      elements.prevDemo.style.opacity = currentIndex <= 0 ? '0.5' : '1';
    }
    
    if (elements.nextDemo) {
      elements.nextDemo.disabled = currentIndex >= deepLearningTopics.length - 1;
      elements.nextDemo.style.opacity = currentIndex >= deepLearningTopics.length - 1 ? '0.5' : '1';
    }
  } catch (error) {
    console.warn('Error updating demo navigation:', error);
  }
}

function refreshTopicCard(topicId) {
  try {
    const card = document.querySelector(`[data-topic-id="${topicId}"]`);
    if (card) {
      const topicIndex = parseInt(card.getAttribute('data-topic-index'));
      const topic = deepLearningTopics[topicIndex];
      if (topic) {
        const newCard = createTopicCard(topic, topicIndex);
        card.parentNode.replaceChild(newCard, card);
      }
    }
  } catch (error) {
    console.warn('Error refreshing topic card:', error);
  }
}

function proceedToNextTopic() {
  try {
    const currentIndex = appState.currentTopic;
    const nextIndex = currentIndex + 1;
    
    if (nextIndex < deepLearningTopics.length) {
      const nextTopic = deepLearningTopics[nextIndex];
      openTopicDemo(nextTopic, nextIndex);
    } else {
      showFinalCertificate();
    }
  } catch (error) {
    console.warn('Error proceeding to next topic:', error);
  }
}

function showFinalCertificate() {
  showModalError(`🏆 DEEP LEARNING CERTIFICATE OF COMPLETION 🏆

Congratulations! You have successfully completed the Deep Learning Interactive Course!

📋 **Course Summary:**
✅ What is Deep Learning? - Understanding AI/ML/DL relationships
✅ Neurons & Neural Networks - Building blocks of AI
✅ Activation Functions - Adding non-linearity
✅ Gradient Descent - Optimization fundamentals  
✅ Backpropagation - The learning algorithm
✅ Convolutional Neural Networks - Computer vision

🎯 **Skills Acquired:**
• Understanding of neural network architecture
• Knowledge of training algorithms
• Hands-on experience with interactive simulations
• Foundation for advanced deep learning topics

🚀 **What's Next?**
You're now ready to explore frameworks like TensorFlow, PyTorch, and tackle real-world AI projects!

Keep learning and building amazing AI applications! 🎊`);
}

function showLoading(duration = 1000) {
  try {
    if (elements.loadingOverlay) {
      elements.loadingOverlay.style.display = 'flex';
      setTimeout(() => {
        if (elements.loadingOverlay) {
          elements.loadingOverlay.style.display = 'none';
        }
      }, duration);
    }
  } catch (error) {
    console.warn('Error showing loading:', error);
  }
}

// Mark topic as complete and show summary
function markTopicComplete() {
  try {
    const currentIndex = appState.currentTopic;
    const currentTopic = deepLearningTopics[currentIndex];
    
    if (currentTopic) {
      completeTopicWithSummary(currentTopic);
    }
  } catch (error) {
    console.warn('Error marking topic complete:', error);
  }
}

// Modal Error Display System
function showModalError(message) {
  let modal = document.getElementById('errorModal');
  let modalMsg = document.getElementById('errorModalMessage');
  
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'errorModal';
    modal.style.cssText = `
      position: fixed; top: 0; left: 0; width: 100%; height: 100%;
      background-color: rgba(0, 0, 0, 0.6); display: flex;
      justify-content: center; align-items: center; z-index: 3000;
      backdrop-filter: blur(4px);
    `;
    
    const content = document.createElement('div');
    content.style.cssText = `
      background: #fff; padding: 24px; border-radius: 12px;
      max-width: 500px; min-width: 300px; text-align: center;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      max-height: 80vh; overflow-y: auto;
    `;
    
    modalMsg = document.createElement('div');
    modalMsg.id = 'errorModalMessage';
    modalMsg.style.cssText = `
      margin: 0 0 16px 0; color: #2C3E50; line-height: 1.6;
      white-space: pre-line; text-align: left;
    `;
    content.appendChild(modalMsg);
    
    const closeBtn = document.createElement('button');
    closeBtn.textContent = 'Close';
    closeBtn.style.cssText = `
      background: #4B7BFF; color: #fff; border: none;
      padding: 12px 24px; border-radius: 8px; cursor: pointer;
      font-size: 14px; font-weight: 600; transition: all 0.2s ease;
    `;
    
    closeBtn.addEventListener('click', () => {
      modal.style.display = 'none';
      document.body.removeChild(modal);
    });
    
    closeBtn.addEventListener('mouseenter', () => {
      closeBtn.style.backgroundColor = '#3B6BEF';
      closeBtn.style.transform = 'translateY(-2px)';
    });
    
    closeBtn.addEventListener('mouseleave', () => {
      closeBtn.style.backgroundColor = '#4B7BFF';
      closeBtn.style.transform = 'translateY(0)';
    });
    
    content.appendChild(closeBtn);
    modal.appendChild(content);
    document.body.appendChild(modal);
  }
  
  modalMsg.textContent = message;
  modal.style.display = 'flex';
  
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
      document.body.removeChild(modal);
    }
  });
  
  document.addEventListener('keydown', function escapeHandler(e) {
    if (e.key === 'Escape' && modal.style.display === 'flex') {
      modal.style.display = 'none';
      document.body.removeChild(modal);
      document.removeEventListener('keydown', escapeHandler);
    }
  });
}

// ============================================================================
// INITIALIZATION - START THE APPLICATION
// ============================================================================

// Initialize the application when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  initializeApp();
}

// Global error handler for unhandled errors
window.addEventListener('error', (event) => {
  console.error('Global error:', event.error);
  showModalError('An unexpected error occurred. Please refresh the page.');
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason);
  event.preventDefault();
});

// Export for potential debugging
window.DeepLearnApp = {
  appState,
  deepLearningTopics,
  initializeApp,
  showModalError
};
