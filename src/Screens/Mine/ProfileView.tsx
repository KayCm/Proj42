import {Text, View} from "react-native";
import DataList from "../../Components/DataList";
// import {useSafeAreaInsets} from "react-native-safe-area-context";
import GStyles from "../../Components/GStyles";


function ProfileView() {

    // const insets = useSafeAreaInsets();

    function renderRow(item) {
        console.log(item)

        return(<View>
            <Text>123</Text>
            <Text>123</Text>
            <Text>123</Text>
            <Text>123</Text>
            <Text>123</Text>
            <Text>123</Text>
            <Text>123</Text>
            <Text>123</Text>
            <Text>123</Text>
        </View>)
        // if (item.item.type==2){
        //     return(<View id={item.index} style={{height:100}}>
        //         <Text>Package Info</Text>
        //     </View>)
        // }
        // return(<View id={item.index} style={{height:100}}>
        //     <Text>{item.item.subjectCn}</Text>
        // </View>)
    }


    return(<View style={[GStyles.ph12,{flex:1}]}>
        <DataList renderRow={renderRow}/>
    </View>)
}

export default ProfileView