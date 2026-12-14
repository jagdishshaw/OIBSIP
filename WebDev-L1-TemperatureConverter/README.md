# Degree — Temperature Converter

A responsive Celsius, Fahrenheit, and Kelvin conversion tool built for **OIBSIP Web Development & Designing, Level 1 Task 3**. The interface uses a dark, glass-inspired instrument panel, warm metallic accents, animated orbital details, and motion-aware conversion results.

## Features

- Numeric temperature input and unit selector
- Converts the input into all three scales on button press
- Rejects blank, non-finite, and below-absolute-zero values with clear messages
- Highlights the selected source scale and labels every result
- Responsive layout with accessible labels and live result/error announcements
- Animated background ambience, faster orbit lines, floating detail chips, heading accents, and count-up conversion values
- Slightly larger type throughout the main interface for easier reading
- Honors the operating system's reduced-motion preference
- Includes one-tap sample temperatures and a button to copy all converted readings
- Uses vanilla JavaScript and no inline event handlers

## Run locally

Open `index.html` in a modern browser. No build step or server is required. The Google Fonts connection is optional; system fallback fonts are included.

## Conversion formulas

- Celsius from Fahrenheit: `(°F − 32) × 5 / 9`
- Fahrenheit from Celsius: `°C × 9 / 5 + 32`
- Kelvin from Celsius: `°C + 273.15`

## Files

- `index.html` — accessible form and result layout
- `styles.css` — responsive interface styling
- `app.js` — validation, conversion, and result rendering

## Demo checklist

Try a normal value in each source unit, a negative value within range, an empty field, and a value below absolute zero. Show the converted results on both desktop and mobile widths.

## Screenshot

![Desktop screenshot](screenshots/JagdishShaw_Task3.png)

