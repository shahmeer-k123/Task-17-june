# React Native Auth App

A clean, minimalist React Native application with SignUp and Login screens featuring robust validation logic.

## Project Structure

```
src/
  ├── screens/
  │   ├── SignUpScreen.tsx      # SignUp screen with full validation
  │   └── LoginScreen.tsx        # Login screen with basic validation
  └── constants/
      └── styles.ts             # Shared styling and theme colors
App.tsx                          # Navigation setup
package.json                     # Dependencies
tsconfig.json                    # TypeScript configuration
```

## Features

### SignUp Screen
- **Fields**: Name, Email, Password, Confirm Password
- **Validation Logic**:
  - Name: Only alphabets allowed
  - Email: Must include '@' and '.'
  - Password: Minimum 10 characters
  - Confirm Password: Must match password exactly
- **Submit Button**: Disabled (50% opacity) until all validations pass
- **Success**: Shows "Registration Successful" alert and navigates to Login

### Login Screen
- **Fields**: Email, Password
- **Validation Logic**: Basic check that fields are not empty
- **Success**: Shows "Welcome" message with user's email

### Design
- Clean, minimalist UI with white background
- Grey input fields with rounded corners
- Centered, easy-to-read layout
- Error messages displayed below each field
- Navigation links between screens

## Installation & Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **For Expo projects** (recommended for quick testing):
   ```bash
   npm install -g expo-cli
   npx expo start
   ```

3. **For React Native CLI**:
   ```bash
   npx react-native start
   npx react-native run-android    # Android
   npx react-native run-ios        # iOS
   ```

## Tech Stack

- **React Native**: Core framework
- **React Navigation**: Navigation between screens
- **TypeScript**: Type safety
- **useState**: State management
- **React Native Built-in Components**: TextInput, TouchableOpacity, Alert, etc.

## File Descriptions

### App.tsx
- Sets up React Navigation Stack Navigator
- Defines navigation structure between SignUp and Login screens
- Configures header and styling

### src/screens/SignUpScreen.tsx
- Manages form state for Name, Email, Password, and Confirm Password
- Implements validation logic with real-time error clearing
- Disable/enable Submit button based on form validity
- Shows alert on successful registration and navigates to Login

### src/screens/LoginScreen.tsx
- Manages form state for Email and Password
- Basic non-empty field validation
- Shows welcome alert on successful login
- Links back to SignUp screen

### src/constants/styles.ts
- Centralized theme colors and styling
- Reusable StyleSheet definitions
- Ensures consistency across screens

## Key Implementation Details

1. **Validation**: All validation functions are pure and easy to test
2. **State Management**: Uses simple React hooks (useState)
3. **Error Handling**: Error messages displayed inline below fields
4. **Accessibility**: Proper keyboard types for email fields
5. **Keyboard Management**: KeyboardAvoidingView for better UX
6. **Navigation**: Type-safe navigation with TypeScript

## Color Scheme

- **Primary**: #007AFF (iOS Blue)
- **Background**: #FFFFFF (White)
- **Input Field**: #E8E8E8 (Light Grey)
- **Text**: #000000 (Black)
- **Error**: #FF3B30 (Red)

## Future Enhancements

- Add password strength indicator
- Implement "Forgot Password" flow
- Add social authentication
- Store credentials securely
- Add API integration for backend authentication
