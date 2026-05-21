import { View, Text } from "react-native";

import { RouteProp } from "@react-navigation/native";
import { StackParamList } from "../../../App";
import { User } from "../../../App";
type UserScreenProps = {
  route: RouteProp<StackParamList, "User">;
};

export function UserScreen({ route }: UserScreenProps) {
  const { user } = route.params;
  return (
    <View>
      <Text>Bem vindo: {user.username}</Text>
      <Text>Sua idade é: {user.age}</Text>
      <Text>Seu telefone é: {user.phone}</Text>
    </View>
  );
}
