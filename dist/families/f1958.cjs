const {createElement}=require("react");
const {LinearBuildingsHouseFloor}=require("../icons/LinearBuildingsHouseFloor.cjs");
const styles={linear:LinearBuildingsHouseFloor};
function HouseFloor({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HouseFloor=HouseFloor;
