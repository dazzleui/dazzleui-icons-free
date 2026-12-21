const {createElement}=require("react");
const {LinearBuildingsHouseWater}=require("../icons/LinearBuildingsHouseWater.cjs");
const styles={linear:LinearBuildingsHouseWater};
function HouseWater({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HouseWater=HouseWater;
