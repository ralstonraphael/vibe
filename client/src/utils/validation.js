// Password validation rules (should match server)
export const passwordRules = {
  minLength: 8,
  requireUppercase: true,
  requireLowercase: true,
  requireNumber: true,
  requireSpecialChar: true,
};

export function validatePassword(password) {
  const errors = [];
  
  if (password.length < passwordRules.minLength) {
    errors.push(`At least ${passwordRules.minLength} characters`);
  }
  
  if (passwordRules.requireUppercase && !/[A-Z]/.test(password)) {
    errors.push('One uppercase letter');
  }
  
  if (passwordRules.requireLowercase && !/[a-z]/.test(password)) {
    errors.push('One lowercase letter');
  }
  
  if (passwordRules.requireNumber && !/[0-9]/.test(password)) {
    errors.push('One number');
  }
  
  if (passwordRules.requireSpecialChar && !/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push('One special character');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
}

export function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

