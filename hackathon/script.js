// Language State
let currentLanguage = 'en';

// Translations
const translations = {
    en: {
        appTitle: "SmartAgri",
        appTagline: "Intelligent Farming Solutions",
        navHome: "Home",
        navPlanner: "Crop Planner",
        navAbout: "About",
        navImpact: "Impact",
        heroTitle: "Save Water. Grow Smart. Earn More.",
        heroSubtitle: "Get personalized crop recommendations and irrigation schedules based on your location, soil type, and weather conditions.",
        ctaButton: "Start Planning Now →",
        statWaterVal: "40%",
        statWaterText: "Water Savings",
        statYieldVal: "30%",
        statYieldText: "Yield Increase",
        statProfitVal: "50%",
        statProfitText: "Profit Growth",
        plannerTitle: "Crop Planning Assistant",
        plannerSubtitle: "Enter your farm details to get personalized recommendations",
        formTitle: "📍 Farm Details",
        labelLocation: "Location (State)",
        selectState: "Select State",
        labelSoil: "Soil Type",
        selectSoil: "Select Soil Type",
        labelSeason: "Current Season",
        selectSeason: "Select Season",
        labelWater: "Water Availability",
        selectWater: "Select Water Level",
        labelFarmSize: "Farm Size (Acres)",
        labelTemp: "Current Temperature (°C)",
        btnRecommend: "Get Recommendations 🚀",
        resultCrops: "Recommended Crops",
        resultIrrigation: "Irrigation Schedule",
        resultFertilizer: "Fertilizer Recommendations",
        resultReturns: "Estimated Returns",
        resultEfficiency: "Water Efficiency Score",
        aboutMissionTitle: "Our Mission",
        aboutMissionText: "Empower farmers with data-driven insights to optimize water usage, increase crop yield, and maximize profits through intelligent crop planning.",
        aboutWorksTitle: "How It Works",
        aboutWorksText: "Our system analyzes your location, soil type, season, and water availability to recommend the best crops and irrigation practices using proven agricultural science.",
        aboutImpactTitle: "Environmental Impact",
        aboutImpactText: "By optimizing water usage and crop selection, we help conserve water resources and promote sustainable farming practices across India.",
        impactTitle: "Real-World Impact",
        impactWaterTitle: "🌊 Water Conservation",
        impactWaterText: "Smart irrigation reduces water waste by up to 40%, helping farmers in water-scarce regions.",
        impactYieldTitle: "📈 Increased Yield",
        impactYieldText: "Right crop selection based on soil and climate improves yield by 25-30%.",
        impactProfitTitle: "💰 Better Profits",
        impactProfitText: "Optimized farming practices lead to 50% increase in net income for small farmers.",
        impactSustTitle: "🌱 Sustainable Farming",
        impactSustText: "Reduces chemical fertilizer use and promotes organic farming methods.",
        footerTagline: "Intelligent farming for a sustainable future",
        footerLinks: "Quick Links",
        footerContact: "Contact",
        footerCopy: "Empowering Farmers with Technology.",
        // Dynamic content keys
        suitabilityScore: "Suitability Score",
        growingDuration: "Growing Duration",
        expectedYield: "Expected Yield",
        marketPrice: "Market Price",
        waterEfficiency: "Water Efficiency",
        days: "days",
        quintalsAcre: "quintals/acre",
        quintalsTotal: "quintals total",
        perQuintal: "per quintal",
        frequency: "Frequency",
        waterAmount: "Water Amount",
        perIrrigation: "per irrigation",
        tip: "Tip",
        tipText: "Use drip irrigation or sprinklers to save 30-40% water compared to flood irrigation!",
        recommended: "Recommended",
        application: "Application",
        organicOption: "Organic Option",
        sustainableTip: "Sustainable Tip",
        sustainableTipText: "Practice crop rotation and use bio-fertilizers to improve soil health and reduce chemical dependency.",
        grossIncome: "Gross Income",
        estimatedCost: "Estimated Cost",
        netProfit: "Net Profit",
        roi: "Return on Investment",
        profitPerAcre: "Profit Per Acre",
        waterSavingPotential: "Water Saving Potential",
        dripSave: "With drip irrigation: <strong>Save up to 12,000 liters/acre/day</strong>",
        mulchSave: "With mulching: <strong>Reduce evaporation by 30-40%</strong>",
        rainwaterSave: "With rainwater harvesting: <strong>Store 50,000+ liters per season</strong>"
    },
    hi: {
        appTitle: "स्मार्ट एग्री",
        appTagline: "बुद्धिमान खेती समाधान",
        navHome: "होम",
        navPlanner: "फसल योजना",
        navAbout: "हमारे बारे में",
        navImpact: "प्रभाव",
        heroTitle: "पानी बचाएं। स्मार्ट खेती करें। अधिक कमाएं।",
        heroSubtitle: "अपने स्थान, मिट्टी के प्रकार और मौसम की स्थिति के आधार पर व्यक्तिगत फसल सिफारिशें और सिंचाई कार्यक्रम प्राप्त करें।",
        ctaButton: "योजना शुरू करें →",
        statWaterVal: "40%",
        statWaterText: "पानी की बचत",
        statYieldVal: "30%",
        statYieldText: "पैदावार में वृद्धि",
        statProfitVal: "50%",
        statProfitText: "मुनाफे में वृद्धि",
        plannerTitle: "फसल योजना सहायक",
        plannerSubtitle: "व्यक्तिगत सिफारिशें प्राप्त करने के लिए अपना विवरण दर्ज करें",
        formTitle: "📍 खेत का विवरण",
        labelLocation: "स्थान (राज्य)",
        selectState: "राज्य चुनें",
        labelSoil: "मिट्टी का प्रकार",
        selectSoil: "मिट्टी चुनें",
        labelSeason: "मौजूदा मौसम",
        selectSeason: "मौसम चुनें",
        labelWater: "पानी की उपलब्धता",
        selectWater: "पानी का स्तर चुनें",
        labelFarmSize: "खेत का आकार (एकड़)",
        labelTemp: "वर्तमान तापमान (°C)",
        btnRecommend: "सिफारिशें प्राप्त करें 🚀",
        resultCrops: "अनुशंसित फसलें",
        resultIrrigation: "सिंचाई कार्यक्रम",
        resultFertilizer: "उर्वरक सिफारिशें",
        resultReturns: "अनुमानित मुनाफा",
        resultEfficiency: "जल दक्षता स्कोर",
        aboutMissionTitle: "हमारा लक्ष्य",
        aboutMissionText: "बुद्धिमान फसल योजना के माध्यम से पानी के उपयोग को अनुकूलित करने, फसल की पैदावार बढ़ाने और मुनाफे को अधिकतम करने के लिए किसानों को डेटा-संचालित अंतर्दृष्टि के साथ सशक्त बनाना।",
        aboutWorksTitle: "यह कैसे काम करता है",
        aboutWorksText: "हमारा सिस्टम सिद्ध कृषि विज्ञान का उपयोग करके सर्वोत्तम फसलों और सिंचाई प्रथाओं की सिफारिश करने के लिए आपके स्थान, मिट्टी के प्रकार, मौसम और पानी की उपलब्धता का विश्लेषण करता है।",
        aboutImpactTitle: "पर्यावरणीय प्रभाव",
        aboutImpactText: "पानी के उपयोग और फसल चयन को अनुकूलित करके, हम जल संसाधनों को संरक्षित करने और पूरे भारत में टिकाऊ खेती प्रथाओं को बढ़ावा देने में मदद करते हैं।",
        impactTitle: "वास्तविक प्रभाव",
        impactWaterTitle: "🌊 जल संरक्षण",
        impactWaterText: "स्मार्ट सिंचाई से पानी की बर्बादी 40% तक कम हो जाती है, जिससे पानी की कमी वाले क्षेत्रों में किसानों को मदद मिलती है।",
        impactYieldTitle: "📈 बढ़ी हुई पैदावार",
        impactYieldText: "मिट्टी और जलवायु के आधार पर सही फसल चयन से पैदावार में 25-30% का सुधार होता है।",
        impactProfitTitle: "💰 बेहतर मुनाफा",
        impactProfitText: "अनुकूलित खेती प्रथाओं से छोटे किसानों की शुद्ध आय में 50% की वृद्धि होती है।",
        impactSustTitle: "🌱 टिकाऊ खेती",
        impactSustText: "रासायनिक उर्वरकों का उपयोग कम करता है और जैविक खेती के तरीकों को बढ़ावा देता है।",
        footerTagline: "एक स्थायी भविष्य के लिए बुद्धिमान खेती",
        footerLinks: "क्विक लिंक",
        footerContact: "संपर्क",
        footerCopy: "प्रौद्योगिकी के साथ किसानों को सशक्त बनाना।",
        suitabilityScore: "उपयुक्तता स्कोर",
        growingDuration: "बढ़ने की अवधि",
        expectedYield: "अपेक्षित उपज",
        marketPrice: "बाजार मूल्य",
        waterEfficiency: "जल दक्षता",
        days: "दिन",
        quintalsAcre: "क्विंटल/एकड़",
        quintalsTotal: "क्विंटल कुल",
        perQuintal: "प्रति क्विंटल",
        frequency: "आवृत्ति",
        waterAmount: "पानी की मात्रा",
        perIrrigation: "प्रति सिंचाई",
        tip: "सुझाव",
        tipText: "बाढ़ सिंचाई की तुलना में 30-40% पानी बचाने के लिए ड्रिप सिंचाई या स्प्रिंकलर का उपयोग करें!",
        recommended: "अनुशंसित",
        application: "आवेदन",
        organicOption: "जैविक विकल्प",
        sustainableTip: "टिकाऊ सुझाव",
        sustainableTipText: "मिट्टी के स्वास्थ्य में सुधार और रासायनिक निर्भरता को कम करने के लिए फसल चक्र और जैव-उर्वरकों का प्रयोग करें।",
        grossIncome: "सकल आय",
        estimatedCost: "अनुमानित लागत",
        netProfit: "शुद्ध लाभ",
        roi: "निवेश पर वापसी",
        profitPerAcre: "प्रति एकड़ लाभ",
        waterSavingPotential: "जल बचत क्षमता",
        dripSave: "ड्रिप सिंचाई के साथ: <strong>12,000 लीटर/एकड़/दिन तक बचाएं</strong>",
        mulchSave: "मल्चिंग के साथ: <strong>वाष्पीकरण को 30-40% तक कम करें</strong>",
        rainwaterSave: "वर्षा जल संचयन के साथ: <strong>प्रति सीजन 50,000+ लीटर स्टोर करें</strong>"
    },
    kn: {
        appTitle: "ಸ್ಮಾರ್ಟ್ ಅಕ್ರಿ",
        appTagline: "ಬುದ್ಧಿವಂತ ಕೃಷಿ ಪರಿಹಾರಗಳು",
        navHome: "ಮುಖಪುಟ",
        navPlanner: "ಬೆಳೆ ಯೋಜನೆ",
        navAbout: "ನಮ್ಮ ಬಗ್ಗೆ",
        navImpact: "ಪರಿಣಾಮ",
        heroTitle: "ನೀರನ್ನು ಉಳಿಸಿ. ಸ್ಮಾರ್ಟ್ ಆಗಿ ಬೆಳೆಯಿರಿ. ಹೆಚ್ಚು ಗಳಿಸಿ.",
        heroSubtitle: "ನಿಮ್ಮ ಸ್ಥಳ, ಮಣ್ಣಿನ ಪ್ರಕಾರ ಮತ್ತು ಹವಾಮಾನ ಪರಿಸ್ಥಿತಿಗಳನ್ನು ಆಧರಿಸಿ ವೈಯಕ್ತಿಕಗೊಳಿಸಿದ ಬೆಳೆ ಶಿಫಾರಸುಗಳು ಮತ್ತು ನೀರಾವರಿ ವೇಳಾಪಟ್ಟಿಗಳನ್ನು ಪಡೆಯಿರಿ.",
        ctaButton: "ಯೋಜನೆಯನ್ನು ಪ್ರಾರಂಭಿಸಿ →",
        statWaterVal: "40%",
        statWaterText: "ನೀರಿನ ಉಳಿತಾಯ",
        statYieldVal: "30%",
        statYieldText: "ಇಳುವರಿ ಹೆಚ್ಚಳ",
        statProfitVal: "50%",
        statProfitText: "ಲಾಭದ ಬೆಳವಣಿಗೆ",
        plannerTitle: "ಬೆಳೆ ಯೋಜನೆ ಸಹಾಯಕ",
        plannerSubtitle: "ವೈಯಕ್ತಿಕ ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಲು ನಿಮ್ಮ ಜಮೀನಿನ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ",
        formTitle: "📍 ಜಮೀನಿನ ವಿವರಗಳು",
        labelLocation: "ಸ್ಥಳ (ರಾಜ್ಯ)",
        selectState: "ರಾಜ್ಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        labelSoil: "ಮಣ್ಣಿನ ಪ್ರಕಾರ",
        selectSoil: "ಮಣ್ಣನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        labelSeason: "ಪ್ರಸ್ತುತ ಋತು",
        selectSeason: "ಋತುವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        labelWater: "ನೀರಿನ ಲಭ್ಯತೆ",
        selectWater: "ನೀರಿನ ಮಟ್ಟವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        labelFarmSize: "ಜಮೀನಿನ ಗಾತ್ರ (ಎಕರೆ)",
        labelTemp: "ಪ್ರಸ್ತುತ ತಾಪಮಾನ (°C)",
        btnRecommend: "ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಿರಿ 🚀",
        resultCrops: "ಶಿಫಾರಸು ಮಾಡಲಾದ ಬೆಳೆಗಳು",
        resultIrrigation: "ನೀರಾವರಿ ವೇಳಾಪಟ್ಟಿ",
        resultFertilizer: "ಗೊಬ್ಬರ ಶಿಫಾರಸುಗಳು",
        resultReturns: "ಅಂದಾಜು ಆದಾಯ",
        resultEfficiency: "ನೀರು ದಕ್ಷತೆ ಸ್ಕೋರ್",
        aboutMissionTitle: "ನಮ್ಮ ಧ್ಯೇಯ",
        aboutMissionText: "ಬುದ್ಧಿವಂತ ಬೆಳೆ ಯೋಜನೆಯ ಮೂಲಕ ನೀರಿನ ಬಳಕೆಯನ್ನು ಅತ್ಯುತ್ತಮವಾಗಿಸಲು, ಬೆಳೆ ಇಳುವರಿಯನ್ನು ಹೆಚ್ಚಿಸಲು ಮತ್ತು ಲಾಭವನ್ನು ಹೆಚ್ಚಿಸಲು ರೈತರನ್ನು ಸಬಲೀಕರಣಗೊಳಿಸುವುದು.",
        aboutWorksTitle: "ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
        aboutWorksText: "ನಮ್ಮ ವ್ಯವಸ್ಥೆಯು ಸಾಬೀತಾದ ಕೃಷಿ ವಿಜ್ಞಾನವನ್ನು ಬಳಸಿಕೊಂಡು ಅತ್ಯುತ್ತಮ ಬೆಳೆಗಳು ಮತ್ತು ನೀರಾವರಿ ವಿಧಾನಗಳನ್ನು ಶಿಫಾರಸು ಮಾಡಲು ನಿಮ್ಮ ಸ್ಥಳ, ಮಣ್ಣಿನ ಪ್ರಕಾರ, ಋತು ಮತ್ತು ನೀರಿನ ಲಭ್ಯತೆಯನ್ನು ವಿಶ್ಲೇಷಿಸುತ್ತದೆ.",
        aboutImpactTitle: "ಪರಿಸರ ಪರಿಣಾಮ",
        aboutImpactText: "ನೀರಿನ ಬಳಕೆ ಮತ್ತು ಬೆಳೆ ಆಯ್ಕೆಯನ್ನು ಅತ್ಯುತ್ತಮವಾಗಿಸುವ ಮೂಲಕ, ನಾವು ಜಲ ಸಂಪನ್ಮೂಲಗಳನ್ನು ಸಂರಕ್ಷಿಸಲು ಮತ್ತು ಭಾರತದಾದ್ಯಂತ ಸುಸ್ಥಿರ ಕೃಷಿ ಪದ್ಧತಿಗಳನ್ನು ಉತ್ತೇಜಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತೇವೆ.",
        impactTitle: "ನೈಜ ಪ್ರಪಂಚದ ಪರಿಣಾಮ",
        impactWaterTitle: "🌊 ಜಲ ಸಂರಕ್ಷಣೆ",
        impactWaterText: "ಸ್ಮಾರ್ಟ್ ನೀರಾವರಿಯು ನೀರಿನ ವ್ಯರ್ಥವನ್ನು 40% ರಷ್ಟು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ, ನೀರಿನ ಕೊರತೆಯಿರುವ ಪ್ರದೇಶಗಳಲ್ಲಿ ರೈತರಿಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
        impactYieldTitle: "📈 ಹೆಚ್ಚಿದ ಇಳುವರಿ",
        impactYieldText: "ಮಣ್ಣು ಮತ್ತು ಹವಾಮಾನ ಆಧಾರಿತ ಸರಿಯಾದ ಬೆಳೆ ಆಯ್ಕೆಯು ಇಳುವರಿಯನ್ನು 25-30% ರಷ್ಟು ಸುಧಾರಿಸುತ್ತದೆ.",
        impactProfitTitle: "💰 ಉತ್ತಮ ಲಾಭ",
        impactProfitText: "ಅತ್ಯುತ್ತಮ ಕೃಷಿ ಪದ್ಧತಿಗಳು ಸಣ್ಣ ರೈತರ ನಿವ್ವಳ ಆದಾಯದಲ್ಲಿ 50% ಹೆಚ್ಚಳಕ್ಕೆ ಕಾರಣವಾಗುತ್ತವೆ.",
        impactSustTitle: "🌱 ಸುಸ್ಥಿರ ಕೃಷಿ",
        impactSustText: "ರಾಸಾಯನಿಕ ಗೊಬ್ಬರ ಬಳಕೆಯನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ ಮತ್ತು ಸಾವಯವ ಕೃಷಿ ವಿಧಾನಗಳನ್ನು ಉತ್ತೇಜಿಸುತ್ತದೆ.",
        footerTagline: "ಸುಸ್ಥಿರ ಭವಿಷ್ಯಕ್ಕಾಗಿ ಬುದ್ಧಿವಂತ ಕೃಷಿ",
        footerLinks: "ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು",
        footerContact: "ಸಂಪರ್ಕ",
        footerCopy: "ತಂತ್ರಜ್ಞಾನದೊಂದಿಗೆ ರೈತರನ್ನು ಸಬಲೀಕರಣಗೊಳಿಸುವುದು.",
        suitabilityScore: "ಸೂಕ್ತತೆ ಸ್ಕೋರ್",
        growingDuration: "ಬೆಳೆಯುವ ಅವಧಿ",
        expectedYield: "ನಿರೀಕ್ಷಿತ ಇಳುವರಿ",
        marketPrice: "ಮಾರುಕಟ್ಟೆ ಬೆಲೆ",
        waterEfficiency: "ನೀರು ದಕ್ಷತೆ",
        days: "ದಿನಗಳು",
        quintalsAcre: "ಕ್ವಿಂಟಾಲ್/ಎಕರೆ",
        quintalsTotal: "ಒಟ್ಟು ಕ್ವಿಂಟಾಲ್",
        perQuintal: "ಪ್ರತಿ ಕ್ವಿಂಟಾಲ್",
        frequency: "ಆವರ್ತನ",
        waterAmount: "ನೀರಿನ ಪ್ರಮಾಣ",
        perIrrigation: "ಪ್ರತಿ ನೀರಾವರಿ",
        tip: "ಸಲಹೆ",
        tipText: "ಪ್ರವಾಹ ನೀರಾವರಿಗೆ ಹೋಲಿಸಿದರೆ 30-40% ನೀರನ್ನು ಉಳಿಸಲು ಹನಿ ನೀರಾವರಿ ಅಥವಾ ಸಿಂಪಡಿಸುವಿಕೆಯನ್ನು ಬಳಸಿ!",
        recommended: "ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ",
        application: "ಅಪ್ಲಿಕೇಶನ್",
        organicOption: "ಸಾವಯವ ಆಯ್ಕೆ",
        sustainableTip: "ಸುಸ್ಥಿರ ಸಲಹೆ",
        sustainableTipText: "ಮಣ್ಣಿನ ಆರೋಗ್ಯವನ್ನು ಸುಧಾರಿಸಲು ಮತ್ತು ರಾಸಾಯನಿಕ ಅವಲಂಬನೆಯನ್ನು ಕಡಿಮೆ ಮಾಡಲು ಬೆಳೆ ಸುದತ್ತು ಮತ್ತು ಜೈವಿಕ ಗೊಬ್ಬರಗಳನ್ನು ಬಳಸಿ.",
        grossIncome: "ಒಟ್ಟು ಆದಾಯ",
        estimatedCost: "ಅಂದಾಜು ವೆಚ್ಚ",
        netProfit: "ನಿವ್ವಳ ಲಾಭ",
        roi: "ಹೂಡಿಕೆಯ ಮೇಲಿನ ಆದಾಯ",
        profitPerAcre: "ಎಕರೆಗೆ ಲಾಭ",
        waterSavingPotential: "ನೀರು ಉಳಿತಾಯ ಸಾಮರ್ಥ್ಯ",
        dripSave: "ಹನಿ ನೀರಾವರಿಯೊಂದಿಗೆ: <strong>ದಿನಕ್ಕೆ 12,000 ಲೀಟರ್/ಎಕರೆ ವರೆಗೆ ಉಳಿಸಿ</strong>",
        mulchSave: "ಮಲ್ಚಿಂಗ್‌ನೊಂದಿಗೆ: <strong>ಬಾಷ್ಪೀಕರಣವನ್ನು 30-40% ಕಡಿಮೆ ಮಾಡಿ</strong>",
        rainwaterSave: "ಮಳೆನೀರು ಕೊಯ್ಲಿನೊಂದಿಗೆ: <strong>ಪ್ರತಿ ಋತುವಿನಲ್ಲಿ 50,000+ ಲೀಟರ್ ಸಂಗ್ರಹಿಸಿ</strong>"
    }
};

