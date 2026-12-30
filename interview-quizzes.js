const MODULE_INTERVIEW_QUIZZES = {
    "Module 1: SOC Fundamentals & Identity": {
        title: "Module 1 Interview Prep Quiz: SOC Fundamentals & Identity",
        description: "Covers SOC SLAs, MTTD/MTTR, KPIs, Azure Key Vault, WAF, JWT/OAuth tokens, SHA-256 hashing, MFA bypasses, API security, EDR/XDR/MDR/NDR, Microsoft 365 & Entra ID licensing, and Identity Protection.",
        questions: [
            {
                category: "Definition",
                question: "In SOC operations, what does SLAC (Service Level Agreement Compliance) govern across an incident lifecycle?",
                options: [
                    "Required response times across alert trigger, triage, containment, and resolution",
                    "The annual licensing cost of SIEM and EDR tools",
                    "The number of analysts allowed per shift",
                    "The maximum storage retention allowed for firewall logs"
                ],
                answer: 0,
                explanation: "SLAC defines and measures whether the SOC meets committed timeframes from Alert Trigger (0 min) through Triage, Containment, and Resolution based on incident severity."
            },
            {
                category: "Concept",
                question: "What are the initial triage SLA and containment target for a P1 (Critical) incident such as active ransomware?",
                options: [
                    "Triage ≤ 8 hours and Containment ≤ 72 hours",
                    "Triage ≤ 15 mins and Containment ≤ 1 hour",
                    "Triage ≤ 30 mins and Containment ≤ 4 hours",
                    "Triage ≤ 2 hours and Containment ≤ 24 hours"
                ],
                answer: 1,
                explanation: "P1 Critical incidents (active ransomware, domain admin compromise, mass data exfiltration) require initial triage within 15 minutes and containment within 1 hour, escalated immediately to the L3 Lead and Incident Commander."
            },
            {
                category: "Scenario",
                question: "A SOC detects confirmed malware on a single corporate laptop with no evidence of lateral movement yet. Which severity tier and escalation path apply?",
                options: [
                    "P2 High — L2/L3 Analyst and System Owner",
                    "Informational — close immediately without notification",
                    "P4 Low — routine triage and tuning queue",
                    "P3 Medium — L1/L2 queue review only"
                ],
                answer: 0,
                explanation: "Confirmed malware on a single host is classified as P2 High (triage ≤ 30 mins, containment ≤ 4 hours) and escalated to an L2/L3 Analyst alongside the System Owner."
            },
            {
                category: "Interview Q",
                question: "How is MTTD (Mean Time to Detect) calculated, and what does it measure?",
                options: [
                    "Total Detection Time ÷ Number of Incidents; measures elapsed time from initial attacker activity to validated detection",
                    "False Positives ÷ Total Alerts; measures rule noise",
                    "Blocked Attacks ÷ Total Traffic; measures firewall uptime",
                    "Total Resolution Time ÷ Number of Incidents; measures recovery speed"
                ],
                answer: 0,
                explanation: "MTTD measures how quickly the SOC discovers real attacker activity. Lowering MTTD depends on 24/7 telemetry, high-fidelity behavioral rules, and proactive threat hunting."
            },
            {
                category: "Interview Q",
                question: "Which set of actions directly reduces MTTR (Mean Time to Respond/Resolve) during active incidents?",
                options: [
                    "Disabling MFA to speed up analyst logins",
                    "Increasing alert thresholds so fewer alerts fire",
                    "SOAR playbooks, remote host isolation, and clear escalation paths",
                    "Deleting old logs immediately after triage"
                ],
                answer: 2,
                explanation: "MTTR covers detection through containment, eradication, and recovery. Automated SOAR playbooks, instant host isolation, and defined escalation paths significantly shorten response time."
            },
            {
                category: "Concept",
                question: "A SOC manager notices analysts suffer from severe alert fatigue. Which KPI most directly tracks how genuine the alerts are?",
                options: [
                    "Cloud Ingestion Volume",
                    "License Assignment Rate",
                    "Incidents Closed",
                    "Accuracy Rate (False Positive Reduction)"
                ],
                answer: 3,
                explanation: "Accuracy Rate measures the percentage of alerts that are genuine security events. Improving it reduces false positives and lowers analyst alert fatigue."
            },
            {
                category: "Scenario",
                question: "You spot a sudden spike in SecretGet, SecretList, and a SecretDelete event on an Azure Key Vault from an unexpected service principal. Why is this a high-priority alert?",
                options: [
                    "Key Vault events never indicate malicious activity",
                    "Key Vault stores only public marketing images",
                    "It indicates potential credential/key harvesting, sabotage, or unauthorized access to application secrets, keys, and TLS certificates",
                    "SecretDelete is automatically triggered every hour by Azure"
                ],
                answer: 2,
                explanation: "Azure Key Vault holds sensitive secrets, RSA/ECC/HSM keys, and SSL/TLS certificates. Unusual SecretGet/SecretList spikes, RBAC changes, or SecretDelete calls can signal exfiltration or disruption."
            },
            {
                category: "Concept",
                question: "At which OSI layer does a Web Application Firewall (WAF) operate, and which mode should you start with when rolling it out?",
                options: [
                    "Layer 2 (Data Link); start in Bridge mode",
                    "Layer 3 (Network); start in Prevention mode immediately",
                    "Layer 4 (Transport); start in Bypass mode permanently",
                    "Layer 7 (Application); start in Detection mode to tune false positives before switching to Prevention mode"
                ],
                answer: 3,
                explanation: "A WAF inspects HTTP/HTTPS traffic at Layer 7 to stop SQLi, XSS, CSRF, SSRF, LFI/RFI, and bots. Deploying in Detection mode first prevents blocking legitimate users while tuning rules."
            },
            {
                category: "Interview Q",
                question: "An attacker steals a user's OAuth/JWT session token (Pass-the-Token). Why is resetting the user's password alone insufficient?",
                options: [
                    "Password resets do not invalidate active sessions—you must also revoke Refresh Tokens immediately",
                    "JWT tokens are stored only on physical USB drives",
                    "Resetting a password automatically grants Global Admin",
                    "Passwords cannot be changed in Microsoft Entra ID"
                ],
                answer: 0,
                explanation: "Active access and refresh tokens remain valid until revoked or expired. Always revoke active refresh tokens/sessions alongside resetting the password to evict the attacker."
            },
            {
                category: "Definition",
                question: "Which property of SHA-256 hashing means even a tiny one-bit change to a file produces a completely different hash?",
                options: [
                    "Symmetric encryption",
                    "Avalanche effect",
                    "Tokenization",
                    "Reversibility"
                ],
                answer: 1,
                explanation: "SHA-256 is deterministic, one-way, and exhibits the avalanche effect, making it ideal for File Integrity Monitoring (FIM) and VirusTotal/MISP IOC lookups."
            },
            {
                category: "Scenario",
                question: "A user receives 15 back-to-back MFA push notifications at 2:00 AM and accidentally taps Approve. What attack is this, and what is the best defense?",
                options: [
                    "MFA fatigue (push bombing); enforce FIDO2 or number matching",
                    "DNS tunneling; block port 22",
                    "ARP spoofing; enable SHA-256 hashing",
                    "SQL Injection; deploy a longer password policy"
                ],
                answer: 0,
                explanation: "MFA fatigue (push bombing) overwhelms users until they approve a rogue prompt. Number matching and phishing-resistant FIDO2 keys prevent blind approvals."
            },
            {
                category: "Scenario",
                question: "Your API gateway logs show one IP sending rapid GET requests to /users/101, /users/102, /users/103 with spikes in HTTP 401, 403, and 429 responses. What threat pattern matches this?",
                options: [
                    "Healthy CDN cache warming",
                    "Entra ID dynamic group sync",
                    "Routine SSL certificate renewal",
                    "Sequential ID enumeration / BOLA (IDOR) probing"
                ],
                answer: 3,
                explanation: "Walking sequential object IDs accompanied by 401/403/429 spikes is a classic OWASP API Top 10 indicator for BOLA/IDOR enumeration and unauthorized scraping."
            },
            {
                category: "Interview Q",
                question: "What is the key difference between EDR and XDR?",
                options: [
                    "EDR is an outsourced human team; XDR is only a hardware firewall",
                    "XDR works only on Linux servers while EDR works only on mobile phones",
                    "There is no difference; both monitor only DNS packets",
                    "EDR monitors endpoints only; XDR correlates telemetry across endpoint, email, identity, and cloud with unified response"
                ],
                answer: 3,
                explanation: "EDR focuses on endpoint process/registry telemetry and host isolation, whereas XDR links signals across endpoints, email, identity, and cloud for unified incidents and automated playbooks."
            },
            {
                category: "Concept",
                question: "Which security technology primarily analyzes East-West and North-South network traffic (DPI/NetFlow) to catch C2 beaconing, DNS tunneling, and unmanaged IoT/OT devices?",
                options: [
                    "MDR",
                    "NDR",
                    "SSPR",
                    "DLP"
                ],
                answer: 1,
                explanation: "NDR (Network Detection and Response) inspects network metadata and traffic patterns to detect lateral movement, beaconing, DNS tunneling, and unmanaged devices that lack EDR agents."
            },
            {
                category: "Definition",
                question: "What best defines MDR (Managed Detection and Response)?",
                options: [
                    "An outsourced 24x7 human service providing monitoring, threat hunting, and guided containment",
                    "A Microsoft 365 add-on for Teams Phone",
                    "An encryption algorithm replacing SHA-256",
                    "A built-in Windows command-line firewall"
                ],
                answer: 0,
                explanation: "MDR is a managed service combining 24/7 human SOC analysts, proactive threat hunting, and guided remediation—often built on top of EDR/XDR telemetry."
            },
            {
                category: "Concept",
                question: "In Microsoft 365 licensing, how do Package Licenses differ from Add-on Licenses?",
                options: [
                    "Package licenses are free; add-on licenses are only for Linux",
                    "Package licenses bundle suites (e.g., E3, E5, Business Premium), while add-on licenses provide standalone capabilities (e.g., Entra ID P2, Intune)",
                    "Add-on licenses replace Azure subscriptions entirely",
                    "Package licenses never include security features"
                ],
                answer: 1,
                explanation: "Package licenses are all-in-one suites (Business Basic/Standard/Premium, E3, E5), whereas add-on licenses let organizations add targeted features like Entra ID P1/P2 or Intune."
            },
            {
                category: "Interview Q",
                question: "Which Microsoft Entra ID license is the minimum required for Privileged Identity Management (PIM), Access Reviews, and full automated Identity Protection risk policies?",
                options: [
                    "Entra ID Free",
                    "Entra ID P1",
                    "Entra ID P2",
                    "Exchange Online Plan 1"
                ],
                answer: 2,
                explanation: "Remember the rule: Entra ID P1 controls how and where users log in (Conditional Access, SSPR, Dynamic Groups); Entra ID P2 adds automated risk remediation, PIM/PAM, and Access Reviews."
            },
            {
                category: "Scenario",
                question: "A company already owns Microsoft 365 E3 and wants full SOC-grade Defender XDR and Entra ID P2 without paying for Teams Phone or Power BI Pro. What is the most cost-effective licensing option?",
                options: [
                    "Upgrade every user to standalone M365 E5 plus separate Power BI licenses",
                    "Pair M365 E3 with the M365 E5 Security Add-on",
                    "Downgrade to Business Basic",
                    "Buy only Microsoft Sentinel storage"
                ],
                answer: 1,
                explanation: "M365 E3 + E5 Security Add-on delivers Entra ID P2, Defender for Endpoint P2, Defender for Office 365 P2, Defender for Identity, and Defender for Cloud Apps at lower cost than full E5."
            },
            {
                category: "Concept",
                question: "Which two Microsoft security services are billed on a consumption basis rather than strictly per user seat?",
                options: [
                    "Teams Phone and Power BI Pro",
                    "Exchange Online Protection and Outlook",
                    "SSPR and Dynamic Groups",
                    "Defender for Cloud (per Azure resource) and Microsoft Sentinel (per GB ingested)"
                ],
                answer: 3,
                explanation: "Unlike per-user M365 licenses, Defender for Cloud bills per protected Azure resource and Microsoft Sentinel bills per GB of ingested log data."
            },
            {
                category: "Interview Q",
                question: "What is the key difference between a User Risk Policy and a Sign-in Risk Policy in Entra ID Identity Protection?",
                options: [
                    "User Risk resets network routers; Sign-in Risk deletes Azure VMs",
                    "User Risk evaluates overall likelihood an identity is compromised (e.g., leaked credentials); Sign-in Risk evaluates a specific login attempt (e.g., atypical travel, anonymous IP)",
                    "User Risk checks only laptop battery health; Sign-in Risk manages email spam",
                    "Sign-in Risk applies only to Global Admins; User Risk applies only to guests"
                ],
                answer: 1,
                explanation: "User Risk targets compromised accounts (remediate with block or password change + MFA), while Sign-in Risk evaluates individual authentication attempts (remediate with block or MFA)."
            },
            {
                category: "Scenario",
                question: "Before enabling strict Entra ID Identity Protection risk and MFA policies across production, which accounts must you always exclude to avoid tenant lockout?",
                options: [
                    "Every new employee account",
                    "All finance department users",
                    "1–2 cloud-only emergency Break-Glass Global Admin accounts",
                    "All external guest accounts"
                ],
                answer: 2,
                explanation: "Always exclude 1–2 emergency break-glass Global Admin accounts from risk and MFA policies so administrators can recover access if a policy misconfiguration or MFA outage occurs."
            },
            {
                category: "Concept",
                question: "What are the recommended starting risk thresholds in Identity Protection, and what modern policy blade should legacy blades be migrated to?",
                options: [
                    "User Risk = Medium (ignore), Sign-in Risk = High (allow without MFA)",
                    "User Risk = Low, Sign-in Risk = Low; migrate to DNS zones",
                    "User Risk = High (require password change + MFA), Sign-in Risk = Medium and above (require MFA); migrate to Conditional Access policies",
                    "Disable both policies permanently and rely only on passwords"
                ],
                answer: 2,
                explanation: "Starting with User Risk at High and Sign-in Risk at Medium+ balances security and usability. Migrating to Conditional Access enables unified reporting and Report-only testing before enforcement."
            }
        ]
    },
    "Module 2: Microsoft Sentinel & Cloud Security": {
        title: "Module 2 Interview Prep Quiz: Microsoft Sentinel & Cloud Security",
        description: "Covers ADLS Gen2, Event Hubs, Azure Arc, Sentinel RBAC, Zero Trust, PIM/PAM, OWASP Top 10, Front Door vs App Gateway, CIDR, AMA/DCR, WAF tuning, X-Azure-FDID, KQL correlation, and SOAR automation.",
        questions: [
            {
                category: "Definition",
                question: "Which setting converts a standard Azure Storage Account into Azure Data Lake Storage Gen2 (ADLS Gen2) for long-term Sentinel log archival?",
                options: [
                    "Hierarchical Namespace",
                    "Public Anonymous Blob Access",
                    "CORS Rule Enforcement",
                    "Static Website Hosting"
                ],
                answer: 0,
                explanation: "Enabling Hierarchical Namespace (under the Advanced tab at creation) unlocks real directory hierarchy and POSIX-style ACL permissions for cost-effective ADLS Gen2 storage."
            },
            {
                category: "Concept",
                question: "In Azure Event Hubs, what is the role of Consumer Groups when streaming logs into Microsoft Sentinel?",
                options: [
                    "They replace Azure Virtual Networks",
                    "They delete logs after 5 minutes",
                    "They encrypt traffic using SHA-256",
                    "They allow Sentinel and other downstream apps to read the event stream independently at their own pace"
                ],
                answer: 3,
                explanation: "Event Hubs supports AMQP, HTTPS, and Kafka with 1–90 days retention. Partitions scale throughput in parallel, while Consumer Groups let multiple readers consume logs independently."
            },
            {
                category: "Concept",
                question: "What are the three supported connectivity methods for onboarding hybrid/multi-cloud servers via Azure Arc?",
                options: [
                    "Public Endpoint (HTTPS/443), Private Endpoint (Private Link Scope), and Proxy Server",
                    "RDP, SSH, and SNMP only",
                    "Bluetooth, NFC, and Satellite",
                    "Telnet, FTP, and SMB"
                ],
                answer: 0,
                explanation: "Azure Arc manages on-prem, AWS, and GCP servers as native Azure resources (auto-receiving AMA) over outbound Public HTTPS/443, Private Link Scope (VPN/ExpressRoute), or a corporate proxy."
            },
            {
                category: "Interview Q",
                question: "Which built-in Microsoft Sentinel role is most appropriate for an L1 analyst who should view incidents, data, and workbooks without modifying anything?",
                options: [
                    "Microsoft Sentinel Contributor",
                    "Microsoft Sentinel Responder",
                    "Microsoft Sentinel Reader",
                    "Owner at Subscription root"
                ],
                answer: 2,
                explanation: "Least privilege applies: Reader is for L1 triage (view only), Responder is for L2 investigation (update incidents/run playbooks), and Contributor is for SOC admins creating rules and workbooks."
            },
            {
                category: "Concept",
                question: "What is the purpose of the Microsoft Sentinel Automation Contributor role?",
                options: [
                    "Grants Global Admin permissions in Entra ID",
                    "Lets external guests browse raw security events",
                    "Allows analysts to delete Log Analytics workspaces",
                    "Allows Sentinel itself to attach automation rules to Logic Apps playbooks"
                ],
                answer: 3,
                explanation: "Automation Contributor is specifically used so Sentinel can invoke and connect automation rules to Logic Apps playbooks; Playbook Operator lets analysts list and manually run playbooks."
            },
            {
                category: "Interview Q",
                question: "At what Azure scope should you ideally assign Microsoft Sentinel RBAC roles?",
                options: [
                    "Billing invoice profile",
                    "Individual log table level only",
                    "Resource Group level",
                    "Tenant Root Management Group for every analyst"
                ],
                answer: 2,
                explanation: "Assigning Sentinel RBAC at the Resource Group level provides clean, consistent governance across the workspace and related Sentinel resources."
            },
            {
                category: "Definition",
                question: "What are the three core principles of the Zero Trust security model?",
                options: [
                    "Block All Cloud Access, Remove Logging, Disable Encryption",
                    "Shared Admin Accounts, Open Ports, Manual Patching",
                    "Trust Internal Network, Static Passwords, Perimeter Only",
                    "Verify Explicitly, Use Least Privilege (JIT/JEA), and Assume Breach"
                ],
                answer: 3,
                explanation: "Zero Trust assumes no implicit trust based on network location—every request is verified explicitly, scoped to least privilege (Just-in-Time / Just-Enough-Access), and architected assuming breach."
            },
            {
                category: "Interview Q",
                question: "How does PIM (Privileged Identity Management) differ from PAM (Privileged Access Management)?",
                options: [
                    "PAM replaces Entra ID entirely; PIM stores TLS certificates",
                    "There is no distinction—both are identical backup tools",
                    "PIM manages time-bound Eligible-to-Active cloud role elevation with MFA/approvals; PAM focuses on vaulted credentials, brokered admin sessions, session recording, and local/OS elevation",
                    "PIM is only for firewalls; PAM is only for email filtering"
                ],
                answer: 2,
                explanation: "PIM eliminates standing cloud admin roles through JIT activation in Entra ID/Azure RBAC, while PAM protects privileged credentials and brokers/records sensitive administrative sessions."
            },
            {
                category: "Scenario",
                question: "A privileged user's account is confirmed compromised. What is the correct containment sequence?",
                options: [
                    "Delete the Sentinel workspace first",
                    "Grant the user permanent Global Admin to observe them",
                    "Send a reminder email and wait for next week's access review",
                    "(1) Revoke refresh tokens → (2) Expire active PIM roles → (3) Rotate PAM secrets & isolate endpoints → (4) Validate in Sentinel"
                ],
                answer: 3,
                explanation: "Immediate eviction requires cutting active sessions (refresh tokens), removing elevated privileges (active PIM roles), rotating vaulted secrets and isolating affected endpoints, then validating containment in Sentinel."
            },
            {
                category: "Scenario",
                question: "An attacker changes a web app URL from /invoice?id=1001 to /invoice?id=1002 and reads another customer's bill. Which OWASP Top 10 (2021) category is this?",
                options: [
                    "A10 Server-Side Request Forgery (SSRF)",
                    "A01 Broken Access Control (IDOR)",
                    "A02 Cryptographic Failures",
                    "A03 Injection (SQLi)"
                ],
                answer: 1,
                explanation: "Insecure Direct Object Reference (IDOR) falls under A01 Broken Access Control—the app fails to verify whether the authenticated user owns the requested object ID."
            },
            {
                category: "Concept",
                question: "What happens during an SSRF (OWASP A10) attack?",
                options: [
                    "A server is tricked into making HTTP requests to internal networks or cloud metadata services",
                    "Weak TLS exposes cookies in plaintext on Wi-Fi",
                    "An attacker guesses a password via dictionary attack",
                    "An attacker floods a website with UDP packets until it crashes"
                ],
                answer: 0,
                explanation: "Server-Side Request Forgery abuses a backend server's trusted network position to reach internal resources or cloud instance metadata endpoints (e.g., managed identity tokens)."
            },
            {
                category: "Interview Q",
                question: "How do Azure Front Door and Azure Application Gateway compare in scope and primary role?",
                options: [
                    "Front Door is global (192+ Anycast PoPs for global load balancing, CDN, edge WAF); Application Gateway is regional within a VNet (Layer 7 routing and regional WAF)",
                    "Both only handle raw TCP/UDP database ports",
                    "Application Gateway replaces DNS globally",
                    "Front Door is regional (Layer 3); Application Gateway is global (Layer 2)"
                ],
                answer: 0,
                explanation: "Both operate at Layer 7 (HTTP/HTTPS). Front Door operates globally at Microsoft's edge PoPs, while Application Gateway operates regionally inside a VNet for URL path routing and backend protection."
            },
            {
                category: "Concept",
                question: "How many total IP addresses are represented by a /24 CIDR block versus a /32 CIDR block?",
                options: [
                    "/24 = 16 IPs and /32 = 256 IPs",
                    "/24 = 256 IPs and /32 = 1 IP",
                    "/24 = 65,536 IPs and /32 = 24 IPs",
                    "/24 = 128 IPs and /32 = 32 IPs"
                ],
                answer: 1,
                explanation: "CIDR quick reference: /32 = 1 IP (single host), /28 = 16 IPs, /24 = 256 IPs (standard subnet), and /16 = 65,536 IPs (enterprise VNet)."
            },
            {
                category: "Concept",
                question: "How does Azure Monitor Agent (AMA) improve upon the legacy MMA/OMS agent?",
                options: [
                    "AMA disables event filtering to ingest every packet",
                    "AMA uses Data Collection Rules (DCRs) to selectively filter and route logs like SecurityEvent, Syslog, and CommonSecurityLog",
                    "AMA works only without internet or Azure connectivity",
                    "AMA removes the need for Log Analytics workspaces"
                ],
                answer: 1,
                explanation: "AMA replaces legacy MMA/OMS with granular DCR-based filtering, reducing ingestion costs while routing Windows SecurityEvent and Linux Syslog/CEF telemetry to Sentinel."
            },
            {
                category: "Concept",
                question: "Which extension name is installed on Linux log forwarders when deploying Syslog/CEF collection via AMA?",
                options: [
                    "OMSAgentForLinux",
                    "LegacyCEFConnector",
                    "AzureMonitorWindowsAgent",
                    "AzureMonitorLinuxAgent"
                ],
                answer: 3,
                explanation: "Linux hosts use AzureMonitorLinuxAgent (while Windows hosts use AzureMonitorWindowsAgent) to process DCR rules and forward Syslog/CEF logs."
            },
            {
                category: "Scenario",
                question: "Which KQL table would you query to verify that Windows Security Events (such as EventID 4624/4625) are flowing into Sentinel via AMA?",
                options: [
                    "SecurityEvent",
                    "AzureDiagnostics",
                    "AGWFirewallLogs",
                    "HeartBeatOnly"
                ],
                answer: 0,
                explanation: "Windows Security Events collected by AMA populate the SecurityEvent table, while Linux Syslog goes to Syslog and CEF firewall logs go to CommonSecurityLog."
            },
            {
                category: "Scenario",
                question: "A WAF rule in Prevention mode starts blocking legitimate checkout requests because of a specific cookie format. What is the best-practice fix?",
                options: [
                    "Disable the entire OWASP CRS 3.2 rule group permanently",
                    "Delete the WAF policy from Application Gateway",
                    "Create a targeted attribute-level exclusion for that specific cookie/parameter",
                    "Switch the entire WAF back to Detection mode forever"
                ],
                answer: 2,
                explanation: "Disabling whole rule groups leaves dangerous blind spots. Always tune false positives with targeted attribute-level exclusions targeting only the offending cookie, header, or query parameter."
            },
            {
                category: "Concept",
                question: "Which managed rule sets should be enabled on Azure WAF, and which diagnostic logs must be routed to Sentinel?",
                options: [
                    "CORS rules only; skip Diagnostic Settings",
                    "No managed rules; send only VM boot logs",
                    "OWASP Core Rule Set (CRS 3.2) and Microsoft Bot Manager 1.0; route ApplicationGatewayFirewallLog and ApplicationGatewayAccessLog",
                    "Legacy FTP rules only; send DNS zone files"
                ],
                answer: 2,
                explanation: "Enable CRS 3.2 + Microsoft Bot Manager 1.0, start in Detection mode for 7–14 days, then enable Prevention and route firewall/access logs via Diagnostic Settings into Sentinel."
            },
            {
                category: "Interview Q",
                question: "In the recommended combined topology (Azure Front Door Premium + Application Gateway WAF v2), how should traffic travel between Front Door and Application Gateway?",
                options: [
                    "Through an open RDP jump box",
                    "Over public FTP port 21",
                    "Over unencrypted public HTTP directly from any IP on the internet",
                    "Privately via Azure Private Link, with AppGW NSG inbound restricted to AzureFrontDoor.Backend"
                ],
                answer: 3,
                explanation: "Front Door absorbs global edge/bot/DDoS traffic, connects privately over Azure Private Link to the regional AppGW WAF v2, and NSG rules block direct internet bypass."
            },
            {
                category: "Scenario",
                question: "Attackers discover your Application Gateway's public origin IP and try bypassing Azure Front Door. Which HTTP header validation stops this?",
                options: [
                    "User-Agent",
                    "X-Azure-FDID",
                    "Server",
                    "Accept-Language"
                ],
                answer: 1,
                explanation: "Validating the unique X-Azure-FDID header ensures Application Gateway only accepts requests originating from your specific Azure Front Door instance."
            },
            {
                category: "Interview Q",
                question: "In a KQL query correlating Front Door blocks with Application Gateway hits on the same attacker IP, which join type finds IPs appearing in BOTH tables?",
                options: [
                    "join kind=rightanti",
                    "union without join",
                    "join kind=inner",
                    "join kind=leftanti"
                ],
                answer: 2,
                explanation: "An inner join returns only matching IP records present in both afd_attackers (FrontDoorWebApplicationFirewallLog) and appgw_hits (AGWFirewallLogs)."
            },
            {
                category: "Concept",
                question: "In KQL, what does `summarize AFD_Blocks = count() by IP = clientIP_s` do?",
                options: [
                    "Deletes duplicate log rows from storage",
                    "Groups rows by client IP (renaming clientIP_s to IP) and counts blocked events per IP",
                    "Sorts records alphabetically without counting",
                    "Converts string IPs into CIDR subnets"
                ],
                answer: 1,
                explanation: "summarize aggregates records into metrics (like count()), and aliasing the grouping column to IP makes subsequent joins with other tables clean and readable."
            },
            {
                category: "Scenario",
                question: "You want Sentinel to automatically block attacker IPs on Azure WAF when > 25 SQLi/XSS blocks occur in 10 minutes. Which components work together to achieve this?",
                options: [
                    "A manual PDF upload and an Entra ID dynamic group",
                    "A High-severity scheduled analytics rule + Automation Rule + Logic App playbook (Block-IP-AzureWAF) using a Managed Identity",
                    "Turning off Diagnostic Settings to save cost",
                    "A static /16 allow-all NSG rule"
                ],
                answer: 1,
                explanation: "The scheduled rule detects the threshold (> 25 events in 10 min), triggers an Automation Rule, and runs the Block-IP-AzureWAF Logic App with a Managed Identity to append IPs to BlockMaliciousIPs."
            },
            {
                category: "Concept",
                question: "Why should a SOAR Logic App playbook authenticate to Azure WAF using a Managed Identity instead of hard-coded admin passwords or client secrets?",
                options: [
                    "Managed Identities eliminate stored static secrets, support least-privilege RBAC, and rotate credentials automatically",
                    "Hard-coded passwords run faster than tokens",
                    "Managed Identities bypass all Azure logging",
                    "Logic Apps cannot use RBAC permissions"
                ],
                answer: 0,
                explanation: "Managed Identities remove credential sprawl and secret leakage risks, allowing the playbook to hold only the exact RBAC permissions needed to update the WAF custom rule."
            }
        ]
    }
};

