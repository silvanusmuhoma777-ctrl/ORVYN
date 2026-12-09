//ORVYN MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuBtn.setAttribute("aria-expanded", isOpen);
    menuBtn.textContent = isOpen ? "✕" : "☰";
    menuBtn.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

// Close navigation after selecting a link
navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-label", "Open navigation");
    });
});

}

// ORVYN NUMBER INTELLIGENCE

const numberInput = document.getElementById("numberInput");
const fromBase = document.getElementById("fromBase");
const toBase = document.getElementById("toBase");
const convertBtn = document.getElementById("convertBtn");

const result = document.getElementById("result");
const resultDescription = document.getElementById("resultDescription");
const steps = document.getElementById("steps");

const baseNames = {
    2: "Binary",
    8: "Octal",
    10: "Decimal",
    16: "Hexadecimal"
};

// Convert a number from its selected base into decimal.
function convertToDecimal(value, base) {
    let decimal = 0n;

    for (const character of value) {
        const digit = parseInt(character, 16);
        decimal = decimal * BigInt(base) + BigInt(digit);
    }

    return decimal;
}

// Convert a decimal number into the target base.
function convertFromDecimal(value, base) {
    return value.toString(base).toUpperCase();
}

// Generate an explanation of the conversion.
function explainConversion(value, sourceBase, decimalValue, targetBase) {
    const digits = [...value].reverse();

    const expansion = digits.map((digit, index) => {
        const digitValue = parseInt(digit, 16);
        return `${digitValue} × ${sourceBase}^${index}`;
    }).reverse().join(" + ");

    const explanation = [];

    explanation.push(
        `<p><strong>Step 1:</strong> Convert ${baseNames[sourceBase]} to decimal using place values.</p>`
    );

    explanation.push(
        `<p>${value} = ${expansion} = ${decimalValue.toString()}</p>`
    );

    if (targetBase === 10) {
        explanation.push(
            `<p><strong>Step 2:</strong> Decimal is the target system, so the answer is ${decimalValue}.</p>`
        );
    } else {
        explanation.push(
            `<p><strong>Step 2:</strong> Convert decimal ${decimalValue} into ${baseNames[targetBase]} by repeatedly dividing by ${targetBase} and reading the remainders from bottom to top.</p>`
        );
    }

    return explanation.join("");
}

function convertNumber() {
    const value = numberInput.value.trim().toUpperCase();
    const sourceBase = Number(fromBase.value);
    const targetBase = Number(toBase.value);

    if (!value) {
        result.textContent = "No input";
        resultDescription.textContent = "Enter a number to begin.";
        steps.textContent = "Your working steps will appear here.";
        return;
    }

    const validDigits = {
        2: /^[01]+$/,
        8: /^[0-7]+$/,
        10: /^[0-9]+$/,
        16: /^[0-9A-F]+$/
    };

    if (!validDigits[sourceBase].test(value)) {
        result.textContent = "Invalid input";
        resultDescription.textContent =
            `The number contains digits that are not valid in ${baseNames[sourceBase]}.`;
        steps.textContent = "Check the number and try again.";
        return;
    }

    const decimalValue = convertToDecimal(value, sourceBase);
    const convertedValue = convertFromDecimal(decimalValue, targetBase);

    result.textContent = convertedValue;
    resultDescription.textContent =
        `${value} in ${baseNames[sourceBase]} = ${convertedValue} in ${baseNames[targetBase]}.`;

    steps.innerHTML = explainConversion(
        value,
        sourceBase,
        decimalValue,
        targetBase
    );
}

convertBtn.addEventListener("click", convertNumber);

// Run the example when the page first opens.
convertNumber();


// ORVYN LOGIC PLAYGROUND

const inputA = document.getElementById("inputA");
const inputB = document.getElementById("inputB");
const gateType = document.getElementById("gateType");

const logicOutput = document.getElementById("logicOutput");
const logicExplanation = document.getElementById("logicExplanation");
const truthTableBody = document.getElementById("truthTableBody");
const inputBField = document.getElementById("inputBField");

// Calculate the output of a selected logic gate.
function calculateGate(a, b, gate) {
    switch (gate) {
        case "AND":
            return a && b ? 1 : 0;

        case "OR":
            return a || b ? 1 : 0;

        case "NOT":
            return a === 1 ? 0 : 1;

        case "NAND":
            return a && b ? 0 : 1;

        case "NOR":
            return a || b ? 0 : 1;

        case "XOR":
            return a !== b ? 1 : 0;

        case "XNOR":
            return a === b ? 1 : 0;

        default:
            return 0;
    }
}

// Explain the selected gate.
function getGateExplanation(gate) {
    const explanations = {
        AND: "AND produces 1 only when both inputs are 1.",
        OR: "OR produces 1 when at least one input is 1.",
        NOT: "NOT reverses the input: 0 becomes 1, and 1 becomes 0.",
        NAND: "NAND is the opposite of AND.",
        NOR: "NOR is the opposite of OR.",
        XOR: "XOR produces 1 when the two inputs are different.",
        XNOR: "XNOR produces 1 when the two inputs are the same."
    };

    return explanations[gate];
}

// Build the truth table.
function buildTruthTable(gate, selectedA, selectedB) {
    truthTableBody.innerHTML = "";

    const combinations = gate === "NOT"
        ? [[0, null], [1, null]]
        : [[0, 0], [0, 1], [1, 0], [1, 1]];

    combinations.forEach(([a, b]) => {
        const output = calculateGate(a, b ?? 0, gate);
        const row = document.createElement("tr");

        const isCurrent = a === selectedA &&
            (gate === "NOT" || b === selectedB);

        if (isCurrent) {
            row.classList.add("current-row");
        }

        row.innerHTML = `
            <td>${a}</td>
            <td>${b === null ? "—" : b}</td>
            <td>${output}</td>
        `;

        truthTableBody.appendChild(row);
    });
}

