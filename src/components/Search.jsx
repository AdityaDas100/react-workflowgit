import { useState, useEffect } from "react";
const Search = ({
  fetchSuggestions,
  placeholder = "",
  customLoading = "Loading ..",
  customStyle = {},
  onSelect = () => {},
  onBlur = () => {},
  onFocus = () => {},
  onChange = () => {},
  datakey = "",
}) => {
  const [inputvalue, setInputValue] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  console.log(suggestions);

  const handleChangeEvent = (event) => {
    setInputValue(event.target.value);
    onChange(event.target.value);
  };

  const getSuggestions = async (query) => {
    setError(null);
    setLoading(true);
    try {
      let result;
      if (fetchSuggestions) {
        result = await fetchSuggestions(query);
      }
      setSuggestions(result);
    } catch (error) {
      setError("Failed to fetch suggestions");
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  };

  //
  useEffect(() => {
    if (inputvalue.length > 1) {
      getSuggestions(inputvalue);
    } else {
      setSuggestions([]);
    }
  }, [inputvalue]);

  return (
    <div>
      <input
        type="text"
        value={inputvalue}
        placeholder={placeholder}
        style={customStyle}
        onBlur={onBlur}
        onChange={handleChangeEvent}
        onFocus={onFocus}
        onSelect={onSelect}
      />
    </div>
  );
};

export default Search;
