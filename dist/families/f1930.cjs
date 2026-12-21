const {createElement}=require("react");
const {LinearBuildingsBuilding}=require("../icons/LinearBuildingsBuilding.cjs");
const styles={linear:LinearBuildingsBuilding};
function Building({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Building=Building;
