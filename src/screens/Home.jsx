import { View, Text, Image, StyleSheet } from 'react-native'
import React from 'react'

const Home = () => {
    return (
        <View style={st.home}>

            <View style={st.header}>
                <View style={st.header_item}>
                    <Image source={require('../assets/display-pic.png')} style={st.header_img1} />
                    <Text style={st.phone}>Phone Pe</Text>
                    <Image source={require('../assets/question.png')} style={st.header_img2} />

                </View>

            </View>



            {/* ----------------main containt------------ */}
            <View style={st.banner}>
                <View style={st.banner_img_contianer}>
                    <Image style={st.bannerImg} source={require('../assets/banner-main.jpeg')} />

                </View>

            </View>

             <View style={st.maney_transfer_cards}>
                <Text style={st.transfer_text}>Money Transfer</Text>
                <View style={st.money_cards}>
                    <View style={st.money_card}>
                        <Image style={st.money_icon} source={require('../assets/phone.png')} />
                    </View>
                    <View style={st.money_card}>
                        <Image style={st.money_icon} source={require('../assets/ruppe.png')} />
                    </View>

                    <View style={st.money_card}>
                        <Image style={st.money_icon} source={require('../assets/hygiene.png')} />
                    </View>

                    <View style={st.money_card}>
                        <Image style={st.money_icon} source={require('../assets/home.png')} />
                    </View>


                </View>


            </View>


            {/* ------------------------------------------------ */}


            <View style={st.bottom_header}>
                <View style={st.bottom_item}>
                    <View style={st.botton_icons}>
                        <Image style={st.bottom_icon} source={require('../assets/home.png')} />
                    </View>
                    <View style={st.botton_icons}>
                        <Image style={st.bottom_icon} source={require('../assets/search.png')} />
                    </View>
                    <View style={st.botton_icons}>
                        <Image style={st.bottom_icon} source={require('../assets/qr-code.png')} />
                    </View>
                    <View style={st.botton_icons}>
                        <Image style={st.bottom_icon} source={require('../assets/notification.png')} />
                    </View>
                    <View style={st.botton_icons}>
                        <Image style={st.bottom_icon} source={require('../assets/clock.png')} />
                    </View>


                </View>

            </View>

        </View>
    )
}

const st = StyleSheet.create({
    home: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        width: '100%',
        backgroundColor: 'purple',
        height: 100,

    },
    header_item: {
        width: '94%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 25
    },
    header_img1: {
        width: 40,
        height: 40,
        marginTop: 20,
        marginLeft: 20
    },
    header_img2: {
        width: 40,
        height: 40,
        marginTop: 20,
        marginRight: 0,
        tintColor: '#fff'

    },
    phone: {
        color: '#fff',
        fontWeight: 600,
        fontSize: 20,
        marginTop: 10
    },
    bottom_header: {
        width: '100%',
        backgroundColor: '#ccc',
        position: 'absolute',
        bottom: 0,
        height: 80

    },
    bottom_item: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        width: '94%',
        height: 50,
        marginTop: 10,
        alignSelf: 'center'
    },
    botton_icons: {
        width: 50,
        height: 50,
        borderRadius: "50%",
        borderColor: '#ccc',
        borderWidth: 2,
        alignItems: 'center',
        justifyContent: 'center'

    },
    bottom_icon: {
        width: 30,
        height: 30,
        tintColor: 'black'

    },
    banner: {
        width: '94%',
        alignSelf: 'center',
        marginTop: 10
    },
    banner_img_contianer: {
        width: '100%',
        alignSelf: 'center'

    },
    bannerImg: {
        width: '100%',
        alignSelf: 'center'
    },
    maney_transfer_cards:{
        width:'94%',
        marginTop:20,
        alignSelf:'center'

    },
    money_cards:{
        width:'100%',
        flexDirection:'row',
        alignItems:'center',
        alignSelf:'center',
        justifyContent:'space-around'

    },
    money_card:{
        width:60,
        height:60,
        borderRadius:'50%',
        borderWidth:2,
        borderColor:'#ccc',
        alignItems:'center',
        justifyContent:'center',
        alignSelf:'center'

    },
    money_icon:{
        width:40,
        height:40,
        tintColor:'#9b9b9b',
        fontWeight:600
    },
    transfer_text:{
        color:'black',
        fontSize:22,
        marginBottom:10,
        marginLeft:20,
        fontWeight:500
        }
   
    
    
    
})

export default Home