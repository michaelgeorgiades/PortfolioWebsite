// Resume component
function renderResumeSection() {
    return `
        <div class="section-content">
            <h2 class="section-title">Professional Resume</h2>
            <div class="resume-content">
                <div class="resume-section">
                    <h3>Professional Experience</h3>
                    <div class="experience-item">
                        <h4>IT Systems &amp; Infrastructure Engineer / Contractor</h4>
                        <p class="company">Tyme Global Technologies</p>
                        <p class="period">Jan 2026 - Present</p>
                        <ul>
                            <li>Manage and troubleshoot cloud-hosted infrastructure supporting virtual desktop and telephony environments, including OVH, Xen Orchestra, Linux and Windows systems</li>
                            <li>Administer and improve endpoint security and management for a BYOD environment using Action1, Bitdefender GravityZone, per-user OpenVPN access and monitoring controls</li>
                            <li>Develop PowerShell automation and compliance reporting to assess endpoint network connections, service health, patching and security posture</li>
                            <li>Support PCI DSS readiness by gathering technical evidence, documenting controls and investigating logging, time synchronisation, MFA and network-access requirements</li>
                            <li>Maintain and troubleshoot FreePBX/Asterisk telephony services, SIP trunks, signaling and RTP media paths</li>
                            <li>Operate and troubleshoot monitoring, logging and automation components including Zabbix, rsyslog, Chrony, NXLog and AWX/Kubernetes-based workflows</li>
                        </ul>
                    </div>
                    <div class="experience-item">
                        <h4>IT Systems Engineer L2</h4>
                        <p class="company">Derivco (PTY) LTD</p>
                        <p class="period">2013 - 2025</p>
                        <ul>
                            <li>Supported operators through proactive monitoring and automation while managing incidents raised through a CRM system and PagerDuty</li>
                            <li>Deployed production features through Azure Pipelines and Octopus Deploy, supporting zero-downtime releases</li>
                            <li>Managed Dev/Test environments across VMware and vCloud, and built ephemeral Azure environments using Terraform and Ansible</li>
                            <li>Implemented and maintained disaster recovery for on-premises servers, including daily backups and monitoring</li>
                            <li>Automated routine operational tasks using PowerShell and Bash, reducing manual effort and improving consistency</li>
                            <li>Supported Windows and Linux servers, SQL databases, RabbitMQ and Kafka; responded to Kibana/Grafana alerts</li>
                        </ul>
                    </div>
                    <div class="experience-item">
                        <h4>Desktop Engineer</h4>
                        <p class="company">Seaboard Overseas Trading, Umhlanga</p>
                        <p class="period">2010 - 2013</p>
                        <ul>
                            <li>Delivered first-line support to 50+ end-users, including Active Directory, Microsoft Office and Cisco phones</li>
                            <li>Managed hardware/software rollouts and updates, server maintenance and daily backups</li>
                        </ul>
                    </div>
                    <div class="experience-item">
                        <h4>System Administrator</h4>
                        <p class="company">Propdata, Westville</p>
                        <p class="period">2007 - 2010</p>
                        <ul>
                            <li>Maintained on-prem and hosted Linux/Windows servers and backup systems</li>
                            <li>Handled day-to-day IT operations and client telephone support, including ADSL and email troubleshooting</li>
                            <li>Supported Active Directory, DNS/DHCP and network services</li>
                        </ul>
                    </div>
                </div>

                <div class="resume-section">
                    <h3>Technical Skills</h3>
                    <div class="skills-grid">
                        <div class="skill-category">
                            <h4>Systems</h4>
                            <ul>
                                <li>Windows Server, Windows 11, Linux (Ubuntu, CentOS/RHEL)</li>
                            </ul>
                        </div>
                        <div class="skill-category">
                            <h4>Cloud & Virtualisation</h4>
                            <ul>
                                <li>Azure (AZ-900, AZ-104), VMware vCenter/ESXi, vCloud, OVH, Xen Orchestra</li>
                            </ul>
                        </div>
                        <div class="skill-category">
                            <h4>Security & Compliance</h4>
                            <ul>
                                <li>Bitdefender GravityZone, Action1, OpenVPN, Duo MFA, PCI DSS evidence &amp; control documentation</li>
                            </ul>
                        </div>
                        <div class="skill-category">
                            <h4>Automation & DevOps</h4>
                            <ul>
                                <li>PowerShell, Bash, Terraform, Ansible, AWX, Git, Azure Pipelines, Octopus Deploy</li>
                            </ul>
                        </div>
                        <div class="skill-category">
                            <h4>Monitoring & Logging</h4>
                            <ul>
                                <li>Zabbix, Kibana, Grafana, rsyslog, Chrony, NXLog, PagerDuty</li>
                            </ul>
                        </div>
                        <div class="skill-category">
                            <h4>Telephony</h4>
                            <ul>
                                <li>FreePBX, Asterisk, SIP trunks, SIP signaling, RTP media troubleshooting</li>
                            </ul>
                        </div>
                        <div class="skill-category">
                            <h4>Data & Messaging</h4>
                            <ul>
                                <li>SQL Server, MySQL, Kafka, RabbitMQ, Service Fabric, Service Broker</li>
                            </ul>
                        </div>
                        <div class="skill-category">
                            <h4>Containers</h4>
                            <ul>
                                <li>Docker, Kubernetes</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div class="resume-section">
                    <h3>Education & Certifications</h3>
                    <div class="experience-item">
                        <ul>
                            <li>IT Engineering Diploma - Damelin, 2002</li>
                            <li>Microsoft Certified Solutions Associate (MCSA), 2017</li>
                            <li>Microsoft Azure AZ-900 and AZ-104 - Impactful</li>
                        </ul>
                    </div>
                </div>

                <div class="resume-download">
                    <a href="./attached_assets/Michael Georgiades - CV.pdf"
                       download="Michael_Georgiades_CV.pdf"
                       class="btn btn-primary">
                        Download PDF Resume
                    </a>
                </div>
            </div>
        </div>
    `;
}