// Crop Database with comprehensive information
const cropDatabase = {
    rice: {
        name: "Rice (Paddy)",
        name_hi: "चावल (धान)",
        name_kn: "ಭತ್ತ (ಅಕ್ಕಿ)",
        seasons: ["kharif"],
        soils: ["alluvial", "clay"],
        waterNeed: "high",
        tempRange: [20, 35],
        yieldPerAcre: 25, // quintals
        pricePerQuintal: 2000,
        duration: 120, // days
        fertilizer: "NPK 120:60:40 kg/acre",
        icon: "🌾"
    },
    wheat: {
        name: "Wheat",
        name_hi: "गेहूं",
        name_kn: "ಗೋಧಿ",
        seasons: ["rabi"],
        soils: ["alluvial", "clay", "black"],
        waterNeed: "medium",
        tempRange: [10, 25],
        yieldPerAcre: 20,
        pricePerQuintal: 2100,
        duration: 120,
        fertilizer: "NPK 100:50:30 kg/acre",
        icon: "🌾"
    },
    cotton: {
        name: "Cotton",
        name_hi: "कपास",
        name_kn: "ಹತ್ತಿ",
        seasons: ["kharif"],
        soils: ["black", "alluvial"],
        waterNeed: "medium",
        tempRange: [21, 30],
        yieldPerAcre: 15,
        pricePerQuintal: 5500,
        duration: 150,
        fertilizer: "NPK 80:40:40 kg/acre",
        icon: "🌱"
    },
    sugarcane: {
        name: "Sugarcane",
        name_hi: "गन्ना",
        name_kn: "ಬ್ಬು",
        seasons: ["kharif", "rabi"],
        soils: ["alluvial", "black", "red"],
        waterNeed: "high",
        tempRange: [20, 35],
        yieldPerAcre: 400,
        pricePerQuintal: 300,
        duration: 365,
        fertilizer: "NPK 150:75:75 kg/acre",
        icon: "🎋"
    },
    maize: {
        name: "Maize (Corn)",
        name_hi: "मक्का",
        name_kn: "ಮುಸುಕಿನ ಜೋಳ",
        seasons: ["kharif", "rabi", "zaid"],
        soils: ["alluvial", "red", "black"],
        waterNeed: "medium",
        tempRange: [21, 27],
        yieldPerAcre: 25,
        pricePerQuintal: 1800,
        duration: 90,
        fertilizer: "NPK 120:60:40 kg/acre",
        icon: "🌽"
    },
    pulses: {
        name: "Pulses (Chickpea/Lentil)",
        name_hi: "दालें (चना/मसूर)",
        name_kn: "ಬೆಳೆಗಳು (ಕಡಲೆ/ಮಸೂರ)",
        seasons: ["rabi"],
        soils: ["alluvial", "black", "red"],
        waterNeed: "low",
        tempRange: [15, 25],
        yieldPerAcre: 8,
        pricePerQuintal: 5000,
        duration: 100,
        fertilizer: "NPK 20:40:20 kg/acre",
        icon: "🫘"
    },
    groundnut: {
        name: "Groundnut (Peanut)",
        name_hi: "मूंगफली",
        name_kn: "ಶೇಂಗಾ (ಕಡಲೇಕಾಯಿ)",
        seasons: ["kharif", "zaid"],
        soils: ["sandy", "red", "black"],
        waterNeed: "medium",
        tempRange: [20, 30],
        yieldPerAcre: 12,
        pricePerQuintal: 5000,
        duration: 110,
        fertilizer: "NPK 25:50:75 kg/acre",
        icon: "🥜"
    },
    soybean: {
        name: "Soybean",
        name_hi: "सोयाबीन",
        name_kn: "ಸೋಯಾಬೀನ್",
        seasons: ["kharif"],
        soils: ["alluvial", "black", "red"],
        waterNeed: "medium",
        tempRange: [20, 30],
        yieldPerAcre: 12,
        pricePerQuintal: 4000,
        duration: 100,
        fertilizer: "NPK 30:60:40 kg/acre",
        icon: "🫛"
    },
    vegetables: {
        name: "Vegetables (Tomato/Potato)",
        name_hi: "सब्जियां (टमाटर/आलू)",
        name_kn: "ತರಕಾರಿಗಳು (ಟೊಮೇಟೊ/ಆಲೂಗಡ್ಡೆ)",
        seasons: ["rabi", "zaid"],
        soils: ["alluvial", "red", "sandy"],
        waterNeed: "medium",
        tempRange: [15, 30],
        yieldPerAcre: 100,
        pricePerQuintal: 1500,
        duration: 90,
        fertilizer: "NPK 100:50:50 kg/acre",
        icon: "🥔"
    },
    millet: {
        name: "Pearl Millet (Bajra)",
        name_hi: "बाजरा",
        name_kn: "ಸಜ್ಜೆ (ಬಾಜ್ರಾ)",
        seasons: ["kharif"],
        soils: ["sandy", "laterite"],
        waterNeed: "low",
        tempRange: [25, 35],
        yieldPerAcre: 10,
        pricePerQuintal: 2000,
        duration: 75,
        fertilizer: "NPK 60:30:20 kg/acre",
        icon: "🌾"
    }
};

