# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Deployment

This project is configured to be deployed with [Firebase App Hosting](https://firebase.google.com/docs/app-hosting).

### Prerequisites

You will need to have the [Firebase CLI](https://firebase.google.com/docs/cli) installed on your local machine. If you don't have it, you can install it with npm:

```bash
npm install -g firebase-tools
```

### Steps to Deploy

1.  **Login to Firebase:**
    Open your terminal and run the following command to log in to your Firebase account.

    ```bash
    firebase login
    ```

2.  **Deploy the Application:**
    Once you are logged in, navigate to your project's root directory in the terminal and run the deploy command:

    ```bash
    firebase deploy --only apphosting
    ```

After the deployment is complete, the Firebase CLI will provide you with a public URL where you can view your live application. Anyone with the link will be able to see your "Aqua Pulse" project.