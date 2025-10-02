import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, Switch, Modal, TextInput, Button } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useRoute } from "@react-navigation/native"
import { SettingStyle } from "../../assets/styles/SettingScreen.Style";
import { Ionicons } from "@expo/vector-icons";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
// import 
const SettingScreen = () => {
    const navigation = useNavigation();
    const [isEnabled, setIsEnabled] = useState(false);
    const [visible, setVisible] = useState(false);
    const route = useRoute();
    const { fullname } = route.params || {};
    const splitName = (fullname) => {
        const parts = fullname.trim().split(" ");
        const name = parts.pop();
        const surname = parts.join(" ");
        return {surname, name}; 
    }
    const { surname: initSurname, name: initName } = splitName(fullname);
    const [surname, setSurname] = useState(initSurname);
    const [name, setName] = useState(initName);
    // const handleUpdate = async (username) => {
    //     const newFullname = 
    // }
    return (

        <SafeAreaView style={SettingStyle.container}>
            {/* Header */}
            <View style={SettingStyle.header}>
                <TouchableOpacity
                    onPress={() => { navigation.goBack() }}>
                    <Ionicons name="chevron-back-outline" size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={[SettingStyle.textBold, { flex: 1, textAlign: 'center', marginRight: 25 }]}>Settings</Text>
            </View>
            {/* Body */}
            <ScrollView>
                <View style={SettingStyle.body}>
                    <View style={SettingStyle.table}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Ionicons name="person" size={24} color="white" />
                            <Text style={[SettingStyle.textRegular, { paddingLeft: 10 }]}>Tổng quát</Text>
                        </View>
                        <View style={SettingStyle.group}>
                            <TouchableOpacity>
                                <View style={SettingStyle.contents}>
                                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                        <View style={SettingStyle.icons}>
                                            <Ionicons name="pricetag" size={24} color="white" />
                                        </View>
                                        <Text style={[SettingStyle.textRegular, { marginLeft: 10 }]}>Sửa tên</Text>
                                    </View>
                                    <Ionicons name="chevron-forward" size={24} color="white" />
                                </View>
                            </TouchableOpacity>
                            <Modal
                                transparent={true}
                                animationType="slide"
                                visible={visible}
                                onRequestClose={() => setVisible(false)}
                            >
                                <View style={SettingStyle.dialogBox}>
                                    <View style={{ width: '80%', backgroundColor: "#333", padding: 20, borderRadius: 20 }}>
                                        <Text style={[SettingStyle.textBold, { textAlign: 'center', fontSize: 40 }]}>Sửa tên của bạn</Text>
                                        <TextInput
                                            style={SettingStyle.input}
                                            placeholder="Họ"
                                        />
                                        <TextInput
                                            style={SettingStyle.input}

                                            placeholder="Tên"
                                        />
                                        <Button title="Lưu" onPress={() => {
                                            setVisible(false);
                                        }} />
                                    </View>
                                </View>
                            </Modal>
                            <View style={SettingStyle.contents}>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <View style={SettingStyle.icons}>
                                        <Ionicons name="balloon" size={24} color="white" />
                                    </View>
                                    <Text style={[SettingStyle.textRegular, { marginLeft: 10 }]}>
                                        Sửa ngày sinh
                                    </Text>
                                </View>
                                <Ionicons name="chevron-forward" size={24} color="white" />
                            </View>
                            <View style={SettingStyle.contents}>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <View style={SettingStyle.icons}>
                                        <Ionicons name="mail" size={24} color="white" />
                                    </View>
                                    <Text style={[SettingStyle.textRegular, { marginLeft: 10 }]}>
                                        Thay đổi địa chỉ email
                                    </Text>
                                </View>
                                <Ionicons name="chevron-forward" size={24} color="white" />
                            </View>
                            <View style={SettingStyle.contents}>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <View style={SettingStyle.icons}>
                                        <Ionicons name="mail" size={24} color="white" />
                                    </View>
                                    <Text style={[SettingStyle.textRegular, { marginLeft: 10 }]}>
                                        Thay đổi địa chỉ email
                                    </Text>
                                </View>
                                <Ionicons name="chevron-forward" size={24} color="white" />
                            </View>
                        </View>

                        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
                            <Ionicons name="lock-closed" size={24} color="white" />
                            <Text style={[SettingStyle.textRegular, { paddingLeft: 10 }]}>Riêng tư & bảo mật</Text>
                        </View>
                        <View style={SettingStyle.group}>
                            <View style={SettingStyle.contents}>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <View style={SettingStyle.icons}>
                                        <Ionicons name="ban" size={24} color="white" />
                                    </View>
                                    <Text style={[SettingStyle.textRegular, { marginLeft: 10 }]}>Tài khoản đã bị chặn</Text>
                                </View>
                                <Ionicons name="chevron-forward" size={24} color="white" />
                            </View>
                            <View style={SettingStyle.contents}>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <View style={SettingStyle.icons}>
                                        <Ionicons name="key" size={24} color="white" />
                                    </View>
                                    <Text style={[SettingStyle.textRegular, { marginLeft: 10 }]}>Thay đổi mật khẩu</Text>
                                </View>
                                <Ionicons name="chevron-forward" size={24} color="white" />
                            </View>
                            <View style={SettingStyle.contents}>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <View style={SettingStyle.icons}>
                                        <MaterialCommunityIcons name="message-check" size={24} color="white" />
                                    </View>
                                    <Text style={[SettingStyle.textRegular, { marginLeft: 10 }]}>Đánh dấu tin nhắn đã đọc</Text>
                                </View>
                                <Switch
                                    value={isEnabled}
                                    onValueChange={() => setIsEnabled(!isEnabled)}
                                    trackColor={{ false: "#767577", true: "gold" }}
                                    thumbColor={isEnabled ? "#fff" : "#f4f3f4"}
                                />
                            </View>
                            <View style={SettingStyle.contents}>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <View style={SettingStyle.icons}>
                                        <Ionicons name="eye-sharp" size={24} color="white" />
                                    </View>
                                    <Text style={[SettingStyle.textRegular, { marginLeft: 10 }]}>Hiển thị tài khoản</Text>
                                </View>
                                <Ionicons name="chevron-forward" size={24} color="white" />
                            </View>
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
                            <Ionicons name="help-circle" size={24} color="white" />
                            <Text style={[SettingStyle.textRegular, { paddingLeft: 10 }]}>Hỗ trợ</Text>
                        </View>
                        <View style={SettingStyle.group}>
                            <View style={SettingStyle.contents}>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <View style={SettingStyle.icons}>
                                        <MaterialIcons name="report" size={24} color="white" />
                                    </View>
                                    <Text style={[SettingStyle.textRegular, { marginLeft: 10 }]}>Báo cáo sự cố</Text>
                                </View>
                                <Ionicons name="chevron-forward" size={24} color="white" />
                            </View>
                            <View style={SettingStyle.contents}>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <View style={SettingStyle.icons}>
                                        <MaterialCommunityIcons name="message-plus" size={24} color="white" />
                                    </View>
                                    <Text style={[SettingStyle.textRegular, { marginLeft: 10 }]}>Gửi đề xuất</Text>
                                </View>
                                <Ionicons name="chevron-forward" size={24} color="white" />
                            </View>
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
                            <AntDesign name="heart" size={24} color="white" />
                            <Text style={[SettingStyle.textRegular, { paddingLeft: 10 }]}>Giới thiệu</Text>
                        </View>
                        <View style={SettingStyle.group}>
                            <View style={SettingStyle.contents}>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <View style={SettingStyle.icons}>
                                        <Ionicons name="logo-tiktok" size={20} color="white" />
                                    </View>
                                    <Text style={[SettingStyle.textRegular, { marginLeft: 10 }]}>TikTok</Text>
                                </View>
                                <Ionicons name="chevron-forward" size={24} color="white" />
                            </View>
                            <View style={SettingStyle.contents}>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <View style={SettingStyle.icons}>
                                        <Ionicons name="logo-instagram" size={24} color="white" />
                                    </View>
                                    <Text style={[SettingStyle.textRegular, { marginLeft: 10 }]}>Instagram</Text>
                                </View>
                                <Ionicons name="chevron-forward" size={24} color="white" />
                            </View>
                            <View style={SettingStyle.contents}>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <View style={SettingStyle.icons}>
                                        <Ionicons name="logo-twitter" size={24} color="white" />
                                    </View>
                                    <Text style={[SettingStyle.textRegular, { marginLeft: 10 }]}>Twitter</Text>
                                </View>
                                <Ionicons name="chevron-forward" size={24} color="white" />
                            </View>
                            <View style={SettingStyle.contents}>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <View style={SettingStyle.icons}>
                                        <AntDesign name="signature" size={24} color="white" />
                                    </View>
                                    <Text style={[SettingStyle.textRegular, { marginLeft: 10 }]}>Điều khoản dịch vụ</Text>
                                </View>
                                <Ionicons name="chevron-forward" size={24} color="white" />
                            </View>
                            <View style={SettingStyle.contents}>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <View style={SettingStyle.icons}>
                                        <Ionicons name="lock-closed" size={24} color="white" />
                                    </View>
                                    <Text style={[SettingStyle.textRegular, { marginLeft: 10 }]}>Chính sách riêng tư</Text>
                                </View>
                                <Ionicons name="chevron-forward" size={24} color="white" />
                            </View>
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
                            <Ionicons name="warning" size={24} color="white" />
                            <Text style={[SettingStyle.textRegular, { paddingLeft: 10 }]}>Vùng nguy hiểm</Text>
                        </View>
                        <View style={SettingStyle.group}>
                            <View style={SettingStyle.contents}>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <View style={SettingStyle.icons}>
                                        <Ionicons name="trash" size={24} color="white" />
                                    </View>
                                    <Text style={[SettingStyle.textRegular, { marginLeft: 10 }]}>Xóa tài khoản</Text>
                                </View>
                                <Ionicons name="chevron-forward" size={24} color="white" />
                            </View>
                            <View style={SettingStyle.contents}>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <View style={SettingStyle.icons}>
                                        <MaterialIcons name="waving-hand" size={24} color="white" />
                                    </View>
                                    <Text style={[SettingStyle.textRegular, { marginLeft: 10 }]}>Đăng xuất</Text>
                                </View>
                                <Ionicons name="chevron-forward" size={24} color="white" />
                            </View>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
export default SettingScreen;