// Helper function to get text
function t(key) {
    return translations[currentLanguage][key] || translations['en'][key] || key;
}

// Helper function to get crop name
function getCropName(crop) {
    if (currentLanguage === 'en') return crop.name;
    return crop[`name_${currentLanguage}`] || crop.name;
}

// Change Language Function
function changeLanguage(lang) {
    currentLanguage = lang;

    // Update all elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    // If results are visible, re-generate them to update language
    if (document.getElementById("resultsSection").style.display === "block") {
        generateRecommendation();
    }
}

// Main function to generate recommendations
function generateRecommendation() {
    // Get input values
    const location = document.getElementById("location").value;
    const soilType = document.getElementById("soilType").value;
    const season = document.getElementById("season").value;
    const waterAvailability = document.getElementById("waterAvailability").value;
    const farmSize = parseFloat(document.getElementById("farmSize").value);
    const temperature = parseFloat(document.getElementById("temperature").value);

    // Validate inputs
    if (!location || !soilType || !season || !waterAvailability || !farmSize || !temperature) {
        alert("Please fill in all fields!");
        return;
    }

    // Show results section
    document.getElementById("resultsSection").style.display = "block";

    // Scroll to results
    document.getElementById("resultsSection").scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    // Generate recommendations
    const recommendedCrops = getCropRecommendations(soilType, season, waterAvailability, temperature);
    displayCropRecommendations(recommendedCrops, farmSize);

    // Generate irrigation schedule
    displayIrrigationSchedule(waterAvailability, season, recommendedCrops[0]);

    // Generate fertilizer advice
    displayFertilizerAdvice(recommendedCrops);

    // Calculate and display returns
    displayEstimatedReturns(recommendedCrops[0], farmSize);

    // Calculate water efficiency score
    displayWaterEfficiency(waterAvailability, recommendedCrops[0]);

    // Render Market Price Chart
    if (recommendedCrops.length > 0) {
        renderPriceChart(getCropName(recommendedCrops[0]));
    }
}

