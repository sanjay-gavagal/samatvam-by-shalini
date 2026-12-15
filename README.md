# Samatvam by Shalini — Phase 1 preview

A dependency-free static website preview. No real authentication, registration, bookings, payments, database or personal data collection. Schedule tabs display Monday–Sunday in Pacific Time; no actual class schedule was supplied. The artwork is an original decorative SVG. Marketing copy is provisional.

## Deploy
Upload `amplify.yml` and the entire `public` folder to the root of the GitHub main branch. Amplify uses the supplied build configuration and publishes `public/`. Framework: Other. Root directory: repository root. No environment variables or database/authentication needed for this preview.

## Local preview
Open `public/index.html` in a browser, or run `python3 -m http.server 8000 --directory public` and visit http://localhost:8000.

## Next phase
Implement secure AWS backend (Cognito, DynamoDB, Lambda, API Gateway, SES), then integrate student and administrator interfaces. Never collect student details until the production security and booking workflows have been implemented and tested. No credentials belong in GitHub.
