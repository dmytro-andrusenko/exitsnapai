# ExitSnap - AI-powered Exit Report Generator

A Nuxt.js application that generates AI-powered exit acquisition reports for startups. This project uses OpenAI's API for report generation and Stripe for payment processing.

## Features

- Generate AI-powered exit reports with valuation analysis
- Identify potential acquirers for your startup
- Get growth strategies to increase acquisition value
- Process payments with Stripe
- Export reports to PDF

## Tech Stack

- **Frontend**: Nuxt.js, Vue.js, TailwindCSS
- **Backend**: Node.js, Express
- **AI**: OpenAI API (GPT-4)
- **Payments**: Stripe
- **PDF Generation**: jsPDF, html2canvas

## Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/exit-report-generator.git
cd exit-report-generator
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root directory with the following content:

```
OPENAI_API_KEY=your_openai_api_key
STRIPE_PUBLIC_KEY=your_stripe_public_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
```

4. Run the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

## Stripe Configuration and Testing

### Setting Up Stripe

1. Create a Stripe account at [https://stripe.com](https://stripe.com).
2. Go to the Stripe Dashboard and navigate to Developers > API keys.
3. Use your test API keys during development:
   - Copy the "Publishable key" to `STRIPE_PUBLIC_KEY` in your `.env` file
   - Copy the "Secret key" to `STRIPE_SECRET_KEY` in your `.env` file

### Setting Up Stripe Webhooks

Webhooks are essential for properly handling payment events and ensuring your application stays in sync with Stripe's payment status:

1. **Local Development Webhook Setup**:

   - Install the Stripe CLI from [https://stripe.com/docs/stripe-cli](https://stripe.com/docs/stripe-cli)
   - Login to your Stripe account via CLI:
     ```bash
     stripe login
     ```
   - Forward events to your local webhook endpoint:
     ```bash
     stripe listen --forward-to http://localhost:3000/api/payment/webhook
     ```
   - The CLI will provide a webhook signing secret. Add this to your `.env` file:
     ```
     STRIPE_WEBHOOK_SECRET=whsec_your_webhook_signing_secret
     ```

2. **Production Webhook Setup**:

   - In Stripe Dashboard, go to Developers > Webhooks
   - Click "Add endpoint"
   - Enter your production webhook URL (e.g., `https://yourdomain.com/api/payment/webhook`)
   - Select events to listen for. In this project, you need to monitor:
     - `checkout.session.completed` - Primary event that confirms payment is complete
     - `payment_intent.succeeded` - Additional verification of successful payment
     - `payment_intent.payment_failed` - Detect failed payments to handle errors
     - `checkout.session.expired` - Handle abandoned checkout sessions
   - Stripe will generate a signing secret for this endpoint. Add this to your production environment variables

3. **Webhook Implementation Details**:

   - The project already has a webhook handler at `/api/payment/webhook` that:
     - Verifies webhook signatures using the `stripe-signature` header
     - Primarily processes the `checkout.session.completed` event to update report payment status
     - Updates the `isPaid` status of reports in the database when payment succeeds
   - When receiving a valid `checkout.session.completed` event with `payment_status === 'paid'`, the handler:
     - Extracts the `reportId` from the session metadata
     - Updates the report status in the database
     - Logs confirmation of successful payment

4. **Important Implementation Notes**:
   - The webhook endpoint must use `express.raw({ type: 'application/json' })` middleware to preserve the raw request body for signature verification
   - You must not modify or parse the request body before signature verification
   - Always return a 200 status code to acknowledge receipt, even when processing fails
   - Implement idempotency to prevent duplicate processing if the same webhook is received multiple times

Webhooks ensure your application can handle asynchronous payment events and maintain data consistency, even when the user doesn't return to your site after payment.

### Testing Stripe Payments

Stripe provides test card numbers that you can use in your development environment:

1. Use the following test card for successful payments:

   - Card Number: `4242 4242 4242 4242`
   - Expiry Date: Any future date (e.g., 12/30)
   - CVC: Any 3 digits (e.g., 123)
   - Postal Code: Any 5 digits (e.g., 12345)

2. To test failed payments, use:

   - Card Number: `4000 0000 0000 0002` (Generic decline)
   - Card Number: `4000 0000 0000 9995` (Insufficient funds)

3. Testing the checkout flow:

   - Fill out the report form and submit it
   - Click on "Unlock Full Report for $5"
   - Complete the checkout using a test card
   - You should be redirected back to the application with the full report

4. Verifying payments in Stripe Dashboard:

   - Log into your Stripe Dashboard
   - Go to "Payments" to see the test payments
   - Each payment will be marked as "Test Data"

5. Testing webhooks:
   - Use the Stripe CLI to trigger test webhook events:
     ```bash
     stripe trigger checkout.session.completed
     ```
   - Verify that your application correctly processes the webhook event

## OpenAI GPT Configuration and Testing

### Setting Up OpenAI API

1. Create an OpenAI account at [https://platform.openai.com](https://platform.openai.com).
2. Navigate to API keys section in your OpenAI account.
3. Create a new API key and copy it.
4. Set the key as `OPENAI_API_KEY` in your `.env` file.

### Testing GPT Integration

1. **Testing API Connection**:

   ```bash
   curl -H "Authorization: Bearer YOUR_API_KEY" \
     -H "Content-Type: application/json" \
     -d '{"model": "gpt-4-turbo", "messages": [{"role": "user", "content": "Hello"}]}' \
     https://api.openai.com/v1/chat/completions
   ```

2. **Testing Report Generation**:

   - Generate a preview report by filling out the form with test data
   - Check the server logs for any API errors during generation
   - Verify that the preview report contains relevant content to the input data

3. **Monitoring API Usage**:

   - Monitor your API usage in the OpenAI dashboard
   - Keep track of tokens used to optimize costs

4. **Troubleshooting**:
   - If you encounter rate limits, consider implementing a retry mechanism
   - For "model not found" errors, ensure you're using an available model name
   - Check your API key permissions if you get authentication errors

## Project Structure

```
exit-report-generator/
├── app/
│   ├── api/             # Backend API routes
│   │   ├── index.js
│   │   └── routes/      # API route handlers
│   ├── assets/          # Static assets
│   │   └── css/
│   ├── components/      # Vue components
│   ├── layouts/         # Page layouts
│   └── pages/           # Application pages
├── plugins/             # Nuxt plugins
├── public/              # Public static files
├── nuxt.config.js       # Nuxt configuration
└── package.json
```

## API Endpoints

### Payment Routes

- `POST /api/payment/create-session` - Create a Stripe payment session
- `GET /api/payment/verify/:sessionId` - Verify a payment session

### Report Routes

- `POST /api/report/generate-full/:reportId` - Generate a full report
- `GET /api/report/:reportId` - Get a report by ID

## Deployment

To build for production:

```bash
npm run build
```

To start the production server:

```bash
npm run start
```

## License

This project is licensed under the MIT License.

# ExitSnapAI Deployment Guide

This guide provides step-by-step instructions for deploying ExitSnapAI on an AWS VPS and setting up Git.

## Prerequisites

- AWS account
- SSH client (e.g., Terminal on macOS/Linux, PuTTY on Windows)
- Domain name (optional but recommended)

## 1. Setting Up AWS VPS

### 1.1 Launch EC2 Instance

1. Log in to AWS Management Console
2. Navigate to EC2 Dashboard
3. Click "Launch Instance"
4. Choose Ubuntu Server 22.04 LTS
5. Select instance type (recommended: t2.micro for development, t2.small for production)
6. Configure instance details:
   - Network: Default VPC
   - Auto-assign Public IP: Enable
7. Add storage (recommended: 20GB)
8. Add tags (optional)
9. Configure security group:
   - Add rules for:
     - SSH (port 22)
     - HTTP (port 80)
     - HTTPS (port 443)
10. Review and launch
11. Create or select existing key pair
12. Download the .pem file and store it securely

### 1.2 Connect to Your Instance

```bash
# Change permissions for the key file
chmod 400 your-key.pem

# Connect to your instance
ssh -i your-key.pem ubuntu@your-instance-public-ip
```

## 2. Initial Server Setup

### 2.1 Update System Packages

```bash
sudo apt update
sudo apt upgrade -y
```

### 2.2 Install Required Software

```bash
# Install Node.js and npm
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install Git
sudo apt install -y git

# Install Nginx
sudo apt install -y nginx

# Install PM2 (process manager)
sudo npm install -g pm2

# Install build essentials
sudo apt install -y build-essential
```

### 2.3 Configure Firewall

```bash
# Allow SSH
sudo ufw allow OpenSSH

# Allow HTTP and HTTPS
sudo ufw allow 'Nginx Full'

# Enable firewall
sudo ufw enable
```

## 3. Git Setup

### 3.1 Configure Git

```bash
# Set your Git username
git config --global user.name "Your Name"

# Set your Git email
git config --global user.email "your.email@example.com"

# Generate SSH key
ssh-keygen -t ed25519 -C "your.email@example.com"

# Display public key
cat ~/.ssh/id_ed25519.pub
```

### 3.2 Clone Repository

```bash
# Create project directory
mkdir -p ~/projects
cd ~/projects

# Clone repository
git clone your-repository-url.git
cd exit-report-generator
```

## 4. Application Setup

### 4.1 Install Dependencies

```bash
# Install project dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your configuration
nano .env
```

### 4.2 Build Application

```bash
# Build for production
npm run build

# Start application with PM2
pm2 start npm --name "exit-report-generator" -- start
```

### 4.3 Configure Nginx

```bash
# Create Nginx configuration
sudo nano /etc/nginx/sites-available/exit-report-generator
```

Add the following configuration:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable the site:

```bash
sudo ln -s /etc/nginx/sites-available/exit-report-generator /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## 5. SSL Setup (Optional but Recommended)

### 5.1 Install Certbot

```bash
sudo apt install -y certbot python3-certbot-nginx
```

### 5.2 Obtain SSL Certificate

```bash
sudo certbot --nginx -d your-domain.com
```

## 6. Maintenance

### 6.1 Updating the Application

```bash
# Pull latest changes
git pull

# Install new dependencies
npm install

# Rebuild application
npm run build

# Restart application
pm2 restart exit-report-generator
```

### 6.2 Monitoring

```bash
# View application logs
pm2 logs exit-report-generator

# Monitor application status
pm2 status
```

## 7. Security Best Practices

1. Keep system packages updated:

   ```bash
   sudo apt update && sudo apt upgrade -y
   ```

2. Set up automatic security updates:

   ```bash
   sudo apt install -y unattended-upgrades
   sudo dpkg-reconfigure -plow unattended-upgrades
   ```

3. Configure SSH security:

   ```bash
   sudo nano /etc/ssh/sshd_config
   ```

   - Change default SSH port
   - Disable root login
   - Use key-based authentication only

4. Set up fail2ban:
   ```bash
   sudo apt install -y fail2ban
   sudo systemctl enable fail2ban
   sudo systemctl start fail2ban
   ```

## 8. Backup Strategy

1. Set up automated backups:

   ```bash
   # Install AWS CLI
   sudo apt install -y awscli

   # Configure AWS CLI
   aws configure
   ```

2. Create backup script:

   ```bash
   #!/bin/bash
   TIMESTAMP=$(date +%Y%m%d_%H%M%S)
   BACKUP_DIR="/backups"
   mkdir -p $BACKUP_DIR

   # Backup application data
   tar -czf $BACKUP_DIR/app_$TIMESTAMP.tar.gz /var/www/exit-report-generator

   # Upload to S3
   aws s3 cp $BACKUP_DIR/app_$TIMESTAMP.tar.gz s3://your-backup-bucket/

   # Clean up old backups
   find $BACKUP_DIR -type f -mtime +7 -delete
   ```

3. Set up cron job for daily backups:
   ```bash
   crontab -e
   ```
   Add:
   ```
   0 2 * * * /path/to/backup-script.sh
   ```

## Troubleshooting

1. Check application logs:

   ```bash
   pm2 logs exit-report-generator
   ```

2. Check Nginx logs:

   ```bash
   sudo tail -f /var/log/nginx/error.log
   sudo tail -f /var/log/nginx/access.log
   ```

3. Check system resources:

   ```bash
   htop
   ```

4. Check network connectivity:
   ```bash
   sudo netstat -tulpn | grep LISTEN
   ```

## Support

For additional support, please contact:

- Email: support@exitsnapai.com
- Documentation: https://docs.exitsnapai.com
