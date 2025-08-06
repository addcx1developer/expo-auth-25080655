import { useAuth } from "@/provider/AuthProvider";
import { Button, View } from "react-native";

export default function Profile() {
  const { signOut } = useAuth();

  return (
    <View>
      <Button title="Sign Out" onPress={() => signOut()} />
    </View>
  );
}