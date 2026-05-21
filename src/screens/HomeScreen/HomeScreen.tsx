import { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";

import { StackNavigationProp } from "@react-navigation/stack";
import { StackParamList } from "../../../App";
import { User } from "../../../App";
type HomeScreenProps = {
  navigation: StackNavigationProp<StackParamList, "Home">;
};

export function HomeScreen({ navigation }: HomeScreenProps) {
  const [user, setUser] = useState<User>({ username: "", age: 0, phone: "" });

  const navToUserScreen = () => {
    navigation.navigate("User", { user });
  };

  return (
    <View>
      <TextInput
        placeholder="Digite seu nome aqui..."
        value={user?.username}
        onChangeText={(text) =>
          setUser((prev) => ({ ...prev, username: text }))
        }
      />
      <TextInput
        placeholder="Digite sua idade aqui..."
        value={user.age.toString()}
        onChangeText={(text) =>
          setUser((prev) => ({ ...prev, age: parseInt(text, 10) }))
        }
      />
      <TextInput
        placeholder="Digite seu telefone aqui..."
        value={user.phone}
        onChangeText={(text) => setUser((prev) => ({ ...prev, phone: text }))}
      />
      <Button title="cadastrar" onPress={navToUserScreen} />
    </View>
  );
}
