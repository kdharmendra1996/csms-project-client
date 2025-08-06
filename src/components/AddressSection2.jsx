import React from "react";
import usePlacesAutocomplete, {
  getGeocode,
} from "use-places-autocomplete";
import { Controller } from "react-hook-form";
import { FaRegAddressCard } from "react-icons/fa";

import FloatInput from "./inputs/MUI/FloatInput";
import FloatSelectCountry from "./inputs/MUI/FloatSelectCountry";
import { countryOptions } from "../utils/countryOptions";
import Accordion from "./Accordion/Accordion";


const AddressSection2 = ({
  control,
  errors,
  setValue,
  isAddressAccordionOpen,
  setIsAddressAccordionOpen,
}) => {
  const {
    ready,
    value,
    suggestions: { status, data },
    setValue: setSearchValue,
    clearSuggestions,
  } = usePlacesAutocomplete({
    debounce: 300,
  });

  const handleSelect = async (address) => {
    setSearchValue(address, false);
    clearSuggestions();

    try {
      const results = await getGeocode({ address });
      if (results.length > 0) {
        const { address_components } = results[0];

        const getComponent = (type) => {
          const comp = address_components.find((c) => c.types.includes(type));
          return comp ? comp.long_name : "";
        };

        const city =
          getComponent("locality") || getComponent("administrative_area_level_2");
        const state = getComponent("administrative_area_level_1");
        const country = getComponent("country");
        const pinCode = getComponent("postal_code");

        setValue("city", city);
        setValue("state", state);
        setValue("pinCode", pinCode);
        setValue("country", country);
      }
    } catch (error) {
      console.error("Error getting geocode details:", error);
    }
  };

   const fields = [
    "addressLine1",
    "addressLine2",
    "landmark",
    "city",
    "state",
    "pinCode",
    "what3Words",
    "latitude",
    "longitude",
  ];

  return (
    <Accordion
      isOpen={isAddressAccordionOpen}
      toggle={() => setIsAddressAccordionOpen(!isAddressAccordionOpen)}
      icon={<FaRegAddressCard />}
      title="Address"
    >
          <div className="mt-4 mb-2">
        <Controller
          name="locationSearch"
          control={control}
          render={({ field }) => (
            <div className="relative">
              <FloatInput
                label="Search Location"
                {...field}
                variant="outlined"
                value={value}
                onChange={(e) => {
                  field.onChange(e.target.value);
                  setSearchValue(e.target.value);
                }}
                error={!!errors.locationSearch}
                errorMessage={errors.locationSearch?.message}
              />
              {status === "OK" && (
                <ul className="absolute z-10 bg-white shadow max-h-48 overflow-auto border w-full">
                  {data.map(({ description }, index) => (
                    <li
                      key={index}
                      className="p-2 hover:bg-gray-100 cursor-pointer"
                      onClick={() => {
                        handleSelect(description);
                        field.onChange(description);
                      }}
                    >
                      {description}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 ">
        {fields.map((field) => (
          <Controller
            key={field}
            name={field}
            control={control}
            render={({ field: f }) => (
              <FloatInput
                label={field.replace(/([A-Z])/g, " $1")}
                {...f}
                error={!!errors[field]}
                errorMessage={errors[field]?.message}
              />
            )}
          />
        ))}

          <Controller
                  name="country"
                  control={control}
                  render={({ field }) => (
                    <FloatSelectCountry
                      label="Country"
                      options={countryOptions}
                      value={field.value}
                      onChange={field.onChange}
                      error={!!errors.country}
                      errorMessage={errors.country?.message}
                    showFlag
                    />
                  )}
                />
      </div>
    </Accordion>
  );
};

export default AddressSection2;
