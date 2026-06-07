import { colors } from '@/shared/colors'
import { MaterialIcons } from '@expo/vector-icons'
import { useState } from 'react'
import { Control, Controller, FieldValues, Path } from 'react-hook-form'
import { Text, TextInput, TextInputProps, View } from 'react-native'

interface AppInputProps<T extends FieldValues> extends TextInputProps {
  name: Path<T>
  control: Control<T>
  label?: string
  leftIconName?: keyof typeof MaterialIcons.glyphMap
}

export const AppInput = <T extends FieldValues>({
  name,
  control,
  label,
  leftIconName,
  ...rest
}: AppInputProps<T>) => {
  const [isFocused, setIsFocused] = useState(false)

  const iconColor = isFocused
    ? colors['accent-brand-light']
    : colors.gray[700]

  return (
    <View className="mb-4">
      {label && (
        <Text className="text-gray-300 mb-2 text-base">{label}</Text>
      )}

      <Controller
        control={control}
        name={name}
        render={({ field: { value, onChange } }) => (
          <View className="flex-row items-center bg-background-secondary rounded-md h-[54px] px-4">
            {leftIconName && (
              <MaterialIcons
                name={leftIconName}
                size={22}
                color={iconColor}
                style={{ marginRight: 8 }}
              />
            )}

            <TextInput
              className="flex-1 text-white text-base outline-none"
              placeholderTextColor={colors.gray[700]}
              value={value ?? ''}
              onChangeText={onChange}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              {...rest}
            />
          </View>
        )}
      />
    </View>
  )
}
