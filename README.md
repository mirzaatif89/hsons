# HSONS Label & Printing Industries

React + Vite frontend with an Express API for contact enquiries. Nodemailer sends enquiries through Hostinger SMTP. Artwork is held in memory for the request and attached directly to the email; it is not written to a public folder or temporary file.

## Local development

1. Install Node.js 20 or later and run `npm ci`.
2. Copy `.env.example` to `.env` and fill in the Hostinger mailbox password in `SMTP_PASS`. Keep `.env` private; it is ignored by Git.
3. Run `npm run dev` and open the Vite URL shown in the terminal. Vite serves the frontend and the `/api/enquiry` endpoint together.

The contact API accepts only the eight configured label types, quantity from 500 to 100,000, valid email addresses, and optional JPG/JPEG, PNG, or PDF artwork up to 10 MB. The server checks the filename extension, declared MIME type, and file signature. It allows five submissions per IP address per hour per running app instance.

## Production build

```sh
npm run build
npm start
```

`npm start` serves `dist/` and the Express API from the same Node.js process.

## Deploy to Hostinger

Deploy this as a **Node.js Web App**, not a static-only Vite site:

1. In hPanel, open **Websites → Add Website → Node.js Web App** and connect the GitHub repository and branch.
2. Select the **Express** framework preset, Node.js 20 or later, and npm. Set the build command to `npm run build` and the entry file to `server/index.js` (the `npm start` script launches it). Keep the repository root as the app root; the Express app serves the Vite build from `dist/`.
3. Add the seven variables below in the deployment **Environment variables** step. Set `SMTP_PASS` to the mailbox password in hPanel; never commit that password. `MAIL_FROM` must remain `info@hsonslabel.com` and match `SMTP_USER`.
4. Deploy, then check the Node.js app runtime logs if delivery fails. After changing variables, restart or redeploy the app so the running server receives the new values.

For an app that is already deployed, use the website's **Environment variables** section in hPanel to add or edit these values, then restart/redeploy the app.

```dotenv
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=info@hsonslabel.com
SMTP_PASS=PUT_PASSWORD_HERE
MAIL_FROM=info@hsonslabel.com
MAIL_TO=info@hsonslabel.com
```

## Manual contact-form check

1. With a valid SMTP password in local `.env`, submit the form with a name, valid email, each of the eight label types, a quantity from 500 to 100,000, and a message.
2. Repeat once with a small JPG, PNG, and PDF. Verify each arrives attached, then try a file over 10 MB and an unsupported or mismatched file; the form should show a clear error and send no email.
3. Check the inbox and spam folder for the complete field table, Asia/Karachi timestamp, and correct subject. Use Reply to confirm it addresses the customer's email.
4. Submit six times from the same IP within an hour and confirm the sixth receives the rate-limit message. Check the app runtime logs for SMTP errors; client responses must not contain credentials.