// Get crop recommendations based on inputs
function getCropRecommendations(soilType, season, waterAvailability, temperature) {
    let recommendations = [];

    for (let crop in cropDatabase) {
        const cropData = cropDatabase[crop];
        let score = 0;

        // Check season compatibility
        if (cropData.seasons.includes(season)) score += 30;

        // Check soil compatibility
        if (cropData.soils.includes(soilType)) score += 30;

        // Check water need vs availability
        if (waterAvailability === "high" && cropData.waterNeed === "high") score += 20;
        if (waterAvailability === "medium" && cropData.waterNeed === "medium") score += 20;
        if (waterAvailability === "low" && cropData.waterNeed === "low") score += 20;
        if (waterAvailability === "high" && cropData.waterNeed === "medium") score += 15;
        if (waterAvailability === "medium" && cropData.waterNeed === "low") score += 15;

        // Check temperature range
        if (temperature >= cropData.tempRange[0] && temperature <= cropData.tempRange[1]) {
            score += 20;
        }

        if (score >= 50) {
            recommendations.push({
                ...cropData,
                suitabilityScore: score,
                cropKey: crop
            });
        }
    }

    // Sort by suitability score
    recommendations.sort((a, b) => b.suitabilityScore - a.suitabilityScore);

    // Return top 3 recommendations
    return recommendations.slice(0, 3);
}