const GENERIC_SOC_INTERVIEW_BANK = [
    {
        category: "Definition",
        question: "What is the primary goal of Incident Triage in a Security Operations Center (SOC)?",
        options: [
            "Close every alert within 10 seconds regardless of risk",
            "Validate whether an alert is a true or false positive, determine severity, and prioritize response",
            "Delete raw telemetry to keep the dashboard clean",
            "Grant users temporary administrator access"
        ],
        answer: 1,
        explanation: "Triage validates authenticity, assesses scope and impact, assigns severity, and routes real threats for timely containment."
    },
    {
        category: "Interview Q",
        question: "What is the difference between an Indicator of Compromise (IOC) and an Indicator of Attack (IOA)?",
        options: [
            "IOAs can only be checked after a breach ends",
            "They are completely unrelated to threat detection",
            "IOCs are forensic artifacts of past/active intrusion (hashes, IPs, domains); IOAs focus on attacker behavior and intent in real time",
            "IOCs are only hardware defects; IOAs are software licenses"
        ],
        answer: 2,
        explanation: "IOCs identify known bad artifacts (e.g., SHA-256 hash, malicious domain), while IOAs detect suspicious behaviors (e.g., credential dumping or abnormal process chains)."
    },
    {
        category: "Concept",
        question: "Which sequence correctly represents the classic Incident Response lifecycle?",
        options: [
            "Recovery → Preparation → Detection → Containment",
            "Preparation → Detection & Analysis → Containment, Eradication & Recovery → Post-Incident Lessons Learned",
            "Eradication → Ignore → Report → Archive",
            "Containment → Delete Logs → Restart Server"
        ],
        answer: 1,
        explanation: "The NIST IR lifecycle flows from Preparation to Detection/Analysis, Containment/Eradication/Recovery, and Post-Incident Activity to strengthen defenses."
    },
    {
        category: "Scenario",
        question: "Before re-imaging a compromised workstation during a P1 investigation, what should an L2/L3 analyst prioritize?",
        options: [
            "Format the drive immediately to save time",
            "Isolate the host from the network and preserve volatile/forensic evidence (memory, processes, logs)",
            "Reboot the host five times to clear alerts",
            "Email the malware sample to all employees"
        ],
        answer: 1,
        explanation: "Isolating stops spread while preserving volatile evidence (RAM, network connections, timeline logs) needed for root-cause analysis and scoping."
    },
    {
        category: "Concept",
        question: "In the MITRE ATT&CK framework, what is the difference between a Tactic and a Technique?",
        options: [
            "A Tactic is the attacker's goal ('why'); a Technique is the specific method used to achieve it ('how')",
            "A Technique is a firewall brand; a Tactic is a VPN protocol",
            "Tactics apply only to phishing; Techniques apply only to DDoS",
            "MITRE ATT&CK only tracks physical security cameras"
        ],
        answer: 0,
        explanation: "Tactics describe high-level objectives (e.g., Persistence, Lateral Movement), and Techniques describe how attackers carry them out (e.g., Scheduled Task, Pass-the-Hash)."
    },
    {
        category: "Interview Q",
        question: "What does a True Positive vs. False Positive mean when closing a SIEM incident?",
        options: [
            "Both mean the sensor is offline",
            "False Positive means the alert was never generated",
            "True Positive is benign admin activity; False Positive is confirmed ransomware",
            "True Positive is a genuine security threat correctly detected; False Positive is benign activity mistakenly flagged as malicious"
        ],
        answer: 3,
        explanation: "Tracking True Positives validates detection effectiveness, while analyzing False Positives guides tuning to reduce analyst alert fatigue."
    },
    {
        category: "Scenario",
        question: "A user clicks a suspicious phishing link and enters their corporate credentials on a lookalike page. What should you check first?",
        options: [
            "Disable the corporate website",
            "Wait 24 hours to see if money is missing",
            "Only clear the user's browser cache",
            "Review sign-in logs, revoke sessions/refresh tokens, reset the password, check inbox rules/MFA changes, and block the phishing URL"
        ],
        answer: 3,
        explanation: "Credential phishing often leads to immediate account takeover, malicious inbox forwarding rules, or rogue MFA registration—contain identity and check persistence right away."
    },
    {
        category: "Concept",
        question: "What is lateral movement in a cyberattack?",
        options: [
            "Rotating TLS certificates on a load balancer",
            "Migrating VMs between Azure regions",
            "Moving backups to long-term cold storage",
            "An attacker expanding access from an initial compromised host to other systems and accounts inside the network"
        ],
        answer: 3,
        explanation: "After initial access, attackers pivot across machines using stolen credentials, RDP, SMB, or PowerShell remoting to reach high-value targets."
    },
    {
        category: "Definition",
        question: "What is the principle of Least Privilege?",
        options: [
            "Disable role-based access control for faster troubleshooting",
            "Share one admin password across the IT team",
            "Give every user Global Admin so they never get blocked",
            "Grant users and services only the minimum permissions necessary to perform their role, and only for as long as needed"
        ],
        answer: 3,
        explanation: "Least privilege limits the blast radius if an account or service principal is compromised."
    },
    {
        category: "Scenario",
        question: "You see encoded PowerShell (`-enc`) spawning from Microsoft Word (`winword.exe`) on a finance laptop. What does this typically indicate?",
        options: [
            "Healthy printer driver installation",
            "Normal spell-check dictionary update",
            "Likely malicious macro/document execution attempting obfuscated payload delivery",
            "Routine Windows disk defragmentation"
        ],
        answer: 2,
        explanation: "Office apps spawning PowerShell with encoded commands is a classic initial access / execution behavior warranting immediate triage and host isolation."
    },
    {
        category: "Interview Q",
        question: "What is Command and Control (C2) beaconing?",
        options: [
            "Regular, periodic outbound callbacks from an infected host to an attacker-controlled server for instructions or exfiltration",
            "Scheduled antivirus signature downloads",
            "Employees logging into Outlook Web",
            "Load balancer health probes inside a private VNet"
        ],
        answer: 0,
        explanation: "Malware often calls home at recurring intervals (sometimes with jitter). NDR and proxy logs help detect repeating outbound patterns."
    },
    {
        category: "Concept",
        question: "Why is time synchronization (NTP/UTC) critical across endpoints, firewalls, and SIEM logs?",
        options: [
            "It ensures accurate chronological event correlation and attack timeline reconstruction across sources",
            "It automatically patches operating systems",
            "It encrypts hard drives",
            "It compresses PDF files"
        ],
        answer: 0,
        explanation: "Clock drift makes correlating events across identity, endpoint, and network logs unreliable during forensic investigations."
    },
    {
        category: "Concept",
        question: "What is the difference between threat hunting and automated alert triage?",
        options: [
            "Threat hunting is proactive and hypothesis-driven to uncover hidden threats missed by existing rules; alert triage is reactive to fired alerts",
            "Threat hunting only reviews hardware invoices",
            "Automated alerts never produce false positives",
            "There is no difference between them"
        ],
        answer: 0,
        explanation: "Hunters search raw telemetry for subtle anomalies and gaps in detection coverage, turning successful hunts into new analytics rules."
    },
    {
        category: "Definition",
        question: "What is Defense in Depth?",
        options: [
            "Relying solely on one strong perimeter firewall",
            "Layering multiple independent security controls across identity, endpoint, network, application, and data",
            "Storing all passwords in a single spreadsheet",
            "Turning off logging to hide from attackers"
        ],
        answer: 1,
        explanation: "Layered defenses ensure that if one control fails or is bypassed, another layer can still detect, slow, or block the attacker."
    },
    {
        category: "Scenario",
        question: "An automated analytics rule starts triggering 500 identical benign alerts overnight after a new IT software rollout. What is the right SOC action?",
        options: [
            "Validate the software change with IT, then tune the rule narrowly with a scoped exclusion—without blinding real threats",
            "Close every alert forever with no investigation",
            "Disable logging on all endpoints",
            "Delete the SIEM workspace"
        ],
        answer: 0,
        explanation: "Always confirm legitimacy with asset owners first, then apply a narrow, documented exclusion so genuine detections stay active."
    },
    {
        category: "Concept",
        question: "What is data exfiltration, and which telemetry helps detect it?",
        options: [
            "Scaling web servers during traffic spikes",
            "Creating a read-only dashboard",
            "Unauthorized transfer of sensitive data outside the organization; detected via DLP, proxy/firewall egress volume, cloud app downloads, and DNS anomalies",
            "Encrypting data at rest in Azure Storage"
        ],
        answer: 2,
        explanation: "Unusual outbound byte spikes, large archive staging, mass cloud file downloads, or anomalous DNS queries often indicate exfiltration."
    },
    {
        category: "Interview Q",
        question: "What is the purpose of a Post-Incident Review (Lessons Learned) after closing a P1/P2 incident?",
        options: [
            "Skip documentation to close queues faster",
            "Blame individual analysts for the breach",
            "Identify detection gaps, improve runbooks/playbooks, tune rules, and reduce recurrence risk",
            "Erase all incident tickets permanently"
        ],
        answer: 2,
        explanation: "Blameless post-incident reviews turn real incidents into stronger detections, faster playbooks, and clearer escalation processes."
    },
    {
        category: "Concept",
        question: "Why should SOC analysts verify file reputation using cryptographic hashes (like SHA-256) rather than filenames alone?",
        options: [
            "Hashes can be easily guessed from file extensions",
            "Filenames are encrypted inside antivirus logs",
            "Filenames are unique globally while hashes change every second",
            "Attackers easily rename malicious files to look legitimate (e.g., svchost.exe), whereas a SHA-256 hash uniquely identifies the exact file content"
        ],
        answer: 3,
        explanation: "Renaming a binary changes its filename but not its content hash—making SHA-256 far more reliable for IOC matching."
    },
    {
        category: "Scenario",
        question: "During a shift handover, what makes an incident escalation note truly effective for the next L2/L3 analyst?",
        options: [
            "Leaving the ticket unassigned with no severity",
            "Writing only 'Looks bad, please check'",
            "A clear summary with timeline, affected hosts/users, verified IOCs, containment actions already taken, open questions, and next steps",
            "Attaching zero logs or entity details"
        ],
        answer: 2,
        explanation: "Structured handovers save crucial MTTR minutes and prevent repeating steps already performed."
    },
    {
        category: "Concept",
        question: "Why is SOAR (Security Orchestration, Automation, and Response) valuable for L2/L3 analysts?",
        options: [
            "It replaces all human decision-making in every breach",
            "It automates repetitive enrichment, notifications, and approved containment steps so analysts can focus on complex investigation",
            "It eliminates the need for log collection",
            "It only sends weekly newsletter emails"
        ],
        answer: 1,
        explanation: "SOAR speeds up enrichment (IP/hash lookups, user context) and consistent containment playbooks, directly reducing MTTR."
    }
];

