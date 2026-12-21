const {createElement}=require("react");
const {LinearBuildingsHouseFlag}=require("../icons/LinearBuildingsHouseFlag.cjs");
const styles={linear:LinearBuildingsHouseFlag};
function HouseFlag({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HouseFlag=HouseFlag;
