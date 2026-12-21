const {createElement}=require("react");
const {LinearBuildingsHouseChimneyFloor}=require("../icons/LinearBuildingsHouseChimneyFloor.cjs");
const styles={linear:LinearBuildingsHouseChimneyFloor};
function HouseChimneyFloor({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HouseChimneyFloor=HouseChimneyFloor;
