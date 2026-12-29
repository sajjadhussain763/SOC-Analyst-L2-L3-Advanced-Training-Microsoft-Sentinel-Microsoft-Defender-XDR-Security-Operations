const INITIAL_LESSONS = [
  {
    "id": "s1-1",
    "module": "Module 1: SOC Fundamentals & Identity",
    "title": "Session 1.1: Cybersecurity & SOC Operations",
    "duration": "25 min read",
    "pdfName": "Session_1.1_Cybersecurity & SOC Operations \u2013 Technical Study Guide.pdf",
    "content": "\n            <h3>1. SLA (SLAC) Timeline &amp; Incident Severity Tiers</h3>\n            <p>In a SOC, Service Level Agreement Compliance (SLAC) governs response times across Alert Trigger (0 min), Triage, Containment, and Resolution.</p>\n            <table class=\"data-table\">\n                <thead><tr><th>Severity</th><th>Example Incident</th><th>Initial Triage SLA</th><th>Containment Target</th><th>Escalation Path</th></tr></thead>\n                <tbody>\n                    <tr><td><span class=\"badge p1\">P1 - Critical</span></td><td>Active ransomware, domain admin compromise, mass data exfiltration</td><td>\u2264 15 mins</td><td>\u2264 1 hour</td><td>Immediate L3 Lead + Incident Commander</td></tr>\n                    <tr><td><span class=\"badge p2\">P2 - High</span></td><td>Confirmed malware on single host, unauthorized cloud role change</td><td>\u2264 30 mins</td><td>\u2264 4 hours</td><td>L2/L3 Analyst + System Owner</td></tr>\n                    <tr><td><span class=\"badge p3\">P3 - Medium</span></td><td>Suspicious phishing click (no payload), policy violation</td><td>\u2264 2 hours</td><td>\u2264 24 hours</td><td>L1/L2 Queue Review</td></tr>\n                    <tr><td><span class=\"badge p4\">P4 - Low</span></td><td>Automated port scan blocked, informational tuning alert</td><td>\u2264 8 hours</td><td>\u2264 72 hours</td><td>Routine Triage &amp; Tuning</td></tr>\n                </tbody>\n            </table>\n            <h3>2. Core SOC Metrics: MTTD vs. MTTR</h3>\n            <div class=\"grid-2\">\n                <div class=\"info-card\">\n                    <h4>MTTD (Mean Time to Detect)</h4>\n                    <p><strong>Formula:</strong> Total Detection Time \u00f7 Number of Incidents</p>\n                    <p>Measures elapsed time from initial attacker activity until first detection and alert validation. Lowered via 24/7 telemetry, high-fidelity behavioral rules, and threat hunting.</p>\n                </div>\n                <div class=\"info-card\">\n                    <h4>MTTR (Mean Time to Respond/Resolve)</h4>\n                    <p><strong>Formula:</strong> Total Resolution Time \u00f7 Number of Incidents</p>\n                    <p>Measures elapsed time from detection through containment, eradication, and recovery. Accelerated via SOAR playbooks, host isolation, and clear escalation paths.</p>\n                </div>\n            </div>\n            <h3>3. SOC Core KPIs</h3>\n            <ul>\n                <li><strong>Response Time (MTTR):</strong> P1 Target &lt; 60 min (speed of containment).</li>\n                <li><strong>Incidents Closed:</strong> Tracks analyst workload, queue backlogs, and resolution throughput.</li>\n                <li><strong>Accuracy Rate (False Positive Reduction):</strong> Percentage of genuine security events (reduces alert fatigue).</li>\n                <li><strong>Threat Detection Rate:</strong> Percentage of real attacks caught across MITRE ATT&amp;CK coverage.</li>\n            </ul>\n            <h3>4. Azure Key Vault, WAF, Tokens, Hashing, MFA &amp; APIs</h3>\n            <ul>\n                <li><strong>Azure Key Vault:</strong> Stores Secrets, Keys (RSA/ECC/HSM), and SSL/TLS Certificates. Monitor for <code>SecretGet</code>/<code>SecretList</code> spikes, RBAC changes, and <code>SecretDelete</code>.</li>\n                <li><strong>WAF (Layer 7):</strong> Blocks SQLi, XSS, CSRF, SSRF, LFI/RFI, and bots. Tune in Detection mode before switching to Prevention mode.</li>\n                <li><strong>Tokens (JWT / OAuth 2.0):</strong> Password resets alone do <em>not</em> kill active sessions\u2014always revoke Refresh Tokens immediately!</li>\n                <li><strong>Hashing (SHA-256):</strong> Deterministic, one-way, avalanche effect. Used for File Integrity Monitoring (FIM) and VirusTotal/MISP IOC lookups.</li>\n                <li><strong>MFA Bypass Threats:</strong> Watch for MFA fatigue (push bombing), AiTM phishing proxies, and SIM swapping. Enforce FIDO2/number matching.</li>\n                <li><strong>APIs (OWASP API Top 10):</strong> Monitor for BOLA/IDOR, 401/403/429 spikes, and sequential ID enumeration (e.g., <code>/users/101</code>, <code>/users/102</code>).</li>\n            </ul>\n            <h3>5. EDR vs. XDR vs. MDR vs. NDR</h3>\n            <table class=\"data-table\">\n                <thead><tr><th>Tech</th><th>Primary Focus</th><th>Key SOC L2/L3 Capabilities</th></tr></thead>\n                <tbody>\n                    <tr><td><strong>EDR</strong></td><td>Endpoints (Laptops, Servers, VMs)</td><td>Process/registry telemetry, live response shell, remote host isolation.</td></tr>\n                    <tr><td><strong>XDR</strong></td><td>Cross-layer (Endpoint + Email + Identity + Cloud)</td><td>Unified incident correlation and automated cross-domain response playbooks.</td></tr>\n                    <tr><td><strong>MDR</strong></td><td>Outsourced 24x7 Human Service</td><td>Managed monitoring, human threat hunting, guided containment &amp; remediation.</td></tr>\n                    <tr><td><strong>NDR</strong></td><td>Network Traffic (East-West &amp; North-South)</td><td>DPI/NetFlow metadata, C2 beaconing, DNS tunneling, unmanaged IoT/OT visibility.</td></tr>\n                </tbody>\n            </table>\n        ",
    "quiz": {
      "question": "If a user account is compromised via token theft (Pass-the-Token), what action is critical in addition to resetting their password?",
      "options": [
        "Change their display name",
        "Revoke active Refresh Tokens and sessions immediately",
        "Disable Azure Key Vault",
        "Switch WAF to Detection mode"
      ],
      "answer": 1
    },
    "pdfPath": "pdfs/Session_1.1_Cybersecurity%20%26%20SOC%20Operations%20%E2%80%93%20Technical%20Study%20Guide.pdf"
  },
  {
    "id": "s1-2",
    "module": "Module 1: SOC Fundamentals & Identity",
    "title": "Session 1.2: Azure & Microsoft 365 Licensing",
    "duration": "15 min read",
    "pdfName": "Session_1.2_Azure_Microsoft_365_Licensing_SOC_L2_L3_Training_Header.pdf",
    "content": "\n            <h3>1. Package Licenses vs. Add-on Licenses</h3>\n            <p>Microsoft 365 licensing is divided into all-in-one <strong>Package Licenses</strong> (Business Basic/Standard/Premium, E3, E5) and standalone <strong>Add-on Licenses</strong> (Entra ID P1/P2, Intune, Exchange, Teams).</p>\n            <h3>2. Microsoft Entra ID: P1 vs. P2 Comparison</h3>\n            <table class=\"data-table\">\n                <thead><tr><th>Feature</th><th>Entra ID P1</th><th>Entra ID P2</th><th>Purpose</th></tr></thead>\n                <tbody>\n                    <tr><td>SSPR &amp; Dynamic Groups</td><td>Included</td><td>Included</td><td>Self-service password reset &amp; rule-based groups</td></tr>\n                    <tr><td>Conditional Access</td><td>Included</td><td>Included</td><td>Smart login rules (MFA, device health, location)</td></tr>\n                    <tr><td>Identity Protection (Risk Policies)</td><td>Basic</td><td>Full + Auto</td><td>Catches leaked passwords, impossible travel, token theft</td></tr>\n                    <tr><td>PIM / PAM (Just-in-Time)</td><td>Not included</td><td>Included</td><td>Temporary elevated admin roles (no standing Global Admins)</td></tr>\n                    <tr><td>Access Reviews</td><td>Not included</td><td>Included</td><td>Scheduled governance checks for users and guests</td></tr>\n                </tbody>\n            </table>\n            <div class=\"callout\"><strong>One-Line Rule:</strong> Choose Entra ID P1 to control how and where people log in. Choose Entra ID P2 to auto-catch hacked accounts and lock down admin privileges.</div>\n            <h3>3. Microsoft 365 E3 vs. E5 &amp; Defender Plans</h3>\n            <ul>\n                <li><strong>M365 E3:</strong> Entra ID P1, Defender for Endpoint P1, basic Exchange Online Protection &amp; DLP.</li>\n                <li><strong>M365 E5:</strong> Entra ID P2, Defender for Endpoint P2 (Full EDR), Defender for Office 365 P2, Defender for Identity, Defender for Cloud Apps, Purview eDiscovery, Power BI Pro.</li>\n                <li><strong>Cost-Saving Tip:</strong> Pair <code>M365 E3 + E5 Security Add-on</code> for full SOC-grade XDR without paying for Teams Phone or Power BI Pro.</li>\n                <li><strong>Consumption-Billed Services:</strong> Defender for Cloud (per Azure resource) and Microsoft Sentinel (per GB ingested).</li>\n            </ul>\n        ",
    "quiz": {
      "question": "Which Entra ID license is required for automated Privileged Identity Management (PIM) and full Identity Protection?",
      "options": [
        "Entra ID Free",
        "Entra ID P1",
        "Entra ID P2",
        "M365 Business Basic"
      ],
      "answer": 2
    },
    "pdfPath": "pdfs/Session_1.2_Azure_Microsoft_365_Licensing_SOC_L2_L3_Training_Header.pdf"
  },
  {
    "id": "s1-3",
    "module": "Module 1: SOC Fundamentals & Identity",
    "title": "Session 1.3: Microsoft Entra ID Identity Protection",
    "duration": "15 min read",
    "pdfName": "Session_1.3_Microsoft_Entra_ID_Identity_Protection_Guide(User Risky_SignIn Risky).pdf",
    "content": "\n            <h3>1. The Three Core Protection Policies</h3>\n            <table class=\"data-table\">\n                <thead><tr><th>Policy Name</th><th>What It Detects</th><th>Automated Remediation</th></tr></thead>\n                <tbody>\n                    <tr><td><strong>User Risk Policy</strong></td><td>Leaked credentials on the dark web, compromised identity</td><td>Block access OR Allow access + Require password change</td></tr>\n                    <tr><td><strong>Sign-in Risk Policy</strong></td><td>Anonymous IP, Atypical Travel, Malware, Password Spray, Unfamiliar properties</td><td>Block access OR Allow access + Require MFA</td></tr>\n                    <tr><td><strong>MFA Registration Policy</strong></td><td>Users missing a registered second authentication factor</td><td>Forces cloud-based Entra ID MFA setup (up to 14-day grace period)</td></tr>\n                </tbody>\n            </table>\n            <h3>2. Production Best Practices</h3>\n            <ul>\n                <li><strong>Always Exclude Break-Glass Accounts:</strong> Exclude 1\u20132 emergency cloud-only Global Admin accounts from all risk and MFA policies.</li>\n                <li><strong>Recommended Thresholds:</strong> Start with User Risk = <code>High</code> (Require password change + MFA) and Sign-in Risk = <code>Medium and above</code> (Require MFA).</li>\n                <li><strong>Modern Portal Note:</strong> Migrate legacy Identity Protection blades to <strong>Conditional Access policies</strong> for unified reporting and Report-only testing.</li>\n            </ul>\n        ",
    "quiz": {
      "question": "Which risk type evaluates a specific login attempt for Atypical Travel, Anonymous IP, or Password Spray?",
      "options": [
        "User Risk",
        "Sign-in Risk",
        "MFA Registration Risk",
        "Device Compliance Risk"
      ],
      "answer": 1
    },
    "pdfPath": "pdfs/Session_1.3_Microsoft_Entra_ID_Identity_Protection_Guide%28User%20Risky_SignIn%20Risky%29.pdf"
  },
  {
    "id": "s2-1",
    "module": "Module 2: Microsoft Sentinel & Cloud Security",
    "title": "Session 2.1: Sentinel Architecture (Data Lake, Event Hub, Arc)",
    "duration": "20 min read",
    "pdfName": "Session_2.1_Microsoft_Sentinel_Architecture_Guide(Data Lake_Azure Arc_Event Hub).pdf",
    "content": "\n            <h3>1. Azure Data Lake Storage (ADLS Gen2)</h3>\n            <p>Long-term, cost-effective storage for exported Log Analytics data. Enable <strong>Hierarchical Namespace</strong> under the Advanced tab during creation to unlock real folders and POSIX-style ACL permissions.</p>\n            <h3>2. Azure Event Hubs</h3>\n            <p>Real-time log streaming highway supporting AMQP, HTTPS, and Apache Kafka with sub-second latency and 1\u201390 days retention buffer. Uses <strong>Namespaces</strong>, <strong>Partitions</strong> (parallel processing), and <strong>Consumer Groups</strong> so Sentinel reads logs independently.</p>\n            <h3>3. Azure Arc (Hybrid &amp; Multi-Cloud)</h3>\n            <p>Onboards on-premises, AWS, and GCP servers so they appear as native Azure resources and automatically receive the Azure Monitor Agent (AMA).</p>\n            <ul>\n                <li><strong>Public Endpoint:</strong> Outbound HTTPS/443 over internet (supports Arc Gateway).</li>\n                <li><strong>Private Endpoint:</strong> Routed over VNet Private Link Scope (requires ExpressRoute/VPN).</li>\n                <li><strong>Proxy Server:</strong> Forwards outbound HTTPS via corporate inspection proxy URL.</li>\n            </ul>\n        ",
    "quiz": {
      "question": "Which feature turns a standard Azure Storage Account into Azure Data Lake Storage Gen2?",
      "options": [
        "Geo-redundant replication",
        "Hierarchical Namespace",
        "Public Blob Access",
        "Static Website Hosting"
      ],
      "answer": 1
    },
    "pdfPath": "pdfs/Session_2.1_Microsoft_Sentinel_Architecture_Guide%28Data%20Lake_Azure%20Arc_Event%20Hub%29.pdf"
  },
  {
    "id": "s2-2",
    "module": "Module 2: Microsoft Sentinel & Cloud Security",
    "title": "Session 2.2: Identity Access Control, Zero Trust, RBAC & PIM",
    "duration": "30 min read",
    "pdfName": "Session_2.2_Identity_Access_Control_Zero Trust Model_RBAC_CUSTOM ROLES.pdf",
    "content": "\n            <h3>1. Built-In Microsoft Sentinel RBAC Roles</h3>\n            <p><strong>Best Practice:</strong> Always assign Sentinel RBAC at the <strong>Resource Group level</strong> rather than the Log Analytics workspace directly.</p>\n            <table class=\"data-table\">\n                <thead><tr><th>Sentinel Role</th><th>Operational Scope</th></tr></thead>\n                <tbody>\n                    <tr><td><strong>Microsoft Sentinel Reader</strong></td><td>L1 Triage: View data, incidents, and workbooks (no changes).</td></tr>\n                    <tr><td><strong>Microsoft Sentinel Responder</strong></td><td>L2 Investigation: Assign, dismiss, update incidents &amp; run playbooks.</td></tr>\n                    <tr><td><strong>Microsoft Sentinel Contributor</strong></td><td>SOC Admin: Create/edit analytics rules, hunting queries &amp; workbooks.</td></tr>\n                    <tr><td><strong>Microsoft Sentinel Playbook Operator</strong></td><td>List, view, and manually run Logic Apps playbooks attached to incidents.</td></tr>\n                    <tr><td><strong>Microsoft Sentinel Automation Contributor</strong></td><td>Allows Sentinel itself to attach automation rules to playbooks.</td></tr>\n                </tbody>\n            </table>\n            <h3>2. Zero Trust Model &amp; PIM vs. PAM</h3>\n            <ul>\n                <li><strong>Zero Trust Core Principles:</strong> Verify Explicitly, Use Least Privilege (JIT/JEA), and Assume Breach.</li>\n                <li><strong>PIM (Privileged Identity Management):</strong> Time-bound, Eligible-to-Active role elevation with MFA and approval workflows in Entra ID / Azure RBAC.</li>\n                <li><strong>PAM (Privileged Access Management):</strong> Vaulted credentials, brokered admin sessions, session recording, and local/OS elevation control.</li>\n                <li><strong>Redirected/Compromised User Containment:</strong> (1) Revoke refresh tokens, (2) Expire active PIM roles, (3) Rotate PAM secrets &amp; isolate endpoints, (4) Validate in Sentinel.</li>\n            </ul>\n        ",
    "quiz": {
      "question": "At what scope should you ideally assign Microsoft Sentinel RBAC roles?",
      "options": [
        "Individual table level only",
        "Resource Group level",
        "Global Tenant root only",
        "Subscription billing profile"
      ],
      "answer": 1
    },
    "pdfPath": "pdfs/Session_2.2_Identity_Access_Control_Zero%20Trust%20Model_RBAC_CUSTOM%20ROLES.pdf"
  },
  {
    "id": "s2-3",
    "module": "Module 2: Microsoft Sentinel & Cloud Security",
    "title": "Session 2.3: Cloud Networking, Web Security & Threats",
    "duration": "20 min read",
    "pdfName": "Session_2.3_Cloud_Networking_Web_Security_Threats Types.pdf",
    "content": "\n            <h3>1. OWASP Top 10 (2021) Highlights</h3>\n            <ul>\n                <li><strong>A01 Broken Access Control (IDOR):</strong> Modifying URL parameters (e.g., <code>?id=1001</code> \u2192 <code>?id=1002</code>) to access another user's records.</li>\n                <li><strong>A02 Cryptographic Failures:</strong> Weak or missing TLS/encryption exposing sensitive data.</li>\n                <li><strong>A03 Injection:</strong> SQL Injection (SQLi) and Cross-Site Scripting (XSS).</li>\n                <li><strong>A10 SSRF:</strong> Tricking servers into calling internal networks or cloud metadata services.</li>\n            </ul>\n            <h3>2. Azure Front Door vs. Application Gateway</h3>\n            <table class=\"data-table\">\n                <thead><tr><th>Feature</th><th>Azure Front Door</th><th>Application Gateway</th></tr></thead>\n                <tbody>\n                    <tr><td>Scope</td><td>Global (192+ Anycast PoPs)</td><td>Regional (Single VNet)</td></tr>\n                    <tr><td>Primary Role</td><td>Global load balancing, CDN caching, edge WAF</td><td>Internal/regional VNet routing, URL path routing</td></tr>\n                    <tr><td>OSI Layer</td><td>Layer 7 (HTTP/HTTPS)</td><td>Layer 7 (HTTP/HTTPS)</td></tr>\n                </tbody>\n            </table>\n            <h3>3. CIDR Notation Quick Reference</h3>\n            <p><code>/32</code> = 1 IP (single host/rule) | <code>/28</code> = 16 IPs | <code>/24</code> = 256 IPs (standard subnet) | <code>/16</code> = 65,536 IPs (enterprise VNet).</p>\n        ",
    "quiz": {
      "question": "Changing an invoice URL from ?id=1001 to ?id=1002 to view another user's invoice is an example of:",
      "options": [
        "DDoS",
        "IDOR (Broken Access Control)",
        "SQL Injection",
        "SSRF"
      ],
      "answer": 1
    },
    "pdfPath": "pdfs/Session_2.3_Cloud_Networking_Web_Security_Threats%20Types.pdf"
  },
  {
    "id": "s2-4",
    "module": "Module 2: Microsoft Sentinel & Cloud Security",
    "title": "Session 2.4: AMA Implementation in Microsoft Sentinel",
    "duration": "15 min read",
    "pdfName": "Session_2.4_AMA Implementation in Microsoft Sentinel (Real-Time).pdf",
    "content": "\n            <h3>1. Azure Monitor Agent (AMA) Overview</h3>\n            <p>AMA replaces the legacy MMA/OMS agent and uses <strong>Data Collection Rules (DCRs)</strong> to filter and route Windows Security Events (<code>SecurityEvent</code>) and Linux Syslog/CEF (<code>Syslog</code> / <code>CommonSecurityLog</code>).</p>\n            <h3>2. Real-Time Verification KQL Queries</h3>\n            <div class=\"code-box\">\n                <button class=\"copy-btn\" onclick=\"copyCode(this)\">Copy KQL</button>\n                <pre><code>// Verify Windows Security Events via AMA\nSecurityEvent\n| where TimeGenerated &gt; ago(1h)\n| summarize count() by Computer, EventID\n| take 10</code></pre>\n            </div>\n            <div class=\"code-box\">\n                <button class=\"copy-btn\" onclick=\"copyCode(this)\">Copy KQL</button>\n                <pre><code>// Verify Linux Syslog &amp; CEF\nSyslog | take 20\nCommonSecurityLog | take 20</code></pre>\n            </div>\n        ",
    "quiz": {
      "question": "Which agent extension is installed on Linux log forwarders when deploying Syslog/CEF via AMA?",
      "options": [
        "AzureMonitorWindowsAgent",
        "AzureMonitorLinuxAgent",
        "OMSAgentForLinux",
        "DefenderSensor"
      ],
      "answer": 1
    },
    "pdfPath": "pdfs/Session_2.4_AMA%20Implementation%20in%20Microsoft%20Sentinel%20%28Real-Time%29.pdf"
  },
  {
    "id": "s2-5",
    "module": "Module 2: Microsoft Sentinel & Cloud Security",
    "title": "Session 2.5: WAF Implementation in Azure & Sentinel",
    "duration": "15 min read",
    "pdfName": "Session_2.5_WAF Implementation in Azure & Microsoft Sentinel (Real-Time).pdf",
    "content": "\n            <h3>1. WAF Deployment Checklist</h3>\n            <ol>\n                <li>Start in <strong>Detection mode</strong> (7\u201314 days) to audit false positives before switching to <strong>Prevention mode</strong>.</li>\n                <li>Enable <strong>OWASP Core Rule Set (CRS 3.2)</strong> and <strong>Microsoft Bot Manager 1.0</strong>.</li>\n                <li>Use <strong>Attribute-Level Exclusions</strong>\u2014never disable an entire OWASP rule group.</li>\n                <li>Enable <strong>Diagnostic Settings</strong> routing <code>ApplicationGatewayFirewallLog</code> &amp; <code>ApplicationGatewayAccessLog</code> to your Sentinel workspace.</li>\n            </ol>\n            <h3>2. Real-Time WAF Events KQL Query</h3>\n            <div class=\"code-box\">\n                <button class=\"copy-btn\" onclick=\"copyCode(this)\">Copy KQL</button>\n                <pre><code>AzureDiagnostics\n| where ResourceType == \"APPLICATIONGATEWAYS\" and Category == \"ApplicationGatewayFirewallLog\"\n| where TimeGenerated &gt; ago(1h)\n| summarize count() by clientIp_s, action_s, ruleId_s, Message\n| top 15 by count_ desc</code></pre>\n            </div>\n        ",
    "quiz": {
      "question": "How should you resolve a false positive caused by a specific cookie or query parameter in Azure WAF?",
      "options": [
        "Switch permanently to Detection mode",
        "Disable the entire OWASP rule group",
        "Create a targeted attribute-level exclusion",
        "Delete the WAF policy"
      ],
      "answer": 2
    },
    "pdfPath": "pdfs/Session_2.5_WAF%20Implementation%20in%20Azure%20%26%20Microsoft%20Sentinel%20%28Real-Time%29.pdf"
  },
  {
    "id": "s2-6",
    "module": "Module 2: Microsoft Sentinel & Cloud Security",
    "title": "Session 2.6: WAF, Front Door & App Gateway in Sentinel",
    "duration": "25 min read",
    "pdfName": "Session_2.6_WAF, Azure Front Door & Application Gateway in Microsoft Sentinel.pdf",
    "content": "\n            <h3>1. Best-Practice Combined Topology</h3>\n            <p>Place <strong>Azure Front Door Premium</strong> at the public edge to absorb DDoS/bot traffic and route privately via <strong>Azure Private Link</strong> to a regional <strong>Application Gateway WAF v2</strong>. Restrict AppGW NSG inbound to <code>AzureFrontDoor.Backend</code> and validate the <code>X-Azure-FDID</code> header.</p>\n            <h3>2. Unified Cross-Layer KQL Correlation</h3>\n            <div class=\"code-box\">\n                <button class=\"copy-btn\" onclick=\"copyCode(this)\">Copy KQL</button>\n                <pre><code>let afd_attackers = AzureDiagnostics\n| where Category == \"FrontDoorWebApplicationFirewallLog\" and TimeGenerated &gt; ago(1h)\n| where action_s == \"Block\"\n| summarize AFD_Blocks = count() by IP = clientIP_s;\nlet appgw_hits = AGWFirewallLogs\n| where TimeGenerated &gt; ago(1h)\n| summarize AppGW_Hits = count() by IP = ClientIp;\nafd_attackers\n| join kind=inner (appgw_hits) on IP\n| project IP, AFD_Blocks, AppGW_Hits</code></pre>\n            </div>\n            <h3>3. Automated SOAR Containment</h3>\n            <p>Pair Sentinel scheduled analytics rules (threshold: &gt; 25 blocked SQLi/XSS events in 10 min, Severity: High) with an Automation Rule + Logic App playbook (<code>Block-IP-AzureWAF</code>) using a Managed Identity to append attacker IPs to your custom <code>BlockMaliciousIPs</code> rule.</p>\n        ",
    "quiz": {
      "question": "Which HTTP header should Application Gateway validate to prevent attackers from bypassing Azure Front Door?",
      "options": [
        "User-Agent",
        "X-Azure-FDID",
        "X-Powered-By",
        "Server"
      ],
      "answer": 1
    },
    "pdfPath": "pdfs/Session_2.6_WAF%2C%20Azure%20Front%20Door%20%26%20Application%20Gateway%20in%20Microsoft%20Sentinel.pdf"
  }
];
