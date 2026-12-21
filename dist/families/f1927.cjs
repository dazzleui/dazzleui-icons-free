const {createElement}=require("react");
const {LinearBuildingsBuildingUN}=require("../icons/LinearBuildingsBuildingUN.cjs");
const styles={linear:LinearBuildingsBuildingUN};
function BuildingUn({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BuildingUn=BuildingUn;
