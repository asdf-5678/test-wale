// 1. अपनी सेटिंग्स यहाँ अपडेट करें
const shareBgUrl = "certiface.png";
const scriptURL = 'https://script.google.com/macros/s/AKfycby3v47hKEcfAIksCJkzQXMAlceeJH4AeErnSwwS2aWQf2OOd_Gv2Ao90Fzkf-sjRDlt/exec'; 

const quiz = [
{ q: "The term 'epithelium' was given by:", opt: ["Bichat","Grew","Ruysh","Mayer"], ans: "Ruysh" },
{ q: "The term 'animal tissue' was given by:", opt: ["Grew","Bichat","Ruysh","Malpighi"], ans: "Bichat" },
{ q: "The term 'plant tissue' was coined by:", opt: ["Mayer","Grew","Bichat","Ruysh"], ans: "Grew" },
{ q: "Study of tissues is called:", opt: ["Cytology","Histology","Anatomy","Physiology"], ans: "Histology" },
{ q: "The word 'Histology' was given by:", opt: ["Bichat","Mayer","Grew","Malpighi"], ans: "Mayer" },
{ q: "Father of Histology is:", opt: ["Mayer","Malpighi","Bichat","Virchow"], ans: "Bichat" },
{ q: "Microscopic study of tissues is called:", opt: ["Gross anatomy","Microscopic anatomy","Embryology","Pathology"], ans: "Microscopic anatomy" },
{ q: "Founder of Microscopic Anatomy:", opt: ["Bichat","Mayer","Malpighi","Grew"], ans: "Malpighi" },
{ q: "Histology deals with:", opt: ["Organs","Cells","Tissues","Systems"], ans: "Tissues" },
{ q: "Bichat is known for:", opt: ["Plant tissues","Animal tissues","Histology term","Cytology"], ans: "Animal tissues" },

{ q: "Malpighi used:", opt: ["Naked eye","Microscope","Telescope","Lens only"], ans: "Microscope" },
{ q: "Histology mainly uses:", opt: ["Macroscopic tools","Microscopes","Chemicals","Radiation"], ans: "Microscopes" },
{ q: "Tissue is a group of:", opt: ["Organs","Cells","Systems","Molecules"], ans: "Cells" },
{ q: "Similar cells performing same function form:", opt: ["Organ","Tissue","System","Organism"], ans: "Tissue" },
{ q: "First scientific tissue classification was done by:", opt: ["Grew","Bichat","Mayer","Darwin"], ans: "Bichat" },
{ q: "Plant tissue term came before:", opt: ["Animal tissue","Histology","Cytology","Anatomy"], ans: "Animal tissue" },
{ q: "Histology is part of:", opt: ["Zoology","Anatomy","Botany","Ecology"], ans: "Anatomy" },
{ q: "The basic unit of tissue is:", opt: ["Organ","Cell","Nucleus","Molecule"], ans: "Cell" },
{ q: "Study of cells is called:", opt: ["Histology","Cytology","Anatomy","Pathology"], ans: "Cytology" },
{ q: "Histology is essential for:", opt: ["Cooking","Diagnosis","Farming","Astronomy"], ans: "Diagnosis" },

{ q: "Tissue study without microscope is:", opt: ["Histology","Gross anatomy","Cytology","Genetics"], ans: "Gross anatomy" },
{ q: "Histology helps in:", opt: ["Disease study","Weather study","Space study","Soil study"], ans: "Disease study" },
{ q: "Bichat worked mainly on:", opt: ["Plants","Animals","Microbes","Fungi"], ans: "Animals" },
{ q: "Malpighi is called father of:", opt: ["Botany","Microscopic anatomy","Zoology","Genetics"], ans: "Microscopic anatomy" },
{ q: "Histology studies:", opt: ["Tissue structure","Tissue function","Both","None"], ans: "Both" },
{ q: "Tissue level organization lies between:", opt: ["Cell & organ","Organ & system","System & organism","Atom & molecule"], ans: "Cell & organ" },
{ q: "Scientific study of tissue started in:", opt: ["Modern era","Ancient era","Medieval era","None"], ans: "Modern era" },
{ q: "Histology is useful in:", opt: ["Medical science","Engineering","Commerce","Law"], ans: "Medical science" },
{ q: "Mayer contributed in:", opt: ["Naming histology","Tissue discovery","Cell theory","Evolution"], ans: "Naming histology" },
{ q: "Ruysh contributed to:", opt: ["Plant tissue","Epithelium","Muscle","Nervous tissue"], ans: "Epithelium" },

{ q: "Tissue classification depends on:", opt: ["Color","Structure & function","Size","Shape only"], ans: "Structure & function" },
{ q: "Histology requires staining because:", opt: ["Cells are invisible","Cells lack color","Cells are too big","None"], ans: "Cells lack color" },
{ q: "Basic tissue types in animals:", opt: ["2","3","4","5"], ans: "4" },
{ q: "Tissue helps in:", opt: ["Division of labour","Respiration only","Digestion only","None"], ans: "Division of labour" },
{ q: "Tissue concept improves:", opt: ["Efficiency","Weakness","Size","Color"], ans: "Efficiency" },
{ q: "Tissue forms:", opt: ["Organs","Cells","Systems","Molecules"], ans: "Organs" },
{ q: "Histology is closely related to:", opt: ["Physiology","Chemistry","Physics","Math"], ans: "Physiology" },
{ q: "Microscopic anatomy focuses on:", opt: ["Small structures","Large organs","Systems","Environment"], ans: "Small structures" },
{ q: "Histology is essential in:", opt: ["Pathology","Geography","Politics","Sports"], ans: "Pathology" },
{ q: "Tissue study includes:", opt: ["Structure","Function","Origin","All"], ans: "All" },

{ q: "Epithelial tissue function includes:", opt: ["Protection","Secretion","Absorption","All"], ans: "All" },
{ q: "Epithelium originates from:", opt: ["Ectoderm","Mesoderm","Endoderm","All"], ans: "All" },
{ q: "Epithelium is:", opt: ["Vascular","Avascular","Semi-vascular","None"], ans: "Avascular" },
{ q: "Epithelium rests on:", opt: ["Bone","Basement membrane","Muscle","Blood"], ans: "Basement membrane" },
{ q: "Basement membrane is:", opt: ["Living","Non-living","Semi-living","None"], ans: "Non-living" },
{ q: "Basement membrane is:", opt: ["Permeable","Impermeable","Semi-permeable","None"], ans: "Semi-permeable" },
{ q: "Basal lamina is made of:", opt: ["Lipids","Glycoproteins","DNA","RNA"], ans: "Glycoproteins" },
{ q: "Fibrous lamina contains:", opt: ["Collagen","Reticular fibers","Both","None"], ans: "Both" },
{ q: "Interdigitations are:", opt: ["Flat structures","Finger-like projections","Circular","Spiral"], ans: "Finger-like projections" },
{ q: "Tight junctions:", opt: ["Allow leakage","Prevent leakage","Transport nutrients","Store fat"], ans: "Prevent leakage" },

{ q: "Gap junctions:", opt: ["Provide support","Allow communication","Prevent leakage","Bind cells"], ans: "Allow communication" },
{ q: "Desmosomes:", opt: ["Communication","Mechanical strength","Transport","Secretion"], ans: "Mechanical strength" },
{ q: "Cilia function:", opt: ["Movement","Protection","Storage","Digestion"], ans: "Movement" },
{ q: "Microvilli function:", opt: ["Increase surface area","Movement","Protection","Storage"], ans: "Increase surface area" },
{ q: "Stereocilia are:", opt: ["Motile","Non-motile","Both","None"], ans: "Non-motile" },
{ q: "Simple epithelium has:", opt: ["One layer","Two layers","Many layers","None"], ans: "One layer" },
{ q: "Squamous epithelium is:", opt: ["Flat","Cuboidal","Columnar","Round"], ans: "Flat" },
{ q: "Simple squamous found in:", opt: ["Alveoli","Kidney","Blood vessels","All"], ans: "All" },
{ q: "Endothelium lines:", opt: ["Blood vessels","Nerves","Bones","Skin"], ans: "Blood vessels" },
{ q: "Mesothelium lines:", opt: ["Body cavities","Brain","Muscles","Bones"], ans: "Body cavities" },

{ q: "Simple squamous epithelium is also called:", opt: ["Cuboidal","Pavement epithelium","Columnar","Stratified"], ans: "Pavement epithelium" },
{ q: "Bowman's capsule is lined by:", opt: ["Cuboidal epithelium","Squamous epithelium","Columnar epithelium","Stratified epithelium"], ans: "Squamous epithelium" },
{ q: "Alveoli of lungs contain:", opt: ["Columnar cells","Squamous cells","Cuboidal cells","Ciliated cells"], ans: "Squamous cells" },
{ q: "Function of simple squamous epithelium:", opt: ["Protection","Diffusion","Storage","Movement"], ans: "Diffusion" },
{ q: "Epithelium covering blood vessels is:", opt: ["Mesothelium","Endothelium","Cuboidal","Columnar"], ans: "Endothelium" },
{ q: "Epithelium lining body cavities is:", opt: ["Endothelium","Mesothelium","Stratified","Transitional"], ans: "Mesothelium" },
{ q: "Ciliated epithelium helps in:", opt: ["Absorption","Movement of particles","Storage","Secretion only"], ans: "Movement of particles" },
{ q: "Goblet cells are responsible for:", opt: ["Movement","Secretion of mucus","Absorption","Protection"], ans: "Secretion of mucus" },
{ q: "Stratified epithelium has:", opt: ["Single layer","Multiple layers","No layers","Fluid layers"], ans: "Multiple layers" },
{ q: "Stratified epithelium mainly provides:", opt: ["Absorption","Protection","Secretion","Diffusion"], ans: "Protection" },

{ q: "Keratinized epithelium is found in:", opt: ["Intestine","Skin","Lungs","Kidney"], ans: "Skin" },
{ q: "Non-keratinized epithelium is found in:", opt: ["Skin","Mouth","Bone","Blood"], ans: "Mouth" },
{ q: "Cuboidal epithelium is found in:", opt: ["Alveoli","Kidney tubules","Blood vessels","Skin"], ans: "Kidney tubules" },
{ q: "Columnar epithelium is found in:", opt: ["Stomach","Bones","Heart","Brain"], ans: "Stomach" },
{ q: "Columnar epithelium function:", opt: ["Protection","Secretion and absorption","Movement","Support"], ans: "Secretion and absorption" },
{ q: "Pseudostratified epithelium appears:", opt: ["Single layered","Multi-layered","Both","None"], ans: "Both" },
{ q: "Pseudostratified epithelium is found in:", opt: ["Trachea","Skin","Bone","Blood"], ans: "Trachea" },
{ q: "Transitional epithelium is found in:", opt: ["Kidney","Urinary bladder","Lungs","Heart"], ans: "Urinary bladder" },
{ q: "Transitional epithelium function:", opt: ["Stretching","Protection","Absorption","Movement"], ans: "Stretching" },
{ q: "Epithelium lacks:", opt: ["Cells","Blood vessels","Nucleus","Cytoplasm"], ans: "Blood vessels" },

{ q: "Connective tissue function includes:", opt: ["Support","Binding","Protection","All"], ans: "All" },
{ q: "Connective tissue originates from:", opt: ["Ectoderm","Mesoderm","Endoderm","All"], ans: "Mesoderm" },
{ q: "Connective tissue is:", opt: ["Avascular","Vascular","Non-living","None"], ans: "Vascular" },
{ q: "Main component of connective tissue:", opt: ["Matrix","Cells","Fibers","All"], ans: "All" },
{ q: "Matrix of connective tissue is:", opt: ["Solid","Fluid","Semi-solid","All"], ans: "All" },
{ q: "Fibers in connective tissue include:", opt: ["Collagen","Elastic","Reticular","All"], ans: "All" },
{ q: "Collagen fibers provide:", opt: ["Flexibility","Strength","Movement","Storage"], ans: "Strength" },
{ q: "Elastic fibers provide:", opt: ["Rigidity","Elasticity","Strength","Support"], ans: "Elasticity" },
{ q: "Reticular fibers form:", opt: ["Framework","Muscles","Blood","Bones"], ans: "Framework" },
{ q: "Areolar tissue is:", opt: ["Loose connective tissue","Dense connective tissue","Fluid tissue","None"], ans: "Loose connective tissue" },

{ q: "Areolar tissue function:", opt: ["Packing","Binding","Support","All"], ans: "All" },
{ q: "Adipose tissue stores:", opt: ["Protein","Fat","Water","Minerals"], ans: "Fat" },
{ q: "Adipose tissue helps in:", opt: ["Insulation","Protection","Energy storage","All"], ans: "All" },
{ q: "Dense connective tissue includes:", opt: ["Tendon","Ligament","Both","None"], ans: "Both" },
{ q: "Tendon connects:", opt: ["Bone to bone","Muscle to bone","Muscle to muscle","Bone to muscle"], ans: "Muscle to bone" },
{ q: "Ligament connects:", opt: ["Muscle to bone","Bone to bone","Bone to muscle","Muscle to muscle"], ans: "Bone to bone" },
{ q: "Cartilage is:", opt: ["Hard","Flexible","Liquid","None"], ans: "Flexible" },
{ q: "Bone is:", opt: ["Flexible","Hard connective tissue","Liquid","None"], ans: "Hard connective tissue" },
{ q: "Blood is:", opt: ["Solid tissue","Fluid connective tissue","Epithelial tissue","Muscular tissue"], ans: "Fluid connective tissue" },
{ q: "Plasma is:", opt: ["Cell","Matrix of blood","Fiber","Tissue"], ans: "Matrix of blood" },

{ q: "RBC function:", opt: ["Immunity","Oxygen transport","Clotting","Digestion"], ans: "Oxygen transport" },
{ q: "WBC function:", opt: ["Oxygen transport","Immunity","Clotting","Storage"], ans: "Immunity" },
{ q: "Platelets function:", opt: ["Oxygen transport","Immunity","Clotting","Digestion"], ans: "Clotting" },
{ q: "Lymph is:", opt: ["Blood","Tissue fluid","Bone","Muscle"], ans: "Tissue fluid" },
{ q: "Matrix of bone contains:", opt: ["Calcium salts","Lipids","Proteins","Water"], ans: "Calcium salts" },
{ q: "Osteocytes are:", opt: ["Bone cells","Muscle cells","Blood cells","Nerve cells"], ans: "Bone cells" },
{ q: "Cartilage cells are:", opt: ["Osteocytes","Chondrocytes","Neurons","Myocytes"], ans: "Chondrocytes" },
{ q: "Connective tissue cells are widely:", opt: ["Packed","Scattered","Absent","Layered"], ans: "Scattered" },
{ q: "Ground substance is:", opt: ["Fluid matrix","Solid matrix","Fiber","Cell"], ans: "Fluid matrix" },
{ q: "Connective tissue supports:", opt: ["Organs","Cells","Systems","None"], ans: "Organs" },

{ q: "Bone marrow produces:", opt: ["RBC","WBC","Platelets","All"], ans: "All" },
{ q: "Skeletal system is made of:", opt: ["Muscle","Bone","Blood","Nerve"], ans: "Bone" },
{ q: "Connective tissue binds:", opt: ["Organs","Cells","Tissues","All"], ans: "All" },
{ q: "Adipose tissue is found under:", opt: ["Skin","Bone","Muscle","Brain"], ans: "Skin" },
{ q: "Cartilage is found in:", opt: ["Nose","Ear","Both","None"], ans: "Both" },
{ q: "Blood transports:", opt: ["Oxygen","Nutrients","Waste","All"], ans: "All" },
{ q: "Connective tissue repair is:", opt: ["Slow","Fast","Moderate","None"], ans: "Slow" },
{ q: "Fibroblasts produce:", opt: ["Fibers","Blood","Hormones","Enzymes"], ans: "Fibers" },
{ q: "Macrophages function:", opt: ["Defense","Transport","Storage","Movement"], ans: "Defense" },
{ q: "Mast cells release:", opt: ["Hormones","Histamine","Enzymes","Oxygen"], ans: "Histamine" }
];
let i = 0, totalSec = 0, qSec = 0;
let userAns = [];
let totalTimer, qTimer;

