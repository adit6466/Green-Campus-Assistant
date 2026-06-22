/**
 * ==========================================================================
 * GREEN CAMPUS ASSISTANT - ARCHITECTURE ENGINE CLIENT SCRIPT
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
    
    // Core Global Operational Memory State Management Object
    const AppState = {
        theme: "dark",
        scores: {
            global: 78,
            energy: 80,
            water: 75,
            waste: 80
        },
        inputs: {
            acHours: 5,
            fanHours: 8,
            pcHours: 6,
            printedPages: 120,
            waterLiters: 45
        }
    };

    // Global Base Backend Domain Address Link
    const API_BASE = "http://localhost:5000/api";

    // Application Initialization Hook Sequencing Engine
    (function initializePipeline() {
        loadDataFromStorage();
        setupNavigationRouter();
        setupThemeMatrix();
        setupGlobalCounters();
        registerEventInterceptors();
        calculateLocalGreenScore();
        syncUIMeters();
        
        // Disable global viewport layout loading screen overlay
        setTimeout(() => {
            const loader = document.getElementById("loading-screen");
            if (loader) loader.classList.add("dynamic-hidden");
        }, 600);
    })();

    /**
     * Storage Synchronization & Hydration Logic
     */
    function loadDataFromStorage() {
        const cachedTheme = localStorage.getItem("eco_theme");
        if (cachedTheme) AppState.theme = cachedTheme;

        const cachedInputs = localStorage.getItem("eco_inputs");
        if (cachedInputs) AppState.inputs = JSON.parse(cachedInputs);

        const cachedScores = localStorage.getItem("eco_scores");
        if (cachedScores) AppState.scores = JSON.parse(cachedScores);
    }

    function syncStateToStorage() {
        localStorage.setItem("eco_theme", AppState.theme);
        localStorage.setItem("eco_inputs", JSON.stringify(AppState.inputs));
        localStorage.setItem("eco_scores", JSON.stringify(AppState.scores));
    }

    /**
     * Single Page Application Route Interceptor Architecture
     */
    function setupNavigationRouter() {
        const navLinks = document.querySelectorAll(".nav-item");
        const sections = document.querySelectorAll(".app-section");

        navLinks.forEach(link => {
            link.addEventListener("click", (e) => {
                e.preventDefault();
                const targetId = link.getAttribute("href").substring(1);

                navLinks.forEach(l => l.classList.remove("active"));
                sections.forEach(s => s.classList.remove("active"));

                link.classList.add("active");
                const targetSection = document.getElementById(targetId);
                if (targetSection) targetSection.classList.add("active");

                window.scrollTo({ top: 0, behavior: "smooth" });
            });
        });
    }

    /**
     * Theme Toggle Interface Logic Matrix
     */
    function setupThemeMatrix() {
        const rootElement = document.documentElement;
        const themeBtn = document.getElementById("theme-toggle");

        rootElement.setAttribute("data-theme", AppState.theme);
        updateThemeIcon(AppState.theme);

        themeBtn.addEventListener("click", () => {
            AppState.theme = AppState.theme === "dark" ? "light" : "dark";
            rootElement.setAttribute("data-theme", AppState.theme);
            updateThemeIcon(AppState.theme);
            syncStateToStorage();
            showToast(`Switched interface setting to ${AppState.theme} view matrix.`, "info");
        });
    }

    function updateThemeIcon(theme) {
        const icon = document.querySelector("#theme-toggle i");
        if (!icon) return;
        if (theme === "dark") {
            icon.className = "fa-solid fa-sun";
        } else {
            icon.className = "fa-solid fa-moon";
        }
    }

    /**
     * Animated Hero Segment Numeric Counter Incrementor Logic
     */
    function setupGlobalCounters() {
        const counters = document.querySelectorAll(".counter-val");
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute("data-target"), 10);
            let current = 0;
            const speed = target / 40; 
            
            const runCounter = setInterval(() => {
                current += speed;
                if (current >= target) {
                    counter.innerText = target;
                    clearInterval(runCounter);
                } else {
                    counter.innerText = Math.floor(current);
                }
            }, 25);
        });
    }

    /**
     * Centralized Component Mathematical Calculation Framework Core
     */
    function calculateLocalGreenScore() {
        const target = AppState.inputs;
        // Logic deduction processing deduction matrix weights
        const acDeduction = target.acHours * 2.5;
        const fanDeduction = target.fanHours * 0.8;
        const pcDeduction = target.pcHours * 1.2;
        const paperDeduction = target.printedPages * 0.15;
        const fluidDeduction = target.waterLiters * 0.2;

        const totalDeduction = acDeduction + fanDeduction + pcDeduction + paperDeduction + fluidDeduction;
        let finalScore = Math.round(100 - totalDeduction);

        if (finalScore > 100) finalScore = 100;
        if (finalScore < 0) finalScore = 0;

        AppState.scores.global = finalScore;
        
        // Dynamically assign correlated scores
        AppState.scores.energy = Math.min(100, Math.round(100 - (acDeduction + fanDeduction + pcDeduction)));
        AppState.scores.water = Math.min(100, Math.round(100 - fluidDeduction * 3));
        AppState.scores.waste = Math.min(100, Math.round(100 - paperDeduction * 4));

        syncStateToStorage();
    }

    /**
     * Structural Vector Metric Render Matrix Pipeline Loop Sync
     */
    function syncUIMeters() {
        // Step 1: Manage SVG Progress Ring Math calculations
        const ring = document.getElementById("global-score-ring");
        const textField = document.getElementById("global-score-text");
        const badge = document.getElementById("global-rating-badge");
        
        const score = AppState.scores.global;
        textField.innerText = `${score}%`;

        const radius = 70;
        const circumference = 2 * Math.PI * radius; // Approx 439.82
        const offset = circumference - (score / 100) * circumference;
        ring.style.strokeDashoffset = offset;

        // Step 2: Handle rating evaluation assignments
        if (score >= 85) {
            badge.innerText = "Excellent Infrastructure";
            badge.className = "rating-badge rank-excellent";
        } else if (score >= 70) {
            badge.innerText = "Good Framework Profile";
            badge.className = "rating-badge rank-good";
        } else if (score >= 50) {
            badge.innerText = "Average Operational Efficiency";
            badge.className = "rating-badge rank-average";
        } else {
            badge.innerText = "Poor Resource Management";
            badge.className = "rating-badge rank-poor";
        }

        // Step 3: Hydrate Linear Progress Bars Component Views
        document.getElementById("energy-progress-bar").style.width = `${AppState.scores.energy}%`;
        document.getElementById("energy-progress-txt").innerText = `${AppState.scores.energy}%`;

        document.getElementById("water-progress-bar").style.width = `${AppState.scores.water}%`;
        document.getElementById("water-progress-txt").innerText = `${AppState.scores.water}%`;

        document.getElementById("waste-progress-bar").style.width = `${AppState.scores.waste}%`;
        document.getElementById("waste-progress-txt").innerText = `${AppState.scores.waste}%`;

        // Sync local calculator form values to user's cached inputs
        document.getElementById("input-ac-use").value = AppState.inputs.acHours;
        document.getElementById("input-fan-use").value = AppState.inputs.fanHours;
        document.getElementById("input-pc-use").value = AppState.inputs.pcHours;
        document.getElementById("input-paper-use").value = AppState.inputs.printedPages;
        document.getElementById("input-water-use").value = AppState.inputs.waterLiters;
    }

    /**
     * Global User Interface Interactive Event Binder Registrations
     */
    function registerEventInterceptors() {
        
        // 1. Primary Footprint Configuration Baseline Sync Handler Form Submit
        const footprintForm = document.getElementById("footprint-calculator-form");
        footprintForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            AppState.inputs.acHours = parseFloat(document.getElementById("input-ac-use").value) || 0;
            AppState.inputs.fanHours = parseFloat(document.getElementById("input-fan-use").value) || 0;
            AppState.inputs.pcHours = parseFloat(document.getElementById("input-pc-use").value) || 0;
            AppState.inputs.printedPages = parseFloat(document.getElementById("input-paper-use").value) || 0;
            AppState.inputs.waterLiters = parseFloat(document.getElementById("input-water-use").value) || 0;

            calculateLocalGreenScore();
            syncUIMeters();
            showToast("Campus efficiency profiles successfully recalculated and synced.", "success");
        });

        // 2. Chatbot Core Submission Form Handler
        const chatForm = document.getElementById("chat-input-form");
        chatForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const inputField = document.getElementById("chat-user-input");
            const text = inputField.value.trim();
            if (!text) return;

            appendChatBubble(text, "user");
            inputField.value = "";
            await queryChatbotAgent(text);
        });

        // Chat Quick Suggestion Tags Navigation Trigger Click Handles
        const quickBtns = document.querySelectorAll(".quick-suggest-btn");
        quickBtns.forEach(btn => {
            btn.addEventListener("click", async () => {
                const targetQuery = btn.getAttribute("data-query");
                appendChatBubble(targetQuery, "user");
                await queryChatbotAgent(targetQuery);
            });
        });

        // 3. AI Waste Classification Pipeline Event Trigger Handle
        const wasteBtn = document.getElementById("trigger-waste-btn");
        wasteBtn.addEventListener("click", async () => {
            const inputVal = document.getElementById("waste-item-input").value.trim();
            if (!inputVal) return showToast("Please input a valid material name.", "warn");

            const outputContainer = document.getElementById("waste-output-card");
            setWidgetButtonLoading(wasteBtn, true);

            try {
                const res = await fetch(`${API_BASE}/waste`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ item: inputVal })
                });
                const data = await res.json();

                document.getElementById("waste-res-cat").innerText = data.category || "Dry Waste";
                document.getElementById("waste-res-method").innerText = data.method || "-";
                document.getElementById("waste-res-impact").innerText = data.impact || "-";
                document.getElementById("waste-res-suggest").innerText = data.suggestions || "-";
                
                outputContainer.classList.remove("dynamic-hidden");
                showToast("Material compound matrix successfully verified by AI.", "success");
            } catch (err) {
                showToast("Error processing waste material categorization pipeline.", "error");
            } finally {
                setWidgetButtonLoading(wasteBtn, false);
            }
        });

        // 4. AI Power Auditor Simulation Pipeline Trigger Handle
        const energyBtn = document.getElementById("trigger-energy-btn");
        energyBtn.addEventListener("click", async () => {
            const lightsVal = document.getElementById("energy-lights").value;
            const acVal = document.getElementById("energy-ac").value;
            const computeVal = AppState.inputs.pcHours;

            const outputContainer = document.getElementById("energy-output-card");
            setWidgetButtonLoading(energyBtn, true);

            try {
                const res = await fetch(`${API_BASE}/energy`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ lights: lightsVal, acHours: acVal, computerHours: computeVal })
                });
                const data = await res.json();

                document.getElementById("energy-res-analysis").innerText = data.analysis;
                document.getElementById("energy-res-faults").innerText = data.inefficiencies;
                document.getElementById("energy-res-fix").innerText = data.improvements;
                document.getElementById("energy-res-savings").innerText = data.savings;

                outputContainer.classList.remove("dynamic-hidden");
                showToast("Energy optimization matrix generated.", "success");
            } catch (e) {
                showToast("Error synthesizing power efficiency metrics.", "error");
            } finally {
                setWidgetButtonLoading(energyBtn, false);
            }
        });

        // 5. AI Water Resource Analysis Trigger Handle
        const waterBtn = document.getElementById("trigger-water-btn");
        waterBtn.addEventListener("click", async () => {
            const bulk = document.getElementById("water-bulk").value;
            const pop = document.getElementById("water-population").value;

            const outputContainer = document.getElementById("water-output-card");
            setWidgetButtonLoading(waterBtn, true);

            try {
                const res = await fetch(`${API_BASE}/water`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ dailyWater: bulk, members: pop })
                });
                const data = await res.json();

                document.getElementById("water-res-score").innerText = data.score;
                document.getElementById("water-res-savings").innerText = data.savings;

                const list = document.getElementById("water-res-recs");
                list.innerHTML = "";
                data.recommendations.forEach(rec => {
                    const li = document.createElement("li");
                    li.innerText = rec;
                    list.appendChild(li);
                });

                outputContainer.classList.remove("dynamic-hidden");
                showToast("Hydrology footprint evaluation complete.", "success");
            } catch (e) {
                showToast("Error processing hydraulic engineering analytics modeling.", "error");
            } finally {
                setWidgetButtonLoading(waterBtn, false);
            }
        });

        // 6. Global Report Compilation Generator Trigger Click Handle
        const reportBtn = document.getElementById("trigger-report-btn");
        reportBtn.addEventListener("click", async () => {
            const wrapper = document.getElementById("report-output-box");
            const contentNode = document.getElementById("printable-report-content");

            setWidgetButtonLoading(reportBtn, true);
            showToast("Synthesizing dynamic multi-vector campus footprint data...", "info");

            try {
                const res = await fetch(`${API_BASE}/report`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        scores: AppState.scores,
                        configurationContext: AppState.inputs
                    })
                });
                const data = await res.json();

                // Format raw newline output strings into structured HTML
                const structuredHTML = `
                    <h2>Green Campus Executive Audit Report</h2>
                    <p><strong>Generated On Matrix Date:</strong> ${data.generatedAt} | <strong>Classification Index:</strong> Institutional Performance Level</p>
                    <hr style="margin:1rem 0; border:0; border-top:1px solid var(--bg-card-border);">
                    <div>${data.report.replace(/\n/g, '<br>')}</div>
                    <hr style="margin:1rem 0; border:0; border-top:1px solid var(--bg-card-border);">
                    <p style="font-size:0.8rem; color:var(--text-secondary);">Calculations built in alignment with UN Climate Regulations and Sustainable Development Goals.</p>
                `;

                contentNode.innerHTML = structuredHTML;
                wrapper.classList.remove("dynamic-hidden");
                showToast("Audit report compiled. Document ready for PDF distribution.", "success");
            } catch (e) {
                showToast("Error running AI carbon optimization synthesizer logic pipelines.", "error");
            } {
                setWidgetButtonLoading(reportBtn, false);
            }
        });

        // 7. Client Side PDF Export Generator Utility Engine Execution Handler
        const downloadBtn = document.getElementById("download-pdf-btn");
        downloadBtn.addEventListener("click", () => {
            const element = document.getElementById("printable-report-content");
            const optionConfiguration = {
                margin:       [10, 10, 10, 10],
                filename:     'Green_Campus_Sustainability_Audit_Report.pdf',
                image:        { type: 'jpeg', quality: 0.98 },
                html2canvas:  { scale: 2, useCORS: true, backgroundColor: "#0b130e" },
                jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
            };
            
            showToast("Exporting document package to local file engine...", "info");
            html2pdf().set(optionConfiguration).from(element).save();
        });

        // 8. Sticky Layout Interface Scroll Anchor Widget Trigger Actions
        const bttBtn = document.getElementById("back-to-top-anchor");
        window.addEventListener("scroll", () => {
            if (window.scrollY > 400) {
                bttBtn.classList.add("visible");
            } else {
                bttBtn.classList.remove("visible");
            }
        });
        bttBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    /**
     * Conversational Agent Interface Mutation Handlers
     */
    function appendChatBubble(text, sender) {
        const viewport = document.getElementById("chat-messages-viewport");
        const bubble = document.createElement("div");
        bubble.className = `chat-bubble ${sender}-bubble`;

        const p = document.createElement("p");
        p.innerText = text;
        bubble.appendChild(p);

        const stamp = document.createElement("span");
        stamp.className = "chat-time";
        stamp.innerText = sender === "user" ? "You" : "AI Agent";
        bubble.appendChild(stamp);

        viewport.appendChild(bubble);
        viewport.scrollTop = viewport.scrollHeight;
    }

    async function queryChatbotAgent(queryText) {
        const loadingDots = document.getElementById("chat-loading-node");
        loadingDots.classList.remove("dynamic-hidden");

        try {
            const res = await fetch(`${API_BASE}/chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: queryText })
            });
            const data = await res.json();
            appendChatBubble(data.response, "bot");
        } catch (err) {
            appendChatBubble("An error occurred while connecting to the core LLM server node.", "bot");
        } finally {
            loadingDots.classList.add("dynamic-hidden");
        }
    }

    /**
     * UI Loader Status Indicator Mutation Helper
     */
    function setWidgetButtonLoading(element, statusState) {
        if (statusState) {
            element.disabled = true;
            element.setAttribute("data-original-html", element.innerHTML);
            element.innerHTML = `<i class="fa-solid fa-circle-notch loader-spinner" style="width:16px; height:16px; margin:0; border-width:2px;"></i> Optimizing Asset Elements...`;
        } else {
            element.disabled = false;
            if (element.hasAttribute("data-original-html")) {
                element.innerHTML = element.getAttribute("data-original-html");
            }
        }
    }

    /**
     * Custom Application UI Toast Notification Alert Box Builder Utility
     */
    function showToast(message, type = "success") {
        const container = document.getElementById("toast-container");
        const toast = document.createElement("div");
        toast.className = `toast-msg alert-${type}`;

        let statusIcon = '<i class="fa-solid fa-circle-check" style="color:var(--primary-glow)"></i>';
        if (type === "warn") statusIcon = '<i class="fa-solid fa-triangle-exclamation" style="color:var(--accent-warn)"></i>';
        if (type === "error") statusIcon = '<i class="fa-solid fa-circle-xmark" style="color:var(--accent-error)"></i>';
        if (type === "info") statusIcon = '<i class="fa-solid fa-circle-info" style="color:#3b82f6"></i>';

        toast.innerHTML = `${statusIcon} <span>${message}</span>`;
        container.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = "slideInToast 0.3s reverse forwards";
            setTimeout(() => toast.remove(), 300);
        }, 4000);
    }
});