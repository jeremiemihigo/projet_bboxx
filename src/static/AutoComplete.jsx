/* eslint-disable react/prop-types */
import Autocomplete, { createFilterOptions } from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";

const filter = createFilterOptions();

function AutoComplement(props) {
  const { value, setValue, options, title, size } = props;

  return (
    <Autocomplete
      value={value}
      onChange={(event, newValue) => {
        if (typeof newValue === "string") {
          setValue({
            title: newValue,
          });
        } else if (newValue && newValue.inputValue) {
          // Create a new value from the user input
          setValue({
            title: newValue.inputValue,
          });
        } else {
          setValue(newValue);
        }
      }}
      filterOptions={(options, params) => {
        const filtered = filter(options, params);

        // Suggest the creation of a new value

        return filtered;
      }}
      selectOnFocus
      clearOnBlur
      handleHomeEndKeys
      id="free-solo-with-text-demo"
      options={options}
      getOptionLabel={(option) => {
        // Value selected with enter, right from the input
        if (typeof option === "string") {
          return option;
        }
        // Add "xxx" option created dynamically
        if (option.inputValue) {
          return option.inputValue;
        }
        // Regular option
        return option.denomination;
      }}
      renderOption={(props, option) => (
        <li {...props}>{option.denomination}</li>
      )}
      sx={{
        width: "100%",
      }}
      freeSolo
      renderInput={(params) => (
        <TextField
          size={size ? size : "large"}
          {...params}
          label={title || "Titre"}
        />
      )}
    />
  );
}
export default AutoComplement;
