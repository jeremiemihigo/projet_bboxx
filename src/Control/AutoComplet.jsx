/* eslint-disable react/prop-types */
import Autocomplete, { createFilterOptions } from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import PropType from "prop-types";
import { v4 as uuidv4 } from "uuid";

const filter = createFilterOptions();

function AutoComplement({ value, setValue, options, title, propr }) {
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
        return option["" + propr];
      }}
      renderOption={(props, option) => {
        const key = uuidv4();
        return (
          <li {...props} key={key}>
            {typeof option === "string"
              ? option
              : option.inputValue || option[propr]}
          </li>
        );
      }}
      sx={{ width: "100%" }}
      freeSolo
      renderInput={(params) => (
        <TextField {...params} label={title || "Titre"} />
      )}
    />
  );
}
AutoComplement.propType = {
  value: PropType.string,
  setValue: PropType.func,
  options: PropType.array,
  title: PropType.string,
  propr: PropType.string,
};
export default AutoComplement;
