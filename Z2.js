function ipv4Parser(ip, subnet) {
    const ipOctets = ip.split('.').map(Number);
    const subnetOctets = subnet.split('.').map(Number);
    
    const network = ipOctets.map((o, i) => o & subnetOctets[i]).join('.');
    const host = ipOctets.map((o, i) => o & ~subnetOctets[i]).join('.');
    
    return [network, host];
}
