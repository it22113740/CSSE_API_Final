#!/bin/bash

# Test Registration Wizard Fix

BASE_URL="http://localhost:3000/api"

echo "🧪 Testing Registration Wizard"
echo "=============================="

# Step 1: Start Registration
echo -e "\n1️⃣ Starting registration..."
START_RESPONSE=$(curl -s -X POST $BASE_URL/registration/start)
echo $START_RESPONSE | jq '.'

REGISTRATION_ID=$(echo $START_RESPONSE | jq -r '.data.registrationId')

if [ "$REGISTRATION_ID" != "null" ] && [ "$REGISTRATION_ID" != "" ]; then
    echo "✅ Registration started: $REGISTRATION_ID"
else
    echo "❌ Failed to start registration"
    exit 1
fi

# Step 2: Save Personal Info
echo -e "\n2️⃣ Saving personal info..."
PERSONAL_RESPONSE=$(curl -s -X POST $BASE_URL/registration/personal-info \
  -H "Content-Type: application/json" \
  -d "{
    \"registrationId\": \"$REGISTRATION_ID\",
    \"firstName\": \"Test\",
    \"lastName\": \"User\",
    \"dob\": \"1990-01-15\",
    \"gender\": \"Male\",
    \"phone\": \"+1-555-1234\",
    \"address\": \"123 Test St\"
  }")

echo $PERSONAL_RESPONSE | jq '.'

if echo $PERSONAL_RESPONSE | jq -e '.success == true' > /dev/null; then
    echo "✅ Personal info saved successfully"
else
    echo "❌ Failed to save personal info"
    echo $PERSONAL_RESPONSE
    exit 1
fi

# Step 3: Save Medical Info
echo -e "\n3️⃣ Saving medical info..."
MEDICAL_RESPONSE=$(curl -s -X POST $BASE_URL/registration/medical-info \
  -H "Content-Type: application/json" \
  -d "{
    \"registrationId\": \"$REGISTRATION_ID\",
    \"allergies\": [\"Penicillin\"],
    \"bloodType\": \"O+\",
    \"history\": \"Test medical history\"
  }")

echo $MEDICAL_RESPONSE | jq '.'

if echo $MEDICAL_RESPONSE | jq -e '.success == true' > /dev/null; then
    echo "✅ Medical info saved successfully"
else
    echo "❌ Failed to save medical info"
    exit 1
fi

# Step 4: Save Credentials
echo -e "\n4️⃣ Saving credentials..."
CREDENTIALS_RESPONSE=$(curl -s -X POST $BASE_URL/registration/credentials \
  -H "Content-Type: application/json" \
  -d "{
    \"registrationId\": \"$REGISTRATION_ID\",
    \"email\": \"test$(date +%s)@example.com\",
    \"password\": \"Test@123\"
  }")

echo $CREDENTIALS_RESPONSE | jq '.'

if echo $CREDENTIALS_RESPONSE | jq -e '.success == true' > /dev/null; then
    echo "✅ Credentials saved successfully"
else
    echo "❌ Failed to save credentials"
    exit 1
fi

# Step 5: Complete Registration
echo -e "\n5️⃣ Completing registration..."
COMPLETE_RESPONSE=$(curl -s -X POST $BASE_URL/registration/complete \
  -H "Content-Type: application/json" \
  -d "{
    \"registrationId\": \"$REGISTRATION_ID\"
  }")

echo $COMPLETE_RESPONSE | jq '.'

if echo $COMPLETE_RESPONSE | jq -e '.success == true' > /dev/null; then
    echo "✅ Registration completed successfully!"
    echo -e "\n🎉 All tests passed!"
else
    echo "❌ Failed to complete registration"
    exit 1
fi

