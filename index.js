const quotes = [
  "Design and Implementation of a Reactive Web App for Small Business Inventory Management",
  "Sentiment Analysis of Social Media Posts Using Transformer-based Models",
  "Optimizing Energy Consumption in Smart Homes with Reinforcement Learning",
  "A Study on User Experience (UX) Improvements for E-Learning Platforms",
  "Predicting Student Performance Using Machine Learning and School Data",
  "Blockchain-based Attendance System for Educational Institutions",
  "Automated Fake News Detection Using Natural Language Processing",
  "Mobile App for Mental Health Monitoring and Early Intervention",
  "Development of a Real-time Traffic Prediction System Using Time Series Models",
  "Comparative Study of Frontend Frameworks: Performance and Developer Productivity",
  "IoT-based Smart Agriculture System for Smallholder Farmers",
  "Recommendation System for Local Businesses Using Collaborative Filtering",
  "Secure File Sharing Platform with End-to-End Encryption",
  "Voice-controlled Home Automation System Using Edge AI",
  "Analysis of Cybersecurity Awareness Among Remote Workers",
  "Facial Expression Recognition for Classroom Engagement Analysis",
  "Designing an Accessible Web Portal for Persons with Disabilities",
  "Evaluating the Impact of Gamification on User Retention in Mobile Apps",
  "A Chatbot for Automated Student Advising Using Knowledge Graphs",
  "Energy-efficient Routing Protocols for Wireless Sensor Networks",
  "E-commerce Fraud Detection Using Anomaly Detection Techniques",
  "Comparative Analysis of SQL vs NoSQL Databases for Scaling Web Applications",
  "Developing a Cross-platform Mobile App with Offline-first Architecture",
  "Assessing the Usability of Financial Literacy Apps for Young Adults",
  "Time Series Forecasting of Retail Sales Using LSTM Networks",
  "Design and Implementation of a Privacy-preserving Contact Tracing App",
  "Augmented Reality Application for Vocational Skills Training",
  "Performance Evaluation of Container Orchestration in Microservices",
  "Sustainable Packaging Optimization Using Genetic Algorithms",
  "A Framework for Measuring Code Quality and Maintainability in Open Source Projects",
];

function RandomQuotes() {
  let randomize = Math.floor(Math.random() * quotes.length);

  document.getElementById("demo").innerHTML = quotes[randomize];
}
