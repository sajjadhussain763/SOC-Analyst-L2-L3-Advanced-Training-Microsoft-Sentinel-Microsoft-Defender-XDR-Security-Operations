const MODULE_SUMMARIES = {
    "Module 1: SOC Fundamentals & Identity": {
        overview: "This module builds the core operational and identity foundations for SOC L2/L3 analysts: incident SLA/SLAC timelines, MTTD/MTTR metrics, core KPIs, Azure Key Vault and Layer 7 WAF monitoring, JWT/OAuth token security, SHA-256 hashing, MFA bypass defenses, API security, EDR/XDR/MDR/NDR comparisons, Azure & Microsoft 365 licensing, and Microsoft Entra ID Identity Protection.",
        topics: [
            "SOC SLA (SLAC) timeline and incident severity tiers (P1–P4)",
            "Core SOC metrics (MTTD vs. MTTR) and operational KPIs",
            "Azure Key Vault, Layer 7 WAF, JWT/OAuth 2.0 tokens, SHA-256 hashing, MFA bypass threats, and OWASP API Top 10",
            "EDR vs. XDR vs. MDR vs. NDR capabilities",
            "Microsoft 365 Package vs. Add-on licenses, Entra ID P1 vs. P2, and M365 E3 vs. E5 / Defender plans",
            "Entra ID Identity Protection policies (User Risk, Sign-in Risk, MFA Registration) and production best practices"
        ],
        conceptsHtml: `
            <h3>Key Concepts &amp; Definitions</h3>
            <table class="data-table">
                <thead><tr><th>Concept</th><th>Supported Definition / Detail</th></tr></thead>
                <tbody>
                    <tr><td><strong>SLAC (P1–P4)</strong></td><td>P1 Critical: Triage ≤ 15 min, Containment ≤ 1 hr | P2 High: ≤ 30 min, ≤ 4 hrs | P3 Medium: ≤ 2 hrs, ≤ 24 hrs | P4 Low: ≤ 8 hrs, ≤ 72 hrs.</td></tr>
                    <tr><td><strong>MTTD</strong></td><td>Total Detection Time ÷ Number of Incidents. Measures elapsed time from initial attacker activity until first detection and validation.</td></tr>
                    <tr><td><strong>MTTR</strong></td><td>Total Resolution Time ÷ Number of Incidents. Measures elapsed time from detection through containment, eradication, and recovery.</td></tr>
                    <tr><td><strong>Core KPIs</strong></td><td>Response Time (MTTR, P1 &lt; 60 min), Incidents Closed, Accuracy Rate (False Positive Reduction), and Threat Detection Rate (MITRE ATT&amp;CK coverage).</td></tr>
                    <tr><td><strong>Azure Key Vault</strong></td><td>Stores Secrets, Keys (RSA/ECC/HSM), and SSL/TLS Certificates. Monitor <code>SecretGet</code>/<code>SecretList</code> spikes, RBAC changes, and <code>SecretDelete</code>.</td></tr>
                    <tr><td><strong>WAF (Layer 7)</strong></td><td>Blocks SQLi, XSS, CSRF, SSRF, LFI/RFI, and bots. Tune in Detection mode before switching to Prevention mode.</td></tr>
                    <tr><td><strong>Tokens (JWT / OAuth 2.0)</strong></td><td>Password resets alone do not terminate active sessions—revoke active Refresh Tokens immediately.</td></tr>
                    <tr><td><strong>SHA-256 Hashing</strong></td><td>Deterministic, one-way, avalanche effect. Used for File Integrity Monitoring (FIM) and VirusTotal/MISP IOC lookups.</td></tr>
                    <tr><td><strong>MFA Bypass Threats</strong></td><td>MFA fatigue (push bombing), AiTM phishing proxies, and SIM swapping. Defend with FIDO2/number matching.</td></tr>
                    <tr><td><strong>APIs (OWASP API Top 10)</strong></td><td>Monitor for BOLA/IDOR, 401/403/429 spikes, and sequential ID enumeration (e.g., <code>/users/101</code>, <code>/users/102</code>).</td></tr>
                </tbody>
            </table>

            <h3>Security Tooling &amp; Licensing Highlights</h3>
            <div class="grid-2">
                <div class="info-card">
                    <h4>EDR / XDR / MDR / NDR</h4>
                    <ul>
                        <li><strong>EDR:</strong> Endpoints — process/registry telemetry, live response shell, host isolation.</li>
                        <li><strong>XDR:</strong> Cross-layer (Endpoint + Email + Identity + Cloud) correlation and playbooks.</li>
                        <li><strong>MDR:</strong> Outsourced 24x7 human monitoring, threat hunting, guided containment.</li>
                        <li><strong>NDR:</strong> East-West &amp; North-South traffic — DPI/NetFlow, C2 beaconing, DNS tunneling, IoT/OT visibility.</li>
                    </ul>
                </div>
                <div class="info-card">
                    <h4>Licensing &amp; Entra ID Rules</h4>
                    <ul>
                        <li><strong>Entra ID P1:</strong> SSPR, Dynamic Groups, Conditional Access, basic Identity Protection.</li>
                        <li><strong>Entra ID P2:</strong> Full + Auto Identity Protection, PIM/PAM (Just-in-Time), Access Reviews.</li>
                        <li><strong>Cost Tip:</strong> Pair <code>M365 E3 + E5 Security Add-on</code> for SOC-grade XDR without Teams Phone or Power BI Pro.</li>
                        <li><strong>Consumption-Billed:</strong> Defender for Cloud (per Azure resource) and Microsoft Sentinel (per GB ingested).</li>
                    </ul>
                </div>
            </div>

            <h3>Entra ID Identity Protection Policies</h3>
            <ul>
                <li><strong>User Risk Policy:</strong> Detects leaked credentials / compromised identity → Block OR Allow + Require password change (recommended start: <code>High</code>).</li>
                <li><strong>Sign-in Risk Policy:</strong> Detects Anonymous IP, Atypical Travel, Malware, Password Spray, Unfamiliar properties → Block OR Allow + Require MFA (recommended start: <code>Medium and above</code>).</li>
                <li><strong>MFA Registration Policy:</strong> Forces cloud-based Entra ID MFA setup (up to 14-day grace period).</li>
            </ul>
        `,
        takeaways: [
            "Meet P1 Critical SLA targets: ≤ 15 min initial triage, ≤ 1 hour containment, and immediate escalation to L3 Lead + Incident Commander.",
            "Lower MTTD with 24/7 telemetry, high-fidelity rules, and threat hunting; lower MTTR with SOAR playbooks, host isolation, and clear escalation paths.",
            "Always revoke active Refresh Tokens alongside password resets during token-theft incidents.",
            "Use Entra ID P1 to control how/where users log in; use Entra ID P2 to auto-catch compromised accounts and eliminate standing Global Admins via PIM.",
            "Always exclude 1–2 emergency cloud-only Break-Glass Global Admin accounts from risk and MFA policies, and migrate legacy Identity Protection blades to Conditional Access policies."
        ]
    },
    "Module 2: Microsoft Sentinel & Cloud Security": {
        overview: "This module covers Microsoft Sentinel architecture, hybrid log ingestion, Zero Trust identity access control, cloud networking and OWASP Top 10 web threats, real-time Azure Monitor Agent (AMA) deployment, WAF implementation, combined Azure Front Door + Application Gateway topology, cross-layer KQL correlation, and automated SOAR containment.",
        topics: [
            "Sentinel architecture: Azure Data Lake Storage Gen2, Azure Event Hubs, and Azure Arc",
            "Built-in Microsoft Sentinel RBAC roles, Resource Group scoping, Zero Trust, PIM vs. PAM, and compromised user containment",
            "OWASP Top 10 (2021) highlights, Azure Front Door vs. Application Gateway, and CIDR notation",
            "Azure Monitor Agent (AMA), Data Collection Rules (DCRs), and KQL verification queries",
            "WAF deployment checklist (Detection → Prevention, OWASP CRS 3.2, Bot Manager 1.0, Attribute-Level Exclusions)",
            "Combined Front Door Premium + Private Link + Application Gateway WAF v2 topology, cross-layer KQL correlation, and SOAR Logic App automation"
        ],
        conceptsHtml: `
            <h3>Architecture &amp; Hybrid Ingestion</h3>
            <div class="grid-2">
                <div class="info-card">
                    <h4>Storage &amp; Streaming</h4>
                    <ul>
                        <li><strong>ADLS Gen2:</strong> Long-term, cost-effective storage for exported Log Analytics data. Enable <strong>Hierarchical Namespace</strong> at creation for real folders and POSIX-style ACLs.</li>
                        <li><strong>Event Hubs:</strong> Supports AMQP, HTTPS, and Apache Kafka with sub-second latency and 1–90 days retention buffer using Namespaces, Partitions, and Consumer Groups.</li>
                    </ul>
                </div>
                <div class="info-card">
                    <h4>Azure Arc &amp; AMA</h4>
                    <ul>
                        <li><strong>Azure Arc:</strong> Onboards on-prem, AWS, and GCP servers via Public Endpoint (HTTPS/443), Private Endpoint (Private Link Scope), or Proxy Server, auto-installing AMA.</li>
                        <li><strong>AMA:</strong> Replaces MMA/OMS using DCRs to route Windows <code>SecurityEvent</code> and Linux <code>Syslog</code> / <code>CommonSecurityLog</code> (<code>AzureMonitorLinuxAgent</code>).</li>
                    </ul>
                </div>
            </div>

            <h3>Sentinel RBAC, Zero Trust &amp; Privileged Access</h3>
            <table class="data-table">
                <thead><tr><th>Role / Concept</th><th>Operational Scope (from Module Material)</th></tr></thead>
                <tbody>
                    <tr><td><strong>Microsoft Sentinel Reader</strong></td><td>L1 Triage: View data, incidents, and workbooks (no changes).</td></tr>
                    <tr><td><strong>Microsoft Sentinel Responder</strong></td><td>L2 Investigation: Assign, dismiss, update incidents &amp; run playbooks.</td></tr>
                    <tr><td><strong>Microsoft Sentinel Contributor</strong></td><td>SOC Admin: Create/edit analytics rules, hunting queries &amp; workbooks.</td></tr>
                    <tr><td><strong>Playbook Operator</strong></td><td>List, view, and manually run Logic Apps playbooks attached to incidents.</td></tr>
                    <tr><td><strong>Automation Contributor</strong></td><td>Allows Sentinel itself to attach automation rules to playbooks.</td></tr>
                    <tr><td><strong>Zero Trust Principles</strong></td><td>Verify Explicitly, Use Least Privilege (JIT/JEA), and Assume Breach.</td></tr>
                    <tr><td><strong>PIM vs. PAM</strong></td><td>PIM: Time-bound Eligible-to-Active role elevation with MFA/approval. PAM: Vaulted credentials, brokered sessions, recording, local/OS elevation.</td></tr>
                </tbody>
            </table>

            <h3>Web Security, Networking &amp; Combined WAF Topology</h3>
            <ul>
                <li><strong>OWASP Top 10 (2021):</strong> A01 Broken Access Control (IDOR, e.g., <code>?id=1001</code> → <code>?id=1002</code>), A02 Cryptographic Failures, A03 Injection (SQLi/XSS), A10 SSRF.</li>
                <li><strong>Front Door vs. App Gateway:</strong> Both Layer 7 HTTP/HTTPS. Front Door is global (192+ Anycast PoPs, CDN, edge WAF); App Gateway is regional (single VNet, URL path routing).</li>
                <li><strong>CIDR Quick Reference:</strong> <code>/32</code> = 1 IP | <code>/28</code> = 16 IPs | <code>/24</code> = 256 IPs | <code>/16</code> = 65,536 IPs.</li>
                <li><strong>WAF Checklist:</strong> Detection mode (7–14 days) → Prevention mode; enable OWASP CRS 3.2 &amp; Microsoft Bot Manager 1.0; use Attribute-Level Exclusions; send <code>ApplicationGatewayFirewallLog</code> &amp; <code>ApplicationGatewayAccessLog</code> to Sentinel.</li>
                <li><strong>Combined Topology:</strong> Front Door Premium → Azure Private Link → regional AppGW WAF v2; restrict AppGW NSG inbound to <code>AzureFrontDoor.Backend</code> and validate the <code>X-Azure-FDID</code> header.</li>
                <li><strong>Cross-Layer KQL &amp; SOAR:</strong> Join <code>FrontDoorWebApplicationFirewallLog</code> blocks with <code>AGWFirewallLogs</code> using <code>join kind=inner</code> on IP. Automate containment on &gt; 25 blocked SQLi/XSS events in 10 min (High severity) via Automation Rule + Logic App <code>Block-IP-AzureWAF</code> (Managed Identity) updating <code>BlockMaliciousIPs</code>.</li>
            </ul>
        `,
        takeaways: [
            "Assign Microsoft Sentinel RBAC at the Resource Group level following least privilege (Reader → Responder → Contributor).",
            "For a compromised privileged account: (1) Revoke refresh tokens, (2) Expire active PIM roles, (3) Rotate PAM secrets & isolate endpoints, (4) Validate in Sentinel.",
            "Always tune Azure WAF in Detection mode first and resolve false positives with targeted attribute-level exclusions—never disable an entire OWASP rule group.",
            "Prevent Front Door bypass by routing via Azure Private Link, restricting NSG inbound to AzureFrontDoor.Backend, and validating X-Azure-FDID.",
            "Use Managed Identities in SOAR Logic App playbooks like Block-IP-AzureWAF to append malicious IPs to BlockMaliciousIPs without static secrets."
        ]
    }
};

