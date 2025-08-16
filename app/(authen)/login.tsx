import { ButtonGoogleCommon } from "@/components/common/Button";
import { ContainerFullWidthMiddleCommon } from "@/components/common/Container";
import { LogoCommon } from "@/components/common/Logo";
import {
  TextPolicy,
  TextSecondary,
  TextTitleCommon,
} from "@/components/common/Text";
import { ViewFullWidth } from "@/components/common/View";
import { Header } from "@/components/ui/Header";
import useSignin from "@/hooks/authen/useSignin";
import { Button, Image, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LoginScreen() {
  const { user, onSignInGoogle, onLogout } = useSignin();

  return (
    <SafeAreaView>
      <Header />
      <ContainerFullWidthMiddleCommon>
        <LogoCommon style={{ marginTop: "-80%" }}>
          <Image
            source={require("@/assets/images/logo-no-bg.png")}
            style={{ width: 128, height: 128 }}
          />
        </LogoCommon>
        <TextTitleCommon style={{ marginTop: 24 }}>
          ลงชื่อเข้าใช้
        </TextTitleCommon>
        <TextSecondary style={{ textAlign: "center", marginTop: 8 }}>
          เข้าสู่ระบบหรือสร้างบัญชีได้ง่ายๆ ฟรี{"\n"}
          ด้วยอีเมลเพียงอย่างเดียว
        </TextSecondary>
        <ViewFullWidth style={{ marginTop: 16 }}>
          {user && <Text>{JSON.stringify(user)}</Text>}
          <ButtonGoogleCommon onPress={onSignInGoogle} />
          {user && <Button title="Logout" onPress={onLogout} />}
        </ViewFullWidth>
        <TextPolicy style={{ marginTop: 128, textAlign: "center" }}>
          การดำเนินการต่อถือว่าคุณยอมรับข้อตกลงการใช้งานของเรา
          {"\n"}หรืออ่านนโยบายความเป็นส่วนตัวก่อนใช้งาน
        </TextPolicy>
      </ContainerFullWidthMiddleCommon>
    </SafeAreaView>
  );
}
