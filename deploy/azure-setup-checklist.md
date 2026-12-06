# Azure deployment & evidence checklist

Use this as a practical companion to the Cloud Computing Lab Assignment. Complete the tasks in the Azure portal and capture your own screenshots. Do not invent screenshots or metrics.

## A. Resource group and VM
- [ ] Create a Resource Group (example: `RG-CloudLab-Shayan`) and record region/date.
- [ ] Create Ubuntu Server 24.04 LTS VM with a low-cost/student-eligible size.
- [ ] Use SSH public-key authentication.
- [ ] Record VM name, size, image, administrator username, OS disk and public IP.
- [ ] Screenshot Resource Group and VM Overview/Configuration.

## B. Networking and security
- [ ] Identify VNet, subnet, NIC, public IP and NSG.
- [ ] Screenshot network topology/resource pages.
- [ ] NSG inbound: SSH TCP 22 restricted to your current public IP where practical.
- [ ] NSG inbound: HTTP TCP 80 allowed for the portfolio.
- [ ] Do not open unnecessary inbound ports.
- [ ] Screenshot NSG inbound rules.

## C. SSH and Linux
Connect from your local terminal:
```bash
ssh -i PATH_TO_PRIVATE_KEY AZURE_USERNAME@VM_PUBLIC_IP
```
Run and screenshot:
```bash
hostname
uname -a
ls
df -h
free -h
```

## D. Web deployment
On the VM:
```bash
sudo apt update
sudo apt install apache2 -y
sudo systemctl enable --now apache2
sudo systemctl status apache2 --no-pager
```
Upload the portfolio and publish to `/var/www/html` as described in README. Visit `http://VM_PUBLIC_IP` and capture the working page.

## E. Storage and monitoring
- [ ] Screenshot the VM Disks page showing OS disk, disk type/size, encryption information and temporary disk if shown.
- [ ] Open Azure Monitor / VM Insights / Metrics as available in your subscription.
- [ ] Observe CPU, network and disk activity while accessing the website or running commands.
- [ ] Capture the metrics view and note the observation period. Do not fabricate values.

## F. Shared responsibility notes
Azure manages physical datacenter, physical hosts and underlying infrastructure. The customer manages guest OS configuration, installed web server, application files, user access, data, patching choices and NSG configuration (within the shared service boundary).

## G. Cost and cleanup
- [ ] Review Cost Management and VM pricing for your region/size.
- [ ] Stop/deallocate the VM when not working.
- [ ] Remember disks/public IP and other retained resources may continue to incur charges depending on configuration.
- [ ] After evidence is saved, delete the Resource Group if no longer needed.
- [ ] Capture final cleanup state.

## Optional scale-out architecture
For a high-traffic event, explain a future architecture using Azure Load Balancer or Application Gateway, VM Scale Sets with autoscaling, health probes, NSGs, monitoring/alerts and a caching/data layer appropriate to the application. This static portfolio lab itself is intentionally deployed to one VM; do not claim it is already autoscaling.