// Update the complete playground.
function updateLogicPlayground() {
    const a = Number(inputA.value);
    const b = Number(inputB.value);
    const gate = gateType.value;

    const output = calculateGate(a, b, gate);

    logicOutput.textContent = output;
    logicExplanation.textContent = getGateExplanation(gate);

    // NOT gates use only one input.
    inputB.disabled = gate === "NOT";
    inputBField.style.opacity = gate === "NOT" ? "0.45" : "1";

    buildTruthTable(gate, a, b);
}

// Respond to changes in any control.
inputA.addEventListener("change", updateLogicPlayground);
inputB.addEventListener("change", updateLogicPlayground);
gateType.addEventListener("change", updateLogicPlayground);

// Display the initial result.
updateLogicPlayground();


// ======================================
// ORVYN NETWORK INTELLIGENCE
// ======================================

const ipAddressInput = document.getElementById("ipAddress");
const cidrPrefixInput = document.getElementById("cidrPrefix");
const calculateNetworkBtn = document.getElementById("calculateNetworkBtn");

const networkResults = document.getElementById("networkResults");
const networkError = document.getElementById("networkError");

// Convert an IPv4 address into a 32-bit BigInt.
function ipToNumber(ip) {
    const octets = ip.split(".");

    if (octets.length !== 4) {
        throw new Error("Enter an IPv4 address with four octets.");
    }

    for (const octet of octets) {
        if (!/^\d{1,3}$/.test(octet)) {
            throw new Error("Each IPv4 octet must contain digits only.");
        }

        const value = Number(octet);

        if (value < 0 || value > 255) {
            throw new Error("Each IPv4 octet must be between 0 and 255.");
        }
    }

    return octets.reduce(
        (result, octet) =>
            (result << 8n) | BigInt(Number(octet)),
        0n
    );
}

// Convert a 32-bit BigInt back into IPv4 format.
function numberToIp(number) {
    return [
        Number((number >> 24n) & 255n),
        Number((number >> 16n) & 255n),
        Number((number >> 8n) & 255n),
        Number(number & 255n)
    ].join(".");
}

// Calculate the network information.
function calculateNetwork() {
    try {
        const ip = ipAddressInput.value.trim();
        const prefixText = cidrPrefixInput.value.trim();

        if (!/^(0|[1-9]|[12][0-9]|3[0-2])$/.test(prefixText)) {
            throw new Error("CIDR prefix must be a whole number from 0 to 32.");
        }

        const prefix = Number(prefixText);
        const ipNumber = ipToNumber(ip);

        const allBits = (1n << 32n) - 1n;

        const mask = prefix === 0
            ? 0n
            : (allBits << BigInt(32 - prefix)) & allBits;

        const wildcard = allBits ^ mask;

        const network = ipNumber & mask;
        const broadcast = network | wildcard;

        const totalAddresses = 1n << BigInt(32 - prefix);

        let firstHost;
        let lastHost;
        let usableHosts;
        let specialNote;

        if (prefix <= 30) {
            firstHost = network + 1n;
            lastHost = broadcast - 1n;
            usableHosts = totalAddresses - 2n;
            specialNote = "The network and broadcast addresses are reserved.";
        } else if (prefix === 31) {
            firstHost = network;
            lastHost = broadcast;
            usableHosts = 2n;
            specialNote = "A /31 subnet provides two usable addresses for a point-to-point link.";
        } else {
            firstHost = network;
            lastHost = network;
            usableHosts = 1n;
            specialNote = "A /32 prefix identifies one individual IPv4 address.";
        }

        // Display the calculated results.
        document.getElementById("cidrDisplay").textContent =
            numberToIp(network) + "/" + prefix;

        document.getElementById("networkAddress").textContent =
            numberToIp(network);

        document.getElementById("broadcastAddress").textContent =
            numberToIp(broadcast);

        document.getElementById("subnetMask").textContent =
            numberToIp(mask);

        document.getElementById("wildcardMask").textContent =
            numberToIp(wildcard);

        document.getElementById("firstHost").textContent =
            numberToIp(firstHost);

        document.getElementById("lastHost").textContent =
            numberToIp(lastHost);

        document.getElementById("totalAddresses").textContent =
            totalAddresses.toString();

        document.getElementById("usableHosts").textContent =
            usableHosts.toString();

        document.getElementById("networkDescription").textContent =
            "Analysis of " + ip + "/" + prefix + " completed successfully.";

        document.getElementById("networkExplanation").innerHTML = `
            <p><strong>1. IP address:</strong> ${ip}</p>
            <p><strong>2. CIDR prefix:</strong> /${prefix} means ${prefix} network bits and ${32 - prefix} host bits.</p>
            <p><strong>3. Subnet mask:</strong> ${numberToIp(mask)}</p>
            <p><strong>4. Network address:</strong> ${numberToIp(network)}</p>
            <p><strong>5. Broadcast address:</strong> ${numberToIp(broadcast)}</p>
            <p><strong>6. Address capacity:</strong> ${totalAddresses} total addresses and ${usableHosts} usable hosts.</p>
            <p>${specialNote}</p>
        `;

        networkError.textContent = "";
        networkResults.hidden = false;

    } catch (error) {
        networkResults.hidden = true;
        networkError.textContent = error.message;
    }
}

