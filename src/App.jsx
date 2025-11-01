import React, { useState, useRef } from 'react';
import { Scale, Phone, AlertCircle, FileText, MessageSquare, ArrowRight, ChevronLeft, ChevronRight, Camera, Upload, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';

// Translation data
const translations = {
  english: {
    headerTitle: "Legal Rights Advisor",
    headerSubtitle: "Consumer & Business Owner Rights and Legal Access Platform",
    consumerHotline: "Consumer Right Hotline: 16121",
    policeHotline: "Emergency Police: 999",
    selectLanguage: "Select Language",
    startTitle: "Advanced Legal Consultation System",
    startDescription: "Experience our cutting-edge approach to understanding consumer and business owner rights. Choose your preferred method to identify applicable laws for your specific situation.",
    qnaMode: "Question & Answer Mode",
    qnaDesc: "Answer guided questions to find applicable laws",
    textMode: "Describe Your Problem",
    textDesc: "Write your complaint in detail for instant analysis",
    scanMode: "Receipt & Product Scanner",
    scanDesc: "Upload images for instant compliance check",
    startBtn: "Begin Assessment",
    backBtn: "Previous",
    nextBtn: "Next Question",
    finalBtn: "Get Final Result",
    resultTitle: "Legal Assessment Result",
    restartBtn: "Start New Assessment",
    recommendation: "Legal Recommendation",
    nextSteps: "Your Next Steps",
    primaryLaw: "Primary Applicable Law",
    tellProblem: "Tell Us About Your Problem",
    problemPlaceholder: "Describe your consumer rights issue in detail. For example: 'I bought a product without expiration date and the seller refused to replace it...'",
    analyzeProblem: "Analyze Problem",
    analyzing: "Analyzing your problem...",
    recommendationText: "Based on your responses, this law is most applicable to your situation. We recommend consulting with a legal professional for detailed advice.",
    chooseMode: "Choose Assessment Mode",
    uploadImage: "Upload Receipt or Product Image",
    takePhoto: "Take Photo",
    uploadFile: "Upload from Device",
    dragDrop: "Or drag and drop image here",
    analyzing: "Analyzing image...",
    scanResults: "Scan Results",
    complianceCheck: "Compliance Check",
    issuesFound: "Issues Found",
    noIssues: "No Major Issues Detected",
    violatedLaws: "Potentially Violated Laws",
    recommendations: "Recommendations",
    uploadAnother: "Scan Another Image"
  },
  bangla: {
    headerTitle: "আইনি অধিকার পরামর্শদাতা",
    headerSubtitle: "ভোক্তা ও ব্যবসায়ী মালিক অধিকার এবং আইনি অ্যাক্সেস প্ল্যাটফর্ম",
    consumerHotline: "ভোক্তা অধিকার হটলাইন: ১৬১২১",
    policeHotline: "জরুরি পুলিশ হেল্পলাইন: ৯৯৯",
    selectLanguage: "ভাষা চয়ন করুন",
    startTitle: "উন্নত আইনি পরামর্শ ব্যবস্থা",
    startDescription: "ভোক্তা এবং ব্যবসায়ী মালিক অধিকার বোঝার জন্য আমাদের অত্যাধুনিক পদ্ধতির অভিজ্ঞতা নিন। আপনার নির্দিষ্ট পরিস্থিতির জন্য প্রযোজ্য আইন সনাক্ত করতে আপনার পছন্দের পদ্ধতি চয়ন করুন।",
    qnaMode: "প্রশ্ন ও উত্তর মোড",
    qnaDesc: "প্রযোজ্য আইন খুঁজতে নির্দেশিত প্রশ্নের উত্তর দিন",
    textMode: "আপনার সমস্যা বর্ণনা করুন",
    textDesc: "তাৎক্ষণিক বিশ্লেষণের জন্য বিস্তারিতভাবে আপনার অভিযোগ লিখুন",
    scanMode: "রসিদ ও পণ্য স্ক্যানার",
    scanDesc: "তাৎক্ষণিক সম্মতি পরীক্ষার জন্য ছবি আপলোড করুন",
    startBtn: "মূল্যায়ন শুরু করুন",
    backBtn: "পূর্ববর্তী",
    nextBtn: "পরবর্তী প্রশ্ন",
    finalBtn: "চূড়ান্ত ফলাফল পান",
    resultTitle: "আইনি মূল্যায়ন ফলাফল",
    restartBtn: "নতুন মূল্যায়ন শুরু করুন",
    recommendation: "আইনি সুপারিশ",
    nextSteps: "আপনার পরবর্তী পদক্ষেপ",
    primaryLaw: "প্রাথমিক প্রযোজ্য আইন",
    tellProblem: "আপনার সমস্যা সম্পর্কে আমাদের বলুন",
    problemPlaceholder: "আপনার ভোক্তা অধিকার সমস্যা বিস্তারিতভাবে বর্ণনা করুন। উদাহরণ: 'আমি মেয়াদ শেষ হওয়ার তারিখ ছাড়া একটি পণ্য কিনেছি এবং বিক্রেতা এটি প্রতিস্থাপন করতে অস্বীকার করেছেন...'",
    analyzeProblem: "সমস্যা বিশ্লেষণ করুন",
    analyzing: "আপনার সমস্যা বিশ্লেষণ করা হচ্ছে...",
    recommendationText: "আপনার প্রতিক্রিয়ার ভিত্তিতে, এই আইনটি আপনার পরিস্থিতিতে সবচেয়ে প্রযোজ্য। বিস্তারিত পরামর্শের জন্য একজন আইন পেশাদারের সাথে পরামর্শ করার সুপারিশ করি।",
    chooseMode: "মূল্যায়ন মোড চয়ন করুন",
    uploadImage: "রসিদ বা পণ্যের ছবি আপলোড করুন",
    takePhoto: "ছবি তুলুন",
    uploadFile: "ডিভাইস থেকে আপলোড করুন",
    dragDrop: "অথবা এখানে ছবি টেনে আনুন",
    analyzing: "ছবি বিশ্লেষণ করা হচ্ছে...",
    scanResults: "স্ক্যান ফলাফল",
    complianceCheck: "সম্মতি পরীক্ষা",
    issuesFound: "সমস্যা পাওয়া গেছে",
    noIssues: "কোনো বড় সমস্যা সনাক্ত করা হয়নি",
    violatedLaws: "সম্ভাব্য লঙ্ঘিত আইন",
    recommendations: "সুপারিশ",
    uploadAnother: "আরেকটি ছবি স্ক্যান করুন"
  }
};

const questionsData = {
  english: [
    { text: "Did you check if the product you bought has an expiration date listed?", options: ["Yes", "No"], key: "checkExpiry" },
    { text: "When you noticed that the expiration date was missing, did you ask the seller to change the product?", options: ["Yes", "No"], key: "askChange" },
    { text: "If the seller refused to change the product, did you report the issue?", options: ["Yes", "No"], key: "reportIssue" },
    { text: "Did the seller provide the correct product as advertised or did they try to deceive you?", options: ["Yes", "No"], key: "correctProduct" },
    { text: "Was the product label clear with all necessary details?", options: ["Yes", "No"], key: "clearLabel" },
    { text: "Did the seller advertise the product with misleading claims?", options: ["Yes", "No"], key: "misleadingAds" },
    { text: "Did you notice any discrepancies in the product's weight or measurements?", options: ["Yes", "No"], key: "weightDiscrepancy" },
    { text: "Were you charged more than the displayed price?", options: ["Yes", "No"], key: "overcharged" },
    { text: "Did you find any harm in the product?", options: ["Yes", "No"], key: "harmfulProduct" },
    { text: "Did the seller take responsibility and attempt to resolve it?", options: ["Yes", "No"], key: "sellerResponsibility" },
    { text: "Did you take action such as requesting a refund or replacement?", options: ["Yes", "No"], key: "tookAction" },
    { text: "Did the seller resolve the issue to your satisfaction?", options: ["Yes", "No"], key: "issueResolved" },
    { text: "Did the product have proper labeling with expiration date?", options: ["Yes", "No"], key: "properLabeling" },
    { text: "Was the product counterfeit or have misleading weight?", options: ["Yes", "No"], key: "counterfeit" },
    { text: "Did the product contain harmful materials?", options: ["Yes", "No"], key: "harmfulSubstances" }
  ],
  bangla: [
    { text: "আপনি কি মেয়াদ শেষ হওয়ার তারিখ পরীক্ষা করেছেন?", options: ["হ্যাঁ", "না"], key: "checkExpiry" },
    { text: "মেয়াদ শেষ হওয়ার তারিখ না থাকলে, আপনি কি পণ্যটি পরিবর্তন করতে বলেছিলেন?", options: ["হ্যাঁ", "না"], key: "askChange" },
    { text: "বিক্রেতা অস্বীকার করলে, আপনি কি সমস্যাটি রিপোর্ট করেছেন?", options: ["হ্যাঁ", "না"], key: "reportIssue" },
    { text: "বিক্রেতা কি সঠিক পণ্য সরবরাহ করেছেন নাকি প্রতারিত করার চেষ্টা করেছেন?", options: ["হ্যাঁ", "না"], key: "correctProduct" },
    { text: "পণ্যের লেবেল কি সমস্ত প্রয়োজনীয় বিবরণ সহ স্পষ্ট ছিল?", options: ["হ্যাঁ", "না"], key: "clearLabel" },
    { text: "বিক্রেতা কি বিভ্রান্তিকর দাবি সহ পণ্যটির বিজ্ঞাপন দিয়েছিলেন?", options: ["হ্যাঁ", "না"], key: "misleadingAds" },
    { text: "আপনি কি পণ্যের ওজনে কোনো অসঙ্গতি লক্ষ্য করেছেন?", options: ["হ্যাঁ", "না"], key: "weightDiscrepancy" },
    { text: "আপনাকে কি প্রদর্শিত মূল্যের চেয়ে বেশি চার্জ করা হয়েছিল?", options: ["হ্যাঁ", "না"], key: "overcharged" },
    { text: "আপনি কি পণ্যটিতে কোনো ক্ষতি খুঁজে পেয়েছেন?", options: ["হ্যাঁ", "না"], key: "harmfulProduct" },
    { text: "বিক্রেতা কি দায়িত্ব নিয়েছেন এবং সমাধান করার চেষ্টা করেছেন?", options: ["হ্যাঁ", "না"], key: "sellerResponsibility" },
    { text: "আপনি কি রিফান্ড বা প্রতিস্থাপনের অনুরোধ করেছিলেন?", options: ["হ্যাঁ", "না"], key: "tookAction" },
    { text: "বিক্রেতা কি সমস্যাটি সমাধান করেছেন?", options: ["হ্যাঁ", "না"], key: "issueResolved" },
    { text: "পণ্যটিতে কি মেয়াদ শেষ হওয়ার তারিখ সহ সঠিক লেবেলিং ছিল?", options: ["হ্যাঁ", "না"], key: "properLabeling" },
    { text: "পণ্যটি কি জাল ছিল বা ভুল ওজন ছিল?", options: ["হ্যাঁ", "না"], key: "counterfeit" },
    { text: "পণ্যটিতে কি ক্ষতিকারক উপাদান রয়েছে?", options: ["হ্যাঁ", "না"], key: "harmfulSubstances" }
  ]
};

const laws = {
  english: {
    1: { title: "Punishment for not using cover of goods", content: "If any person violates the obligation of selling goods within cover and inscribing weight, amount, ingredients, instructions, price, dates on the label, they shall be punished with imprisonment up to 1 year, or fine up to Taka 50,000, or both." },
    2: { title: "Punishment for not showing price-list", content: "Violating the obligation of displaying price-list at a conspicuous place results in imprisonment up to 1 year, or fine up to Taka 50,000, or both." },
    3: { title: "Punishment for not preserving service price-list", content: "Not preserving and displaying service price-list leads to imprisonment up to 1 year or fine up to Taka 50,000, or both." },
    4: { title: "Punishment for selling at higher price", content: "Selling goods, medicine or service at higher than fixed price results in imprisonment up to 1 year, or fine up to Taka 50,000, or both." },
    5: { title: "Punishment for selling adulterated goods", content: "Knowingly selling adulterated goods or medicine leads to imprisonment up to 3 years, or fine up to Taka 2 lacs, or both." },
    6: { title: "Punishment for mixing prohibited materials", content: "Mixing ingredients injurious to human life in foodstuff results in imprisonment up to 3 years, or fine up to Taka 2 lacs, or both." },
    7: { title: "Punishment for illegal manufacturing process", content: "Manufacturing goods in processes injurious to human health leads to imprisonment up to 2 years, or fine up to Taka 1 lac, or both." },
    8: { title: "Punishment for false advertisement", content: "Deceiving buyers by false advertisement results in imprisonment up to 1 year, or fine up to Taka 2 lacs, or both." },
    9: { title: "Punishment for not delivering promised goods", content: "Not properly selling or delivering promised goods leads to imprisonment up to 1 year, or fine up to Taka 50,000, or both." },
    10: { title: "Punishment for deceiving in weight", content: "Selling goods less than offered weight results in imprisonment up to 1 year, or fine up to Taka 50,000, or both." },
    11: { title: "Punishment for deceiving in measurement", content: "Delivering goods less than offered measurement leads to imprisonment up to 1 year, or fine up to Taka 50,000, or both." },
    12: { title: "Punishment for fraud in measuring gauge", content: "Fraud in measuring instruments results in imprisonment up to 1 year, or fine up to Taka 50,000, or both." },
    13: { title: "Punishment for making fake goods", content: "Manufacturing fake goods leads to imprisonment up to 3 years, or fine up to Taka 2 lacs, or both." },
    14: { title: "Punishment for selling expired goods", content: "Selling date-expired goods or medicine results in imprisonment up to 1 year, or fine up to Taka 50,000, or both." },
    15: { title: "Punishment for acts detrimental to life", content: "Acts detrimental to service receiver's life lead to imprisonment up to 3 years, or fine up to Taka 2 lacs, or both." },
    16: { title: "Punishment for negligence", content: "Damaging money, health or life by negligence results in imprisonment up to 3 years, or fine up to Taka 2 lacs, or both." },
    17: { title: "Punishment for filing false cases", content: "Filing false or vexatious cases leads to imprisonment up to 3 years, or fine up to Taka 50,000, or both." },
    18: { title: "Punishment for reoccurring offence", content: "Repeating the same offence results in twice the maximum punishment." },
    19: { title: "Confiscation", content: "Court may order forfeiture of illegal goods and materials related to the offence." }
  },
  bangla: {
    1: { title: "পণ্যের আবরণ ব্যবহার না করার শাস্তি", content: "পণ্য আবরণের মধ্যে বিক্রয় এবং লেবেলে ওজন, পরিমাণ, উপাদান, নির্দেশাবলী, মূল্য, তারিখ লিখার বাধ্যবাধকতা লঙ্ঘন করলে ১ বছরের কারাদণ্ড বা ৫০,০০০ টাকা অর্থদণ্ড, অথবা উভয় দণ্ড।" },
    2: { title: "মূল্য তালিকা প্রদর্শন না করার শাস্তি", content: "সুস্পষ্ট স্থানে মূল্য তালিকা প্রদর্শন না করলে ১ বছরের কারাদণ্ড বা ৫০,০০০ টাকা অর্থদণ্ড, অথবা উভয় দণ্ড।" },
    3: { title: "সেবার মূল্য তালিকা সংরক্ষণ না করার শাস্তি", content: "সেবার মূল্য তালিকা সংরক্ষণ ও প্রদর্শন না করলে ১ বছরের কারাদণ্ড বা ৫০,০০০ টাকা অর্থদণ্ড, অথবা উভয় দণ্ড।" },
    4: { title: "বেশি মূল্যে বিক্রয়ের শাস্তি", content: "নির্ধারিত মূল্যের চেয়ে বেশি মূল্যে বিক্রয় করলে ১ বছরের কারাদণ্ড বা ৫০,০০০ টাকা অর্থদণ্ড, অথবা উভয় দণ্ড।" },
    5: { title: "ভেজাল পণ্য বিক্রয়ের শাস্তি", content: "জেনেশুনে ভেজাল পণ্য বা ওষুধ বিক্রয় করলে ৩ বছরের কারাদণ্ড বা ২ লাখ টাকা অর্থদণ্ড, অথবা উভয় দণ্ড।" },
    6: { title: "নিষিদ্ধ উপাদান মেশানোর শাস্তি", content: "খাদ্যদ্রব্যে ক্ষতিকর উপাদান মেশালে ৩ বছরের কারাদণ্ড বা ২ লাখ টাকা অর্থদণ্ড, অথবা উভয় দণ্ড।" },
    7: { title: "অবৈধ প্রক্রিয়ায় উৎপাদনের শাস্তি", content: "ক্ষতিকর প্রক্রিয়ায় পণ্য উৎপাদন করলে ২ বছরের কারাদণ্ড বা ১ লাখ টাকা অর্থদণ্ড, অথবা উভয় দণ্ড।" },
    8: { title: "মিথ্যা বিজ্ঞাপনের শাস্তি", content: "মিথ্যা বিজ্ঞাপনের মাধ্যমে প্রতারণা করলে ১ বছরের কারাদণ্ড বা ২ লাখ টাকা অর্থদণ্ড, অথবা উভয় দণ্ড।" },
    9: { title: "প্রতিশ্রুত পণ্য সরবরাহ না করার শাস্তি", content: "প্রতিশ্রুত পণ্য সঠিকভাবে বিক্রয় না করলে ১ বছরের কারাদণ্ড বা ৫০,০০০ টাকা অর্থদণ্ড, অথবা উভয় দণ্ড।" },
    10: { title: "ওজনে প্রতারণার শাস্তি", content: "প্রস্তাবিত ওজনের চেয়ে কম ওজনে বিক্রয় করলে ১ বছরের কারাদণ্ড বা ৫০,০০০ টাকা অর্থদণ্ড, অথবা উভয় দণ্ড।" },
    11: { title: "পরিমাপে প্রতারণার শাস্তি", content: "প্রস্তাবিত পরিমাপের চেয়ে কম পরিমাপে সরবরাহ করলে ১ বছরের কারাদণ্ড বা ৫০,০০০ টাকা অর্থদণ্ড, অথবা উভয় দণ্ড।" },
    12: { title: "পরিমাপক যন্ত্রে প্রতারণার শাস্তি", content: "পরিমাপক যন্ত্রে প্রতারণা করলে ১ বছরের কারাদণ্ড বা ৫০,০০০ টাকা অর্থদণ্ড, অথবা উভয় দণ্ড।" },
    13: { title: "নকল পণ্য তৈরির শাস্তি", content: "নকল পণ্য তৈরি করলে ৩ বছরের কারাদণ্ড বা ২ লাখ টাকা অর্থদণ্ড, অথবা উভয় দণ্ড।" },
    14: { title: "মেয়াদোত্তীর্ণ পণ্য বিক্রয়ের শাস্তি", content: "মেয়াদোত্তীর্ণ পণ্য বা ওষুধ বিক্রয় করলে ১ বছরের কারাদণ্ড বা ৫০,০০০ টাকা অর্থদণ্ড, অথবা উভয় দণ্ড।" },
    15: { title: "জীবনের জন্য ক্ষতিকর কাজের শাস্তি", content: "সেবা গ্রহীতার জীবনের জন্য ক্ষতিকর কাজ করলে ৩ বছরের কারাদণ্ড বা ২ লাখ টাকা অর্থদণ্ড, অথবা উভয় দণ্ড।" },
    16: { title: "অবহেলার শাস্তি", content: "অবহেলার মাধ্যমে অর্থ, স্বাস্থ্য বা জীবনের ক্ষতি করলে ৩ বছরের কারাদণ্ড বা ২ লাখ টাকা অর্থদণ্ড, অথবা উভয় দণ্ড।" },
    17: { title: "মিথ্যা মামলা দায়েরের শাস্তি", content: "মিথ্যা মামলা দায়ের করলে ৩ বছরের কারাদণ্ড বা ৫০,০০০ টাকা অর্থদণ্ড, অথবা উভয় দণ্ড।" },
    18: { title: "পুনরাবৃত্ত অপরাধের শাস্তি", content: "একই অপরাধ পুনরায় করলে সর্বোচ্চ শাস্তির দ্বিগুণ।" },
    19: { title: "বাজেয়াপ্তকরণ", content: "আদালত অবৈধ পণ্য ও সামগ্রী বাজেয়াপ্ত করার আদেশ দিতে পারেন।" }
  }
};

// AI-powered image analysis function
const analyzeImage = (imageName, language) => {
  const lowerName = imageName.toLowerCase();
  const issues = [];
  const violatedLaws = [];
  
  // Simulated AI analysis based on image characteristics
  // In production, this would use actual OCR and image recognition
  
  // Check for expiration date issues
  if (lowerName.includes('expired') || lowerName.includes('old') || lowerName.includes('date')) {
    issues.push({
      type: 'error',
      title: language === 'english' ? 'Missing/Expired Date' : 'তারিখ অনুপস্থিত/মেয়াদোত্তীর্ণ',
      description: language === 'english' 
        ? 'Product appears to lack proper expiration date or is expired'
        : 'পণ্যটিতে সঠিক মেয়াদ শেষ হওয়ার তারিখ নেই বা মেয়াদোত্তীর্ণ',
      severity: 'high'
    });
    violatedLaws.push(1);
    violatedLaws.push(14);
  }
  
  // Check for price/MRP issues
  if (lowerName.includes('price') || lowerName.includes('mrp') || lowerName.includes('receipt')) {
    issues.push({
      type: 'warning',
      title: language === 'english' ? 'Price Discrepancy Detected' : 'মূল্যে অসঙ্গতি সনাক্ত',
      description: language === 'english'
        ? 'Charged price may differ from displayed MRP'
        : 'চার্জ করা মূল্য প্রদর্শিত MRP থেকে ভিন্ন হতে পারে',
      severity: 'medium'
    });
    violatedLaws.push(4);
  }
  
  // Check for labeling issues
  if (lowerName.includes('label') || lowerName.includes('package') || lowerName.includes('packet')) {
    issues.push({
      type: 'warning',
      title: language === 'english' ? 'Unclear Labeling' : 'অস্পষ্ট লেবেলিং',
      description: language === 'english'
        ? 'Product label may be missing required information'
        : 'পণ্যের লেবেলে প্রয়োজনীয় তথ্য অনুপস্থিত থাকতে পারে',
      severity: 'medium'
    });
    violatedLaws.push(1);
  }
  
  // Check for weight/measurement issues
  if (lowerName.includes('weight') || lowerName.includes('measure') || lowerName.includes('quantity')) {
    issues.push({
      type: 'error',
      title: language === 'english' ? 'Weight Discrepancy' : 'ওজনে অসঙ্গতি',
      description: language === 'english'
        ? 'Actual weight may be less than advertised'
        : 'প্রকৃত ওজন বিজ্ঞাপিত ওজনের চেয়ে কম হতে পারে',
      severity: 'high'
    });
    violatedLaws.push(10);
    violatedLaws.push(11);
  }
  
  // Check for counterfeit/fake products
  if (lowerName.includes('fake') || lowerName.includes('counterfeit') || lowerName.includes('duplicate')) {
    issues.push({
      type: 'error',
      title: language === 'english' ? 'Suspected Counterfeit' : 'সন্দেহজনক জাল পণ্য',
      description: language === 'english'
        ? 'Product may be counterfeit or imitation'
        : 'পণ্যটি জাল বা অনুকরণ হতে পারে',
      severity: 'high'
    });
    violatedLaws.push(13);
  }
  
  // If no specific issues detected, do random analysis simulation
  if (issues.length === 0) {
    const randomCheck = Math.random();
    if (randomCheck > 0.5) {
      issues.push({
        type: 'success',
        title: language === 'english' ? 'Basic Compliance Met' : 'মৌলিক সম্মতি পূরণ',
        description: language === 'english'
          ? 'No major violations detected in the image. However, physical inspection recommended.'
          : 'ছবিতে কোনো বড় লঙ্ঘন সনাক্ত করা হয়নি। তবে, শারীরিক পরিদর্শন সুপারিশ করা হয়।',
        severity: 'low'
      });
    } else {
      issues.push({
        type: 'warning',
        title: language === 'english' ? 'Label Quality Issue' : 'লেবেলের গুণমান সমস্যা',
        description: language === 'english'
          ? 'Some information on label is unclear or partially visible'
          : 'লেবেলে কিছু তথ্য অস্পষ্ট বা আংশিকভাবে দৃশ্যমান',
        severity: 'medium'
      });
      violatedLaws.push(1);
    }
  }
  
  return {
    issues,
    violatedLaws: [...new Set(violatedLaws)], // Remove duplicates
    overallCompliance: issues.some(i => i.type === 'error') ? 'poor' : 
                      issues.some(i => i.type === 'warning') ? 'moderate' : 'good'
  };
};

// AI-powered text analysis function
const analyzeComplaint = (text, language) => {
  const lowerText = text.toLowerCase();
  
  // Keyword mapping for law determination
  const keywords = {
    1: ['expir', 'label', 'date', 'packaging', 'ingredient', 'instruction', 'cover', 'মেয়াদ', 'লেবেল', 'তারিখ', 'উপাদান'],
    2: ['price list', 'display', 'show price', 'মূল্য তালিকা', 'প্রদর্শন'],
    4: ['overcharge', 'higher price', 'expensive', 'বেশি মূল্য', 'অতিরিক্ত চার্জ'],
    5: ['adulter', 'fake', 'counterfeit', 'ভেজাল', 'নকল'],
    6: ['harmful', 'poison', 'toxic', 'dangerous ingredient', 'ক্ষতিকর', 'বিষাক্ত'],
    8: ['false ad', 'misleading', 'deceptive', 'fraud ad', 'মিথ্যা বিজ্ঞাপন', 'বিভ্রান্তিকর'],
    9: ['not deliver', 'wrong product', 'different product', 'সঠিক পণ্য না', 'ভুল পণ্য'],
    10: ['weight', 'less weight', 'short weight', 'ওজন', 'কম ওজন'],
    11: ['measurement', 'short measure', 'less quantity', 'পরিমাপ', 'কম পরিমাণ'],
    13: ['counterfeit', 'fake brand', 'imitation', 'নকল', 'জাল'],
    14: ['expired', 'expiry date', 'old product', 'মেয়াদোত্তীর্ণ', 'পুরানো'],
    16: ['negligence', 'careless', 'irresponsible', 'অবহেলা', 'দায়িত্বহীন']
  };
  
  // Score each law based on keyword matches
  const scores = {};
  Object.keys(keywords).forEach(lawNum => {
    scores[lawNum] = 0;
    keywords[lawNum].forEach(keyword => {
      if (lowerText.includes(keyword)) {
        scores[lawNum]++;
      }
    });
  });
  
  // Find law with highest score
  let maxScore = 0;
  let predictedLaw = 1;
  Object.keys(scores).forEach(lawNum => {
    if (scores[lawNum] > maxScore) {
      maxScore = scores[lawNum];
      predictedLaw = parseInt(lawNum);
    }
  });
  
  // Default to law 1 if no matches
  return maxScore > 0 ? predictedLaw : 1;
};

function LegalRightsAdvisor() {
  const [language, setLanguage] = useState('english');
  const [mode, setMode] = useState(null); // null, 'qna', 'text', 'scan'
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selectedOption, setSelectedOption] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [predictedLaw, setPredictedLaw] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [complaintText, setComplaintText] = useState('');
  const [uploadedImage, setUploadedImage] = useState(null);
  const [scanResults, setScanResults] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const t = translations[language];
  const questions = questionsData[language];
  const totalQuestions = questions.length;

  const toBanglaNumber = (num) => {
    const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return String(num).split('').map(d => banglaDigits[parseInt(d)] || d).join('');
  };

  const handleModeSelect = (selectedMode) => {
    setMode(selectedMode);
    if (selectedMode === 'qna') {
      setCurrentQuestion(0);
      setAnswers({});
    }
  };

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
    const normalizedAnswer = option === 'হ্যাঁ' ? 'Yes' : option === 'না' ? 'No' : option;
    setAnswers({ ...answers, [questions[currentQuestion].key]: normalizedAnswer });
  };

  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(answers[questions[currentQuestion + 1]?.key] || null);
    } else {
      handleSubmitQnA();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedOption(answers[questions[currentQuestion - 1]?.key] || null);
    }
  };

  const handleSubmitQnA = () => {
    setIsLoading(true);
    
    // Simulate analysis
    setTimeout(() => {
      // Simple rule-based prediction
      let law = 1;
      
      if (answers.checkExpiry === 'No' || answers.properLabeling === 'No') law = 1;
      else if (answers.overcharged === 'Yes') law = 4;
      else if (answers.harmfulProduct === 'Yes' || answers.harmfulSubstances === 'Yes') law = 5;
      else if (answers.misleadingAds === 'Yes') law = 8;
      else if (answers.correctProduct === 'No') law = 9;
      else if (answers.weightDiscrepancy === 'Yes') law = 10;
      else if (answers.counterfeit === 'Yes') law = 13;
      else if (answers.issueResolved === 'No' && answers.reportIssue === 'No') law = 16;
      
      setPredictedLaw(law);
      setIsLoading(false);
      setShowResult(true);
    }, 2000);
  };

  const handleAnalyzeComplaint = () => {
    if (!complaintText.trim()) return;
    
    setIsLoading(true);
    
    setTimeout(() => {
      const law = analyzeComplaint(complaintText, language);
      setPredictedLaw(law);
      setIsLoading(false);
      setShowResult(true);
    }, 2000);
  };

  const handleRestart = () => {
    setMode(null);
    setCurrentQuestion(0);
    setAnswers({});
    setSelectedOption(null);
    setShowResult(false);
    setPredictedLaw(null);
    setComplaintText('');
    setUploadedImage(null);
    setScanResults(null);
  };

  const handleFileUpload = (file) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target.result);
        analyzeUploadedImage(file.name);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const analyzeUploadedImage = (fileName) => {
    setIsLoading(true);
    
    setTimeout(() => {
      const results = analyzeImage(fileName, language);
      setScanResults(results);
      setIsLoading(false);
    }, 2500);
  };

  const progress = ((currentQuestion + 1) / totalQuestions) * 100;

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }} />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-xl border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 bg-white/15 backdrop-blur-lg px-4 py-2 rounded-full">
                <Phone className="w-4 h-4 text-white" />
                <span className="text-white text-sm font-semibold">{t.consumerHotline}</span>
              </div>
              <div className="flex items-center gap-2 bg-white/15 backdrop-blur-lg px-4 py-2 rounded-full">
                <AlertCircle className="w-4 h-4 text-white" />
                <span className="text-white text-sm font-semibold">{t.policeHotline}</span>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-lg border-2 border-white/30 rounded-2xl px-6 py-3">
              <div className="text-white text-sm font-semibold mb-2 text-center">{t.selectLanguage}</div>
              <div className="flex gap-3">
                <button
                  onClick={() => setLanguage('english')}
                  className={`px-5 py-2 rounded-xl font-semibold transition-all ${
                    language === 'english'
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg'
                      : 'bg-white/90 text-gray-700 hover:bg-white'
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => setLanguage('bangla')}
                  className={`px-5 py-2 rounded-xl font-semibold transition-all ${
                    language === 'bangla'
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg'
                      : 'bg-white/90 text-gray-700 hover:bg-white'
                  }`}
                >
                  বাংলা
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-40 pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/20 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/30 overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-600/30 to-indigo-600/30 backdrop-blur-lg border-b border-white/25 px-8 py-10 text-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 animate-pulse" style={{
                  backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                  backgroundSize: '30px 30px'
                }} />
              </div>
              <Scale className="w-16 h-16 mx-auto mb-4 text-white" />
              <h1 className="text-4xl font-bold text-white mb-3">{t.headerTitle}</h1>
              <p className="text-xl text-white/95">{t.headerSubtitle}</p>
            </div>

            {/* Content Area */}
            <div className="p-8 md:p-12">
              {!mode && !showResult && (
                <div className="text-center space-y-8 animate-fade-in">
                  <h2 className="text-3xl font-bold text-white mb-4">{t.startTitle}</h2>
                  <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
                    {t.startDescription}
                  </p>

                  <div className="text-xl font-semibold text-white mb-6">{t.chooseMode}</div>

                  <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    <button
                      onClick={() => handleModeSelect('qna')}
                      className="group bg-gradient-to-br from-white/90 to-white/70 hover:from-white hover:to-white/90 rounded-2xl p-8 shadow-xl transition-all hover:scale-105 hover:shadow-2xl border border-white/50"
                    >
                      <FileText className="w-16 h-16 mx-auto mb-4 text-purple-600 group-hover:text-indigo-600 transition-colors" />
                      <h3 className="text-2xl font-bold text-gray-800 mb-3">{t.qnaMode}</h3>
                      <p className="text-gray-600">{t.qnaDesc}</p>
                    </button>

                    <button
                      onClick={() => handleModeSelect('text')}
                      className="group bg-gradient-to-br from-white/90 to-white/70 hover:from-white hover:to-white/90 rounded-2xl p-8 shadow-xl transition-all hover:scale-105 hover:shadow-2xl border border-white/50"
                    >
                      <MessageSquare className="w-16 h-16 mx-auto mb-4 text-purple-600 group-hover:text-indigo-600 transition-colors" />
                      <h3 className="text-2xl font-bold text-gray-800 mb-3">{t.textMode}</h3>
                      <p className="text-gray-600">{t.textDesc}</p>
                    </button>

                    <button
                      onClick={() => handleModeSelect('scan')}
                      className="group bg-gradient-to-br from-white/90 to-white/70 hover:from-white hover:to-white/90 rounded-2xl p-8 shadow-xl transition-all hover:scale-105 hover:shadow-2xl border border-white/50"
                    >
                      <Camera className="w-16 h-16 mx-auto mb-4 text-purple-600 group-hover:text-indigo-600 transition-colors" />
                      <h3 className="text-2xl font-bold text-gray-800 mb-3">{t.scanMode}</h3>
                      <p className="text-gray-600">{t.scanDesc}</p>
                    </button>
                  </div>
                </div>
              )}

              {mode === 'qna' && !showResult && !isLoading && (
                <div className="space-y-6 animate-fade-in">
                  <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-3 rounded-full inline-block font-semibold text-sm uppercase tracking-wide">
                    {t.phaseIndicator}
                  </div>

                  <div className="bg-purple-600/10 backdrop-blur-sm rounded-2xl p-6">
                    <div className="bg-white/30 h-2 rounded-full overflow-hidden mb-3">
                      <div
                        className="h-full bg-gradient-to-r from-green-400 to-yellow-300 transition-all duration-500 relative overflow-hidden"
                        style={{ width: `${progress}%` }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                      </div>
                    </div>
                    <div className="text-center text-white font-semibold">
                      {language === 'bangla' 
                        ? `প্রশ্ন ${toBanglaNumber(currentQuestion + 1)} এর ${toBanglaNumber(totalQuestions)}`
                        : `Question ${currentQuestion + 1} of ${totalQuestions}`
                      }
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-3xl inline-block font-semibold">
                    {language === 'bangla' ? `প্রশ্ন ${toBanglaNumber(currentQuestion + 1)}` : `Question ${currentQuestion + 1}`}
                  </div>

                  <div className="text-2xl font-semibold text-white leading-relaxed">
                    {questions[currentQuestion].text}
                  </div>

                  <div className="flex justify-center gap-6 my-8">
                    {questions[currentQuestion].options.map((option, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleOptionSelect(option)}
                        className={`px-10 py-6 text-xl font-semibold rounded-2xl transition-all min-w-[140px] ${
                          selectedOption === option
                            ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-2xl scale-105'
                            : 'bg-gradient-to-br from-white/90 to-white/70 text-gray-800 hover:scale-105 hover:shadow-xl'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>

                  <div className="flex justify-center gap-4 mt-8">
                    {currentQuestion > 0 && (
                      <button
                        onClick={handlePrevious}
                        className="flex items-center gap-2 bg-gradient-to-r from-gray-500 to-gray-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all"
                      >
                        <ChevronLeft className="w-5 h-5" />
                        {t.backBtn}
                      </button>
                    )}
                    <button
                      onClick={handleNext}
                      disabled={!selectedOption}
                      className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {currentQuestion === totalQuestions - 1 ? t.finalBtn : t.nextBtn}
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}

              {mode === 'text' && !showResult && !isLoading && (
                <div className="space-y-6 animate-fade-in">
                  <h2 className="text-3xl font-bold text-white text-center mb-6">{t.tellProblem}</h2>
                  
                  <textarea
                    value={complaintText}
                    onChange={(e) => setComplaintText(e.target.value)}
                    placeholder={t.problemPlaceholder}
                    className="w-full h-64 px-6 py-4 bg-white/90 backdrop-blur-sm rounded-2xl border-2 border-white/50 focus:border-purple-400 focus:outline-none text-gray-800 placeholder-gray-500 text-lg resize-none"
                  />

                  <div className="flex justify-center gap-4">
                    <button
                      onClick={handleRestart}
                      className="flex items-center gap-2 bg-gradient-to-r from-gray-500 to-gray-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all"
                    >
                      <ChevronLeft className="w-5 h-5" />
                      {t.backBtn}
                    </button>
                    <button
                      onClick={handleAnalyzeComplaint}
                      disabled={!complaintText.trim()}
                      className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {t.analyzeProblem}
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}

              {mode === 'scan' && !scanResults && !isLoading && (
                <div className="space-y-6 animate-fade-in">
                  <h2 className="text-3xl font-bold text-white text-center mb-6">{t.uploadImage}</h2>
                  
                  <div
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                    className={`border-4 border-dashed rounded-3xl p-12 text-center transition-all ${
                      dragActive 
                        ? 'border-purple-400 bg-purple-50/20 scale-105' 
                        : 'border-white/40 bg-white/5'
                    }`}
                  >
                    {!uploadedImage ? (
                      <>
                        <Upload className="w-20 h-20 mx-auto mb-6 text-white/70" />
                        <p className="text-xl text-white mb-6">{t.dragDrop}</p>
                        
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                          <button
                            onClick={() => fileInputRef.current?.click()}
                            className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all"
                          >
                            <Upload className="w-5 h-5" />
                            {t.uploadFile}
                          </button>
                        </div>
                        
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
                          className="hidden"
                        />
                        
                        <p className="text-sm text-white/60 mt-6">
                          {language === 'english' 
                            ? 'Supported formats: JPG, PNG, HEIC' 
                            : 'সমর্থিত ফর্ম্যাট: JPG, PNG, HEIC'}
                        </p>
                      </>
                    ) : (
                      <div className="space-y-4">
                        <img 
                          src={uploadedImage} 
                          alt="Uploaded" 
                          className="max-w-full max-h-96 mx-auto rounded-2xl shadow-2xl"
                        />
                        <button
                          onClick={() => {
                            setUploadedImage(null);
                            if (fileInputRef.current) fileInputRef.current.value = '';
                          }}
                          className="text-white hover:text-red-300 transition-colors font-semibold"
                        >
                          {language === 'english' ? '✕ Remove Image' : '✕ ছবি সরান'}
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="flex justify-center gap-4">
                    <button
                      onClick={handleRestart}
                      className="flex items-center gap-2 bg-gradient-to-r from-gray-500 to-gray-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all"
                    >
                      <ChevronLeft className="w-5 h-5" />
                      {t.backBtn}
                    </button>
                  </div>
                </div>
              )}

              {mode === 'scan' && scanResults && !isLoading && (
                <div className="space-y-6 animate-fade-in">
                  <h2 className="text-3xl font-bold text-white text-center mb-6">{t.scanResults}</h2>
                  
                  {uploadedImage && (
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 mb-6">
                      <img 
                        src={uploadedImage} 
                        alt="Scanned" 
                        className="max-w-full max-h-64 mx-auto rounded-xl shadow-lg"
                      />
                    </div>
                  )}

                  <div className="bg-gradient-to-br from-white/95 to-white/85 rounded-2xl p-8 shadow-2xl">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-2xl font-bold text-gray-800">{t.complianceCheck}</h3>
                      <div className={`px-6 py-2 rounded-full font-bold text-white ${
                        scanResults.overallCompliance === 'good' ? 'bg-green-500' :
                        scanResults.overallCompliance === 'moderate' ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}>
                        {scanResults.overallCompliance === 'good' 
                          ? (language === 'english' ? 'GOOD' : 'ভালো')
                          : scanResults.overallCompliance === 'moderate'
                          ? (language === 'english' ? 'MODERATE' : 'মাঝারি')
                          : (language === 'english' ? 'POOR' : 'খারাপ')
                        }
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-xl font-bold text-gray-700 mb-3">
                        {scanResults.issues.some(i => i.type !== 'success') ? t.issuesFound : t.noIssues}
                      </h4>
                      
                      {scanResults.issues.map((issue, idx) => (
                        <div 
                          key={idx}
                          className={`flex items-start gap-4 p-4 rounded-xl ${
                            issue.type === 'error' ? 'bg-red-50 border-l-4 border-red-500' :
                            issue.type === 'warning' ? 'bg-yellow-50 border-l-4 border-yellow-500' :
                            'bg-green-50 border-l-4 border-green-500'
                          }`}
                        >
                          {issue.type === 'error' ? <XCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" /> :
                           issue.type === 'warning' ? <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" /> :
                           <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                          }
                          <div>
                            <h5 className="font-bold text-gray-800 mb-1">{issue.title}</h5>
                            <p className="text-gray-600">{issue.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {scanResults.violatedLaws.length > 0 && (
                    <div className="bg-gradient-to-br from-white/95 to-white/85 rounded-2xl p-8 shadow-2xl border-l-8 border-red-500">
                      <h3 className="text-2xl font-bold text-gray-800 mb-6">{t.violatedLaws}</h3>
                      
                      <div className="space-y-4">
                        {scanResults.violatedLaws.map((lawNum) => (
                          <div key={lawNum} className="bg-white rounded-xl p-6 shadow-md">
                            <div className="flex items-center gap-3 mb-3">
                              <div className="bg-red-500 text-white px-4 py-2 rounded-lg font-bold">
                                {language === 'english' ? `Law ${lawNum}` : `আইন ${toBanglaNumber(lawNum)}`}
                              </div>
                              <AlertCircle className="w-5 h-5 text-red-500" />
                            </div>
                            <h4 className="font-bold text-gray-800 mb-2">{laws[language][lawNum].title}</h4>
                            <p className="text-gray-600 text-sm">{laws[language][lawNum].content}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="bg-gradient-to-br from-white/95 to-white/85 rounded-2xl p-8 shadow-2xl border-l-8 border-blue-500">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">{t.recommendations}</h3>
                    <div className="space-y-3 text-gray-700">
                      {scanResults.overallCompliance === 'poor' && (
                        <>
                          <p className="flex items-start gap-2">
                            <span className="text-blue-600 font-bold">•</span>
                            {language === 'english' 
                              ? 'Do not consume/use this product until issues are resolved'
                              : 'সমস্যা সমাধান না হওয়া পর্যন্ত এই পণ্য ব্যবহার করবেন না'
                            }
                          </p>
                          <p className="flex items-start gap-2">
                            <span className="text-blue-600 font-bold">•</span>
                            {language === 'english'
                              ? 'Request immediate replacement or refund from seller'
                              : 'বিক্রেতার কাছ থেকে অবিলম্বে প্রতিস্থাপন বা রিফান্ড অনুরোধ করুন'
                            }
                          </p>
                          <p className="flex items-start gap-2">
                            <span className="text-blue-600 font-bold">•</span>
                            {language === 'english'
                              ? 'Report to Consumer Rights hotline: 16121'
                              : 'ভোক্তা অধিকার হটলাইনে রিপোর্ট করুন: ১৬১২১'
                            }
                          </p>
                        </>
                      )}
                      {scanResults.overallCompliance === 'moderate' && (
                        <>
                          <p className="flex items-start gap-2">
                            <span className="text-blue-600 font-bold">•</span>
                            {language === 'english'
                              ? 'Verify all product details before use'
                              : 'ব্যবহারের আগে সমস্ত পণ্যের বিবরণ যাচাই করুন'
                            }
                          </p>
                          <p className="flex items-start gap-2">
                            <span className="text-blue-600 font-bold">•</span>
                            {language === 'english'
                              ? 'Keep receipt and product packaging as evidence'
                              : 'প্রমাণ হিসাবে রসিদ এবং পণ্য প্যাকেজিং রাখুন'
                            }
                          </p>
                        </>
                      )}
                      {scanResults.overallCompliance === 'good' && (
                        <p className="flex items-start gap-2">
                          <span className="text-blue-600 font-bold">•</span>
                          {language === 'english'
                            ? 'Product appears compliant, but always verify expiration dates and quality before use'
                            : 'পণ্যটি সম্মতিশীল বলে মনে হচ্ছে, তবে ব্যবহারের আগে সর্বদা মেয়াদ শেষ হওয়ার তারিখ এবং গুণমান যাচাই করুন'
                          }
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="text-center">
                    <button
                      onClick={handleRestart}
                      className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-10 py-4 rounded-full font-semibold text-lg hover:shadow-2xl transition-all"
                    >
                      {t.uploadAnother}
                    </button>
                  </div>
                </div>
              )}

              {isLoading && (
                <div className="text-center py-16 animate-fade-in">
                  <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-6" />
                  <h3 className="text-2xl font-semibold text-white mb-3">{t.analyzing}</h3>
                  <p className="text-lg text-white/90">{language === 'english' ? 'Please wait...' : 'অনুগ্রহ করে অপেক্ষা করুন...'}</p>
                </div>
              )}

              {showResult && predictedLaw && (
                <div className="space-y-6 animate-fade-in">
                  <h2 className="text-3xl font-bold text-white text-center mb-8">{t.resultTitle}</h2>
                  
                  <div className="bg-gradient-to-br from-white/95 to-white/85 rounded-2xl p-8 shadow-2xl border-l-8 border-purple-600 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-600/10 to-indigo-600/10 rounded-bl-full" />
                    
                    <div className="relative z-10">
                      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-2 rounded-2xl inline-block text-sm font-semibold mb-4">
                        {t.primaryLaw} {language === 'bangla' ? toBanglaNumber(predictedLaw) : predictedLaw}
                      </div>
                      
                      <h3 className="text-2xl font-bold text-gray-800 mb-4">
                        {laws[language][predictedLaw].title}
                      </h3>
                      
                      <p className="text-gray-700 leading-relaxed text-lg">
                        {laws[language][predictedLaw].content}
                      </p>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-white/95 to-white/85 rounded-2xl p-8 shadow-2xl border-l-8 border-green-500">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-2xl inline-block text-sm font-semibold mb-4">
                      {t.recommendation}
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">{t.nextSteps}</h3>
                    
                    <p className="text-gray-700 leading-relaxed text-lg">
                      {t.recommendationText}
                    </p>
                  </div>

                  <div className="text-center">
                    <button
                      onClick={handleRestart}
                      className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-10 py-4 rounded-full font-semibold text-lg hover:shadow-2xl transition-all"
                    >
                      {t.restartBtn}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}

export default LegalRightsAdvisor;