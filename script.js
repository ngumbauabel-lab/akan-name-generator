// Akan names based on day of birth and gender
const akanNames = {
    male: {
        1: 'Kwasi', // Sunday
        2: 'Kwadwo', // Monday
        3: 'Kwabena', // Tuesday
        4: 'Kwaku', // Wednesday
        5: 'Yaw', // Thursday
        6: 'Kofi', // Friday
        7: 'Kwame' // Saturday
    },
    female: {
        1: 'Akosua', // Sunday
        2: 'Adwoa', // Monday
        3: 'Abena', // Tuesday
        4: 'Akua', // Wednesday
        5: 'Yaa', // Thursday
        6: 'Afia', // Friday
        7: 'Ama' // Saturday
    }
};

// Calculate day of week using mathematical formula
// Formula: DayOfWeek = (DD + floor(13(MM+1)/5) + YY + floor(YY/4) + floor(CC/4) - 2*CC) mod 7
// Where: CC = century (first 2 digits), YY = year (last 2 digits), MM = month, DD = day
// Adjust months: Jan=13, Feb=14 (counted as previous year)
function calculateDayOfWeek(day, month, year) {
    let DD = day;
    let MM = month;
    let YYYY = year;
    
    // Adjust for January and February
    if (MM < 3) {
        MM += 12;
        YYYY -= 1;
    }
    
    // Extract century and year components
    const CC = Math.floor(YYYY / 100); // First two digits
    const YY = YYYY % 100; // Last two digits
    
    // Apply the formula
    const dayOfWeek = (DD + Math.floor(13 * (MM + 1) / 5) + YY + Math.floor(YY / 4) + Math.floor(CC / 4) - 2 * CC) % 7;
    
    // Convert formula result to 1=Sunday through 7=Saturday
    return ((dayOfWeek + 6) % 7) + 1;
}

document.getElementById('akan-form').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const birthdateInput = document.getElementById('birthdate').value;
    const gender = document.getElementById('gender').value;
    const resultElement = document.getElementById('result');
    
    // Validate gender is selected
    if (!gender) {
        resultElement.textContent = '❌ Please select a gender.';
        resultElement.style.color = '#0c0b0b';
        return;
    }
    
    // Validate birthdate is provided
    if (!birthdateInput) {
        resultElement.textContent = '❌ Please enter your birthdate.';
        resultElement.style.color = '#040404';
        return;
    }
    
    // Parse the date
    const birthdate = new Date(birthdateInput);
    const day = birthdate.getDate();
    const month = birthdate.getMonth() + 1; // getMonth() returns 0-11
    const year = birthdate.getFullYear();
    
    // Validate day is between 1-31
    if (day < 1 || day > 31) {
        resultElement.textContent = '❌ Day must be between 1 and 31.';
        resultElement.style.color = '#1a1818';
        return;
    }
    
    // Validate month is between 1-12
    if (month < 1 || month > 12) {
        resultElement.textContent = '❌ Month must be between 1 and 12.';
        resultElement.style.color = '#0f0e0e';
        return;
    }
    
    // Calculate day of week using the mathematical formula
    const dayOfWeek = calculateDayOfWeek(day, month, year);
    const name = akanNames[gender][dayOfWeek];
    
    // Display the result
    resultElement.textContent = `✨ Your Akan name is: ${name}`;
    resultElement.style.color = '#2d8cff';
});