// Connect the button to the calculator.
if (calculateNetworkBtn) {
    calculateNetworkBtn.addEventListener("click", calculateNetwork);

    // Display the default example when the page loads.
    calculateNetwork();
}


/* ======================================
   ORVYN HARDWARE EXPLORER
====================================== */

const hardwareInformation = {

    cpu: {
        number: "COMPONENT 01",
        name: "Central Processing Unit",
        description: "The CPU is the main processing unit of a computer. It executes instructions and processes data.",
        function: "Executes instructions, performs calculations and controls computer operations.",
        facts: "The CPU contains the Control Unit (CU), Arithmetic Logic Unit (ALU) and registers.",
        example: "When you open an application, the CPU executes the instructions required to run it."
    },

    ram: {
        number: "COMPONENT 02",
        name: "Random Access Memory",
        description: "RAM is the computer's temporary working memory.",
        function: "Stores data and instructions currently being used by the CPU.",
        facts: "RAM is volatile memory. Its contents are normally lost when power is switched off.",
        example: "When you open a web browser, its active data is loaded into RAM."
    },

    rom: {
        number: "COMPONENT 03",
        name: "Read Only Memory",
        description: "ROM is non-volatile memory used to store firmware and essential startup instructions.",
        function: "Retains important instructions even when the computer is switched off.",
        facts: "ROM is non-volatile. Modern firmware may use flash memory that can be updated.",
        example: "Computer startup firmware helps initialise hardware during booting."
    },

    motherboard: {
        number: "COMPONENT 04",
        name: "Motherboard",
        description: "The motherboard is the main circuit board that connects computer components.",
        function: "Provides communication pathways and connections for the CPU, RAM, storage and other devices.",
        facts: "It contains CPU sockets, RAM slots, expansion slots, connectors and supporting circuitry.",
        example: "The CPU and RAM communicate through connections provided by the motherboard."
    },

    storage: {
        number: "COMPONENT 05",
        name: "Storage Devices",
        description: "Storage devices preserve data and programs for future use.",
        function: "Store operating systems, applications, documents and other files.",
        facts: "Examples include HDDs, SSDs, USB flash drives and memory cards. Storage is non-volatile.",
        example: "Your saved documents remain on an SSD even after the computer is shut down."
    },

    psu: {
        number: "COMPONENT 06",
        name: "Power Supply Unit",
        description: "The PSU supplies electrical power to computer components.",
        function: "Converts incoming AC electricity into regulated DC power required by computer components.",
        facts: "A PSU provides different DC voltage outputs to components such as the motherboard and storage drives.",
        example: "When a desktop computer is switched on, the PSU supplies power to its internal components."
    },

    gpu: {
        number: "COMPONENT 07",
        name: "Graphics Processing Unit",
        description: "The GPU is specialised for graphics and parallel processing tasks.",
        function: "Processes graphics and generates visual output for display.",
        facts: "Some computers use integrated graphics while others have a dedicated graphics card.",
        example: "A GPU helps render images, videos and 3D graphics."
    },

    buses: {
        number: "COMPONENT 08",
        name: "System Buses",
        description: "System buses are communication pathways connecting major computer components.",
        function: "Transfer data, addresses and control signals between components.",
        facts: "The three major categories are the data bus, address bus and control bus.",
        example: "When the CPU accesses memory, address and control information is communicated while data is transferred."
    },

    input: {
        number: "COMPONENT 09",
        name: "Input Devices",
        description: "Input devices allow users to enter data and instructions into a computer.",
        function: "Send data and commands to the computer for processing.",
        facts: "Examples include keyboards, mice, scanners, microphones and webcams.",
        example: "Typing a document using a keyboard sends input to the computer."
    },

    output: {
        number: "COMPONENT 10",
        name: "Output Devices",
        description: "Output devices present processed information to users.",
        function: "Convert computer results into a form that users can understand.",
        facts: "Examples include monitors, printers, speakers and projectors.",
        example: "A monitor displays the results after a computer processes information."
    }

};

// Find the hardware information display elements.
const hardwareButtons = document.querySelectorAll(".hardware-item");

const hardwareNumber = document.getElementById("hardwareNumber");
const hardwareName = document.getElementById("hardwareName");
const hardwareDescription = document.getElementById("hardwareDescription");
const hardwareFunction = document.getElementById("hardwareFunction");
const hardwareFacts = document.getElementById("hardwareFacts");
const hardwareExample = document.getElementById("hardwareExample");

// Display selected component information.
hardwareButtons.forEach(button => {

    button.addEventListener("click", () => {

        const component = button.dataset.component;
        const information = hardwareInformation[component];

        if (!information) return;

        hardwareButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        hardwareNumber.textContent = information.number;
        hardwareName.textContent = information.name;
        hardwareDescription.textContent = information.description;
        hardwareFunction.textContent = information.function;
        hardwareFacts.textContent = information.facts;
        hardwareExample.textContent = information.example;

    });

});

// ======================================
// HARDWARE KNOWLEDGE QUIZ
// ======================================

