# Shayan — Cloud-ready Portfolio

A responsive, interactive portfolio built with **plain HTML, CSS and JavaScript**. It has no npm dependencies, build step or framework requirement. It can run locally by opening `index.html`, or be hosted on an Ubuntu Azure VM using Apache.

> **Profile accuracy:** The portfolio uses the requested display name “Shayan”. Project entries are sample/concept/academic descriptions based on themes discussed in prior work. Keep the status labels honest and replace sample contact information before publishing.

## 1. Files

- `index.html` — page structure and content
- `styles.css` — responsive visual system, animations and light theme
- `app.js` — project filters, detail dialogs, theme toggle, mobile menu and interactive demo terminal
- `deploy/deploy-azure-vm.sh` — installs Apache and publishes this site on Ubuntu
- `deploy/000-default.conf` — Apache virtual host example
- `deploy/azure-architecture.svg` — architecture diagram
- `deploy/azure-setup-checklist.md` — cloud lab and evidence checklist
- `report/Cloud-Deployment-Report-Template.md` — report outline for the lab

## 2. Run locally (no dependencies)

1. Extract this ZIP.
2. Open the `shayan-cloud-portfolio` folder in VS Code.
3. Open `index.html` in a browser. For a local web server, install the VS Code **Live Server** extension and choose **Open with Live Server**.
4. Edit `index.html`, `styles.css` and `app.js` as needed.

There is no `npm install` step.

## 3. Personalize before publishing

Search the files for:
- `Shayan` — display name
- `hello@example.com` — replace with your real public contact email
- `Pakistan` / location text if you decide to add a location
- project descriptions and status labels — add only verified technologies, links, screenshots and outcomes

Do not publish private phone numbers, student IDs, private addresses or credentials.

## 4. Deploy to Azure VM (assignment-aligned)

This project is intentionally static. Apache serves the files directly, which keeps the VM resource-light and makes the deployment easy to understand.

### Azure portal resources

Create a Resource Group, then an Ubuntu Server 24.04 LTS VM using a low-cost/student-eligible size. Use SSH public-key authentication. Record the VM's public IP and the resource names. The VM networking should include a VNet, subnet, NIC, public IP and NSG.

Configure only these inbound rules for the lab:
- SSH TCP 22 — preferably restricted to **your current public IP**, not the whole Internet.
- HTTP TCP 80 — Internet access is expected for the public portfolio demo.

Do not expose ports 3000, 5000, 8000, 8080 or 3389. HTTPS (443) can be added later when a domain and TLS certificate are configured.

### Connect

From PowerShell or a terminal, use the username and key path you configured in Azure:

```bash
ssh -i PATH_TO_PRIVATE_KEY AZURE_USERNAME@VM_PUBLIC_IP
```

On the VM, run the assignment checks:

```bash
hostname
uname -a
ls
df -h
free -h
```

### Upload the site

From your **local computer**, open PowerShell in the extracted project folder. Replace the values:

```powershell
scp -i "PATH_TO_PRIVATE_KEY" -r .\* AZURE_USERNAME@VM_PUBLIC_IP:/tmp/shayan-portfolio/
```

If `/tmp/shayan-portfolio/` does not exist, create it first over SSH:

```bash
mkdir -p /tmp/shayan-portfolio
```

Then upload from the local terminal.

### Install Apache and publish

SSH into the VM, then run:

```bash
sudo apt update
sudo apt install apache2 -y
sudo systemctl enable --now apache2
sudo mkdir -p /var/www/html
sudo rm -f /var/www/html/index.html
sudo cp -r /tmp/shayan-portfolio/* /var/www/html/
sudo chown -R www-data:www-data /var/www/html
sudo systemctl status apache2 --no-pager
```

Open `http://VM_PUBLIC_IP` in your browser. You should see the portfolio.

You can also use the included deployment script after uploading the folder:

```bash
chmod +x /tmp/shayan-portfolio/deploy/deploy-azure-vm.sh
sudo /tmp/shayan-portfolio/deploy/deploy-azure-vm.sh /tmp/shayan-portfolio
```

### Update the site later

Edit the files locally, upload again, then copy the new files to `/var/www/html`. Apache normally serves static file changes immediately; hard-refresh your browser.

## 5. Security and cost checklist

- Restrict SSH source IP in the NSG whenever possible.
- Use SSH keys; do not enable password login unless your course explicitly requires it.
- Never put private keys, passwords, API keys or tokens in the website folder.
- Use a low-cost VM size eligible for your subscription.
- Stop/deallocate the VM when you are not using it. A normal OS shutdown may not deallocate the Azure compute allocation.
- Check the Cost Management blade and delete the lab Resource Group when the assignment is complete and evidence is saved.
- Remember: a public IP, disks and other resources may have separate charges depending on configuration and current Azure pricing.

## 6. Evidence to capture for the assignment

Follow `deploy/azure-setup-checklist.md`. The assignment expects screenshots of Resource Group, VM configuration, networking, NSG, SSH commands, running VM, deployed website, disks, monitoring metrics and final cleanup, plus a 3–5 page report.

## 7. Troubleshooting

**Website does not load**
- Check the VM is running and the public IP is correct.
- Confirm NSG inbound TCP 80 allows the request.
- Run `sudo systemctl status apache2`.
- Check `sudo ufw status`; if UFW is active, allow `sudo ufw allow 80/tcp`.

**SSH fails**
- Confirm the public IP, username and private-key path.
- Check NSG TCP 22 source restriction matches your current public IP.
- On Windows, protect the private key file permissions if OpenSSH reports that permissions are too open.

**Apache shows its default page**
- Confirm the files were copied to `/var/www/html/`.
- Confirm `/var/www/html/index.html` is the portfolio's index file.
- Hard-refresh the browser.

**Styles or scripts missing**
- Keep `styles.css` and `app.js` beside `index.html`; preserve the original file names and folder structure.

## 8. What this is not

This package does not create Azure resources automatically, access your Azure subscription, configure billing, or submit screenshots. You perform those portal steps yourself and verify each result. Never share your Azure password or SSH private key.

## Development

This project is being developed as part of a practical Cloud Engineering
and DevOps course project.

The application will be containerized using Docker and deployed
through automated CI/CD pipelines.