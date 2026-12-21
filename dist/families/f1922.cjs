const {createElement}=require("react");
const {LinearBuildingsBuildingExclamation}=require("../icons/LinearBuildingsBuildingExclamation.cjs");
const styles={linear:LinearBuildingsBuildingExclamation};
function BuildingExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BuildingExclamation=BuildingExclamation;
