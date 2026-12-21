const {createElement}=require("react");
const {LinearBuildingsBuildingLock}=require("../icons/LinearBuildingsBuildingLock.cjs");
const styles={linear:LinearBuildingsBuildingLock};
function BuildingLock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BuildingLock=BuildingLock;
