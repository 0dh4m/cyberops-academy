/**
 * Copyright (C) 2026 Adham Cherkaoui Eddeqaqi (0dh4m). All rights reserved.
 * Proprietary and confidential. Unauthorized copying or distribution is strictly prohibited.
 * Author: Adham Cherkaoui Eddeqaqi (0dh4m) <0dh4mm@gmail.com>
 * GitHub: https://github.com/0dh4m
 */

/**
 * CyberOps Academy - Subnetting Practice Bank
 * 50 IPv4 scenarios covering /8 to /32, private and public ranges.
 * The drill engine derives the question and the expected answer from
 * each { ip, cidr } pair, so no answer is duplicated in the data.
 */
const SubnettingDrills = [
  { id: "d01", ip: "192.168.1.130", cidr: 25 },
  { id: "d02", ip: "192.168.1.200", cidr: 26 },
  { id: "d03", ip: "192.168.10.45", cidr: 27 },
  { id: "d04", ip: "192.168.10.200", cidr: 28 },
  { id: "d05", ip: "192.168.10.66", cidr: 29 },
  { id: "d06", ip: "192.168.10.5", cidr: 30 },
  { id: "d07", ip: "10.0.0.130", cidr: 24 },
  { id: "d08", ip: "10.0.5.77", cidr: 22 },
  { id: "d09", ip: "10.1.2.3", cidr: 16 },
  { id: "d10", ip: "172.16.34.200", cidr: 20 },
  { id: "d11", ip: "172.16.5.9", cidr: 12 },
  { id: "d12", ip: "172.31.255.1", cidr: 12 },
  { id: "d13", ip: "192.168.100.100", cidr: 23 },
  { id: "d14", ip: "192.168.100.255", cidr: 23 },
  { id: "d15", ip: "203.0.113.45", cidr: 24 },
  { id: "d16", ip: "203.0.113.200", cidr: 26 },
  { id: "d17", ip: "198.51.100.10", cidr: 27 },
  { id: "d18", ip: "198.51.100.130", cidr: 28 },
  { id: "d19", ip: "8.8.8.8", cidr: 29 },
  { id: "d20", ip: "1.1.1.1", cidr: 30 },
  { id: "d21", ip: "192.0.2.15", cidr: 25 },
  { id: "d22", ip: "192.0.2.127", cidr: 26 },
  { id: "d23", ip: "192.0.2.128", cidr: 25 },
  { id: "d24", ip: "10.10.10.10", cidr: 8 },
  { id: "d25", ip: "10.20.30.40", cidr: 13 },
  { id: "d26", ip: "10.20.30.40", cidr: 14 },
  { id: "d27", ip: "10.20.30.40", cidr: 15 },
  { id: "d28", ip: "10.20.30.40", cidr: 17 },
  { id: "d29", ip: "10.20.30.40", cidr: 18 },
  { id: "d30", ip: "10.20.30.40", cidr: 19 },
  { id: "d31", ip: "10.20.30.40", cidr: 21 },
  { id: "d32", ip: "10.20.30.40", cidr: 23 },
  { id: "d33", ip: "192.168.0.1", cidr: 22 },
  { id: "d34", ip: "192.168.3.254", cidr: 22 },
  { id: "d35", ip: "192.168.4.1", cidr: 22 },
  { id: "d36", ip: "172.20.10.5", cidr: 28 },
  { id: "d37", ip: "172.20.10.250", cidr: 24 },
  { id: "d38", ip: "172.20.11.1", cidr: 23 },
  { id: "d39", ip: "10.255.255.254", cidr: 16 },
  { id: "d40", ip: "10.255.255.254", cidr: 12 },
  { id: "d41", ip: "192.168.200.200", cidr: 27 },
  { id: "d42", ip: "192.168.200.100", cidr: 26 },
  { id: "d43", ip: "192.168.200.50", cidr: 25 },
  { id: "d44", ip: "192.168.200.10", cidr: 28 },
  { id: "d45", ip: "192.168.200.5", cidr: 29 },
  { id: "d46", ip: "192.168.200.2", cidr: 30 },
  { id: "d47", ip: "100.64.0.1", cidr: 10 },
  { id: "d48", ip: "169.254.10.20", cidr: 16 },
  { id: "d49", ip: "192.168.50.1", cidr: 31 },
  { id: "d50", ip: "192.168.50.1", cidr: 32 }
];

window.SubnettingDrills = SubnettingDrills;
