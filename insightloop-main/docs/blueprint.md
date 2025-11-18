# **App Name**: InsightLoop Analytics

## Core Features:

- Feedback Form: Public-facing form to collect user feedback with name, email, message, star rating, and recommendation score; it dynamically updates rating contextual messages upon selection and displays recommendation message according to submission. Toast notifications confirm successful submission.
- Admin Authentication: Secure admin login using Firebase Authentication, supporting multiple admins.
- Dashboard Route Protection: Protected dashboard route accessible only after successful admin login.
- KPI Summary: Display key performance indicators (KPIs) such as average rating, average recommendation score, total feedback count, feedback in the last 7 days, positive percentage, negative percentage, Net Promoter Score (NPS), and Customer Effort Score (CES).
- Data Visualization: Interactive charts including line chart for ratings over time, donut charts for rating and recommendation distributions, and a bar chart comparing NPS and CES.
- Feedback Management: Allows admin users to search, filter, delete, and export collected feedback (to CSV/JSON). Real-time updates are provided via Firestore snapshot listeners.
- Data Analytics Report: This feature will allow for the creation of an aggregate report describing insight loop analytics to show users. This could show patterns and be powered by gen-ai tool. This will use sentiment analysis tool to extract feelings from long and short feedback message, so insightloop may give the user a report of positive or negative experiences reported by feedback.

## Style Guidelines:

- Primary color: Indigo (#4B0082) for a professional, trustworthy feel.
- Background color: Light indigo (#E6E6FA) a very desaturated version of the primary color for a calming feel that doesn't distract from the data.
- Accent color: Teal (#008080) to complement the indigo, and provide contrast.
- Font: 'Inter' (sans-serif) for a clean and modern user interface. Note: currently only Google Fonts are supported.
- Use rounded 2xl cards and soft shadows to give the interface a glassmorphic look.
- Implement toast notifications for all user actions to give the user a confirmation.