const hardwareQuestions = [

    {
        question: "Which component executes instructions in a computer?",
        options: ["A. RAM", "B. CPU", "C. Monitor", "D. Keyboard"],
        answer: "B",
        explanation: "The CPU executes program instructions and processes data."
    },

    {
        question: "Which memory loses its contents when power is switched off?",
        options: ["A. ROM", "B. SSD", "C. RAM", "D. HDD"],
        answer: "C",
        explanation: "RAM is volatile memory, meaning it requires power to retain its contents."
    },

    {
        question: "Which component connects the major hardware parts?",
        options: ["A. Motherboard", "B. Mouse", "C. Speaker", "D. Printer"],
        answer: "A",
        explanation: "The motherboard provides the main connections between computer components."
    },

    {
        question: "Which bus carries the address of a memory location?",
        options: ["A. Data bus", "B. Control bus", "C. Address bus", "D. USB bus"],
        answer: "C",
        explanation: "The address bus carries information identifying a memory location."
    },

    {
        question: "Which component converts AC electricity into DC power for computer components?",
        options: ["A. CPU", "B. PSU", "C. RAM", "D. GPU"],
        answer: "B",
        explanation: "The Power Supply Unit converts incoming AC power into regulated DC outputs."
    },

    {
        question: "Which device is an example of an output device?",
        options: ["A. Keyboard", "B. Scanner", "C. Mouse", "D. Monitor"],
        answer: "D",
        explanation: "A monitor presents visual information processed by the computer."
    },

    {
        question: "Which type of memory normally stores startup firmware?",
        options: ["A. RAM", "B. ROM", "C. Cache only", "D. Register"],
        answer: "B",
        explanation: "ROM and other non-volatile flash memory technologies store firmware."
    }

];

let hardwareQuestionIndex = 0;
let hardwareScore = 0;
let hardwareAnswered = false;

const hardwareQuestionDisplay =
    document.getElementById("hardwareQuestion");

const hardwareQuizFeedback =
    document.getElementById("hardwareQuizFeedback");

const hardwareQuizScore =
    document.getElementById("hardwareQuizScore");

const nextHardwareQuestion =
    document.getElementById("nextHardwareQuestion");

const quizOptionButtons =
    document.querySelectorAll(".quiz-option");

// Display a quiz question.
function displayHardwareQuestion() {

    const question = hardwareQuestions[hardwareQuestionIndex];

    hardwareQuestionDisplay.textContent = question.question;

    quizOptionButtons.forEach((button, index) => {
        button.textContent = question.options[index];
        button.disabled = false;
        button.style.borderColor = "";
    });

    hardwareQuizFeedback.textContent = "";
    hardwareAnswered = false;

    nextHardwareQuestion.textContent =
        hardwareQuestionIndex === hardwareQuestions.length - 1
        ? "Finish Quiz"
        : "Next Question →";
}

// Check the selected answer.
quizOptionButtons.forEach(button => {

    button.addEventListener("click", () => {

        if (hardwareAnswered) return;

        hardwareAnswered = true;

        const selectedAnswer = button.dataset.answer;
        const question = hardwareQuestions[hardwareQuestionIndex];

        if (selectedAnswer === question.answer) {

            hardwareScore++;

            hardwareQuizFeedback.textContent =
                "Correct! " + question.explanation;

            hardwareQuizFeedback.style.color = "#F2D675";

        } else {

            hardwareQuizFeedback.textContent =
                "Not quite. Correct answer: " +
                question.answer + ". " + question.explanation;

            hardwareQuizFeedback.style.color = "#ff7777";

        }

        quizOptionButtons.forEach(option => {
            option.disabled = true;

            if (option.dataset.answer === question.answer) {
                option.style.borderColor = "#F2D675";
            }
        });

        hardwareQuizScore.textContent =
            "Score: " + hardwareScore + " / " +
            (hardwareQuestionIndex + 1);

    });

});

// Move to the next question or restart the quiz.
nextHardwareQuestion.addEventListener("click", () => {

    if (!hardwareAnswered) {
        hardwareQuizFeedback.textContent =
            "Select an answer before continuing.";

        hardwareQuizFeedback.style.color = "#ff7777";
        return;
    }

    if (hardwareQuestionIndex === hardwareQuestions.length - 1) {

        hardwareQuestionIndex = 0;
        hardwareScore = 0;

        hardwareQuizScore.textContent = "Score: 0 / 0";

        displayHardwareQuestion();

        return;
    }

    hardwareQuestionIndex++;

    displayHardwareQuestion();

});

// Start the quiz.
displayHardwareQuestion();



// ORVYN PHASE 3 — INTERFACE EXPERIENCE
(() => {
    const progress = document.getElementById("scrollProgress");
    const sections = [...document.querySelectorAll("main section[id]")];
    const navItems = [...document.querySelectorAll(".nav-links a")];

    const updateProgress = () => {
        if (!progress) return;
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const amount = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
        progress.style.width = `${Math.min(100, Math.max(0, amount))}%`;
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        document.querySelectorAll(".section-heading, .lab-card, .converter, .logic-container, .network-container, .hardware-container, .about-principles").forEach(item => {
            item.classList.add("reveal-ready");
            revealObserver.observe(item);
        });

        const sectionObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                navItems.forEach(link => {
                    const active = link.getAttribute("href") === `#${entry.target.id}`;
                    link.classList.toggle("is-current", active);
                    if (active) link.setAttribute("aria-current", "location");
                    else link.removeAttribute("aria-current");
                });
            });
        }, { rootMargin: "-35% 0px -55% 0px" });

        sections.forEach(section => sectionObserver.observe(section));
    } else {
        document.querySelectorAll(".reveal-ready").forEach(item => item.classList.add("is-visible"));
    }

    const year = document.getElementById("footerYear");
    if (year) year.textContent = new Date().getFullYear();
})();