// Display crop recommendations
function displayCropRecommendations(crops, farmSize) {
    const container = document.getElementById("cropRecommendations");

    if (crops.length === 0) {
        container.innerHTML = `
            <p style="color: #f44336;">No suitable crops found for your conditions. Please adjust your inputs.</p>
        `;
        return;
    }

    let html = '';

    crops.forEach((crop, index) => {
        const waterEfficiency = crop.waterNeed === "low" ? "High" : crop.waterNeed === "medium" ? "Medium" : "Low";
        const waterColor = crop.waterNeed === "low" ? "#4caf50" : crop.waterNeed === "medium" ? "#ff9800" : "#f44336";

        html += `
            <div class="crop-item">
                <h4>${crop.icon} ${getCropName(crop)} ${index === 0 ? '⭐' : ''}</h4>
                <p><strong>${t('suitabilityScore')}:</strong> ${crop.suitabilityScore}/100</p>
                <p><strong>${t('growingDuration')}:</strong> ${crop.duration} ${t('days')}</p>
                <p><strong>${t('expectedYield')}:</strong> ${crop.yieldPerAcre} ${t('quintalsAcre')} (${(crop.yieldPerAcre * farmSize).toFixed(1)} ${t('quintalsTotal')})</p>
                <p><strong>${t('marketPrice')}:</strong> ₹${crop.pricePerQuintal}/${t('perQuintal')}</p>
                <span class="efficiency-badge" style="background-color: ${waterColor};">
                    💧 ${t('waterEfficiency')}: ${waterEfficiency}
                </span>
            </div>
        `;
    });

    container.innerHTML = html;
}

