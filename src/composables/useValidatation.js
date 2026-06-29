export function useValidation() {
  // requird feiled
  const required = (value) => {
    return !!value || "Required";
  };

  //   email
  const email = (value) => {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(value) || "Invalid email";
  };

  //   min lenth
  const minLength = (length) => {
    return (value) => value?.length >= length || `Minimum ${length} characters`;
  };

  return {
    required,
    email,
    minLength,
  };
}