// ORVYN PHASE 4 — CPU CYCLE LEARNING SIMULATOR
(() => {
    const next = document.getElementById("cpuNextStep");
    const reset = document.getElementById("cpuReset");
    if (!next || !reset) return;
    const stages = [
        {status:"FETCHING",label:"STAGE 1 / FETCH",explanation:"The Control Unit fetches the next instruction from memory. The instruction ADD 5, 3 is copied into the Instruction Register (IR).",pc:"004",ir:"ADD 5, 3",acc:"—"},
        {status:"DECODING",label:"STAGE 2 / DECODE",explanation:"The Control Unit decodes the instruction. It identifies ADD as the operation and 5 and 3 as the values to be processed.",pc:"005",ir:"ADD 5, 3",acc:"—"},
        {status:"EXECUTING",label:"STAGE 3 / EXECUTE",explanation:"The Arithmetic Logic Unit (ALU) performs the addition: 5 + 3 = 8. The result is prepared for storage.",pc:"005",ir:"ADD 5, 3",acc:"8"},
        {status:"STORED",label:"STAGE 4 / STORE",explanation:"The result 8 is stored in the accumulator. The instruction cycle is complete and the processor can continue with another instruction.",pc:"005",ir:"ADD 5, 3",acc:"8"}
    ];
    let stageIndex = -1;
    const status = document.getElementById("cpuStageStatus");
    const label = document.getElementById("cpuStepLabel");
    const explanation = document.getElementById("cpuStepExplanation");
    const pc = document.getElementById("cpuPC");
    const ir = document.getElementById("cpuIR");
    const acc = document.getElementById("cpuACC");
    const cards = [...document.querySelectorAll("[data-cpu-stage]")];
    function render() {
        const current = stages[stageIndex];
        cards.forEach((card,index) => {
            card.classList.toggle("is-active", index === stageIndex);
            card.classList.toggle("is-complete", index < stageIndex);
        });
        if (current) {
            status.textContent=current.status; label.textContent=current.label; explanation.textContent=current.explanation;
            pc.textContent=current.pc; ir.textContent=current.ir; acc.textContent=current.acc;
        } else {
            status.textContent="READY"; label.textContent="WAITING FOR INPUT";
            explanation.textContent="Press “Run next stage” to begin the fetch-decode-execute-store cycle.";
            pc.textContent="004"; ir.textContent="—"; acc.textContent="—";
        }
        next.textContent=stageIndex>=stages.length-1 ? "Cycle complete ✓" : "Run next stage →";
        next.disabled=stageIndex>=stages.length-1;
    }
    next.addEventListener("click",()=>{if(stageIndex<stages.length-1){stageIndex++;render();}});
    reset.addEventListener("click",()=>{stageIndex=-1;render();});
    render();
})();

// ORVYN PHASE 4 — NETWORK PACKET JOURNEY
(() => {
    const next=document.getElementById("packetNextStep");
    const reset=document.getElementById("packetReset");
    if(!next||!reset)return;
    const steps=[
        {status:"SOURCE READY",label:"STEP 0 / SOURCE COMPUTER",explanation:"The source computer creates data and prepares it for transmission. Network protocols organise the information for delivery."},
        {status:"AT THE SWITCH",label:"STEP 1 / LOCAL FORWARDING",explanation:"The switch examines the destination MAC address in the Ethernet frame and forwards it through the appropriate local network port."},
        {status:"AT THE ROUTER",label:"STEP 2 / ROUTING",explanation:"The router examines the destination IP address and uses its routing information to choose where to forward the packet next."},
        {status:"DELIVERED",label:"STEP 3 / DESTINATION",explanation:"The destination computer receives the data. Its network stack processes the incoming information and passes it to the relevant application."}
    ];
    let position=0;
    const status=document.getElementById("packetStatus");
    const label=document.getElementById("packetStepLabel");
    const explanation=document.getElementById("packetStepExplanation");
    const nodes=[...document.querySelectorAll("[data-packet-node]")];
    const links=[...document.querySelectorAll(".packet-link")];
    function render(){
        const current=steps[position];
        status.textContent=current.status; label.textContent=current.label; explanation.textContent=current.explanation;
        nodes.forEach((node,index)=>{node.classList.toggle("is-active",index===position);node.classList.toggle("is-complete",index<position);});
        links.forEach((link,index)=>link.classList.toggle("is-travelled",index<position));
        next.textContent=position===steps.length-1?"Journey complete ✓":"Move packet →";
        next.disabled=position===steps.length-1;
    }
    next.addEventListener("click",()=>{if(position<steps.length-1){position++;render();}});
    reset.addEventListener("click",()=>{position=0;render();});
    render();
})();

