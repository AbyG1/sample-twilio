import twilio from 'twilio'
import 'dotenv/config'

const accountSid = process.env.TWILIO_ACCOUNT_SID;

const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);

export async function createMessage() {
  const message = await client.messages.create({
    body: "roda of king",
    from: "+12512612577",
    to: "+918075071755",
    mediaUrl: "https://images.unsplash.com/photo-1754275052072-da580427b7ff?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  });

  console.log(message.body);
}