// --- QUIZ START ---
function startQuiz() {
    const name = document.getElementById("username").value.trim();
    if (!name) { alert("कृपया अपना नाम भरें!"); return; }
    localStorage.setItem("name", name);
    document.getElementById("startScreen").style.display = "none";
    document.getElementById("quizScreen").classList.remove("hidden");
    loadQ();
    totalTimer = setInterval(() => {
        totalSec++;
        document.getElementById("totalTime").innerText = totalSec;
    }, 1000);
}

// --- LOAD QUESTION ---
function loadQ() {
    if (i >= quiz.length) return;
    
    document.getElementById("showBtn").style.display = "block";
    document.getElementById("question").innerText = (i + 1) + ". " + quiz[i].q;
    
    // ऑप्शंस को रिसेट करें और छुपाएं
    const optionsDiv = document.getElementById("options");
    optionsDiv.classList.add("hidden");
    optionsDiv.innerHTML = ""; 

    let html = "";
    quiz[i].opt.forEach((o, index) => {
        // Animation delay सिर्फ तभी चलेगा जब 'hidden' क्लास हटेगी
        html += `<div class='option' style='animation-delay: ${index * 0.1}s' onclick="selectAns('${o}', event)">${o}</div>`;
    });
    optionsDiv.innerHTML = html;
}