function getModuleInterviewQuiz(moduleName, moduleLessons) {
    const curated = MODULE_INTERVIEW_QUIZZES[moduleName];
    const sourceQuestions = curated ? curated.questions : GENERIC_SOC_INTERVIEW_BANK;

    // Deduplicate by normalized question text to guarantee zero repeated questions
    const seen = new Set();
    const questions = [];
    for (const q of sourceQuestions) {
        const key = String(q.question || '').trim().toLowerCase();
        if (!key || seen.has(key)) continue;
        seen.add(key);
        questions.push(q);
    }

    // If a future custom module ever had fewer than 20 questions, top up uniquely from generic bank
    if (questions.length < 20) {
        for (const q of GENERIC_SOC_INTERVIEW_BANK) {
            const key = String(q.question || '').trim().toLowerCase();
            if (seen.has(key)) continue;
            seen.add(key);
            questions.push(q);
            if (questions.length >= 20) break;
        }
    }

    const lessonTitles = (moduleLessons || []).map(l => l.title).filter(Boolean);
    const defaultDesc = lessonTitles.length
        ? `Interview preparation quiz covering ${lessonTitles.length} session(s) in ${moduleName} plus essential SOC L2/L3 definitions, scenarios, and blue-team concepts.`
        : `Interview preparation quiz for ${moduleName} covering SOC L2/L3 definitions, concepts, and practical scenarios.`;

    return {
        module: moduleName,
        title: curated ? curated.title : `${moduleName} — Interview Prep Quiz`,
        description: curated ? curated.description : defaultDesc,
        questions
    };
}
