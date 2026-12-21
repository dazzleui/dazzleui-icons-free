const {createElement}=require("react");
const {LinearBuildingsHouseWifi}=require("../icons/LinearBuildingsHouseWifi.cjs");
const styles={linear:LinearBuildingsHouseWifi};
function HouseWifi({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HouseWifi=HouseWifi;