// --- SHOW OPTIONS (ANIMATION TRIGGERS HERE) ---
function showOptions() {
    const optionsDiv = document.getElementById("options");
    optionsDiv.classList.remove("hidden");
    document.getElementById("showBtn").style.display = "none";
    
    qSec = 0;
    clearInterval(qTimer);
    qTimer = setInterval(() => {
        qSec++;
        document.getElementById("qTime").innerText = qSec;
        if (qSec >= 10 && userAns[i]) { 
            nextQ(); 
        }
    }, 1000);
}

// --- SELECT ANSWER ---
function selectAns(a, event) {
    userAns[i] = a;
    const allOptions = document.querySelectorAll(".option");
    allOptions.forEach(opt => {
        opt.style.background = "#1e2a44";
        opt.style.animation = "none"; // टिक करने पर एनीमेशन रोक दें
        opt.style.opacity = "1";
    });
    event.target.style.background = "#4caf50";
}

// --- BLINK LOGIC ---
function blinkElement(el) {
    if (!el) return;
    el.classList.add("blink-red");
    setTimeout(() => {
        el.classList.remove("blink-red");
    }, 1000);
}

// --- NEXT QUESTION (NO RE-ANIMATION ON BLINK) ---
function nextQ() {
    // अगर यूजर ने जवाब नहीं दिया है
    if (!userAns[i]) {
        const optionsDiv = document.getElementById("options");
        
        if (optionsDiv.classList.contains("hidden")) { 
            blinkElement(document.getElementById("showBtn")); 
        } else { 
            const allOptions = document.querySelectorAll(".option");
            allOptions.forEach(opt => {
                // एनीमेशन हटाकर सीधे ब्लिंक करें ताकि दोबारा न गिरे
                opt.style.animation = 'none'; 
                opt.style.opacity = '1';
                blinkElement(opt);
            });
        }
        return; // यहीं रुकें, loadQ() कॉल न करें
    }
    
    // अगर जवाब दे दिया है, तभी आगे बढ़ें
    clearInterval(qTimer);
    i++;
    loadQ();
}