function getModuleSummary(moduleKey, moduleLessons, displayName) {
    const curated = MODULE_SUMMARIES[moduleKey];
    const activeLessons = Array.isArray(moduleLessons) ? moduleLessons : [];
    const customInModule = activeLessons.filter(l => l.isCustom);

    if (curated) {
        return {
            moduleKey,
            title: `${displayName} — Module Summary`,
            overview: curated.overview,
            topics: curated.topics,
            conceptsHtml: curated.conceptsHtml,
            takeaways: curated.takeaways,
            sessions: activeLessons,
            customCount: customInModule.length,
            isCurated: true
        };
    }

    const sessionTopics = activeLessons.map(l => `${l.title} (${l.pdfName})`);
    return {
        moduleKey,
        title: `${displayName} — Module Summary`,
        overview: activeLessons.length
            ? `This summary lists the ${activeLessons.length} PDF session(s) currently organized under "${displayName}". Only information present in the portal metadata is shown here—open each session below to review its full PDF document.`
            : `No sessions are currently assigned to "${displayName}". Upload or move a PDF session into this module to populate it.`,
        topics: sessionTopics,
        conceptsHtml: activeLessons.length
            ? `<div class="callout"><strong>Note:</strong> These sessions were added from uploaded or repository PDF files whose full text is embedded in the PDF viewer rather than indexed in static lesson notes. Use the session links below to open and review each document.</div>`
            : '',
        takeaways: activeLessons.length
            ? [
                "Review each PDF session listed below in order before attempting the Module Quiz.",
                "Use Rename PDF, Move to Another Module, or Fullscreen Preview as needed to keep this module organized."
              ]
            : [],
        sessions: activeLessons,
        customCount: customInModule.length,
        isCurated: false
    };
}