// ORVYN PHASE 4 — OPTIONAL MICRO SOUND EFFECTS
(() => {
    const toggle=document.getElementById("soundToggle");
    if(!toggle)return;
    let enabled=false;
    let audioContext=null;
    function playTick(){
        if(!enabled)return;
        const AudioContextClass=window.AudioContext||window.webkitAudioContext;
        if(!AudioContextClass)return;
        try{
            audioContext=audioContext||new AudioContextClass();
            if(audioContext.state==="suspended")audioContext.resume();
            const oscillator=audioContext.createOscillator();
            const gain=audioContext.createGain();
            oscillator.type="sine";
            oscillator.frequency.setValueAtTime(660,audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(440,audioContext.currentTime+0.055);
            gain.gain.setValueAtTime(0.0001,audioContext.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.035,audioContext.currentTime+0.008);
            gain.gain.exponentialRampToValueAtTime(0.0001,audioContext.currentTime+0.075);
            oscillator.connect(gain);gain.connect(audioContext.destination);
            oscillator.start();oscillator.stop(audioContext.currentTime+0.08);
        }catch(error){/* Optional sound must never block core functionality. */}
    }
    toggle.addEventListener("click",()=>{
        enabled=!enabled;
        toggle.textContent=enabled?"SOUND ON":"SOUND OFF";
        toggle.setAttribute("aria-pressed",String(enabled));
        toggle.setAttribute("aria-label",enabled?"Turn interface sounds off":"Turn interface sounds on");
        if(enabled)playTick();
    });
    document.addEventListener("click",event=>{
        if(enabled&&event.target.closest("button, .lab-card"))playTick();
    });
})();


// =================================
// ORVYN PHASE 5 — INTELLIGENCE LABS
// =================================

// Learning dashboard: locally stored on this browser/device.
(() => {
  const boxes = [...document.querySelectorAll("[data-progress]")];
  if (!boxes.length) return;
  const key = "orvyn-phase5-progress-v1";
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(key) || "{}"); } catch (error) { saved = {}; }
  boxes.forEach(box => {
    box.checked = Boolean(saved[box.dataset.progress]);
    box.addEventListener("change", () => {
      saved[box.dataset.progress] = box.checked;
      try { localStorage.setItem(key, JSON.stringify(saved)); } catch (error) {}
      render();
    });
  });
  function render() {
    const count = boxes.filter(box => box.checked).length;
    const percent = Math.round(count / boxes.length * 100);
    document.getElementById("completedCount").textContent = count;
    document.getElementById("progressPercent").textContent = percent + "%";
    document.getElementById("activeLabs").textContent = count + " / " + boxes.length;
    document.getElementById("dashboardProgress").style.width = percent + "%";
  }
  render();
})();

// Operating systems: simple round-robin-inspired process-state demonstration.
(() => {
  const rows = document.getElementById("osProcessRows");
  if (!rows) return;
  let processes = [];
  let nextId = 1;
  let memory = 0;
  let current = -1;
  const feedback = document.getElementById("osFeedback");
  function render() {
    const ready = processes.filter(p => p.state === "READY").length;
    const running = processes.filter(p => p.state === "RUNNING").length;
    const done = processes.filter(p => p.state === "TERMINATED").length;
    document.getElementById("osReady").textContent = ready;
    document.getElementById("osRunning").textContent = running;
    document.getElementById("osDone").textContent = done;
    rows.innerHTML = processes.length ? processes.map(p =>
      `<tr><td>Process ${p.id}</td><td>${p.state}</td><td>${p.remaining}</td></tr>`
    ).join("") : '<tr><td colspan="3">No processes yet. Add one to begin.</td></tr>';
    document.getElementById("memoryUsed").style.width = (memory / 512 * 100) + "%";
    document.getElementById("memoryLabel").textContent = `${memory} MB / 512 MB used`;
  }
  document.getElementById("osAddProcess").addEventListener("click", () => {
    processes.push({id: nextId++, state:"READY", remaining:3});
    feedback.textContent = "A new process has entered the READY queue, waiting for CPU time.";
    render();
  });
  document.getElementById("osNext").addEventListener("click", () => {
    const active = processes.find(p => p.state === "RUNNING");
    if (active) active.state = "READY";
    const next = processes.find(p => p.state === "READY");
    if (!next) {
      feedback.textContent = processes.length ? "All processes have completed." : "Add a process before advancing the scheduler.";
      render(); return;
    }
    next.state = "RUNNING";
    next.remaining--;
    if (next.remaining <= 0) next.state = "TERMINATED";
    feedback.textContent = `The CPU allocated one time slice to Process ${next.id}. Remaining CPU bursts: ${next.remaining}.`;
    render();
  });
  document.getElementById("osReset").addEventListener("click", () => {
    processes = []; nextId = 1; current = -1;
    feedback.textContent = "Simulation reset. Add a process to begin again.";
    render();
  });
  document.getElementById("memoryAllocate").addEventListener("click", () => {
    if (memory < 512) memory = Math.min(512, memory + 64);
    else feedback.textContent = "Memory is full in this simplified demonstration.";
    render();
  });
  document.getElementById("memoryFree").addEventListener("click", () => { memory = Math.max(0, memory - 64); render(); });
  render();
})();

