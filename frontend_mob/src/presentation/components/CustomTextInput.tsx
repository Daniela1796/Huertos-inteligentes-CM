import React from 'react';
import { TextInput, StyleSheet, View, Image, KeyboardType } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { MyColors } from '../theme/AppTheme'; // Asegúrate de que apunte a tu tema

interface Props {
  image?: any; // Ahora es opcional
  placeholder: string;
  value: string;
  keyboardType: KeyboardType;
  secureTextEntry?: boolean;
  property: string;
  onChangeText: (property: string, value: any) => void;
  iconName?: string; // Nuevo: acepta un nombre de ícono de Expo
}

export const CustomTextInput = ({
  image,
  placeholder,
  value,
  keyboardType,
  secureTextEntry = false,
  property,
  onChangeText,
  iconName,
}: Props) => {
  return (
    <View style={styles.formInput}>
      {/* Si se pasa iconName, usa el ícono nativo. Si no, usa la imagen normal. */}
      {iconName ? (
        <MaterialCommunityIcons
          name={iconName as any}
          size={24}
          color={MyColors.primary}
          style={styles.formIcon}
        />
      ) : (
        <Image style={styles.formIconImage} source={image} />
      )}

      <TextInput
        style={styles.formTextInput}
        placeholder={placeholder}
        keyboardType={keyboardType}
        value={value}
        onChangeText={(text) => onChangeText(property, text)}
        secureTextEntry={secureTextEntry}
        placeholderTextColor={'#AAAAAA'}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  formIconImage: {
    width: 25,
    height: 25,
    marginTop: 5,
  },
  formIcon: {
    marginTop: 5,
    marginRight: 5,
  },
  formInput: {
    flexDirection: 'row',
    marginTop: 30,
    alignItems: 'center', // Alinea el ícono con el TextInput
  },
  formTextInput: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#AAAAAA',
    marginLeft: 15,
    fontSize: 15, // Ajustado para que el texto no sea muy pequeño
  },
});
