const {createElement}=require("react");
const {LinearBuildingsBuildings}=require("../icons/LinearBuildingsBuildings.cjs");
const styles={linear:LinearBuildingsBuildings};
function Buildings({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Buildings=Buildings;