function skipQ() { 
    userAns[i] = "Skipped"; 
    nextQ(); 
}

// --- SUBMIT & RESULTS ---
function submitQuiz() {
    clearInterval(totalTimer);
    clearInterval(qTimer);
    let correct = 0, wrong = 0, skipped = 0;
    
    quiz.forEach((q, index) => {
        let ua = userAns[index];
        if (!ua || ua === "Skipped") skipped++;
        else if (ua === q.ans) correct++;
        else wrong++;
    });

    let percent = (correct / quiz.length) * 100;
    let date = new Date().toLocaleDateString();

    let html = `<div id="pdfContent"><div id='scoreCard' class='scoreCard'>

    <h1 class="main-title">CERTIFICATE</h1>
            
            <p style="color: #444; font-size: 0.9rem; margin-bottom: 5px;">This is to certify that</p>

        <h2 class="resultName">${localStorage.getItem("name")}</h2>

        <div class="resultDetails">
            <p><strong>Total Questions:</strong> ${quiz.length}</p>

            <p style="color: #008104;"><strong>Correct:</strong> ${correct}</p>
            <p style="color: #ff4444;"><strong>Wrong:</strong> ${wrong}</p>
            <p><strong>Percentage:</strong> ${percent.toFixed(2)}%</p>
            <p><strong>Time:</strong> ${totalSec}s</p>
            <p>Date: ${date}📅</p>
            </div>   
            <p style="color: #444; font-size: 1rem; margin-top: 15px; ">👉 “No excuses — only results matter.” </p>



</div>
<div class='solutionSection' style="text-align: center;">
        <h2 style="margin-bottom: 10px;">Review</h2>
        
        <hr style="border: 0; height: 2px; background: linear-gradient(to right, transparent, #2563eb, transparent); width: 80%; margin: 0 auto 20px auto;">

        <div style="text-align: left; display: inline-block; width: 100%; max-width: 500px;">`;

      quiz.forEach((q, index) => {
        let ua = userAns[index] || "Unanswered";
        let statusIcon = ua === q.ans ? "✅" : (ua === "Skipped" || ua === "Unanswered" ? "🟡" : "❌");

        html += `
            <div style="margin-bottom: 15px; border-bottom: 1px dashed #ccc; padding-bottom: 10px;">
                <strong>${index + 1}. ${q.q}</strong><br>
                <span style="color: ${ua === q.ans ? 'green' : 'red'}">Your Answer: ${ua} ${statusIcon}</span><br>
                <span style="color: blue;">Correct Answer: ${q.ans}</span>
            </div>`;
      });
    html += `</div></div><div class="action-buttons">
        <button style="background:#2196F3;color:white;" onclick='shareScore()'>📤 Share</button>
        <button style="background:#4CAF50;color:white;" onclick='downloadImage()'>📥 Download</button>
        <button id="pdfBtn" style="background:#f44336;color:white;" onclick='downloadPDF()'>📄 PDF</button>
    </div>`;

    document.getElementById("resultScreen").innerHTML = html;
    document.getElementById("resultScreen").classList.remove("hidden");
    document.getElementById("quizScreen").classList.add("hidden");

    // Google Sheets में डेटा भेजें
    fetch(scriptURL, { 
        method: 'POST', mode: 'no-cors', body: JSON.stringify({
            name: localStorage.getItem("name"), total: quiz.length, correct, wrong, skipped,
            percentage: percent.toFixed(2), totalTime: totalSec
        })
    });
}

