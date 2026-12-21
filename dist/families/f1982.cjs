const {createElement}=require("react");
const {LinearBuildingsMountainCity}=require("../icons/LinearBuildingsMountainCity.cjs");
const styles={linear:LinearBuildingsMountainCity};
function MountainCity({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MountainCity=MountainCity;
