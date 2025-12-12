import React from "react";
import { View } from "react-native";
import { QuestionField } from "../../types/models";
import { TextInput } from "../ui/TextInput";
import { RadioGroup } from "../ui/RadioGroup";
import { Checkbox } from "../ui/Checkbox";

interface QuestionFieldRendererProps {
  field: QuestionField;
  value: any;
  onChange: (value: any) => void;
}

export function QuestionFieldRenderer({
  field,
  value,
  onChange,
}: QuestionFieldRendererProps) {
  switch (field.type) {
    case "text":
      return (
        <TextInput
          label={field.label}
          value={value || ""}
          onChangeText={onChange}
          multiline={field.label.toLowerCase().includes("description")}
          numberOfLines={field.label.toLowerCase().includes("description") ? 4 : 1}
        />
      );

    case "single_choice":
      return (
        <RadioGroup
          label={field.label}
          options={
            field.options?.map((opt) => ({
              id: opt.id,
              label: opt.label,
            })) || []
          }
          selectedId={value || null}
          onSelect={onChange}
        />
      );

    case "multi_choice":
      return (
        <View>
          {field.options?.map((option) => (
            <Checkbox
              key={option.id}
              label={option.label}
              checked={Array.isArray(value) && value.includes(option.id)}
              onToggle={(checked) => {
                const current = Array.isArray(value) ? value : [];
                if (checked) {
                  onChange([...current, option.id]);
                } else {
                  onChange(current.filter((id) => id !== option.id));
                }
              }}
            />
          ))}
        </View>
      );

    case "boolean":
      return (
        <Checkbox
          label={field.label}
          checked={value === true}
          onToggle={onChange}
        />
      );

    default:
      return null;
  }
}

