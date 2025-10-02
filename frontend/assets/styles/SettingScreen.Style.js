import { StyleSheet } from 'react-native';

export const SettingStyle = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#222',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 20
    },
    body: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    textRegular: {
        fontSize: 30,
        color: 'white',
        fontFamily: 'Dongle-Regular',
    },
    textBold: {
        fontSize: 30,
        color: 'white',
        fontFamily: 'Dongle-Bold',
    },
    table: {
        width: '100%',
        marginTop: 20,
        paddingHorizontal: 20,
        backgroundColor: '#222'

    },
    contents: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 5,
    },
    group: {
        borderRadius: 20,
        backgroundColor: '#444',
        padding: 15,
    },
    icons: {
        width: 35,
        height: 35,
        borderRadius: 16,
        backgroundColor: '#333',
        justifyContent: 'center',
        alignItems: 'center'
    },
    dialogBox: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: "rgba(0,0,0,0.5)",
    },
    input: {
        backgroundColor: "#fff",
        borderRadius: 5,
        padding: 10,
        marginBottom: 15,
    }
})
