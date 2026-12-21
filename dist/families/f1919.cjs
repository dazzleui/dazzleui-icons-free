const {createElement}=require("react");
const {LinearBuildingsBuildingCar}=require("../icons/LinearBuildingsBuildingCar.cjs");
const styles={linear:LinearBuildingsBuildingCar};
function BuildingCar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BuildingCar=BuildingCar;
