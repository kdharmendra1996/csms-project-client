
const hasNumber = (value) => /[0-9]/.test(value);

const hasMixed = (value) => /[a-z]/.test(value) && /[A-Z]/.test(value);


const hasSpecial = (value) => /[!#@$%^&*)(+=._-]/.test(value);


export const strengthColor = (score) => {
  if (score < 2) return { label: 'Poor', color: 'text-red-500' };
  if (score < 3) return { label: 'Weak', color: 'text-yellow-500' };
  if (score < 4) return { label: 'Normal', color: 'text-yellow-600' };
  if (score < 5) return { label: 'Good', color: 'text-green-500' };
  if (score < 6) return { label: 'Strong', color: 'text-green-700' };
  return { label: 'Poor', color: 'text-red-500' };
};


export const strengthIndicator = (value = '') => {
  let score = 0;
  if (value.length > 5) score += 1;
  if (value.length > 7) score += 1;
  if (hasNumber(value)) score += 1;
  if (hasSpecial(value)) score += 1;
  if (hasMixed(value)) score += 1;
  return score;
};