// Safe SQL teaching simulator. It only reads from a fixed in-memory sample table.
(() => {
  const input = document.getElementById("sqlInput");
  const run = document.getElementById("sqlRun");
  if (!input || !run) return;
  const students = [
    {id:1,name:"Amina",course:"Computer Science",year:1},
    {id:2,name:"Brian",course:"Information Technology",year:2},
    {id:3,name:"Carol",course:"Computer Science",year:2},
    {id:4,name:"David",course:"Networking",year:1},
    {id:5,name:"Eunice",course:"Computer Science",year:3}
  ];
  const feedback = document.getElementById("sqlFeedback");
  const results = document.getElementById("sqlResults");
  function fail(message) {
    feedback.textContent = message;
    results.querySelector("thead").innerHTML = "<tr><th>QUERY STATUS</th></tr>";
    results.querySelector("tbody").innerHTML = `<tr><td>${message}</td></tr>`;
  }
  function execute() {
    const query = input.value.trim().replace(/;$/, "");
    const match = query.match(/^SELECT\s+(\*|[a-zA-Z_,\s]+)\s+FROM\s+students(?:\s+WHERE\s+([a-zA-Z_]+)\s*=\s*('[^']*'|"[^"]*"|\d+))?(?:\s+ORDER\s+BY\s+([a-zA-Z_]+)(?:\s+(ASC|DESC))?)?(?:\s+LIMIT\s+(\d+))?$/i);
    if (!match) {
      fail("Query not supported. Use SELECT ... FROM students with optional WHERE, ORDER BY or LIMIT.");
      return;
    }
    const [, selected, whereColumn, whereValue, orderColumn, orderDirection, limit] = match;
    let data = students.map(row => ({...row}));
    if (whereColumn) {
      if (!["id","name","course","year"].includes(whereColumn.toLowerCase())) { fail("Unknown column in WHERE clause."); return; }
      const value = whereValue.replace(/^['"]|['"]$/g, "");
      data = data.filter(row => String(row[whereColumn.toLowerCase()]).toLowerCase() === value.toLowerCase());
    }
    if (orderColumn) {
      const col = orderColumn.toLowerCase();
      if (!["id","name","course","year"].includes(col)) { fail("Unknown column in ORDER BY clause."); return; }
      data.sort((a,b) => a[col] > b[col] ? 1 : a[col] < b[col] ? -1 : 0);
      if ((orderDirection || "ASC").toUpperCase() === "DESC") data.reverse();
    }
    if (limit) data = data.slice(0, Math.min(100, Number(limit)));
    const cols = selected.trim() === "*" ? ["id","name","course","year"] : selected.split(",").map(s => s.trim().toLowerCase());
    if (!cols.length || cols.some(c => !["id","name","course","year"].includes(c))) { fail("Unknown column in SELECT list."); return; }
    results.querySelector("thead").innerHTML = "<tr>" + cols.map(c => `<th>${c}</th>`).join("") + "</tr>";
    results.querySelector("tbody").innerHTML = data.length
      ? data.map(row => "<tr>" + cols.map(c => `<td>${String(row[c])}</td>`).join("") + "</tr>").join("")
      : `<tr><td colspan="${cols.length}">No matching records.</td></tr>`;
    feedback.textContent = `Query successful. ${data.length} record(s) returned from the sample students table.`;
  }
  run.addEventListener("click", execute);
  document.getElementById("sqlReset").addEventListener("click", () => { input.value = "SELECT * FROM students;"; execute(); });
  document.querySelectorAll(".sql-example").forEach(button => button.addEventListener("click", () => { input.value = button.dataset.query; execute(); }));
})();

// Programming logic trace and loop visualiser.
(() => {
  const run = document.getElementById("logicRun");
  if (!run) return;
  const feedback = document.getElementById("logicFeedback");
  run.addEventListener("click", () => {
    const score = Number(document.getElementById("logicScore").value);
    const pass = Number(document.getElementById("logicPassMark").value);
    const trace = [...document.querySelectorAll("#logicTrace .trace-step")];
    trace.forEach(step => step.classList.remove("active"));
    if (!Number.isFinite(score) || !Number.isFinite(pass) || score < 0 || score > 100 || pass < 0 || pass > 100) {
      feedback.textContent = "Enter valid values between 0 and 100.";
      return;
    }
    trace.forEach((step, index) => { if (index < 3) step.classList.add("active"); });
    const passed = score >= pass;
    feedback.textContent = `Condition: ${score} >= ${pass} is ${passed ? "TRUE" : "FALSE"}. Output: ${passed ? "PASS" : "NOT YET"}.`;
    document.querySelector("#logicTrace .trace-step:nth-child(2) p").textContent = `Compare ${score} >= ${pass}: ${passed ? "TRUE" : "FALSE"}.`;
    document.querySelector("#logicTrace .trace-step:nth-child(3) p").textContent = `Display "${passed ? "PASS" : "NOT YET"}".`;
  });
  document.getElementById("loopRun").addEventListener("click", () => {
    const limit = Number(document.getElementById("loopLimit").value);
    const output = document.getElementById("loopOutput");
    if (!Number.isInteger(limit) || limit < 1 || limit > 12) { output.textContent = "Choose a whole number from 1 to 12."; return; }
    output.textContent = Array.from({length:limit}, (_,i) => i + 1).join(" → ");
  });
})();

// Topology builder: creates a visual sequence of devices and links.
(() => {
  const canvas = document.getElementById("topologyCanvas");
  if (!canvas) return;
  let devices = [];
  const feedback = document.getElementById("topologyFeedback");
  function render() {
    if (!devices.length) {
      canvas.innerHTML = '<p class="topology-empty">Your network will appear here. Add a device to begin.</p>';
      return;
    }
    canvas.innerHTML = devices.map((device,index) =>
      `${index ? '<span class="topology-connection" aria-hidden="true"></span>' : ''}<div class="topology-device"><strong>${device.type === "PC" ? "▣" : device.type === "Switch" ? "▤" : "◎"}</strong>${device.type} ${device.number}</div>`
    ).join("");
  }
  document.querySelectorAll("[data-device]").forEach(button => button.addEventListener("click", () => {
    const type = button.dataset.device;
    const count = devices.filter(device => device.type === type).length + 1;
    devices.push({type, number:count});
    feedback.textContent = `${type} ${count} added to the topology.`;
    render();
  }));
  document.getElementById("topologyConnect").addEventListener("click", () => {
    if (devices.length < 2) feedback.textContent = "Add at least two devices before connecting them.";
    else feedback.textContent = `${devices.length} devices are shown in a simple sequential connection. This is a conceptual diagram, not a live network configuration.`;
    render();
  });
  document.getElementById("topologyReset").addEventListener("click", () => {
    devices = [];
    feedback.textContent = "Topology cleared. Add devices to build a new network.";
    render();
  });
  render();
})();


// ORVYN personal JavaScript Code Studio.
// User code executes in a disposable sandboxed iframe. The iframe has a restrictive
// CSP and no same-origin permission; the parent page never evaluates user code.
(() => {
  const editor = document.getElementById("orvynCodeInput");
  const runButton = document.getElementById("orvynRunCode");
  const output = document.getElementById("orvynCodeOutput");
  const status = document.getElementById("orvynRunStatus");
  if (!editor || !runButton || !output || !status) return;

  const example = `const name = "ORVYN learner";
const marks = 78;

if (marks >= 50) {
  console.log("Welcome, " + name);
  console.log("Result: PASS");
} else {
  console.log("Result: TRY AGAIN");
}`;

  let activeFrame = null;
  let runTimer = null;

  function setStatus(message, state) {
    status.textContent = message;
    status.dataset.state = state || "ready";
  }

  function stopRun() {
    if (runTimer) {
      clearTimeout(runTimer);
      runTimer = null;
    }
    if (activeFrame) {
      activeFrame.remove();
      activeFrame = null;
    }
  }

  function runCode() {
    const code = editor.value;
    if (!code.trim()) {
      output.textContent = "Nothing to run. Write some JavaScript first.";
      setStatus("Editor is empty", "error");
      editor.focus();
      return;
    }

    stopRun();
    output.textContent = "Running your program...";
    setStatus("Running", "running");

    const frame = document.createElement("iframe");
    frame.title = "Isolated JavaScript execution environment";
    frame.setAttribute("sandbox", "allow-scripts");
    frame.setAttribute("aria-hidden", "true");
    frame.tabIndex = -1;
    frame.style.cssText = "position:absolute;width:1px;height:1px;left:-10000px;border:0;";
    activeFrame = frame;

    const runnerDocument = `<!doctype html>
<html><head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; connect-src 'none'; img-src data: blob:; style-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">
</head><body>
<script>
(function () {
  function printable(value) {
    if (typeof value === "string") return value;
    if (typeof value === "undefined") return "undefined";
    if (value instanceof Error) return value.name + ": " + value.message;
    try {
      var json = JSON.stringify(value);
      return json === undefined ? String(value) : json;
    } catch (_) {
      return String(value);
    }
  }
  function send(type, message) {
    parent.postMessage({ source: "orvyn-code-studio", type: type, message: message }, "*");
  }
  window.addEventListener("message", async function (event) {
    if (!event.data || event.data.type !== "orvyn-run") return;
    var lines = [];
    var proxyConsole = {};
    ["log", "info", "warn", "error", "table"].forEach(function (method) {
      proxyConsole[method] = function () {
        var text = Array.prototype.map.call(arguments, printable).join(" ");
        lines.push((method === "log" || method === "info" ? "" : "[" + method.toUpperCase() + "] ") + text);
      };
    });
    try {
      var program = new Function("console", event.data.code);
      await program(proxyConsole);
      send("complete", lines.join("\\n") || "Program finished. No console output was produced.");
    } catch (error) {
      send("error", (error && error.name ? error.name : "Error") + ": " + (error && error.message ? error.message : String(error)));
    }
  });
  send("ready", "");
})();
<\/script>
</body></html>`;

    function onMessage(event) {
      if (!activeFrame || event.source !== activeFrame.contentWindow) return;
      const data = event.data || {};
      if (data.source !== "orvyn-code-studio") return;
      if (data.type === "ready") {
        activeFrame.contentWindow.postMessage({ type: "orvyn-run", code: code }, "*");
      } else if (data.type === "complete") {
        output.textContent = data.message || "Program finished.";
        setStatus("Completed", "success");
        stopRun();
        window.removeEventListener("message", onMessage);
      } else if (data.type === "error") {
        output.textContent = data.message || "An error occurred.";
        setStatus("Error", "error");
        stopRun();
        window.removeEventListener("message", onMessage);
      }
    }

    window.addEventListener("message", onMessage);
    frame.srcdoc = runnerDocument;
    document.body.appendChild(frame);

    runTimer = window.setTimeout(() => {
      if (activeFrame === frame) {
        output.textContent = "Execution stopped because it exceeded the 2-second time limit. Check for an endless loop.";
        setStatus("Time limit reached", "error");
        stopRun();
      }
      window.removeEventListener("message", onMessage);
    }, 2000);
  }

  runButton.addEventListener("click", runCode);
  editor.addEventListener("keydown", event => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      runCode();
    }
    if (event.key === "Tab") {
      event.preventDefault();
      const start = editor.selectionStart;
      const end = editor.selectionEnd;
      editor.setRangeText("  ", start, end, "end");
    }
  });

  document.getElementById("orvynLoadExample")?.addEventListener("click", () => {
    editor.value = example;
    editor.focus();
    setStatus("Example loaded", "ready");
  });
  document.getElementById("orvynClearCode")?.addEventListener("click", () => {
    editor.value = "";
    editor.focus();
    setStatus("Editor cleared", "ready");
  });
  document.getElementById("orvynClearOutput")?.addEventListener("click", () => {
    output.textContent = "Output cleared.";
    setStatus("Ready", "ready");
  });

  window.addEventListener("pagehide", stopRun);
})();


// Phase 6: mark the corresponding intelligence lab complete after a learner
// uses its main action. The dashboard's own change listener saves this locally.
(() => {
  const actionMap = [
    ["osAddProcess", "os"],
    ["sqlRun", "database"],
    ["logicRun", "logic"],
    ["loopRun", "logic"],
    ["orvynRunCode", "logic"],
    ["topologyConnect", "topology"]
  ];
  function complete(key) {
    const box = document.querySelector(`[data-progress="${key}"]`);
    if (!box || box.checked) return;
    box.checked = true;
    box.dispatchEvent(new Event("change", { bubbles: true }));
  }
  actionMap.forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", () => {
      window.setTimeout(() => complete(key), 100);
    });
  });
})();
