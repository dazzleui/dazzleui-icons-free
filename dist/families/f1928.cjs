const {createElement}=require("react");
const {LinearBuildingsBuildingUser}=require("../icons/LinearBuildingsBuildingUser.cjs");
const styles={linear:LinearBuildingsBuildingUser};
function BuildingUser({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BuildingUser=BuildingUser;