// Display irrigation schedule
function displayIrrigationSchedule(waterAvailability, season, topCrop) {
    const container = document.getElementById("irrigationSchedule");

    if (!topCrop) {
        container.innerHTML = '<p>No irrigation schedule available.</p>';
        return;
    }

    let schedule = [];

    if (topCrop.waterNeed === "high") {
        schedule = [
            { phase: "Initial Stage (0-30 days)", frequency: "Every 3-4 days", amount: "50mm" },
            { phase: "Development Stage (31-60 days)", frequency: "Every 5-7 days", amount: "60mm" },
            { phase: "Mid Season (61-90 days)", frequency: "Every 4-5 days", amount: "70mm" },
            { phase: "Late Season (91+ days)", frequency: "Every 7-10 days", amount: "40mm" }
        ];
    } else if (topCrop.waterNeed === "medium") {
        schedule = [
            { phase: "Initial Stage (0-30 days)", frequency: "Every 5-7 days", amount: "40mm" },
            { phase: "Development Stage (31-60 days)", frequency: "Every 7-10 days", amount: "50mm" },
            { phase: "Mid Season (61-90 days)", frequency: "Every 7-10 days", amount: "50mm" },
            { phase: "Late Season (91+ days)", frequency: "Every 10-14 days", amount: "30mm" }
        ];
    } else {
        schedule = [
            { phase: "Initial Stage (0-30 days)", frequency: "Every 10-15 days", amount: "30mm" },
            { phase: "Development Stage (31-60 days)", frequency: "Every 12-15 days", amount: "35mm" },
            { phase: "Mid Season (61-90 days)", frequency: "Minimal/Rainfed", amount: "20mm" },
            { phase: "Late Season (91+ days)", frequency: "Rainfed only", amount: "15mm" }
        ];
    }

    let html = `<p style="margin-bottom: 1rem;"><strong>For ${getCropName(topCrop)}:</strong></p>`;

    schedule.forEach(item => {
        html += `
            <div class="schedule-day">
                <h5>${item.phase}</h5>
                <p>💧 <strong>${t('frequency')}:</strong> ${item.frequency}</p>
                <p>🌊 <strong>${t('waterAmount')}:</strong> ${item.amount} ${t('perIrrigation')}</p>
            </div>
        `;
    });

    html += `
        <div style="margin-top: 1rem; padding: 1rem; background: #fff3e0; border-radius: 8px;">
            <p><strong>💡 ${t('tip')}:</strong> ${t('tipText')}</p>
        </div>
    `;

    container.innerHTML = html;
}

