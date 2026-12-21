const {createElement}=require("react");
const {LinearBuildingsHouseUser}=require("../icons/LinearBuildingsHouseUser.cjs");
const styles={linear:LinearBuildingsHouseUser};
function HouseUser({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HouseUser=HouseUser;