// --- CAPTURE & DOWNLOAD ---
// --- कैप्चर लॉजिक (Clean Version) ---
function processCapture(elementId, bgUrl, callback) {
    const el = document.getElementById(elementId);

    // 1. स्क्रीनशॉट से पहले 'taking-screenshot' क्लास जोड़ें
    el.classList.add('taking-screenshot');

    html2canvas(el, { 
        useCORS: true, 
        scale: 4, 
        backgroundColor: null,
        logging: false, // लॉगिंग बंद करें ताकि कंसोल से कोई आइकन न आए
        removeContainer: true // एक्स्ट्रा कंटेनर को हटा दें
    }).then((contentCanvas) => {
        // 2. कैप्चर के तुरंत बाद क्लास हटा दें
        el.classList.remove('taking-screenshot');

        const finalCanvas = document.createElement('canvas');
        const ctx = finalCanvas.getContext('2d');
        
        const bgImg = new Image();
        bgImg.crossOrigin = "Anonymous"; 
        bgImg.src = bgUrl + "?t=" + new Date().getTime(); 
        
        bgImg.onload = () => {
            finalCanvas.width = bgImg.width;
            finalCanvas.height = bgImg.height;
            
            // पहले आपकी ओरिजिनल इमेज (2.png)
            ctx.drawImage(bgImg, 0, 0, finalCanvas.width, finalCanvas.height);
            
            // फिर उसके ऊपर पारदर्शी टेक्स्ट
            ctx.drawImage(contentCanvas, 0, 0, finalCanvas.width, finalCanvas.height);
            
            callback(finalCanvas);
        };
    });
}

