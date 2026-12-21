const {createElement}=require("react");
const {LinearBuildingsBuildingShield}=require("../icons/LinearBuildingsBuildingShield.cjs");
const styles={linear:LinearBuildingsBuildingShield};
function BuildingShield({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BuildingShield=BuildingShield;
