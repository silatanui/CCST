/* Cisco Certified Support Technician (CCST) Networking (100-150)
 * Official 6 exam domains and 98 revision questions covering all objectives (1.1–6.3).
 * Blueprint: https://learningnetwork.cisco.com/s/ccst-networking-exam-topics */

export const CCST_DOMAINS = [
  {
    "id": "ccst-standards",
    "code": "1.0",
    "name": "Standards and Concepts",
    "media": "topic-fundamentals",
    "summary": "OSI & TCP/IP models, bandwidth vs. throughput (latency, iPerf), LAN/WAN/MAN/CAN/PAN/WLAN, cloud models (SaaS/PaaS/IaaS), and core protocols (TCP/UDP, HTTP/S, DNS, DHCP, FTP/SFTP/TFTP, ICMP, NTP)."
  },
  {
    "id": "ccst-addressing",
    "code": "2.0",
    "name": "Addressing and Subnet Formats",
    "media": "topic-services",
    "summary": "Private vs. public IPv4 addresses, address classes, NAT concepts, IPv4 slash notation, subnet masks, broadcast domains, and IPv6 address types & prefix formats."
  },
  {
    "id": "ccst-endpoints",
    "code": "3.0",
    "name": "Endpoints and Media Types",
    "media": "cable-utp",
    "summary": "Copper, fiber, RJ-45, RJ-11, coax & fiber connectors; Wi-Fi (2.4/5/6 GHz) vs. cellular vs. wired; IoT, PCs, mobile, IP phones & printers; Windows, Linux, macOS, Android & iOS connectivity settings."
  },
  {
    "id": "ccst-infrastructure",
    "code": "4.0",
    "name": "Infrastructure",
    "media": "device-switch",
    "summary": "Cisco device status LEDs (blinking vs. solid), cabling from network diagrams, device ports (Console, Serial, Ethernet, SFP, Fiber, USB, PoE), basic routing (default gateway, L2 vs. L3 switch), and MAC tables & VLANs."
  },
  {
    "id": "ccst-diagnosing",
    "code": "5.0",
    "name": "Diagnosing Problems",
    "media": "topic-connectivity",
    "summary": "Troubleshooting methodology & help desk ticketing, Wireshark .pcap captures, ping/ipconfig/ifconfig/ip/tracert/nslookup, remote access (RDP, SSH, Telnet, VPN, Console, Meraki), and Cisco show commands."
  },
  {
    "id": "ccst-security",
    "code": "6.0",
    "name": "Security",
    "media": "topic-security",
    "summary": "Firewall traffic filtering (permit/deny rules, ports & protocols), CIA triad, AAA, MFA, encryption, Active Directory, threats (phishing, malware, DoS), and WPA/WPA2/WPA3 wireless security."
  }
];

