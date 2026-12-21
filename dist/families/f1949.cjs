const {createElement}=require("react");
const {LinearBuildingsHouseBuilding}=require("../icons/LinearBuildingsHouseBuilding.cjs");
const styles={linear:LinearBuildingsHouseBuilding};
function HouseBuilding({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HouseBuilding=HouseBuilding;