function downloadImage() { 
    processCapture("scoreCard", shareBgUrl, (canvas) => {
        const link = document.createElement("a"); 
        link.download = "Result.jpg";
        link.href = canvas.toDataURL("image/jpeg", 0.9); 
        link.click();
    });
}

function shareScore() { 
    processCapture("scoreCard", shareBgUrl, (canvas) => {
        canvas.toBlob((blob) => {
            const file = new File([blob], "Result.jpg", { type: "image/jpeg" });
            if (navigator.canShare && navigator.canShare({ files: [file] })) {
                navigator.share({ files: [file], title: 'Quiz Result' });
            } else { alert("Sharing not supported on this browser."); }
        }, "image/jpeg", 0.9);
    });
}

async function downloadPDF() {
    // 1. यहाँ 'scoreCard' आईडी का इस्तेमाल किया गया है ताकि सिर्फ सर्टिफिकेट आए
    const element = document.getElementById('scoreCard');
    const name = localStorage.getItem("name") || "Student";

    // स्क्रीनशॉट लेने से पहले ग्रेडिएंट बॉक्स हटाने वाली क्लास जोड़ें
    element.classList.add('taking-screenshot');

    html2canvas(element, { 
        scale: 4, // हाई क्वालिटी (HD) के लिए
        useCORS: true, 
        backgroundColor: null, // पारदर्शी बैकग्राउंड (नीला डब्बा नहीं आएगा)
        logging: false 
    }).then(canvas => {
        // क्लास वापस हटा दें
        element.classList.remove('taking-screenshot');

        const imgData = canvas.toDataURL('image/png');
        
        // सर्टिफिकेट के पोर्ट्रेट (लंबा) शेप के लिए 'p' (Portrait) मोड
        const pdf = new jspdf.jsPDF('p', 'mm', 'a4'); 
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        
        // इमेज को पेज की चौड़ाई (210mm) में फिट करें
        const imgWidth = pageWidth;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;

        // अगर सर्टिफिकेट पेज से छोटा है, तो उसे ऊपर से थोड़ा नीचे (Center) रखें
        const yPos = (imgHeight < pageHeight) ? (pageHeight - imgHeight) / 2 : 0;

        pdf.addImage(imgData, 'PNG', 0, yPos, imgWidth, imgHeight);
        pdf.save(`${name}_Certificate.pdf`);
    });
}//        <hr style="border: 3px double #412828; width: 80%; margin: 1px auto;">
// 
      //   <p style="color: #444; font-size: 1rem; margin-top: 2px; ">👉 “Today’s effort decides tomorrow’s success.”</p>
       //  <p style="color: #444; font-size: 1rem; margin-top: 2px; ">👉 “Consistency beats motivation every time.”</p>//