export const CCST_QUESTIONS = [
  {
    "id": "CCST-1.1",
    "domain": "ccst-standards",
    "objective": "1.1",
    "prompt": "In the OSI model, which data unit is created at Layer 2 (Data Link) and uses MAC addresses for local delivery?",
    "options": [
      "Packet",
      "Segment",
      "Bit stream",
      "Frame"
    ],
    "answer": 3,
    "explanation": "Layer 2 (Data Link) encapsulates Layer 3 packets into frames with source and destination MAC addresses for delivery within the local network."
  },
  {
    "id": "CCST-1.2",
    "domain": "ccst-standards",
    "objective": "1.2",
    "prompt": "A user pays for a 500 Mbps internet plan, but a file transfer only averages 340 Mbps due to congestion and overhead. What do 500 Mbps and 340 Mbps represent?",
    "options": [
      "500 Mbps is bandwidth; 340 Mbps is throughput",
      "500 Mbps is throughput; 340 Mbps is bandwidth",
      "500 Mbps is latency; 340 Mbps is jitter",
      "500 Mbps is goodput; 340 Mbps is latency"
    ],
    "answer": 0,
    "explanation": "Bandwidth is the theoretical maximum capacity of a link (500 Mbps), while throughput is the actual measured rate of data transferred over time (340 Mbps)."
  },
  {
    "id": "CCST-1.3",
    "domain": "ccst-standards",
    "objective": "1.2",
    "prompt": "Which tool is designed to measure maximum TCP/UDP throughput between two endpoints inside your own network rather than testing to a public internet server?",
    "options": [
      "tracert",
      "iPerf",
      "nslookup",
      "ARP"
    ],
    "answer": 1,
    "explanation": "iPerf runs in client/server mode between two hosts on your network to measure actual internal throughput, whereas browser speed tests measure to an external server."
  },
  {
    "id": "CCST-1.4",
    "domain": "ccst-standards",
    "objective": "1.3",
    "prompt": "A technician pairs a Bluetooth headset with a smartphone across a distance of two meters. Which network type is this?",
    "options": [
      "WAN (Wide Area Network)",
      "CAN (Campus Area Network)",
      "MAN (Metropolitan Area Network)",
      "PAN (Personal Area Network)"
    ],
    "answer": 3,
    "explanation": "A PAN connects personal devices over a few meters (for example Bluetooth or USB). A CAN spans adjacent campus buildings, a MAN spans a city, and a WAN spans wide geographic regions."
  },
  {
    "id": "CCST-1.5",
    "domain": "ccst-standards",
    "objective": "1.3",
    "prompt": "Which network type connects several university buildings across a single contiguous site?",
    "options": [
      "CAN (Campus Area Network)",
      "WLAN (Wireless Local Area Network)",
      "SAN (Storage Area Network)",
      "PAN (Personal Area Network)"
    ],
    "answer": 0,
    "explanation": "A Campus Area Network (CAN) interconnects multiple LANs across nearby buildings belonging to one organization, such as a university or corporate campus."
  },
  {
    "id": "CCST-1.6",
    "domain": "ccst-standards",
    "objective": "1.4",
    "prompt": "A company subscribes to web-based email and office apps where the provider manages the servers, OS, and application software. Which cloud service model is this?",
    "options": [
      "PaaS (Platform as a Service)",
      "IaaS (Infrastructure as a Service)",
      "SaaS (Software as a Service)",
      "On-premises private cloud"
    ],
    "answer": 2,
    "explanation": "SaaS delivers ready-to-use applications over the internet (such as Microsoft 365 or Google Workspace). IaaS provides virtual machines/networks, and PaaS provides an app-development platform."
  },
  {
    "id": "CCST-1.7",
    "domain": "ccst-standards",
    "objective": "1.4",
    "prompt": "An organization keeps sensitive payroll servers in its own data center while bursting web traffic to a public cloud provider. Which cloud deployment model is this?",
    "options": [
      "Hybrid cloud",
      "Public cloud",
      "SaaS-only cloud",
      "Community cloud"
    ],
    "answer": 0,
    "explanation": "A hybrid cloud combines on-premises private infrastructure with public cloud resources so workloads can stay local or scale into the cloud as needed."
  },
  {
    "id": "CCST-1.8",
    "domain": "ccst-standards",
    "objective": "1.5",
    "prompt": "Which protocol provides reliable, connection-oriented delivery with acknowledgments and retransmission?",
    "options": [
      "ICMP",
      "UDP",
      "TCP",
      "ARP"
    ],
    "answer": 2,
    "explanation": "TCP uses a three-way handshake, sequence numbers, and acknowledgments to guarantee delivery. UDP is connectionless and faster with lower overhead."
  },
  {
    "id": "CCST-1.9",
    "domain": "ccst-standards",
    "objective": "1.5",
    "prompt": "Which file-transfer protocol encrypts both credentials and file data over SSH (TCP port 22)?",
    "options": [
      "SFTP",
      "TFTP",
      "HTTP",
      "FTP"
    ],
    "answer": 0,
    "explanation": "SFTP (SSH File Transfer Protocol) runs over SSH on TCP port 22 to encrypt authentication and data. Standard FTP and TFTP send data in plaintext."
  },
  {
    "id": "CCST-1.10",
    "domain": "ccst-standards",
    "objective": "1.5",
    "prompt": "Which protocol synchronizes the system clocks of routers, switches, and servers across a network so logs match accurately?",
    "options": [
      "DHCP (Dynamic Host Configuration Protocol)",
      "DNS (Domain Name System)",
      "ICMP (Internet Control Message Protocol)",
      "NTP (Network Time Protocol)"
    ],
    "answer": 3,
    "explanation": "NTP (UDP port 123) keeps device clocks synchronized across the network, which is essential for correlating syslog entries and security certificates."
  },
  {
    "id": "CCST-1.11",
    "domain": "ccst-standards",
    "objective": "1.1",
    "prompt": "How does the TCP/IP model differ from the OSI model in structure, and which layer handles IP packets and logical addressing?",
    "options": [
      "TCP/IP and OSI both have 7 layers with identical names",
      "TCP/IP has 4 layers and uses the Internet layer (matching OSI Layer 3) for IP packets and logical addressing",
      "TCP/IP has 9 layers and uses the Session layer for IP addressing",
      "TCP/IP has 4 layers and uses the Physical layer for IP routing"
    ],
    "answer": 1,
    "explanation": "The TCP/IP model condenses the 7 OSI layers into 4 layers (Network Access, Internet, Transport, Application). Its Internet layer corresponds to OSI Layer 3 (Network) and handles IP packets and logical addressing."
  },
  {
    "id": "CCST-1.12",
    "domain": "ccst-standards",
    "objective": "1.2",
    "prompt": "During a video call, audio arrives noticeably late even though the internet link has plenty of unused capacity. Which metric measures the time it takes a packet to travel from source to destination?",
    "options": [
      "Bandwidth, measured in megabits per second",
      "Subnet prefix length, measured in bits",
      "MTU size, measured in bytes",
      "Latency (delay), measured in milliseconds"
    ],
    "answer": 3,
    "explanation": "Latency (delay) is the time required for data to travel between endpoints (commonly measured as round-trip time in milliseconds). High latency causes lag in voice and video even on high-bandwidth links."
  },
  {
    "id": "CCST-1.13",
    "domain": "ccst-standards",
    "objective": "1.3",
    "prompt": "What is the difference between a physical network topology and a logical network topology?",
    "options": [
      "Physical topology shows IP addresses; logical topology shows rack heights",
      "Physical topology shows how cables and devices are physically arranged; logical topology shows how data actually flows between devices",
      "There is no difference; both terms mean the exact same diagram",
      "Physical topology applies only to Wi-Fi; logical topology applies only to fiber"
    ],
    "answer": 1,
    "explanation": "A physical topology maps the actual cabling and hardware layout (such as a star wired to a central switch), while a logical topology shows the path signals and packets take (such as VLANs and routing paths)."
  },
  {
    "id": "CCST-1.14",
    "domain": "ccst-standards",
    "objective": "1.4",
    "prompt": "A software team rents virtual servers, storage, and virtual networks from a cloud provider and installs their own operating systems and apps. Which cloud model is this?",
    "options": [
      "IaaS (Infrastructure as a Service)",
      "PaaS (Platform as a Service)",
      "SaaS (Software as a Service)",
      "On-premises LAN only"
    ],
    "answer": 0,
    "explanation": "IaaS provides virtualized compute, storage, and networking where the customer manages the OS and applications. PaaS provides a managed runtime/platform for developers, and SaaS delivers finished applications."
  },
  {
    "id": "CCST-1.15",
    "domain": "ccst-standards",
    "objective": "1.5",
    "prompt": "Which pair of protocols is responsible for automatically assigning IP settings to clients and translating domain names into IP addresses?",
    "options": [
      "NTP assigns IP settings; TFTP translates domain names to IP addresses",
      "DHCP assigns IP settings; DNS translates domain names to IP addresses",
      "DNS assigns IP settings; DHCP translates domain names to IP addresses",
      "HTTP assigns IP settings; ICMP translates domain names to IP addresses"
    ],
    "answer": 1,
    "explanation": "DHCP (UDP 67/68) leases IP addresses, subnet masks, default gateways, and DNS servers to clients. DNS (UDP/TCP 53) resolves human-readable hostnames to IP addresses."
  },
  {
    "id": "CCST-1.16",
    "domain": "ccst-standards",
    "objective": "1.5",
    "prompt": "How do HTTP and HTTPS differ, and which lightweight UDP protocol is often used to transfer router images on a trusted LAN without authentication?",
    "options": [
      "Both HTTP and HTTPS use UDP; FTP uses no authentication",
      "HTTP is encrypted on port 443 while HTTPS is plaintext on port 80; SFTP uses UDP 69",
      "HTTPS encrypts web traffic with TLS (TCP 443) while HTTP (TCP 80) is plaintext; TFTP (UDP 69) is the lightweight connectionless file transfer protocol",
      "HTTPS is only for email; ICMP transfers router images"
    ],
    "answer": 2,
    "explanation": "HTTP (TCP 80) sends web traffic in plaintext, whereas HTTPS (TCP 443) encrypts it using TLS. TFTP (UDP 69) is a simple, connectionless file transfer protocol with no built-in authentication."
  },
  {
    "id": "CCST-2.1",
    "domain": "ccst-addressing",
    "objective": "2.1",
    "prompt": "Which of the following IPv4 addresses is a private (RFC 1918) address that is not routable on the public internet?",
    "options": [
      "192.169.1.5",
      "172.20.14.5",
      "172.32.1.10",
      "11.0.0.1"
    ],
    "answer": 1,
    "explanation": "RFC 1918 private ranges are 10.0.0.0/8, 172.16.0.0/12 (172.16.0.0–172.31.255.255), and 192.168.0.0/16. 172.20.14.5 falls inside 172.16.0.0/12."
  },
  {
    "id": "CCST-2.2",
    "domain": "ccst-addressing",
    "objective": "2.1",
    "prompt": "What is the primary purpose of NAT (Network Address Translation) on a home or branch router?",
    "options": [
      "Translate private internal IPv4 addresses to a public IPv4 address for internet access",
      "Encrypt packets sent between two Wi-Fi devices",
      "Convert IPv4 domain names into IPv6 hostnames",
      "Assign MAC addresses to Ethernet switch ports"
    ],
    "answer": 0,
    "explanation": "NAT translates private RFC 1918 addresses on the LAN into a routable public IPv4 address on the WAN interface, conserving public IPv4 space."
  },
  {
    "id": "CCST-2.3",
    "domain": "ccst-addressing",
    "objective": "2.1",
    "prompt": "A PC gets the address 169.254.42.19 after failing to reach a DHCP server. What type of address is this?",
    "options": [
      "Loopback address",
      "APIPA (Automatic Private IP Addressing / link-local)",
      "Multicast address",
      "Public Class B address"
    ],
    "answer": 1,
    "explanation": "169.254.0.0/16 is reserved for APIPA (IPv4 link-local). Operating systems self-assign an address from this range when DHCP fails."
  },
  {
    "id": "CCST-2.4",
    "domain": "ccst-addressing",
    "objective": "2.2",
    "prompt": "Which subnet mask matches the CIDR slash notation /24?",
    "options": [
      "255.255.255.192",
      "255.255.255.128",
      "255.255.255.0",
      "255.255.0.0"
    ],
    "answer": 2,
    "explanation": "/24 means 24 consecutive 1-bits in the subnet mask (8 + 8 + 8 = 24), which equals 255.255.255.0."
  },
  {
    "id": "CCST-2.5",
    "domain": "ccst-addressing",
    "objective": "2.2",
    "prompt": "How many usable host IPv4 addresses are available in a /26 subnet (subnet mask 255.255.255.192)?",
    "options": [
      "30",
      "64",
      "62",
      "126"
    ],
    "answer": 2,
    "explanation": "A /26 leaves 6 host bits (32 − 26 = 6). 2^6 − 2 = 64 − 2 = 62 usable host addresses (subtracting the network and broadcast addresses)."
  },
  {
    "id": "CCST-2.6",
    "domain": "ccst-addressing",
    "objective": "2.2",
    "prompt": "For the host 192.168.10.75/24, what is the directed broadcast address of its subnet?",
    "options": [
      "192.168.10.127",
      "192.168.10.255",
      "192.168.10.0",
      "255.255.255.0"
    ],
    "answer": 1,
    "explanation": "In a /24 subnet, the last octet is the host portion. Setting all host bits to 1 gives the broadcast address 192.168.10.255."
  },
  {
    "id": "CCST-2.7",
    "domain": "ccst-addressing",
    "objective": "2.2",
    "prompt": "Which network device separates broadcast domains by default?",
    "options": [
      "Patch panel",
      "Router",
      "Layer 2 switch (default single VLAN)",
      "Hub"
    ],
    "answer": 1,
    "explanation": "Routers do not forward Layer 2 broadcasts between interfaces, so each router interface defines a separate broadcast domain."
  },
  {
    "id": "CCST-2.8",
    "domain": "ccst-addressing",
    "objective": "2.3",
    "prompt": "How many bits long is an IPv6 address, and how is it written?",
    "options": [
      "48 bits, written as six pairs of hexadecimal digits",
      "128 bits, written as eight groups of four hexadecimal digits",
      "64 bits, written as four groups of decimal numbers",
      "32 bits, written as four octets separated by dots"
    ],
    "answer": 1,
    "explanation": "An IPv6 address is 128 bits long, displayed as eight 16-bit hexadecimal groups separated by colons (e.g., 2001:0db8:85a3::8a2e:0370:7334)."
  },
  {
    "id": "CCST-2.9",
    "domain": "ccst-addressing",
    "objective": "2.3",
    "prompt": "An interface shows the IPv6 address fe80::1a2b:3c4d:5e6f:7890. What type of IPv6 address is this?",
    "options": [
      "Global unicast",
      "Loopback",
      "Multicast",
      "Link-local unicast"
    ],
    "answer": 3,
    "explanation": "Addresses beginning with fe80::/10 are IPv6 link-local addresses, used only for communication on the local link and not routed off the subnet."
  },
  {
    "id": "CCST-2.10",
    "domain": "ccst-addressing",
    "objective": "2.3",
    "prompt": "Which compressed form correctly represents the IPv6 address 2001:0db8:0000:0000:0000:0000:0000:0001?",
    "options": [
      "2001:db8:0:1",
      "2001:db8::1",
      "2001:db8::0001::",
      "2001::db8::1"
    ],
    "answer": 1,
    "explanation": "IPv6 compression omits leading zeros in each group (0db8 → db8, 0001 → 1) and replaces one contiguous run of all-zero groups with :: (only once per address)."
  },
  {
    "id": "CCST-2.11",
    "domain": "ccst-addressing",
    "objective": "2.1",
    "prompt": "Under traditional IPv4 address classes, which class does 192.168.50.10 belong to, and what is 127.0.0.1 reserved for?",
    "options": [
      "Class D multicast; 127.0.0.1 is an APIPA address",
      "Class C (192–223 in the first octet); 127.0.0.1 is the local loopback address",
      "Class A (1–126 in the first octet); 127.0.0.1 is a public web server",
      "Class B (128–191 in the first octet); 127.0.0.1 is the default broadcast address"
    ],
    "answer": 1,
    "explanation": "Class A runs 1–126, Class B runs 128–191, and Class C runs 192–223. The 127.0.0.0/8 block (commonly 127.0.0.1) is reserved for loopback testing of the local TCP/IP stack."
  },
  {
    "id": "CCST-2.12",
    "domain": "ccst-addressing",
    "objective": "2.2",
    "prompt": "Host A is 192.168.10.20/26 and Host B is 192.168.10.70/26. Are they on the same IPv4 subnet?",
    "options": [
      "No — /26 only allows 2 hosts per subnet",
      "No — /26 subnets advance in blocks of 64, so Host A is in 192.168.10.0/26 and Host B is in 192.168.10.64/26",
      "Yes — both begin with 192.168.10 so they are always in the same subnet",
      "Yes — a /26 subnet holds 254 usable hosts"
    ],
    "answer": 1,
    "explanation": "A /26 mask (255.255.255.192) creates blocks of 64 addresses: .0–.63 and .64–.127. Host A (.20) and Host B (.70) are in different subnets and need a router to communicate."
  },
  {
    "id": "CCST-2.13",
    "domain": "ccst-addressing",
    "objective": "2.2",
    "prompt": "When a support technician enters an IPv4 address and slash notation (such as 10.20.30.45/27) into a subnet calculator, which values does it determine?",
    "options": [
      "The subnet mask, network address, usable host IP range, and broadcast address",
      "The Active Directory username and password expiry date",
      "The Wi-Fi SSID, WPA3 passphrase, and channel width",
      "The switch port LED color and SFP transceiver type"
    ],
    "answer": 0,
    "explanation": "A subnet calculator takes an IP and prefix/mask and outputs the dotted-decimal mask, network ID, first and last usable host addresses, total usable hosts, and broadcast address."
  },
  {
    "id": "CCST-2.14",
    "domain": "ccst-addressing",
    "objective": "2.3",
    "prompt": "Which IPv6 address types correspond to globally routable internet addresses versus private internal-only addresses?",
    "options": [
      "Link-local (fe80::/10) is publicly routable; Global Unicast (2000::/3) is private only",
      "Global Unicast (2000::/3) is publicly routable; Unique Local (fc00::/7, typically fd00::/8) is for private internal networks",
      "IPv6 has no distinction between public and private address ranges",
      "Multicast (ff00::/8) is for single hosts; ::1 is publicly routable"
    ],
    "answer": 1,
    "explanation": "IPv6 Global Unicast addresses (2000::/3) are routable on the public internet, while Unique Local Addresses (ULA, fc00::/7) serve private internal networks similar to RFC 1918 in IPv4."
  },
  {
    "id": "CCST-2.15",
    "domain": "ccst-addressing",
    "objective": "2.3",
    "prompt": "In a standard IPv6 LAN subnet written as 2001:db8:10:1::/64, what does the /64 prefix length indicate?",
    "options": [
      "The address is compressed by removing 64 colons",
      "The subnet can hold at most 64 hosts",
      "The first 64 bits identify the network/subnet prefix, and the remaining 64 bits identify the host interface ID",
      "Only 64 hexadecimal digits are used in the address"
    ],
    "answer": 2,
    "explanation": "An IPv6 address is 128 bits long. A /64 prefix assigns the first 64 bits to the network prefix and leaves the final 64 bits for the interface identifier."
  },
  {
    "id": "CCST-2.16",
    "domain": "ccst-addressing",
    "objective": "2.3",
    "prompt": "In IPv6, what do the addresses ::1 and ff02::1 represent?",
    "options": [
      "Both ::1 and ff02::1 are invalid IPv6 formats",
      "::1 is an unspecified DHCP address; ff02::1 is a global unicast web server",
      "::1 is the default gateway; ff02::1 is an IPv6 broadcast address",
      "::1 is the IPv6 loopback address; ff02::1 is a link-local multicast address (all nodes on the local link)"
    ],
    "answer": 3,
    "explanation": "::1 is the IPv6 equivalent of 127.0.0.1 (loopback). IPv6 does not use broadcast; instead, addresses starting with ff00::/8 are multicast (ff02::1 reaches all nodes on the local link)."
  },
  {
    "id": "CCST-3.1",
    "domain": "ccst-endpoints",
    "objective": "3.1",
    "prompt": "Which connector is used on standard Cat5e/Cat6 Ethernet patch cables plugged into a switch or PC?",
    "options": [
      "LC duplex",
      "F-type coaxial",
      "RJ-45 (8P8C)",
      "RJ-11 (6P2C/6P4C)"
    ],
    "answer": 2,
    "explanation": "Ethernet twisted-pair cables use 8-pin RJ-45 connectors. RJ-11 is a narrower connector used for analog telephone and DSL lines."
  },
  {
    "id": "CCST-3.2",
    "domain": "ccst-endpoints",
    "objective": "3.1",
    "prompt": "A technician needs to connect two wiring closets 400 meters apart through an area with heavy electrical motor interference. Which cable medium is best?",
    "options": [
      "Fiber optic cable",
      "Coaxial cable",
      "Unshielded twisted-pair (UTP Cat5e)",
      "Rollover console cable"
    ],
    "answer": 0,
    "explanation": "Fiber optic cable transmits light instead of electrical signals, so it is immune to electromagnetic interference (EMI) and easily exceeds copper’s 100-meter limit."
  },
  {
    "id": "CCST-3.3",
    "domain": "ccst-endpoints",
    "objective": "3.1",
    "prompt": "Which pair of connectors are commonly found on fiber optic patch cables?",
    "options": [
      "LC and SC",
      "BNC and F-type",
      "RJ-45 and RJ-11",
      "DB-9 and USB-C"
    ],
    "answer": 0,
    "explanation": "LC (Lucent Connector) and SC (Subscriber Connector) are the most common fiber optic connectors on SFP transceivers and fiber patch panels."
  },
  {
    "id": "CCST-3.4",
    "domain": "ccst-endpoints",
    "objective": "3.2",
    "prompt": "How do Wi-Fi (IEEE 802.11) and cellular networks (4G/5G) differ in radio spectrum licensing?",
    "options": [
      "Both Wi-Fi and cellular use only unlicensed 2.4 GHz spectrum",
      "Wi-Fi uses unlicensed bands (2.4, 5, and 6 GHz); cellular uses licensed carrier spectrum",
      "Wi-Fi uses licensed spectrum; cellular uses unlicensed bands",
      "Wi-Fi operates over fiber while cellular operates over copper"
    ],
    "answer": 1,
    "explanation": "IEEE 802.11 Wi-Fi operates in unlicensed 2.4 GHz, 5 GHz, and 6 GHz bands, whereas cellular carriers purchase exclusive licensed spectrum from regulators."
  },
  {
    "id": "CCST-3.5",
    "domain": "ccst-endpoints",
    "objective": "3.2",
    "prompt": "Compared to 2.4 GHz Wi-Fi, what is a key characteristic of the 5 GHz and 6 GHz Wi-Fi bands?",
    "options": [
      "Higher data rates and less crowding, but shorter range through walls",
      "Complete immunity to wall attenuation",
      "Longer range through concrete walls, but slower maximum speeds",
      "Only three non-overlapping channels worldwide"
    ],
    "answer": 0,
    "explanation": "Higher frequencies (5 GHz and 6 GHz) offer wider channels and less interference than 2.4 GHz, but their signals attenuate faster through walls and floors."
  },
  {
    "id": "CCST-3.6",
    "domain": "ccst-endpoints",
    "objective": "3.3",
    "prompt": "Smart thermostats, badge readers, and IP security cameras connected to a building network are best classified as which type of endpoint?",
    "options": [
      "Distribution switches",
      "Patch panels",
      "IoT (Internet of Things) devices",
      "Core routers"
    ],
    "answer": 2,
    "explanation": "IoT devices are specialized network-connected sensors, cameras, and appliances that often lack a full desktop OS and are best placed on an isolated VLAN."
  },
  {
    "id": "CCST-3.7",
    "domain": "ccst-endpoints",
    "objective": "3.3",
    "prompt": "An office desk IP phone plugs into a switch port and powers on without a separate wall power adapter. What technology makes this possible?",
    "options": [
      "PoE (Power over Ethernet)",
      "DHCP Relay",
      "Bluetooth Low Energy",
      "NAT (Network Address Translation)"
    ],
    "answer": 0,
    "explanation": "Power over Ethernet (PoE, IEEE 802.3af/at/bt) delivers DC power and data over the same twisted-pair Ethernet cable to IP phones, APs, and cameras."
  },
  {
    "id": "CCST-3.8",
    "domain": "ccst-endpoints",
    "objective": "3.4",
    "prompt": "Which command displays the IP address, subnet mask, default gateway, and DNS servers on a Windows workstation?",
    "options": [
      "show ip interface brief",
      "traceroute -a",
      "ipconfig /all",
      "nslookup /all"
    ],
    "answer": 2,
    "explanation": "On Windows, ipconfig shows basic IPv4/IPv6 settings and ipconfig /all adds MAC address, DHCP server, lease times, and DNS servers."
  },
  {
    "id": "CCST-3.9",
    "domain": "ccst-endpoints",
    "objective": "3.4",
    "prompt": "On a modern Linux workstation, which command is used to view IP addresses assigned to network interfaces?",
    "options": [
      "show run",
      "ipconfig /all",
      "ip addr (or ifconfig on older systems)",
      "netsh wlan show"
    ],
    "answer": 2,
    "explanation": "Linux uses ip addr (part of iproute2) to display interface IP addresses; older Linux and macOS systems also support ifconfig."
  },
  {
    "id": "CCST-3.10",
    "domain": "ccst-endpoints",
    "objective": "3.4",
    "prompt": "When connecting a mobile phone or laptop to a new office Wi-Fi network, which settings are typically required?",
    "options": [
      "Console baud rate, parity, and stop bits",
      "Subnet broadcast address and MAC table timeout",
      "OSPF area ID and router ID",
      "SSID, security/WPA mode, and passphrase or user credentials"
    ],
    "answer": 3,
    "explanation": "A wireless client needs the network name (SSID), matching security/WPA mode (e.g., WPA2/WPA3-Personal or Enterprise), and the passphrase or 802.1X credentials."
  },
  {
    "id": "CCST-3.11",
    "domain": "ccst-endpoints",
    "objective": "3.1",
    "prompt": "Where are coaxial F-type connectors and RJ-11 connectors most commonly used in small-office and home networks?",
    "options": [
      "RJ-11 connects coaxial cable; F-type connects Cisco console ports",
      "F-type coaxial connects fiber SFP ports; RJ-11 connects 10-Gigabit switch uplinks",
      "Both F-type and RJ-11 are standard Cat6 Ethernet patch connectors",
      "F-type coaxial connects cable broadband modems/TV; RJ-11 connects analog phone and DSL lines"
    ],
    "answer": 3,
    "explanation": "Cable internet providers deliver service over coaxial cable with threaded F-type connectors, while narrower RJ-11 connectors are used for analog telephone and DSL lines."
  },
  {
    "id": "CCST-3.12",
    "domain": "ccst-endpoints",
    "objective": "3.1",
    "prompt": "When choosing between UTP (Unshielded Twisted Pair) and STP (Shielded Twisted Pair) copper Ethernet cable, what is the main advantage of STP?",
    "options": [
      "Added metallic foil or braid shielding reduces electromagnetic interference (EMI) in noisy environments",
      "STP uses light pulses instead of electrical signals",
      "STP extends copper Ethernet distance to 10 kilometers",
      "STP does not require RJ-45 connectors"
    ],
    "answer": 0,
    "explanation": "STP wraps twisted copper pairs in foil or braided shielding to protect against external electromagnetic and radio-frequency interference (EMI/RFI), whereas UTP relies on pair twisting alone."
  },
  {
    "id": "CCST-3.13",
    "domain": "ccst-endpoints",
    "objective": "3.2",
    "prompt": "Users on a 2.4 GHz Wi-Fi network report frequent drops whenever the breakroom microwave runs or near thick concrete walls. What are these examples of?",
    "options": [
      "DNS cache poisoning",
      "MAC address table overflow",
      "IPv4 subnet mask mismatches",
      "Wireless interference and physical signal attenuation"
    ],
    "answer": 3,
    "explanation": "2.4 GHz Wi-Fi shares unlicensed spectrum with microwave ovens, cordless phones, and Bluetooth devices (causing RF interference), and dense materials like concrete or metal attenuate wireless signals."
  },
  {
    "id": "CCST-3.14",
    "domain": "ccst-endpoints",
    "objective": "3.3",
    "prompt": "Why are shared office endpoints like a network printer or local file server usually assigned a static IP address or DHCP reservation?",
    "options": [
      "So the device changes its IP address every hour for speed",
      "So client computers can reliably reach the printer or server at the same IP address every day",
      "Because printers and servers cannot use Ethernet cables",
      "Because static IP addresses bypass the need for a subnet mask"
    ],
    "answer": 1,
    "explanation": "Printers and servers provide ongoing services to other endpoints; a fixed IP (static or DHCP reservation) prevents client print queues and mapped drives from breaking when a lease renews."
  },
  {
    "id": "CCST-3.15",
    "domain": "ccst-endpoints",
    "objective": "3.4",
    "prompt": "How does a technician check the assigned IP address, router (default gateway), and DNS settings on an Apple iOS, Android, or macOS device?",
    "options": [
      "By running show ip interface brief on the phone",
      "Mobile operating systems cannot display their IP address",
      "By opening Windows Device Manager",
      "In Settings > Wi-Fi / Network details for the connected SSID (and on macOS, also via ifconfig or networksetup in Terminal)"
    ],
    "answer": 3,
    "explanation": "On iOS and Android, tapping the connected Wi-Fi network details shows IP, subnet mask, router/gateway, and DNS. On macOS, System Settings > Network or Terminal commands like ifconfig show the same details."
  },
  {
    "id": "CCST-3.16",
    "domain": "ccst-endpoints",
    "objective": "3.2",
    "prompt": "A field technician needs internet access from a van miles away from any office, while a stationary trading workstation in headquarters needs the lowest latency and most consistent speed. Which technologies fit best?",
    "options": [
      "Wired Ethernet for the van; Bluetooth PAN for the workstation",
      "2.4 GHz Wi-Fi for the van; cellular for the workstation",
      "Cellular (4G/5G) for the mobile van; wired Ethernet for the stationary headquarters workstation",
      "Rollover console cable for both devices"
    ],
    "answer": 2,
    "explanation": "Cellular networks provide wide-area mobile coverage over licensed spectrum, while wired Ethernet provides dedicated, full-duplex, low-latency connectivity without wireless contention."
  },
  {
    "id": "CCST-4.1",
    "domain": "ccst-infrastructure",
    "objective": "4.1",
    "prompt": "On a Cisco Catalyst switch, a port status LED is blinking green. What does this normally indicate?",
    "options": [
      "The port is administratively shut down",
      "Link is up and the port is actively sending or receiving traffic",
      "The port has a hardware fault or is blocked by STP",
      "The switch has lost power"
    ],
    "answer": 1,
    "explanation": "Solid green indicates a link is present; blinking green indicates link activity (traffic passing). Off means no link/shutdown, and amber typically indicates a fault or STP blocking state."
  },
  {
    "id": "CCST-4.2",
    "domain": "ccst-infrastructure",
    "objective": "4.1",
    "prompt": "A remote engineer asks you to check port Gi0/12 on a Cisco switch and you report the port LED is solid amber. What is the most likely state?",
    "options": [
      "The port is blocked (for example by STP) or experiencing a link fault",
      "The port is transferring Gigabit traffic normally",
      "The port is delivering PoE power normally",
      "The cable is unplugged"
    ],
    "answer": 0,
    "explanation": "On Cisco switches, an amber port LED commonly indicates the port is blocked by Spanning Tree Protocol, err-disabled, or has a fault."
  },
  {
    "id": "CCST-4.3",
    "domain": "ccst-infrastructure",
    "objective": "4.2",
    "prompt": "A network diagram shows Switch1 port Gi0/24 connecting to Router1 port Gi0/0 in the same rack. Which cable should the technician attach?",
    "options": [
      "A coaxial F-connector cable",
      "A standard Ethernet patch cable (Cat5e/Cat6 RJ-45)",
      "A DB-9 serial rollover cable",
      "An RJ-11 telephone cord"
    ],
    "answer": 1,
    "explanation": "GigabitEthernet copper ports (Gi0/24 to Gi0/0) inside a rack are connected with a straight-through Cat5e or Cat6 Ethernet patch cable."
  },
  {
    "id": "CCST-4.4",
    "domain": "ccst-infrastructure",
    "objective": "4.3",
    "prompt": "Which port on a Cisco router or switch is typically color-coded light blue and used for out-of-band initial CLI configuration?",
    "options": [
      "Console port",
      "SFP uplink port",
      "WAN coaxial port",
      "Auxiliary PoE port"
    ],
    "answer": 0,
    "explanation": "Cisco’s light-blue Console port (RJ-45 or USB mini-B/USB-C) provides direct serial CLI access even when no IP address or network connectivity is configured."
  },
  {
    "id": "CCST-4.5",
    "domain": "ccst-infrastructure",
    "objective": "4.3",
    "prompt": "What is the purpose of an SFP (Small Form-Factor Pluggable) slot on a network switch?",
    "options": [
      "Supplies AC mains power to the rack",
      "Accepts interchangeable fiber or copper transceiver modules for uplinks",
      "Provides direct console keyboard input",
      "Stores backups of Windows client files"
    ],
    "answer": 1,
    "explanation": "SFP/SFP+ cages accept hot-swappable transceivers (multimode fiber, single-mode fiber, or copper) so a switch can adapt to different uplink media and distances."
  },
  {
    "id": "CCST-4.6",
    "domain": "ccst-infrastructure",
    "objective": "4.4",
    "prompt": "A host at 192.168.10.25/24 needs to send a packet to 10.50.1.8. Where does the host send the frame first?",
    "options": [
      "To the switch console port",
      "To the local DNS server",
      "Directly to 10.50.1.8 via ARP",
      "To its configured default gateway (router)"
    ],
    "answer": 3,
    "explanation": "Because 10.50.1.8 is on a remote network (outside 192.168.10.0/24), the host forwards the frame to the MAC address of its default gateway."
  },
  {
    "id": "CCST-4.7",
    "domain": "ccst-infrastructure",
    "objective": "4.4",
    "prompt": "How does a Layer 3 switch differ from a standard Layer 2 switch?",
    "options": [
      "A Layer 3 switch has only two Ethernet ports",
      "A Layer 3 switch only works with wireless clients",
      "A Layer 3 switch cannot learn MAC addresses",
      "A Layer 3 switch can perform IP routing between VLANs in addition to Layer 2 switching"
    ],
    "answer": 3,
    "explanation": "A Layer 3 (multilayer) switch forwards frames by MAC address within a VLAN and also routes IP packets between VLANs/subnets in hardware."
  },
  {
    "id": "CCST-4.8",
    "domain": "ccst-infrastructure",
    "objective": "4.5",
    "prompt": "How does a Layer 2 Ethernet switch learn which devices are connected to each of its ports?",
    "options": [
      "By reading the hostname from the cable jacket",
      "By reading the source MAC address of every incoming frame and recording the port",
      "By querying a public DNS server for each port",
      "By broadcasting an IP routing table every 30 seconds"
    ],
    "answer": 1,
    "explanation": "A switch builds its MAC address table dynamically by inspecting the source MAC address of frames arriving on each port."
  },
  {
    "id": "CCST-4.9",
    "domain": "ccst-infrastructure",
    "objective": "4.5",
    "prompt": "What happens when a switch receives a unicast frame whose destination MAC address is not yet in its MAC address table?",
    "options": [
      "It forwards the frame only to the console port",
      "It floods the frame out all other ports in the same VLAN",
      "It drops the frame silently and shuts down the port",
      "It sends an ICMP unreachable reply to the sender"
    ],
    "answer": 1,
    "explanation": "An unknown unicast frame is flooded out every port in the same VLAN except the port it arrived on, until the destination replies and its MAC is learned."
  },
  {
    "id": "CCST-4.10",
    "domain": "ccst-infrastructure",
    "objective": "4.5",
    "prompt": "Why do network administrators separate office PCs, IP phones, and guest Wi-Fi into different VLANs on the same switches?",
    "options": [
      "To eliminate the need for IP addresses on hosts",
      "To convert Ethernet switches into hubs",
      "To increase the physical length limit of Cat6 copper cable beyond 100 meters",
      "To logically segment Layer 2 broadcast domains and isolate traffic for security and performance"
    ],
    "answer": 3,
    "explanation": "VLANs divide a physical switch into separate Layer 2 broadcast domains so different groups (voice, data, guest, IoT) are isolated without buying separate switches."
  },
  {
    "id": "CCST-4.11",
    "domain": "ccst-infrastructure",
    "objective": "4.1",
    "prompt": "You plug a workstation into switch port Gi0/5, and the port status LED stays completely off. What does an unlit port LED indicate?",
    "options": [
      "The port is operating at maximum Gigabit speed",
      "The port is actively forwarding traffic",
      "The port is supplying PoE+ power",
      "No Layer 1 link is detected (unplugged/faulty cable, powered-off endpoint, or administratively shut down port)"
    ],
    "answer": 3,
    "explanation": "An off/unlit link LED means no physical link is established — check that both ends of the cable are seated, the cable is good, the endpoint is powered on, and the switch port is not shut down."
  },
  {
    "id": "CCST-4.12",
    "domain": "ccst-infrastructure",
    "objective": "4.2",
    "prompt": "In an equipment rack, what is the primary purpose of a patch panel and a UPS (Uninterruptible Power Supply)?",
    "options": [
      "The patch panel routes IP packets between VLANs; the UPS assigns DHCP leases",
      "The patch panel amplifies Wi-Fi signals; the UPS converts copper to fiber",
      "The patch panel terminates structured wall-jack cabling cleanly for easy patching; the UPS provides battery backup and surge protection during power loss",
      "Both devices are used only for console CLI access"
    ],
    "answer": 2,
    "explanation": "Patch panels organize permanent horizontal cable runs so technicians only move short patch cords, while a UPS keeps switches and routers powered through brief outages and protects against surges."
  },
  {
    "id": "CCST-4.13",
    "domain": "ccst-infrastructure",
    "objective": "4.3",
    "prompt": "What are the USB port and legacy Serial port on a Cisco router commonly used for?",
    "options": [
      "Both USB and serial ports are used exclusively for Wi-Fi antennas",
      "USB ports supply PoE to desk phones; serial ports connect 10G fiber optics",
      "USB ports are used for flash storage (IOS images/configs) or USB console access; serial ports connect legacy WAN circuits",
      "Serial ports connect local PCs in a LAN; USB ports replace Ethernet uplinks"
    ],
    "answer": 2,
    "explanation": "Cisco devices include USB Type-A ports for external flash drives (copying configs/IOS images) and USB mini-B/USB-C console ports, while serial ports connect legacy point-to-point WAN links."
  },
  {
    "id": "CCST-4.14",
    "domain": "ccst-infrastructure",
    "objective": "4.4",
    "prompt": "How does a PC send traffic differently to a device on the same local network versus a device on a remote network?",
    "options": [
      "It sends all traffic directly to the destination MAC regardless of subnet",
      "For a local IP, it ARPs for the destination’s MAC and sends directly; for a remote IP, it sends the frame to its default gateway’s MAC address",
      "For a local IP, it sends to the default gateway; for a remote IP, it broadcasts to all switches",
      "It uses DNS to find the MAC address of remote servers"
    ],
    "answer": 1,
    "explanation": "Using its subnet mask, the host checks if the destination is local (same subnet → direct Layer 2 delivery via ARP) or remote (different subnet → forward frame to the default gateway router)."
  },
  {
    "id": "CCST-4.15",
    "domain": "ccst-infrastructure",
    "objective": "4.5",
    "prompt": "What does MAC address filtering do on a switch port or wireless access point?",
    "options": [
      "Translates private IPv4 addresses into a public IP address",
      "Permits or denies network access based on the hardware MAC address of the connecting device",
      "Automatically assigns VLAN numbers based on hostname",
      "Encrypts IP packets between two routers over the internet"
    ],
    "answer": 1,
    "explanation": "MAC address filtering checks a device’s Layer 2 hardware address against an allowlist or blocklist to restrict which endpoints can connect to a port or WLAN."
  },
  {
    "id": "CCST-4.16",
    "domain": "ccst-infrastructure",
    "objective": "4.2",
    "prompt": "Following a small-office network diagram, what is the standard physical order of devices from the ISP line to office desktop PCs?",
    "options": [
      "ISP line → Desktop PC → Switch → Router → Modem",
      "ISP line → Modem → Router (WAN to LAN) → Switch → Desktop PCs",
      "ISP line → Router LAN → Desktop PC → Modem → Switch",
      "ISP line → Switch → Patch panel → Modem → Router"
    ],
    "answer": 1,
    "explanation": "The ISP circuit terminates at the modem, which connects to the router’s WAN port; the router’s LAN port connects to a switch, which fans out Ethernet ports to office endpoints."
  },
  {
    "id": "CCST-5.1",
    "domain": "ccst-diagnosing",
    "objective": "5.1",
    "prompt": "After resolving a network outage for a user, what is the final best-practice step in help desk troubleshooting?",
    "options": [
      "Delete the ticket immediately so the queue stays empty",
      "Skip documentation if the problem was a loose cable",
      "Reboot every switch in the building to clear logs",
      "Document the root cause, resolution steps, and findings in the ticket"
    ],
    "answer": 3,
    "explanation": "Accurate, complete ticket documentation builds a knowledge base, helps spot recurring issues, and gives other technicians context if the problem returns."
  },
  {
    "id": "CCST-5.2",
    "domain": "ccst-diagnosing",
    "objective": "5.1",
    "prompt": "Three help desk tickets arrive at the same time: (A) one user’s desk phone volume is low, (B) an entire floor of 80 users has no network access, and (C) a user wants a new mouse. Which should be prioritized first?",
    "options": [
      "Ticket A — whichever arrived first by timestamp",
      "Ticket B — the floor-wide outage affecting 80 users",
      "Ticket C — quickest to close",
      "All three have identical priority"
    ],
    "answer": 1,
    "explanation": "Help desk prioritization weighs scope and business impact first: an outage affecting an entire floor takes precedence over single-user minor requests."
  },
  {
    "id": "CCST-5.3",
    "domain": "ccst-diagnosing",
    "objective": "5.2",
    "prompt": "An engineer asks you to capture traffic on a workstation using Wireshark and email the capture for analysis. Which file format is standard for saving packet captures?",
    "options": [
      ".iso",
      ".docx",
      ".pcap / .pcapng",
      ".exe"
    ],
    "answer": 2,
    "explanation": "Wireshark saves captured network frames in .pcap or .pcapng format so another analyst can open and inspect the exact packets later."
  },
  {
    "id": "CCST-5.4",
    "domain": "ccst-diagnosing",
    "objective": "5.3",
    "prompt": "A user can ping 8.8.8.8 successfully, but cannot open websites by domain name (such as cisco.com). Which diagnostic command best tests name resolution?",
    "options": [
      "nslookup cisco.com",
      "show mac address-table",
      "arp -a",
      "ping 127.0.0.1"
    ],
    "answer": 0,
    "explanation": "When IP connectivity works but domain names fail, DNS is the likely culprit. nslookup queries the configured DNS server to verify name resolution."
  },
  {
    "id": "CCST-5.5",
    "domain": "ccst-diagnosing",
    "objective": "5.3",
    "prompt": "A technician pings a live web server and gets \"Request timed out\", even though the website loads normally in a browser. What is the most likely reason?",
    "options": [
      "DNS is completely down",
      "Ethernet cabling is disconnected",
      "The workstation has no default gateway",
      "A firewall along the path or on the server is blocking ICMP Echo traffic"
    ],
    "answer": 3,
    "explanation": "Many firewalls block ICMP Echo Request/Reply (ping) while permitting TCP ports 80/443 (HTTP/HTTPS), so a failed ping does not always mean a host is offline."
  },
  {
    "id": "CCST-5.6",
    "domain": "ccst-diagnosing",
    "objective": "5.3",
    "prompt": "Which command displays each router hop along the path from your workstation to a remote destination?",
    "options": [
      "nslookup",
      "show version",
      "ipconfig /flushdns",
      "tracert (Windows) / traceroute (Linux & macOS)"
    ],
    "answer": 3,
    "explanation": "tracert (Windows) and traceroute (Linux/macOS/Cisco IOS) increment TTL values to reveal each Layer 3 hop and pinpoint where packets stop."
  },
  {
    "id": "CCST-5.7",
    "domain": "ccst-diagnosing",
    "objective": "5.4",
    "prompt": "Why should administrators use SSH instead of Telnet when connecting remotely to a Cisco router CLI?",
    "options": [
      "Telnet does not support IPv4",
      "SSH encrypts credentials and commands; Telnet sends everything in plaintext",
      "Telnet is only for graphical Windows desktops",
      "SSH works without an IP address on the router"
    ],
    "answer": 1,
    "explanation": "SSH (TCP port 22) encrypts the entire remote CLI session, whereas Telnet (TCP port 23) transmits usernames, passwords, and commands in clear text."
  },
  {
    "id": "CCST-5.8",
    "domain": "ccst-diagnosing",
    "objective": "5.4",
    "prompt": "Which tool or platform lets an IT team monitor and configure branch switches and access points centrally through a web dashboard without SSHing into each box?",
    "options": [
      "Cloud-managed networking (such as Cisco Meraki)",
      "A rollover console cable",
      "Wireshark",
      "ping"
    ],
    "answer": 0,
    "explanation": "Cloud-managed network platforms like Cisco Meraki let technicians view status, troubleshoot clients, and push configs across sites from a browser dashboard."
  },
  {
    "id": "CCST-5.9",
    "domain": "ccst-diagnosing",
    "objective": "5.5",
    "prompt": "Which Cisco IOS command gives a quick one-line-per-interface table of IP addresses and Layer 1/Layer 2 status?",
    "cli": "Router# ???\nInterface              IP-Address      OK? Method Status                Protocol\nGigabitEthernet0/0     192.168.1.1     YES manual up                    up\nGigabitEthernet0/1     unassigned      YES unset  administratively down down",
    "options": [
      "show running-config",
      "show ip interface brief",
      "show version",
      "show cdp neighbors"
    ],
    "answer": 1,
    "explanation": "show ip interface brief is the fastest way to verify interface IP addresses along with Status (Layer 1) and Protocol (Layer 2) states."
  },
  {
    "id": "CCST-5.10",
    "domain": "ccst-diagnosing",
    "objective": "5.5",
    "prompt": "Which Cisco IOS command shows directly connected Cisco switches and routers along with the local and remote ports they are plugged into?",
    "options": [
      "show ip route",
      "show mac address-table",
      "show cdp neighbors",
      "show inventory"
    ],
    "answer": 2,
    "explanation": "show cdp neighbors lists directly attached Cisco devices, their device IDs, local interface, platform, and remote port ID — ideal for verifying cabling."
  },
  {
    "id": "CCST-5.11",
    "domain": "ccst-diagnosing",
    "objective": "5.1",
    "prompt": "A user calls saying \"the network is broken.\" Before changing any device settings, what should a help desk technician do first according to troubleshooting best practices?",
    "options": [
      "Gather information (who is affected, exact symptoms, what recently changed) and follow company policies and procedures",
      "Reboot the core switch during business hours",
      "Close the ticket and ask the user to call back tomorrow",
      "Factory-reset the user’s workstation immediately"
    ],
    "answer": 0,
    "explanation": "Structured troubleshooting begins with gathering facts, scoping the problem (one user vs many), identifying recent changes, and following documented policies before making changes."
  },
  {
    "id": "CCST-5.12",
    "domain": "ccst-diagnosing",
    "objective": "5.2",
    "prompt": "Why does a network technician run a packet analyzer such as Wireshark while reproducing a connectivity problem?",
    "options": [
      "To capture and inspect live packet headers, protocols, and responses to see exactly where communication fails or is blocked",
      "To permanently replace the office firewall",
      "To assign static IP addresses to switches",
      "To increase the physical link speed of an Ethernet cable"
    ],
    "answer": 0,
    "explanation": "A packet analyzer captures raw frames on the wire so technicians can verify whether requests (like DNS, DHCP, or TCP handshakes) are leaving the host and whether replies return."
  },
  {
    "id": "CCST-5.13",
    "domain": "ccst-diagnosing",
    "objective": "5.3",
    "prompt": "A workstation cannot reach the internet. The technician runs \"ping 127.0.0.1\" (succeeds) and then pings the default gateway (fails). What does this narrow the problem down to?",
    "options": [
      "The workstation’s TCP/IP software stack is corrupted",
      "The local TCP/IP stack works, so the fault is between the workstation NIC/cable/Wi-Fi and the local gateway",
      "The remote website is blocking ICMP",
      "Only the external DNS server is down"
    ],
    "answer": 1,
    "explanation": "A successful ping to 127.0.0.1 confirms the local TCP/IP stack is healthy. Failing to reach the default gateway points to a local link, cable, Wi-Fi, VLAN, or IP configuration issue."
  },
  {
    "id": "CCST-5.14",
    "domain": "ccst-diagnosing",
    "objective": "5.4",
    "prompt": "Which tool is used to open a graphical remote desktop session to a Windows PC, and which tool is used to connect to a Cisco Console or SSH CLI?",
    "options": [
      "SNMP for Windows GUI; nslookup for SSH sessions",
      "Telnet for Windows GUI; Wireshark for Console cabling",
      "TFTP for Windows GUI; DHCP for Console access",
      "RDP (Remote Desktop Protocol, TCP 3389) for Windows GUI; a terminal emulator (such as PuTTY or Tera Term) for Console/SSH"
    ],
    "answer": 3,
    "explanation": "RDP provides graphical remote control of Windows hosts (TCP 3389), while terminal emulators like PuTTY, Tera Term, or SecureCRT connect to serial Console ports and SSH sessions."
  },
  {
    "id": "CCST-5.15",
    "domain": "ccst-diagnosing",
    "objective": "5.4",
    "prompt": "How do a Network Management System (NMS) and automation scripts help IT teams collect data about network devices?",
    "options": [
      "An NMS is only for home printers; scripts only edit Word documents",
      "An NMS replaces Ethernet switches; scripts replace physical patch cables",
      "An NMS continuously monitors device health, metrics, and alerts centrally; scripts automate repetitive show-command collection across many devices",
      "Both tools work only when devices are powered off"
    ],
    "answer": 2,
    "explanation": "NMS platforms poll devices (e.g., via SNMP/telemetry) for uptime, traffic, and alerts, while scripts (Python/CLI scripts) quickly collect diagnostic output across dozens of devices."
  },
  {
    "id": "CCST-5.16",
    "domain": "ccst-diagnosing",
    "objective": "5.5",
    "prompt": "In the Cisco IOS CLI, what is the difference between the \"Switch>\" and \"Switch#\" prompts, and which keys provide command help and auto-complete?",
    "options": [
      "\"Switch>\" is Privileged EXEC and \"Switch#\" is User EXEC; \"F1\" auto-completes commands",
      "\"Switch#\" means the switch is offline; \"Ctrl+Alt+Del\" shows help",
      "\"Switch>\" is User EXEC (limited view) and \"Switch#\" is Privileged EXEC (full show/admin commands); \"?\" shows help and \"Tab\" auto-completes commands",
      "Both prompts have identical permissions; \"Esc\" shows command help"
    ],
    "answer": 2,
    "explanation": "User EXEC (>) allows basic monitoring; typing \"enable\" enters Privileged EXEC (#) with higher privilege level. Typing \"?\" displays context-sensitive help, and pressing Tab completes unambiguous keywords."
  },
  {
    "id": "CCST-5.17",
    "domain": "ccst-diagnosing",
    "objective": "5.5",
    "prompt": "An engineer asks you to check the IOS software version, serial numbers of installed hardware modules, and stack members on a Cisco switch. Which show commands provide this?",
    "options": [
      "tracert, nslookup, and show arp",
      "show ip route, show cdp neighbors, and ping",
      "show version, show inventory, and show switch",
      "show mac address-table and ipconfig"
    ],
    "answer": 2,
    "explanation": "show version displays IOS version, uptime, and model; show inventory lists hardware PIDs and serial numbers (including SFPs); show switch displays switch stack member status and roles."
  },
  {
    "id": "CCST-5.18",
    "domain": "ccst-diagnosing",
    "objective": "5.5",
    "prompt": "Which Cisco IOS commands display the active configuration, the routing table, learned Layer 2 MAC addresses, and per-port speed/duplex/VLAN status?",
    "cli": "Switch# show running-config\nSwitch# show ip route\nSwitch# show mac address-table\nSwitch# show interface status",
    "options": [
      "show cdp neighbors (active config), nslookup (routes), and ip addr (port details)",
      "show run (active config), show ip route (routes), show mac address-table (MAC-to-port map), and show interface / show interface status (port details)",
      "All four outputs are shown only by ipconfig /all",
      "show version (active config), show switch (routes), show inventory (MAC map), and ping (port details)"
    ],
    "answer": 1,
    "explanation": "show run displays the active config, show ip route shows the IP routing table, show mac address-table maps MACs to switch ports, and show interface / show interface status reveals link status, speed, duplex, errors, and VLANs."
  },
  {
    "id": "CCST-6.1",
    "domain": "ccst-security",
    "objective": "6.1",
    "prompt": "How does a network firewall control traffic moving between an internal LAN and the internet?",
    "options": [
      "By automatically assigning DHCP leases to printers",
      "By replacing MAC addresses on every Ethernet frame",
      "By boosting Wi-Fi signal strength across floors",
      "By evaluating traffic against permit and deny rules based on IP addresses, ports, and protocols"
    ],
    "answer": 3,
    "explanation": "Firewalls inspect packets and sessions against ordered permit/deny rules (matching IPs, ports, and protocols) to block unauthorized traffic."
  },
  {
    "id": "CCST-6.2",
    "domain": "ccst-security",
    "objective": "6.2",
    "prompt": "In the CIA security triad, which principle ensures that sensitive data can only be read by authorized people (typically using encryption)?",
    "options": [
      "Confidentiality",
      "Integrity",
      "Availability",
      "Accounting"
    ],
    "answer": 0,
    "explanation": "Confidentiality prevents unauthorized disclosure (using encryption and access controls). Integrity ensures data is unaltered; Availability ensures systems remain accessible."
  },
  {
    "id": "CCST-6.3",
    "domain": "ccst-security",
    "objective": "6.2",
    "prompt": "In AAA security, what does the second \"A\" (Authorization) determine?",
    "options": [
      "What resources, commands, or actions an authenticated user is permitted to access",
      "Logging every command the user ran for auditing",
      "Encrypting the user’s Wi-Fi connection",
      "Who the user is by verifying a username and password"
    ],
    "answer": 0,
    "explanation": "Authentication verifies identity (\"who are you?\"), Authorization defines permissions (\"what are you allowed to do?\"), and Accounting logs activity (\"what did you do?\")."
  },
  {
    "id": "CCST-6.4",
    "domain": "ccst-security",
    "objective": "6.2",
    "prompt": "A user signs in with a password and then approves a one-time code on their phone authenticator app. Which security control is this?",
    "options": [
      "MAC address filtering",
      "Static NAT",
      "Port mirroring",
      "MFA (Multi-Factor Authentication)"
    ],
    "answer": 3,
    "explanation": "Multi-Factor Authentication (MFA) requires two or more distinct factors — such as something you know (password) plus something you have (phone/token)."
  },
  {
    "id": "CCST-6.5",
    "domain": "ccst-security",
    "objective": "6.2",
    "prompt": "An employee receives an urgent email pretending to be from IT asking them to click a link and enter their corporate password on a lookalike web page. What type of attack is this?",
    "options": [
      "VLAN hopping",
      "Denial of Service (DoS)",
      "ARP poisoning",
      "Phishing"
    ],
    "answer": 3,
    "explanation": "Phishing is a social-engineering attack that uses deceptive emails or messages to trick users into revealing credentials or installing malware."
  },
  {
    "id": "CCST-6.6",
    "domain": "ccst-security",
    "objective": "6.2",
    "prompt": "An attacker floods a company’s public web server with millions of fake requests so legitimate customers cannot load the site. Which CIA pillar is directly targeted?",
    "options": [
      "Non-repudiation",
      "Availability (via a Denial of Service attack)",
      "Confidentiality",
      "Integrity"
    ],
    "answer": 1,
    "explanation": "A Denial of Service (DoS/DDoS) attack overwhelms bandwidth or server resources to disrupt Availability for legitimate users."
  },
  {
    "id": "CCST-6.7",
    "domain": "ccst-security",
    "objective": "6.2",
    "prompt": "Which centralized identity database is commonly used in enterprise Windows networks to manage user accounts, passwords, and group permissions?",
    "options": [
      "Patch panel",
      "Wireshark",
      "TFTP server",
      "Active Directory"
    ],
    "answer": 3,
    "explanation": "Microsoft Active Directory is an enterprise directory/identity store used to authenticate users and enforce authorization policies across computers and services."
  },
  {
    "id": "CCST-6.8",
    "domain": "ccst-security",
    "objective": "6.3",
    "prompt": "When securing a modern home or small-office Wi-Fi router, which wireless security protocol provides the strongest protection?",
    "options": [
      "WPA (TKIP)",
      "WEP",
      "Open (no authentication)",
      "WPA3"
    ],
    "answer": 3,
    "explanation": "WPA3 is the newest and strongest Wi-Fi security standard, replacing WPA2 with stronger handshake protection (SAE) and improved encryption. WEP and original WPA are obsolete."
  },
  {
    "id": "CCST-6.9",
    "domain": "ccst-security",
    "objective": "6.2",
    "prompt": "Why is a VPN (Virtual Private Network) recommended when a remote employee connects to company resources over public hotel Wi-Fi?",
    "options": [
      "It creates an encrypted tunnel over the untrusted network to protect company traffic",
      "It replaces the need for user passwords",
      "It increases the hotel Wi-Fi’s physical bandwidth",
      "It disables the laptop’s firewall for faster access"
    ],
    "answer": 0,
    "explanation": "A VPN encrypts all traffic between the remote device and the corporate gateway, preventing eavesdropping on untrusted public Wi-Fi."
  },
  {
    "id": "CCST-6.10",
    "domain": "ccst-security",
    "objective": "6.2",
    "prompt": "Which practice creates the strongest user password against brute-force and dictionary attacks?",
    "options": [
      "A long, unique passphrase combining uppercase, lowercase, numbers, and symbols",
      "The company name followed by the current year",
      "A short 6-character word that is reused on every website",
      "Writing the default router password on a sticky note"
    ],
    "answer": 0,
    "explanation": "Length and uniqueness are the strongest defenses against guessing and credential-stuffing attacks, combined with mixed character types and MFA."
  },
  {
    "id": "CCST-6.11",
    "domain": "ccst-security",
    "objective": "6.1",
    "prompt": "A corporate firewall rule list permits outbound TCP 443 (HTTPS) and denies TCP 23 (Telnet). What happens to a packet that does not match any explicit permit rule?",
    "options": [
      "It is redirected to the switch console port",
      "It is blocked by the firewall’s default implicit deny rule",
      "It is automatically permitted and encrypted",
      "It is converted into a DNS query"
    ],
    "answer": 1,
    "explanation": "Firewalls evaluate rules top-to-bottom and typically end with an implicit deny rule that drops any traffic not explicitly permitted."
  },
  {
    "id": "CCST-6.12",
    "domain": "ccst-security",
    "objective": "6.2",
    "prompt": "When you visit a bank website over HTTPS, what role does a digital certificate (issued by a trusted Certificate Authority) play?",
    "options": [
      "It assigns a private IPv4 address to the user’s laptop",
      "It stores the user’s Wi-Fi SSID and password on the router",
      "It replaces the need for a firewall on the network",
      "It verifies the web server’s identity and provides its public key so the browser can establish an encrypted TLS session"
    ],
    "answer": 3,
    "explanation": "Digital certificates bind a domain name to a public key and are signed by a trusted Certificate Authority (CA), preventing impersonation and enabling TLS encryption."
  },
  {
    "id": "CCST-6.13",
    "domain": "ccst-security",
    "objective": "6.2",
    "prompt": "How do a vulnerability, malware, and spam relate in foundational network security?",
    "options": [
      "A vulnerability is an antivirus tool; malware is a type of Ethernet cable",
      "A vulnerability is a weakness (such as unpatched software); spam is unsolicited bulk messaging that can deliver phishing or malware (malicious software) to exploit that weakness",
      "All three terms refer to physical fiber-optic cable breaks",
      "Spam is a firewall permit rule; malware is a Cisco show command"
    ],
    "answer": 1,
    "explanation": "Vulnerabilities are flaws or misconfigurations that attackers target. Spam floods inboxes and often serves as a delivery vehicle for phishing links and malware (viruses, ransomware, trojans)."
  },
  {
    "id": "CCST-6.14",
    "domain": "ccst-security",
    "objective": "6.2",
    "prompt": "In AAA and the CIA triad, which pair correctly matches Accounting and Integrity?",
    "options": [
      "Accounting keeps servers online; Integrity hides sensitive data from readers",
      "Accounting blocks spam emails; Integrity assigns DHCP addresses",
      "Accounting encrypts files; Integrity verifies who the user is at login",
      "Accounting logs what actions a user performed for auditing; Integrity ensures data has not been altered without authorization"
    ],
    "answer": 3,
    "explanation": "AAA Accounting tracks and logs user sessions and commands for auditing. CIA Integrity guarantees that data remains accurate and unmodified in transit or at rest."
  },
  {
    "id": "CCST-6.15",
    "domain": "ccst-security",
    "objective": "6.3",
    "prompt": "When configuring Wi-Fi security, what is the key difference between WPA2/WPA3-Personal and WPA2/WPA3-Enterprise?",
    "options": [
      "Personal only works on 6 GHz; Enterprise only works on 2.4 GHz",
      "Personal requires a RADIUS server; Enterprise uses no password at all",
      "Personal uses one shared passphrase (PSK) for all users; Enterprise authenticates each user individually against a central server (such as RADIUS/802.1X)",
      "Enterprise disables encryption to maximize speed"
    ],
    "answer": 2,
    "explanation": "WPA2/WPA3-Personal (PSK) is suited to homes and small offices using a shared passphrase, while Enterprise uses 802.1X/RADIUS so every employee signs in with unique credentials."
  },
  {
    "id": "CCST-6.16",
    "domain": "ccst-security",
    "objective": "6.3",
    "prompt": "Which set of actions best secures a newly installed home or small-office wireless router?",
    "options": [
      "Change the default admin login, enable WPA2-AES or WPA3 with a strong passphrase, update firmware, and place visitors on an isolated guest network",
      "Keep the factory admin password, enable WEP, and turn off the built-in firewall",
      "Disable encryption and rely solely on hiding the router behind a desk",
      "Use an open Wi-Fi network so users do not forget the passphrase"
    ],
    "answer": 0,
    "explanation": "Changing default management credentials, enforcing WPA2/WPA3 encryption with a strong passphrase, keeping firmware patched, and isolating guests are core wireless security best practices."
  }
];