// Display fertilizer advice
function displayFertilizerAdvice(crops) {
    const container = document.getElementById("fertilizerAdvice");

    if (crops.length === 0) {
        container.innerHTML = '<p>No fertilizer recommendations available.</p>';
        return;
    }

    let html = '';

    crops.slice(0, 2).forEach(crop => {
        html += `
            <div class="fertilizer-item">
                <h4>${crop.icon} ${getCropName(crop)}</h4>
                <p><strong>${t('recommended')}:</strong> ${crop.fertilizer}</p>
                <p><strong>${t('application')}:</strong> Split into 3 doses - Basal (50%), 30 days (30%), 60 days (20%)</p>
                <p><strong>${t('organicOption')}:</strong> Add 5-7 tons of compost/farmyard manure per acre</p>
            </div>
        `;
    });

    html += `
        <div style="margin-top: 1rem; padding: 1rem; background: #e8f5e9; border-radius: 8px;">
            <p><strong>🌱 ${t('sustainableTip')}:</strong> ${t('sustainableTipText')}</p>
        </div>
    `;

    container.innerHTML = html;
}

// Display estimated returns
function displayEstimatedReturns(topCrop, farmSize) {
    const container = document.getElementById("estimatedReturns");

    if (!topCrop) {
        container.innerHTML = '<p>No return estimates available.</p>';
        return;
    }

    const totalYield = topCrop.yieldPerAcre * farmSize;
    const grossIncome = totalYield * topCrop.pricePerQuintal;
    const estimatedCost = farmSize * 15000; // Average cost per acre
    const netProfit = grossIncome - estimatedCost;
    const profitPercentage = ((netProfit / estimatedCost) * 100).toFixed(1);

    const html = `
        <div class="returns-grid">
            <div class="return-item">
                <h4>₹${grossIncome.toLocaleString('en-IN')}</h4>
                <p>${t('grossIncome')}</p>
            </div>
            <div class="return-item">
                <h4>₹${estimatedCost.toLocaleString('en-IN')}</h4>
                <p>${t('estimatedCost')}</p>
            </div>
            <div class="return-item" style="background: #c8e6c9;">
                <h4>₹${netProfit.toLocaleString('en-IN')}</h4>
                <p>${t('netProfit')}</p>
            </div>
            <div class="return-item" style="background: #c8e6c9;">
                <h4>${profitPercentage}%</h4>
                <p>${t('roi')}</p>
            </div>
        </div>
        <div style="margin-top: 1.5rem; padding: 1rem; background: #e3f2fd; border-radius: 8px; text-align: center;">
            <p><strong>💰 ${t('profitPerAcre')}:</strong> ₹${(netProfit / farmSize).toLocaleString('en-IN')}</p>
            <p style="margin-top: 0.5rem; font-size: 0.9rem; color: #666;">*Estimates based on average market prices and farming costs</p>
        </div>
    `;

    container.innerHTML = html;
}

