const useModifyDate = (isoDateStr) =>{
    const date = new Date(isoDateStr);
  const options = { weekday: 'short', day: '2-digit', month: 'short' };
  return date.toLocaleDateString('en-GB', options);
}
export default useModifyDate;