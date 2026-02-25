# IBM Watson-Powered Chatbot Website

A professional static website integrated with IBM Watson Assistant chatbot for intelligent conversational AI.

---

## 📁 Project Structure

```
watson-chatbot-website/
├── index.html          # Main HTML file with Watson integration
├── css/
│   └── style.css       # Website styles
├── js/
│   └── main.js         # JavaScript functionality
├── images/             # Image assets (add your images here)
└── README.md           # This guide
```

---

## 🚀 Step-by-Step Setup Guide

### Phase 1: IBM Cloud Account Setup

#### Step 1: Create IBM Cloud Account
1. Go to [IBM Cloud](https://cloud.ibm.com/registration)
2. Click **"Create an IBM Cloud account"**
3. Fill in your details:
   - Email address
   - Name
   - Country
   - Password
4. Verify your email
5. Complete the account setup

#### Step 2: Access IBM Cloud Dashboard
1. Log in to [IBM Cloud Console](https://cloud.ibm.com)
2. You'll see the main dashboard with various services

---

### Phase 2: Create Watson Assistant Service

#### Step 3: Navigate to Watson Assistant
1. In the IBM Cloud dashboard, click **"Catalog"** in the top menu
2. In the search bar, type **"Watson Assistant"**
3. Click on **"Watson Assistant"** from the results

#### Step 4: Create the Service
1. Select your region (e.g., Dallas, London, Frankfurt, Sydney)
2. Choose a pricing plan:
   - **Lite (Free)**: Good for learning and small projects
     - 1,000 Monthly Active Users
     - 10,000 messages per month
   - **Plus**: For production use
   - **Enterprise**: For large-scale deployments
3. Enter a **Service name** (e.g., "My Watson Chatbot")
4. Click **"Create"**

#### Step 5: Launch Watson Assistant
1. After creation, click **"Launch Watson Assistant"**
2. You'll be redirected to the Watson Assistant dashboard

---

### Phase 3: Build Your Chatbot

#### Step 6: Create an Assistant
1. Click **"Create assistant"** or **"Create new"**
2. Give your assistant a name (e.g., "Website Support Bot")
3. Click **"Create assistant"**

#### Step 7: Create Actions (Conversations)
Watson Assistant uses "Actions" to define conversation flows:

1. Click **"Actions"** in the left sidebar
2. Click **"Create action"**
3. Enter what the customer says to start this action (e.g., "Hello", "Hi", "Hey")
4. Build the conversation:
   - Add **Assistant responses**
   - Add **Customer responses** (options or free text)
   - Create **conditions** for different paths
   - Add **variables** to store information

Example Actions to Create:

| Action Name | Trigger Phrases | Purpose |
|-------------|-----------------|---------|
| Greeting | "Hello", "Hi", "Hey" | Welcome users |
| Product Info | "Tell me about products", "What do you offer" | Describe services |
| Contact | "How to contact", "Phone number", "Email" | Provide contact info |
| Hours | "What are your hours", "When are you open" | Business hours |
| Fallback | (Automatic) | Handle unknown queries |

#### Step 8: Preview Your Assistant
1. Click the **"Preview"** button (chat icon) in the bottom-right
2. Test your conversation flows
3. Refine responses based on testing

---

### Phase 4: Web Chat Integration

#### Step 9: Access Web Chat Settings
1. In Watson Assistant, go to **"Integrations"** (left sidebar)
2. Click **"Web chat"**
3. Click **"Create"** to set up web chat integration

#### Step 10: Customize the Chat Widget
1. **Style** tab:
   - Set primary color to match your website
   - Upload your company logo
   - Customize the chat window appearance
   
2. **Home screen** tab:
   - Create a welcome message
   - Add conversation starters (quick action buttons)
   
3. **Launcher** tab:
   - Customize the chat launcher icon
   - Set greeting message

#### Step 11: Get Embed Code
1. Go to the **"Embed"** tab
2. You'll see code that looks like this:

```html
<script>
  window.watsonAssistantChatOptions = {
    integrationID: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
    region: "us-south",
    serviceInstanceID: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
    onLoad: async (instance) => { await instance.render(); }
  };
  setTimeout(function(){
    const t=document.createElement('script');
    t.src="https://web-chat.global.assistant.watson.appdomain.cloud/versions/" + 
         (window.watsonAssistantChatOptions.clientVersion || 'latest') + 
         "/WatsonAssistantChatEntry.js";
    document.head.appendChild(t);
  });
</script>
```

3. Copy the following values:
   - **integrationID**
   - **region**
   - **serviceInstanceID**

---

### Phase 5: Website Integration

#### Step 12: Update Your Website Code
1. Open `index.html` in your code editor
2. Find the Watson Assistant integration section (near the bottom)
3. Replace the placeholder values:

```html
<script>
    window.watsonAssistantChatOptions = {
        integrationID: "YOUR_ACTUAL_INTEGRATION_ID",  // Paste your integrationID
        region: "YOUR_ACTUAL_REGION",                  // e.g., "us-south", "eu-gb", "au-syd"
        serviceInstanceID: "YOUR_ACTUAL_SERVICE_INSTANCE_ID",  // Paste your serviceInstanceID
        onLoad: async (instance) => { 
            await instance.render(); 
        }
    };
</script>
```

#### Step 13: Test Locally
1. Open `index.html` in a web browser
2. Look for the chat widget in the bottom-right corner
3. Click it to open the chatbot
4. Test your conversations

---

### Phase 6: Deploy Your Website

#### Option A: Deploy to IBM Cloud (Recommended)

##### Using Cloud Foundry Static Buildpack:
1. Create a `manifest.yml` file:
```yaml
applications:
- name: watson-chatbot-website
  memory: 64M
  buildpack: https://github.com/cloudfoundry/staticfile-buildpack.git
```

2. Create a `Staticfile` (empty file in root)

3. Install IBM Cloud CLI and deploy:
```bash
ibmcloud login
ibmcloud target -o YOUR_ORG -s YOUR_SPACE
ibmcloud cf push
```

#### Option B: Deploy to GitHub Pages (Free)
1. Create a GitHub repository
2. Push your code:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/watson-chatbot-website.git
git push -u origin main
```
3. Go to repository **Settings > Pages**
4. Select **main** branch
5. Your site will be live at `https://YOUR_USERNAME.github.io/watson-chatbot-website`

#### Option C: Deploy to Netlify (Free)
1. Go to [Netlify](https://netlify.com)
2. Drag and drop your project folder
3. Your site will be deployed instantly

#### Option D: Deploy to Vercel (Free)
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

---

## 🔧 Advanced Configuration

### Custom Styling
The Watson chat widget can be customized. Add this to your `window.watsonAssistantChatOptions`:

```javascript
window.watsonAssistantChatOptions = {
    integrationID: "...",
    region: "...",
    serviceInstanceID: "...",
    showLauncher: true,
    carbonTheme: "g10",  // Light theme
    // carbonTheme: "g100", // Dark theme
    onLoad: async (instance) => {
        // Custom event handlers
        instance.on({ type: "send", handler: (event) => {
            console.log("User sent:", event.data.input.text);
        }});
        
        await instance.render();
    }
};
```

### Open Chat Programmatically
```javascript
// Open the chat widget
window.watsonAssistantChatInstance.openWindow();

// Close the chat widget
window.watsonAssistantChatInstance.closeWindow();

// Send a message programmatically
window.watsonAssistantChatInstance.send({ input: { text: "Hello!" }});
```

### Pre-chat Form
Ask for user information before starting chat:
```javascript
window.watsonAssistantChatOptions = {
    // ... other options
    onLoad: async (instance) => {
        instance.updateHomeScreenConfig({
            is_on: true,
            greeting: "Welcome! How can I help you today?",
            prompts: [
                { label: "Track my order", action: { type: "text", value: "Track order" }},
                { label: "Contact support", action: { type: "text", value: "Contact" }}
            ]
        });
        await instance.render();
    }
};
```

---

## 📊 Analytics & Monitoring

### View Analytics in Watson Assistant
1. Go to Watson Assistant dashboard
2. Click **"Analyze"** in the left sidebar
3. View:
   - Total conversations
   - Active users
   - Top intents
   - Conversation completion rates
   - Escalation rates

### Export Conversation Logs
1. Go to **Analyze > Conversations**
2. Click **"Export"** to download CSV

---

## 🛠️ Troubleshooting

| Issue | Solution |
|-------|----------|
| Chat widget not appearing | Check browser console for errors; verify credentials |
| "Access Denied" error | Ensure your domain is whitelisted in Watson settings |
| Bot not responding | Check if actions are properly configured |
| Slow responses | Check IBM Cloud service status |

### Common Errors:

**1. Integration ID not found**
- Verify the integrationID in your code matches Watson Assistant

**2. CORS Error**
- Go to Watson Assistant > Web Chat > Security
- Add your domain to the allowed origins

**3. Service Unavailable**
- Check [IBM Cloud Status](https://cloud.ibm.com/status)

---

## 📚 Resources

- [IBM Watson Assistant Documentation](https://cloud.ibm.com/docs/assistant)
- [Web Chat Integration Guide](https://cloud.ibm.com/docs/assistant?topic=assistant-deploy-web-chat)
- [Watson Assistant API Reference](https://cloud.ibm.com/apidocs/assistant/assistant-v2)
- [IBM Cloud Free Tier](https://www.ibm.com/cloud/free)

---

## 💡 Tips for Better Chatbot

1. **Start Simple**: Begin with 5-10 core intents
2. **Use Synonyms**: Add multiple ways users might ask questions
3. **Test Extensively**: Use the Preview feature often
4. **Analyze Feedback**: Review conversation logs regularly
5. **Iterate**: Improve based on real user interactions

---

## 📝 License

This project is created for IBM PBEL (Project Based Experiential Learning).

---

## 🤝 Support

For IBM Watson Assistant issues:
- [IBM Support](https://www.ibm.com/support)
- [Stack Overflow - watson-assistant tag](https://stackoverflow.com/questions/tagged/watson-assistant)
- [IBM Developer Community](https://community.ibm.com/community/user/home)
