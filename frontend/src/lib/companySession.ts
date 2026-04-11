export const getActiveCompanySession = () => {
  const companyName = localStorage.getItem("companyName");
  const llmName = localStorage.getItem("llmName");

  if (!companyName || !llmName) {
    return null;
  }

  return {
    companyName,
    llmName,
    key: `${companyName}::${llmName}`,
  };
};

export const clearActiveCompanySession = () => {
  localStorage.removeItem("companyName");
  localStorage.removeItem("llmName");
};
