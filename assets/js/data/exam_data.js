/**
 * Copyright (C) 2026 Adham Cherkaoui Eddeqaqi (0dh4m). All rights reserved.
 * Proprietary and confidential. Unauthorized copying or distribution is strictly prohibited.
 * Author: Adham Cherkaoui Eddeqaqi (0dh4m) <0dh4mm@gmail.com>
 * GitHub: https://github.com/0dh4m
 */

/**
 * CyberOps Academy - FEDE European Bachelor Official Exam Question Bank
 * Comprehensive examination questions covering the entire 20-module syllabus (19 FEDE + 1 bridge).
 */
const ExamQuestionBank = [
  {
    id: "q1",
    category: "Networking",
    question: "Which TCP control flag sequence is transmitted during the normal 3-way connection termination teardown?",
    options: [
      "SYN ➔ SYN-ACK ➔ ACK",
      "FIN ➔ ACK ➔ FIN ➔ ACK",
      "RST ➔ ACK ➔ FIN",
      "URG ➔ PSH ➔ ACK"
    ],
    correct: 1,
    explanation: "TCP connection graceful termination is a 4-step sequence: Client sends FIN, Server returns ACK, Server sends its own FIN, Client sends final ACK."
  },
  {
    id: "q2",
    category: "Networking",
    question: "In IPv4 subnetting, how many usable host addresses are available in a /27 subnet mask (255.255.255.224)?",
    options: [
      "32 hosts",
      "30 hosts",
      "62 hosts",
      "14 hosts"
    ],
    correct: 1,
    explanation: "A /27 prefix leaves 32 - 27 = 5 host bits. Total addresses = 2^5 = 32. Usable hosts = 32 - 2 (subtracting Network and Broadcast IDs) = 30."
  },
  {
    id: "q3",
    category: "Security & OWASP",
    question: "What is the primary architectural defense against SQL Injection (OWASP A03:2021) vulnerabilities?",
    options: [
      "Client-side regex verification of input characters",
      "Base64 encoding all database parameters before sending",
      "Parameterized Queries / Prepared Statements",
      "Increasing database connection timeout limits"
    ],
    correct: 2,
    explanation: "Prepared Statements (Parameterized Queries) ensure that input parameters are treated strictly as data literals and never compiled as executable SQL command syntax."
  },
  {
    id: "q4",
    category: "Cryptography & IAM",
    question: "Which cryptographic mode provides Authenticated Encryption with Associated Data (AEAD), ensuring both confidentiality and message integrity?",
    options: [
      "AES-ECB (Electronic Codebook)",
      "AES-CBC (Cipher Block Chaining)",
      "AES-GCM (Galois/Counter Mode)",
      "DES-EDE3"
    ],
    correct: 2,
    explanation: "AES-GCM is an AEAD mode that combines Counter mode encryption with Galois authentication tag computation, preventing ciphertext tampering and bit-flipping attacks."
  },
  {
    id: "q5",
    category: "Operating Systems",
    question: "Under Linux, which file permission octal notation allows owner Read/Write/Execute, group Read/Execute, and others No access?",
    options: [
      "chmod 755",
      "chmod 750",
      "chmod 640",
      "chmod 700"
    ],
    correct: 1,
    explanation: "Owner: 4+2+1=7 (rwx), Group: 4+1=5 (r-x), Others: 0 (---) ➔ 750."
  },
  {
    id: "q6",
    category: "Governance & FEDE",
    question: "What is the primary objective of the ISO/IEC 27001 standard in cybersecurity governance?",
    options: [
      "Mandating specific proprietary antivirus software for corporate endpoints",
      "Establishing, implementing, and continuously improving an Information Security Management System (ISMS)",
      "Standardizing software source code formatting across European development teams",
      "Eliminating 100% of network latency in wide area networks"
    ],
    correct: 1,
    explanation: "ISO/IEC 27001 specifies requirements for establishing, maintaining, and continually improving an ISMS (Information Security Management System) based on PDCA (Plan-Do-Check-Act) and risk assessment."
  },
  {
    id: "q7",
    category: "Security & OWASP",
    question: "Which HTTP header instructs the browser never to load the site inside an <iframe>, mitigating Clickjacking attacks?",
    options: [
      "X-Content-Type-Options: nosniff",
      "X-Frame-Options: DENY",
      "Strict-Transport-Security: max-age=31536000",
      "Access-Control-Allow-Origin: *"
    ],
    correct: 1,
    explanation: "X-Frame-Options: DENY prevents the webpage from being rendered in any frame or iframe, neutralizing Clickjacking and UI redressing attacks."
  },
  {
    id: "q8",
    category: "Cryptography & IAM",
    question: "In Public Key Infrastructure (PKI), which entity cryptographically signs digital X.509 certificates to bind a public key to an identity?",
    options: [
      "Certificate Authority (CA)",
      "Dynamic Host Configuration Protocol (DHCP) Server",
      "Border Gateway Protocol (BGP) Router",
      "NTP Time Server"
    ],
    correct: 0,
    explanation: "A Certificate Authority (CA) acts as the trusted third party that validates identities and issues digitally signed X.509 certificates."
  },
  {
    id: "q9",
    category: "Operating Systems",
    question: "In Active Directory Domain Services (AD DS), which Kerberos ticket is issued by the KDC Authentication Service (AS) upon successful login?",
    options: [
      "Ticket Granting Service (TGS) ticket",
      "Ticket Granting Ticket (TGT)",
      "Service Principal Name (SPN) token",
      "SAML Assertion"
    ],
    correct: 1,
    explanation: "During Kerberos authentication, the Authentication Service (AS) returns a Ticket Granting Ticket (TGT) encrypted with the krbtgt account key."
  },
  {
    id: "q10",
    category: "Governance & FEDE",
    question: "Under the European General Data Protection Regulation (GDPR / RGPD), what is the mandatory notification window for reporting a data breach to the supervisory authority (e.g., CNIL / CNDP)?",
    options: [
      "Within 24 hours",
      "Within 72 hours of becoming aware of the breach",
      "Within 30 calendar days",
      "Only after the end of financial quarter"
    ],
    correct: 1,
    explanation: "Article 33 of GDPR mandates that personal data breaches must be notified to the competent supervisory authority without undue delay and, where feasible, not later than 72 hours after having become aware of it."
  },
  {
    id: "q11",
    category: "Networking",
    question: "Which routing protocol uses Dijkstra's Shortest Path First (SPF) algorithm and operates as an interior link-state protocol?",
    options: [
      "RIP (Routing Information Protocol)",
      "BGP (Border Gateway Protocol)",
      "OSPF (Open Shortest Path First)",
      "EGP (Exterior Gateway Protocol)"
    ],
    correct: 2,
    explanation: "OSPF is a link-state routing protocol that maintains a topology database and uses Dijkstra's SPF algorithm to calculate loop-free shortest paths."
  },
  {
    id: "q12",
    category: "Security & OWASP",
    question: "What type of attack involves an adversary injecting malicious JavaScript into a web forum that later executes in unsuspecting users' browsers?",
    options: [
      "Stored Cross-Site Scripting (Stored XSS)",
      "Reflected XSS",
      "SQL Injection",
      "Server-Side Request Forgery (SSRF)"
    ],
    correct: 0,
    explanation: "Stored (Persistent) XSS occurs when malicious script is permanently stored in the server database (e.g. comments/profiles) and served to all future visitors."
  },
  {
    id: "q13",
    category: "Networking",
    question: "At which OSI layer does logical addressing and routing between different networks take place?",
    options: ["Data Link (Layer 2)", "Network (Layer 3)", "Transport (Layer 4)", "Session (Layer 5)"],
    correct: 1,
    explanation: "Layer 3 uses IP addresses and a routing table to move packets between networks. Layer 2 only delivers frames inside the local segment."
  },
  {
    id: "q14",
    category: "Networking",
    question: "What is the protocol data unit (PDU) at the Transport layer?",
    options: ["Frame", "Packet", "Segment", "Bit"],
    correct: 2,
    explanation: "Transport-layer PDUs are called segments for TCP and datagrams for UDP. IP produces packets and Ethernet produces frames."
  },
  {
    id: "q15",
    category: "Networking",
    question: "How many usable host addresses does a /26 IPv4 subnet provide?",
    options: ["30", "62", "64", "126"],
    correct: 1,
    explanation: "A /26 leaves 6 host bits: 2^6 = 64 addresses. Removing the network and broadcast addresses leaves 62 usable hosts."
  },
  {
    id: "q16",
    category: "Networking",
    question: "What is the network address of 192.168.1.130/25?",
    options: ["192.168.1.0", "192.168.1.128", "192.168.1.130", "192.168.1.255"],
    correct: 1,
    explanation: "A /25 splits the last octet into two blocks of 128. The host 130 falls in the second block, which starts at 192.168.1.128."
  },
  {
    id: "q17",
    category: "Networking",
    question: "What is the broadcast address of the 10.0.0.0/22 network?",
    options: ["10.0.0.255", "10.0.1.255", "10.0.3.255", "10.0.255.255"],
    correct: 2,
    explanation: "A /22 contains 1024 addresses, from 10.0.0.0 to 10.0.3.255. The last address is the broadcast."
  },
  {
    id: "q18",
    category: "Networking",
    question: "Which IPv4 range is reserved for private use by RFC 1918?",
    options: ["172.16.0.0/12", "172.32.0.0/12", "192.169.0.0/16", "11.0.0.0/8"],
    correct: 0,
    explanation: "RFC 1918 defines 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. The other options are public or reserved ranges."
  },
  {
    id: "q19",
    category: "Networking",
    question: "What is the role of a host's default gateway?",
    options: ["Resolve domain names to IP addresses", "Forward traffic that is destined for another subnet", "Assign MAC addresses to new hosts", "Encrypt all outbound traffic"],
    correct: 1,
    explanation: "If the destination is outside the local subnet, the host sends the frame to the default gateway, which routes it onward."
  },
  {
    id: "q20",
    category: "Networking",
    question: "What does ARP resolve on an IPv4 local network?",
    options: ["Domain name to IP address", "IP address to MAC address", "MAC address to port number", "Port number to process"],
    correct: 1,
    explanation: "ARP maps an IPv4 address to the MAC address that owns it, so the Ethernet frame can be delivered on the local segment."
  },
  {
    id: "q21",
    category: "Networking",
    question: "What is the main purpose of a VLAN?",
    options: ["Encrypt traffic between switches", "Separate broadcast domains on the same physical switch", "Assign public IP addresses automatically", "Route packets between autonomous systems"],
    correct: 1,
    explanation: "A VLAN logically divides one switch into separate broadcast domains, improving segmentation and reducing broadcast traffic."
  },
  {
    id: "q22",
    category: "Networking",
    question: "What does the 802.1Q tag add to an Ethernet frame?",
    options: ["A VLAN identifier", "A TLS certificate", "An IPv6 prefix", "A DNS record type"],
    correct: 0,
    explanation: "802.1Q inserts a 4-byte tag that carries the VLAN ID, allowing multiple VLANs to share a trunk link."
  },
  {
    id: "q23",
    category: "Networking",
    question: "Which device primarily forwards frames using MAC addresses?",
    options: ["Router", "Switch", "Firewall", "Modem"],
    correct: 1,
    explanation: "A switch learns MAC addresses per port and forwards frames at Layer 2. A router forwards packets using IP addresses at Layer 3."
  },
  {
    id: "q24",
    category: "Networking",
    question: "Why does IPv4 use a Time To Live (TTL) field?",
    options: ["To encrypt the payload", "To prevent packets from looping forever", "To prioritise voice traffic", "To compress the header"],
    correct: 1,
    explanation: "Each router decrements TTL by one. When it reaches zero, the packet is dropped, which prevents forwarding loops."
  },
  {
    id: "q25",
    category: "Networking",
    question: "Which tool relies on ICMP Echo Request and Echo Reply messages?",
    options: ["ping", "dig", "curl", "nmap -sS"],
    correct: 0,
    explanation: "ping sends ICMP Echo Request and waits for an Echo Reply. traceroute also uses ICMP, but with increasing TTL values."
  },
  {
    id: "q26",
    category: "Networking",
    question: "How many bits does an IPv6 address contain?",
    options: ["32 bits", "64 bits", "128 bits", "256 bits"],
    correct: 2,
    explanation: "IPv6 uses 128-bit addresses, usually written as eight groups of four hexadecimal digits."
  },
  {
    id: "q27",
    category: "Networking",
    question: "Which of these protocols uses UDP rather than TCP?",
    options: ["DHCP", "HTTP", "SSH", "SMTP"],
    correct: 0,
    explanation: "DHCP uses UDP ports 67 and 68. HTTP, SSH and SMTP use TCP because they need reliable, ordered delivery."
  },
  {
    id: "q28",
    category: "Networking",
    question: "Which TCP port does HTTPS use by default?",
    options: ["21", "23", "80", "443"],
    correct: 3,
    explanation: "HTTPS is HTTP over TLS and uses TCP port 443. Port 80 is plain HTTP."
  },
  {
    id: "q29",
    category: "Networking",
    question: "What is the correct order of the TCP 3-way handshake?",
    options: ["SYN, ACK, SYN-ACK", "SYN, SYN-ACK, ACK", "ACK, SYN, SYN-ACK", "FIN, ACK, RST"],
    correct: 1,
    explanation: "The client sends SYN, the server replies with SYN-ACK, and the client completes the handshake with ACK."
  },
  {
    id: "q30",
    category: "Networking",
    question: "What does a TCP RST packet usually indicate?",
    options: ["The connection is being gracefully closed", "The connection was refused or abruptly reset", "The packet was encrypted", "The host is using IPv6"],
    correct: 1,
    explanation: "A RST aborts a connection. It commonly appears when a port is closed or a firewall rejects the session."
  },
  {
    id: "q31",
    category: "Network Security",
    question: "What is the purpose of a DMZ in a network architecture?",
    options: ["To store backups offline", "To expose public services while isolating the internal LAN", "To replace the default gateway", "To assign VLAN IDs automatically"],
    correct: 1,
    explanation: "A DMZ is a separate segment for internet-facing services. If a public server is compromised, the internal LAN is still isolated."
  },
  {
    id: "q32",
    category: "Network Security",
    question: "What does a stateful firewall track that a stateless ACL does not?",
    options: ["Application payload contents", "Connection state", "MAC address tables", "Routing metrics"],
    correct: 1,
    explanation: "A stateful firewall keeps a session table, so return traffic for an established connection is allowed without a separate inbound rule."
  },
  {
    id: "q33",
    category: "Network Security",
    question: "What is the main difference between an IDS and an IPS?",
    options: ["An IDS encrypts traffic; an IPS decrypts it", "An IPS can block traffic inline; an IDS only alerts", "An IDS works at Layer 2; an IPS works at Layer 7", "There is no difference"],
    correct: 1,
    explanation: "An IDS detects and alerts. An IPS sits inline and can drop or reset malicious traffic in real time."
  },
  {
    id: "q34",
    category: "Network Security",
    question: "In IPsec, what does tunnel mode protect that transport mode does not?",
    options: ["Only the TCP header", "The entire original IP packet, including its header", "Only the application payload", "Only the Ethernet frame"],
    correct: 1,
    explanation: "Tunnel mode encapsulates and encrypts the whole original packet inside a new IP packet, which is typical for site-to-site VPNs."
  },
  {
    id: "q35",
    category: "Network Security",
    question: "What does NAT/PAT do at the edge of a private network?",
    options: ["Encrypts all outbound traffic", "Translates private addresses and ports to a public address", "Assigns MAC addresses to new hosts", "Resolves domain names to IP addresses"],
    correct: 1,
    explanation: "PAT rewrites the private source address and source port to the public address and a unique port, then reverses the translation for replies."
  },
  {
    id: "q36",
    category: "Network Security",
    question: "Which pattern is typical of a TCP SYN port scan?",
    options: ["Many completed 3-way handshakes from one source", "Many half-open connections to different ports", "A single large ICMP packet", "Repeated DNS TXT queries"],
    correct: 1,
    explanation: "A SYN scan sends SYN to many ports and never completes the handshake, producing many half-open connection attempts."
  },
  {
    id: "q37",
    category: "Network Security",
    question: "Which measure best reduces VLAN hopping attacks on a switch?",
    options: ["Enable DTP on all ports", "Disable unused ports and change the native VLAN", "Use the default VLAN 1 for all access ports", "Disable spanning tree"],
    correct: 1,
    explanation: "Disabling unused ports, avoiding VLAN 1 as the native VLAN, and disabling DTP reduce double-tagging and switch-spoofing risks."
  },
  {
    id: "q38",
    category: "Network Security",
    question: "Which statement best describes the Zero Trust model?",
    options: ["Trust every device inside the corporate LAN", "Never trust by default and verify every request", "Use only one strong perimeter firewall", "Disable authentication for internal services"],
    correct: 1,
    explanation: "Zero Trust assumes no implicit trust based on location. Every user, device and request is authenticated and authorised."
  },
  {
    id: "q39",
    category: "Network Security",
    question: "Which Wireshark display filter shows only initial SYN packets?",
    options: ["tcp.port == 80", "tcp.flags.syn == 1 && tcp.flags.ack == 0", "ip.addr == 8.8.8.8", "dns.qry.name"],
    correct: 1,
    explanation: "The filter matches packets with the SYN flag set and the ACK flag clear, which isolates the first step of the handshake."
  },
  {
    id: "q40",
    category: "Network Security",
    question: "Which traffic pattern most strongly suggests DNS tunnelling?",
    options: ["One A record query per browsing session", "Many long TXT queries to the same domain", "A single PTR lookup at boot", "Normal MX lookups for email"],
    correct: 1,
    explanation: "DNS tunnelling hides data in long or high-volume queries, especially TXT records sent to one attacker-controlled domain."
  },
  {
    id: "q41",
    category: "Operating Systems",
    question: "With a umask of 022, what permissions does a newly created regular file receive by default?",
    options: ["600", "644", "666", "755"],
    correct: 1,
    explanation: "The base for files is 666. Subtracting the umask 022 gives 644: owner read/write, group read, others read."
  },
  {
    id: "q42",
    category: "Operating Systems",
    question: "What does the SUID bit on an executable allow?",
    options: ["The file to run with the privileges of its owner", "The file to be deleted by any user", "The file to be read only by root", "The file to bypass SELinux"],
    correct: 0,
    explanation: "A SUID executable runs with the effective UID of its owner. If root owns it, the process gains root privileges for that execution."
  },
  {
    id: "q43",
    category: "Operating Systems",
    question: "Which systemctl command enables a service to start automatically at boot?",
    options: ["systemctl start", "systemctl enable", "systemctl status", "systemctl reload"],
    correct: 1,
    explanation: "systemctl enable creates the boot-time links. systemctl start only starts the service for the current session."
  },
  {
    id: "q44",
    category: "Operating Systems",
    question: "Which command shows the logs of the SSH service on a systemd host?",
    options: ["cat /etc/ssh/sshd_config", "journalctl -u ssh", "systemctl status ssh --no-pager", "sshd -t"],
    correct: 1,
    explanation: "journalctl -u ssh filters the systemd journal for the ssh unit. The config file shows settings, not runtime logs."
  },
  {
    id: "q45",
    category: "Operating Systems",
    question: "What does the /etc/passwd file store on Linux?",
    options: ["Password hashes only", "User account information such as UID, GID and home directory", "SSH private keys", "Firewall rules"],
    correct: 1,
    explanation: "Historically /etc/passwd held hashes, but modern systems keep them in /etc/shadow. /etc/passwd now holds account metadata."
  },
  {
    id: "q46",
    category: "Operating Systems",
    question: "Which authentication protocol does Active Directory use by default?",
    options: ["NTLM only", "Kerberos", "SAML", "OAuth 2.0"],
    correct: 1,
    explanation: "AD DS uses Kerberos as its primary authentication protocol, with NTLM kept for legacy compatibility."
  },
  {
    id: "q47",
    category: "Operating Systems",
    question: "What is a Group Policy Object (GPO) used for in Active Directory?",
    options: ["To assign public IP addresses", "To apply centralised settings to users and computers", "To encrypt DNS queries", "To balance network traffic"],
    correct: 1,
    explanation: "A GPO is a collection of settings applied to OUs, sites or domains, covering password policy, software deployment and restrictions."
  },
  {
    id: "q48",
    category: "Operating Systems",
    question: "Which Windows Event Log records successful and failed logon attempts?",
    options: ["Application", "System", "Security", "Setup"],
    correct: 2,
    explanation: "The Security log stores authentication and authorisation events, including logon success (4624) and failure (4625)."
  },
  {
    id: "q49",
    category: "Operating Systems",
    question: "Where are local password hashes stored on a modern Linux system?",
    options: ["/etc/passwd", "/etc/shadow", "/etc/group", "/var/log/auth.log"],
    correct: 1,
    explanation: "/etc/shadow is readable only by root and stores the password hashes and aging information."
  },
  {
    id: "q50",
    category: "Operating Systems",
    question: "Which command lists listening TCP and UDP sockets with their processes on Linux?",
    options: ["ip a", "ss -tulpn", "dig", "traceroute"],
    correct: 1,
    explanation: "ss -tulpn shows TCP and UDP sockets in listening state, with the owning process when permissions allow it."
  },
  {
    id: "q51",
    category: "Operating Systems",
    question: "What does sudo allow a user to do?",
    options: ["Run a command as another user, usually root, according to policy", "Disable the firewall", "Read any file without logging", "Change the kernel at runtime"],
    correct: 0,
    explanation: "sudo checks /etc/sudoers and runs the command with the target user's privileges, logging the action."
  },
  {
    id: "q52",
    category: "Operating Systems",
    question: "What does the sticky bit on a directory such as /tmp enforce?",
    options: ["Only the file owner can delete or rename their files", "Every user can delete every file", "The directory cannot be read", "All files become executable"],
    correct: 0,
    explanation: "With the sticky bit set, users can create files in the directory but only the file owner, the directory owner or root can delete them."
  },
  {
    id: "q53",
    category: "Cryptography & IAM",
    question: "Which property defines a cryptographic hash function?",
    options: ["It is reversible with a private key", "It produces a fixed-length digest and is one-way", "It encrypts data with a shared password", "It compresses files losslessly"],
    correct: 1,
    explanation: "A hash maps any input to a fixed-size digest and is designed to be one-way and collision-resistant."
  },
  {
    id: "q54",
    category: "Cryptography & IAM",
    question: "Why is a unique salt added to each password before hashing?",
    options: ["To make the hash shorter", "To defeat precomputed rainbow tables", "To encrypt the username", "To speed up authentication"],
    correct: 1,
    explanation: "A unique salt means identical passwords produce different hashes, so precomputed tables cannot be reused across accounts."
  },
  {
    id: "q55",
    category: "Cryptography & IAM",
    question: "Which key sizes are valid for AES?",
    options: ["56, 112 and 168 bits", "64, 128 and 256 bits", "128, 192 and 256 bits", "512, 1024 and 2048 bits"],
    correct: 2,
    explanation: "AES accepts 128-, 192- and 256-bit keys. DES used 56-bit keys and RSA commonly uses 2048-bit keys."
  },
  {
    id: "q56",
    category: "Cryptography & IAM",
    question: "Which mathematical problem underpins the security of RSA?",
    options: ["Discrete logarithm over elliptic curves", "Integer factorisation of large semiprimes", "Solving linear equations", "Sorting large arrays"],
    correct: 1,
    explanation: "RSA security relies on the difficulty of factoring the product of two large primes. ECC relies on the elliptic-curve discrete logarithm."
  },
  {
    id: "q57",
    category: "Cryptography & IAM",
    question: "What is a main advantage of Elliptic Curve Cryptography (ECC) over RSA?",
    options: ["It needs no keys", "It provides equivalent security with much smaller keys", "It cannot be used in TLS", "It is symmetric"],
    correct: 1,
    explanation: "ECC reaches comparable security with far shorter keys, which saves bandwidth and processing time on mobile and IoT devices."
  },
  {
    id: "q58",
    category: "Cryptography & IAM",
    question: "What does a digital signature provide?",
    options: ["Confidentiality only", "Integrity, authenticity and non-repudiation", "Compression and encryption", "Availability and load balancing"],
    correct: 1,
    explanation: "A signature proves the signer possesses the private key, detects tampering and prevents the signer from denying the action."
  },
  {
    id: "q59",
    category: "Cryptography & IAM",
    question: "How does a client validate a TLS server certificate?",
    options: ["It decrypts the certificate with the server's private key", "It builds a chain to a trusted root CA and checks the hostname", "It asks the server for the password", "It disables SNI"],
    correct: 1,
    explanation: "The client verifies the signature chain up to a trusted root CA, checks validity dates and confirms the hostname or SAN."
  },
  {
    id: "q60",
    category: "Cryptography & IAM",
    question: "Why does a self-signed certificate trigger a browser warning?",
    options: ["It uses AES instead of RSA", "It is not signed by a trusted certificate authority", "It is too short", "It cannot be used with TLS"],
    correct: 1,
    explanation: "A self-signed certificate is its own issuer, so it does not chain to a root CA already trusted by the client."
  },
  {
    id: "q61",
    category: "Cryptography & IAM",
    question: "What does HMAC provide?",
    options: ["Confidentiality of the message", "Message integrity and authenticity using a shared secret", "Public-key encryption", "Key exchange"],
    correct: 1,
    explanation: "HMAC combines a hash with a shared secret to detect modification and prove that the sender knows the key."
  },
  {
    id: "q62",
    category: "Cryptography & IAM",
    question: "How is perfect forward secrecy achieved in TLS 1.3?",
    options: ["By reusing one long-term RSA key", "By using ephemeral key exchange such as ECDHE", "By disabling certificates", "By storing session keys on disk"],
    correct: 1,
    explanation: "Ephemeral Diffie-Hellman keys are generated per session. Compromising the server's long-term key later does not decrypt past sessions."
  },
  {
    id: "q63",
    category: "Security & OWASP",
    question: "Which combination best mitigates Cross-Site Scripting (XSS)?",
    options: ["Input length limits only", "Output encoding plus a restrictive Content Security Policy", "Base64-encoding the response", "Disabling HTTPS"],
    correct: 1,
    explanation: "Context-aware output encoding prevents script injection, and CSP limits what an injected script can execute."
  },
  {
    id: "q64",
    category: "Security & OWASP",
    question: "Which defence is specific to Cross-Site Request Forgery (CSRF)?",
    options: ["Prepared statements", "Anti-CSRF tokens and SameSite cookies", "Password hashing", "Rate limiting only"],
    correct: 1,
    explanation: "A CSRF token proves the request came from the application's own form, and SameSite cookies stop cross-site requests from carrying the session."
  },
  {
    id: "q65",
    category: "Security & OWASP",
    question: "What is an Insecure Direct Object Reference (IDOR)?",
    options: ["A weak TLS cipher suite", "Missing object-level authorisation on a user-supplied identifier", "A DNS cache poisoning attack", "A password reuse problem"],
    correct: 1,
    explanation: "IDOR occurs when an application exposes an object ID but does not verify that the current user is allowed to access that object."
  },
  {
    id: "q66",
    category: "Security & OWASP",
    question: "What characterises a Server-Side Request Forgery (SSRF)?",
    options: ["The server makes an HTTP request to a URL chosen by the attacker", "The browser stores a malicious cookie", "The database returns too many rows", "The client bypasses TLS"],
    correct: 0,
    explanation: "SSRF tricks the server into requesting internal or attacker-controlled URLs, which can expose metadata services or internal APIs."
  },
  {
    id: "q67",
    category: "Security & OWASP",
    question: "How does blind SQL injection differ from classic SQL injection?",
    options: ["It never reaches the database", "The attacker infers data from true/false responses or time delays", "It only works on NoSQL", "It requires physical access"],
    correct: 1,
    explanation: "In blind SQLi the application does not return query results, so the attacker asks yes/no questions or measures response time."
  },
  {
    id: "q68",
    category: "Security & OWASP",
    question: "What is the main role of a Content Security Policy (CSP)?",
    options: ["To encrypt cookies", "To restrict which sources can load scripts and other content", "To compress HTTP responses", "To assign IP addresses"],
    correct: 1,
    explanation: "CSP tells the browser which origins may serve scripts, styles, frames and other resources, reducing the impact of injection."
  },
  {
    id: "q69",
    category: "Security & OWASP",
    question: "What does the Strict-Transport-Security (HSTS) header do?",
    options: ["Forces the browser to use HTTPS for future requests", "Disables cookies", "Blocks all JavaScript", "Compresses images"],
    correct: 0,
    explanation: "HSTS instructs the browser to use HTTPS for the site for a given period, which prevents SSL-stripping downgrade attacks."
  },
  {
    id: "q70",
    category: "Security & OWASP",
    question: "What does the SameSite=Lax cookie attribute do?",
    options: ["Sends the cookie on every cross-site request", "Restricts the cookie on most cross-site requests while allowing top-level navigation", "Encrypts the cookie value", "Makes the cookie permanent"],
    correct: 1,
    explanation: "Lax allows the cookie on same-site requests and top-level GET navigation, but blocks it on cross-site POST and subresource requests."
  },
  {
    id: "q71",
    category: "Security & OWASP",
    question: "What is Burp Suite primarily used for?",
    options: ["Intercepting and modifying HTTP/HTTPS traffic during security testing", "Compiling Java applications", "Managing DNS zones", "Monitoring CPU usage"],
    correct: 0,
    explanation: "Burp Suite is an intercepting proxy used to inspect, replay and modify web requests and responses during authorised testing."
  },
  {
    id: "q72",
    category: "Security & OWASP",
    question: "What is the difference between SAST and DAST?",
    options: ["SAST tests a running app; DAST reads source code", "SAST analyses source code without running it; DAST tests a running application", "Both only test dependencies", "Both require a database"],
    correct: 1,
    explanation: "SAST is white-box static analysis of code. DAST is black-box testing of a deployed application through its interfaces."
  },
  {
    id: "q73",
    category: "Security & OWASP",
    question: "What is the difference between HTTP 401 and HTTP 403?",
    options: ["401 means unauthenticated; 403 means authenticated but not allowed", "401 means not found; 403 means server error", "Both mean the same thing", "401 is for HTTPS only"],
    correct: 0,
    explanation: "401 asks the client to authenticate. 403 means the server understood the request but refuses to authorise it."
  },
  {
    id: "q74",
    category: "Security & OWASP",
    question: "Which approach is appropriate for storing user passwords?",
    options: ["MD5 without a salt", "A slow password hash such as bcrypt or Argon2 with a unique salt", "AES encryption with a hard-coded key", "Plain text in the database"],
    correct: 1,
    explanation: "bcrypt and Argon2 are deliberately slow and salted, which makes offline brute-force and rainbow-table attacks expensive."
  },
  {
    id: "q75",
    category: "Databases & SQL",
    question: "What problem does Third Normal Form (3NF) primarily remove?",
    options: ["Duplicate rows only", "Transitive dependencies between non-key attributes", "Foreign keys", "Indexes"],
    correct: 1,
    explanation: "3NF requires that non-key attributes depend only on the key, removing transitive dependencies that cause update anomalies."
  },
  {
    id: "q76",
    category: "Databases & SQL",
    question: "What is the purpose of a foreign key?",
    options: ["To encrypt a column", "To enforce referential integrity between two tables", "To speed up every query", "To create a backup"],
    correct: 1,
    explanation: "A foreign key references a primary key in another table and prevents orphaned or inconsistent rows."
  },
  {
    id: "q77",
    category: "Databases & SQL",
    question: "GRANT and REVOKE belong to which SQL category?",
    options: ["DML", "DDL", "DCL", "TCL"],
    correct: 2,
    explanation: "Data Control Language (DCL) manages privileges. GRANT adds a privilege and REVOKE removes it."
  },
  {
    id: "q78",
    category: "Databases & SQL",
    question: "Why should an application's database account not be a superuser?",
    options: ["It makes queries slower", "A compromised app would gain excessive privileges", "It prevents backups", "It disables indexes"],
    correct: 1,
    explanation: "Least privilege limits the damage if the application is compromised. The account should only have the permissions it actually needs."
  },
  {
    id: "q79",
    category: "Databases & SQL",
    question: "What must match for a UNION-based SQL injection to work?",
    options: ["The database engine version", "The number and compatible types of columns in both queries", "The table names", "The user's password"],
    correct: 1,
    explanation: "UNION combines result sets, so both SELECT statements must return the same number of columns with compatible data types."
  },
  {
    id: "q80",
    category: "Databases & SQL",
    question: "What does the ACID acronym stand for?",
    options: ["Access, Control, Integrity, Durability", "Atomicity, Consistency, Isolation, Durability", "Audit, Compliance, Identity, Data", "Availability, Capacity, Index, Distribution"],
    correct: 1,
    explanation: "ACID describes the guarantees of a reliable transaction: all-or-nothing, valid state, isolation from other transactions and persistence."
  },
  {
    id: "q81",
    category: "Python & Automation",
    question: "What is the Scapy library mainly used for?",
    options: ["Building web APIs", "Crafting, sending and analysing network packets", "Managing SQL databases", "Rendering 3D graphics"],
    correct: 1,
    explanation: "Scapy lets you build and decode packets at many layers, which is useful for network testing and security tooling."
  },
  {
    id: "q82",
    category: "Python & Automation",
    question: "What does socket.connect() establish by default when using SOCK_STREAM?",
    options: ["A UDP session", "A TCP connection", "An ICMP tunnel", "A raw Ethernet frame"],
    correct: 1,
    explanation: "SOCK_STREAM selects TCP, so connect() performs the 3-way handshake with the remote host and port."
  },
  {
    id: "q83",
    category: "Python & Automation",
    question: "Which Python library is commonly used to send HTTP requests?",
    options: ["requests", "numpy", "matplotlib", "pandas"],
    correct: 0,
    explanation: "requests provides a simple API for HTTP methods, headers, sessions and response handling."
  },
  {
    id: "q84",
    category: "Python & Automation",
    question: "What causes a Regular Expression Denial of Service (ReDoS)?",
    options: ["Too many open files", "Catastrophic backtracking on crafted input", "A missing database index", "An expired TLS certificate"],
    correct: 1,
    explanation: "Certain regex patterns backtrack exponentially on malicious input, consuming CPU and blocking the service."
  },
  {
    id: "q85",
    category: "Python & Automation",
    question: "Why use a Python virtual environment?",
    options: ["To encrypt the source code", "To isolate project dependencies from the system Python", "To speed up the interpreter", "To compile Python to machine code"],
    correct: 1,
    explanation: "A virtual environment gives each project its own package versions, avoiding conflicts with other projects and the system."
  },
  {
    id: "q86",
    category: "SOC & Incident Response",
    question: "What is the primary role of a SIEM?",
    options: ["To block all malware at the endpoint", "To collect and correlate logs from many sources", "To replace the firewall", "To encrypt backups"],
    correct: 1,
    explanation: "A SIEM centralises logs, normalises fields and correlates events to help analysts detect and investigate incidents."
  },
  {
    id: "q87",
    category: "SOC & Incident Response",
    question: "In the NIST incident response lifecycle, what is the first phase?",
    options: ["Containment", "Preparation", "Eradication", "Recovery"],
    correct: 1,
    explanation: "NIST SP 800-61 starts with Preparation: policies, tools, training and communication plans before an incident occurs."
  },
  {
    id: "q88",
    category: "SOC & Incident Response",
    question: "What is the goal of the containment phase?",
    options: ["To delete all logs", "To limit the spread and impact while preserving evidence", "To rebuild every server", "To notify the media"],
    correct: 1,
    explanation: "Containment isolates affected systems and stops propagation, while keeping evidence for investigation and recovery."
  },
  {
    id: "q89",
    category: "SOC & Incident Response",
    question: "Which tool is used for memory forensics?",
    options: ["Volatility", "Wireshark", "Nmap", "Burp Suite"],
    correct: 0,
    explanation: "Volatility analyses RAM images to recover processes, network connections, injected code and other volatile evidence."
  },
  {
    id: "q90",
    category: "SOC & Incident Response",
    question: "Why is a chain of custody important in digital forensics?",
    options: ["It speeds up the investigation", "It documents who handled evidence and when, preserving its integrity", "It encrypts the evidence", "It replaces the need for backups"],
    correct: 1,
    explanation: "A documented chain of custody shows that evidence was not altered, which is essential for legal and disciplinary proceedings."
  },
  {
    id: "q91",
    category: "SOC & Incident Response",
    question: "What does the MITRE ATT&CK framework catalogue?",
    options: ["Software licences", "Adversary tactics, techniques and procedures", "Network hardware models", "GDPR articles"],
    correct: 1,
    explanation: "ATT&CK maps real-world adversary behaviour into tactics and techniques, helping teams detect, compare and prioritise threats."
  },
  {
    id: "q92",
    category: "SOC & Incident Response",
    question: "What does Sysmon add to Windows telemetry?",
    options: ["Disk encryption", "Detailed process, network and file events for detection", "A built-in firewall", "A password manager"],
    correct: 1,
    explanation: "Sysmon logs process creation, network connections, file changes and more, which feeds SIEM detections and hunting."
  },
  {
    id: "q93",
    category: "SOC & Incident Response",
    question: "What is the first priority when a ransomware outbreak is confirmed?",
    options: ["Pay the ransom immediately", "Isolate affected hosts and preserve evidence", "Reboot every server", "Delete the encrypted files"],
    correct: 1,
    explanation: "Isolating affected systems limits encryption and lateral movement. Evidence is preserved for investigation and recovery decisions."
  },
  {
    id: "q94",
    category: "Cloud & Big Data",
    question: "In the cloud shared responsibility model, what does the provider secure?",
    options: ["Customer data and access policies", "The underlying infrastructure, such as physical hosts and network", "The customer's application code", "The customer's IAM users"],
    correct: 1,
    explanation: "The provider secures the cloud infrastructure. The customer remains responsible for data, identities, configuration and workloads."
  },
  {
    id: "q95",
    category: "Cloud & Big Data",
    question: "What is the main risk of a publicly readable S3 bucket?",
    options: ["Higher storage cost", "Exposure of stored objects to anyone on the internet", "Slower uploads", "Loss of encryption keys"],
    correct: 1,
    explanation: "A public bucket policy or ACL can expose files to anonymous users. Block Public Access and least-privilege policies prevent this."
  },
  {
    id: "q96",
    category: "Cloud & Big Data",
    question: "Why should a container run as a non-root user?",
    options: ["To reduce the impact of a container escape", "To make the image larger", "To disable networking", "To avoid using a registry"],
    correct: 0,
    explanation: "A non-root process has fewer privileges inside the container and on a mounted host path if it escapes."
  },
  {
    id: "q97",
    category: "Cloud & Big Data",
    question: "What is a Kubernetes Secret intended for?",
    options: ["Storing non-sensitive configuration", "Storing sensitive values such as passwords and tokens", "Scheduling pods", "Exposing a service"],
    correct: 1,
    explanation: "Secrets hold sensitive data. They should be encrypted at rest and protected by RBAC, not committed to Git."
  },
  {
    id: "q98",
    category: "Cloud & Big Data",
    question: "What does a Cloud Security Posture Management (CSPM) tool do?",
    options: ["Encrypts all cloud traffic", "Detects misconfigurations and policy violations in cloud accounts", "Replaces the cloud firewall", "Builds container images"],
    correct: 1,
    explanation: "CSPM continuously checks cloud resources against security benchmarks and flags public buckets, open ports and weak IAM policies."
  },
  {
    id: "q99",
    category: "Cloud & Big Data",
    question: "What is the main benefit of immutable infrastructure?",
    options: ["Servers are patched in place", "Instances are replaced rather than modified, giving predictable and repeatable state", "It removes the need for backups", "It disables logging"],
    correct: 1,
    explanation: "Immutable infrastructure rebuilds instances from a known image instead of patching live servers, which reduces drift and configuration errors."
  },
  {
    id: "q100",
    category: "Cloud & Big Data",
    question: "Where should CI/CD pipeline secrets be stored?",
    options: ["In the repository as plain text", "In a secret manager or masked CI variables", "In the Dockerfile", "In the public README"],
    correct: 1,
    explanation: "Secrets belong in a dedicated secret manager or masked CI variables, injected at runtime and never committed to source control."
  }
];

window.ExamQuestionBank = ExamQuestionBank;
