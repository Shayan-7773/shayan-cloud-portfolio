# Cloud Computing Lab Report
## Deploying and Managing a Web Portfolio on Microsoft Azure

**Student:** Shayan  
**Roll No:** [Enter roll number]  
**Course:** Cloud Computing  
**Date:** [Enter date]

## 1. Introduction
State the purpose of the lab: deploying and managing an Ubuntu Linux virtual machine as an Infrastructure as a Service (IaaS) resource, configuring its network security, and hosting a static portfolio website using Apache.

## 2. Resource Group and VM Configuration
- Resource Group: [actual name]
- Region: [actual region]
- VM name / size: [actual values]
- Image: Ubuntu Server 24.04 LTS
- Authentication: SSH public key
- OS disk: [actual type and size]

**Insert screenshot:** Resource Group and VM configuration.

## 3. Networking Architecture
Describe the actual VNet, subnet, NIC, public IP and NSG associated with the VM. Explain the role of each resource.

**Insert architecture diagram and screenshot:** Network resources.

## 4. Network Security
Document actual inbound NSG rules. Explain TCP 22 for SSH and TCP 80 for HTTP. Mention source restrictions and least privilege.

**Insert screenshot:** NSG inbound security rules.

## 5. SSH and Linux Administration
Explain SSH and remote administration. Include the outputs/observations from `hostname`, `uname -a`, `ls`, `df -h` and `free -h`.

**Insert screenshot:** SSH session and commands.

## 6. Web Server Deployment
Describe Apache installation and service verification. Explain how the portfolio files were copied into `/var/www/html`.

**Website URL:** [actual public IP or domain]

**Insert screenshot:** Portfolio website running in a browser.

## 7. Storage
Record actual OS disk type, size, encryption and temporary disk information. Explain OS disk, data disk, persistent storage and temporary storage.

**Insert screenshot:** VM Disks page.

## 8. Monitoring
Describe the metrics actually inspected (CPU, network and disk activity), the observation period and what changed while testing the website.

**Insert screenshot:** Azure Monitor metrics.

## 9. Shared Responsibility
Explain that Azure is responsible for physical infrastructure, while the customer is responsible for guest OS, installed applications, configuration, access and application data.

## 10. Cost Management and Cleanup
Explain VM running costs, Stop versus Stop/Deallocate, and the cleanup steps actually completed. Record whether the Resource Group was deleted.

**Insert screenshot:** Final deallocated/deleted state.

## 11. Conclusion
Summarize what was learned about IaaS, Linux VM administration, networking, NSG security, Apache hosting, monitoring and cost management.

> Replace every bracketed field with your own observed values. Add your own screenshots. This template intentionally does not invent Azure resource IDs, prices, metrics or deployment evidence.
