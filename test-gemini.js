const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require("fs");

// Load env vars
require("dotenv").config({ path: ".env" });

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function testScan() {
  try {
    const filePath = "attached_assets/Shekhar-Ravjiani-Shocked-with-Five-Star-Hotel-Bill-For-3-White_1771829792092.jpg";
    console.log("Testing with image:", filePath);
    
    const imageBuffer = fs.readFileSync(filePath);
    const base64String = imageBuffer.toString("base64");
    
    const model = genAI.getGenerativeModel({ 
      model: "gemini-1.5-flash",
      generationConfig: {
        responseMimeType: "application/json",
      }
    });

    const prompt = `TASK: Extract receipt data from the image into a valid JSON object.

CRITICAL INSTRUCTIONS FOR AMOUNT:
1. Look for the absolute final total, often labeled as "Total", "Grand Total", "Amount Due", "Net Amount", or similar.
2. Carefully check for amounts in Rupees (Rs) or Dollars ($).
3. Extract ONLY the numeric value - do NOT include currency symbols like $, Rs, ₹, €, £ or commas.
4. If there are multiple totals (e.g. Subtotal vs Total), use the LARGEST final amount.
5. The "amount" field MUST be a pure number (e.g., 1797.10), NOT a string.

OTHER FIELDS:
- "date": Date of the receipt in YYYY-MM-DD format. If not found, use today's date.
- "merchantName": Name of the business/store/restaurant at the top of the receipt.

RESPOND ONLY WITH A VALID JSON OBJECT WITH THESE 3 KEYS: "amount" (number), "date" (string), "merchantName" (string).`;

    console.log("Sending to Gemini...");
    const response = await model.generateContent([
      {
        inlineData: {
          data: base64String,
          mimeType: "image/jpeg",
        },
      },
      { text: prompt },
    ]);

    const responseText = response.response.text();
    console.log("\n--- GEMINI RAW RESPONSE ---");
    console.log(responseText);
    
    console.log("\n--- PARSED JSON ---");
    const data = JSON.parse(responseText);
    console.log(data);
    
    if (typeof data.amount === 'number' && data.amount > 0) {
      console.log(`\n✅ SUCCESS! Extracted valid amount: ${data.amount}`);
    } else {
      console.log(`\n❌ FAILED! Amount is invalid: ${data.amount}`);
    }
  } catch (err) {
    console.error("Error:", err);
  }
}

testScan();
