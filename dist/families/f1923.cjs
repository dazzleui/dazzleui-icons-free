const {createElement}=require("react");
const {LinearBuildingsBuildingFlag}=require("../icons/LinearBuildingsBuildingFlag.cjs");
const styles={linear:LinearBuildingsBuildingFlag};
function BuildingFlag({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BuildingFlag=BuildingFlag;