// Display water efficiency score
function displayWaterEfficiency(waterAvailability, topCrop) {
    const container = document.getElementById("waterEfficiency");

    if (!topCrop) {
        container.innerHTML = '<p>No efficiency data available.</p>';
        return;
    }

    let efficiencyScore = 0;
    let description = '';

    // Calculate efficiency based on water need vs availability match
    if (waterAvailability === "low" && topCrop.waterNeed === "low") {
        efficiencyScore = 95;
        description = "Excellent! Optimal water usage for your availability.";
    } else if (waterAvailability === "medium" && topCrop.waterNeed === "medium") {
        efficiencyScore = 85;
        description = "Very Good! Balanced water consumption.";
    } else if (waterAvailability === "high" && topCrop.waterNeed === "high") {
        efficiencyScore = 75;
        description = "Good! Adequate water for crop needs.";
    } else if (waterAvailability === "high" && topCrop.waterNeed === "medium") {
        efficiencyScore = 80;
        description = "Good! Efficient use with buffer availability.";
    } else if (waterAvailability === "medium" && topCrop.waterNeed === "low") {
        efficiencyScore = 90;
        description = "Excellent! Low water crop with good availability.";
    } else if (waterAvailability === "high" && topCrop.waterNeed === "low") {
        efficiencyScore = 85;
        description = "Very Good! Conservative water use.";
    } else {
        efficiencyScore = 60;
        description = "Fair. Consider water conservation methods.";
    }

    const html = `
        <div class="efficiency-meter">
            <div class="efficiency-fill" style="width: ${efficiencyScore}%;">
                ${efficiencyScore}%
            </div>
        </div>
        <div class="efficiency-description">
            ${description}
        </div>
        <div style="margin-top: 1.5rem; background: white; padding: 1rem; border-radius: 8px;">
            <p><strong>💧 ${t('waterSavingPotential')}:</strong></p>
            <p style="margin-top: 0.5rem;">${t('dripSave')}</p>
            <p>${t('mulchSave')}</p>
            <p>${t('rainwaterSave')}</p>
        </div>
    `;

    container.innerHTML = html;
}

// Smooth scroll for navigation
document.addEventListener('DOMContentLoaded', function () {
    // Add smooth scrolling to all links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
