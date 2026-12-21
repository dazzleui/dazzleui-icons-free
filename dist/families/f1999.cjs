const {createElement}=require("react");
const {LinearBuildingsTowerObservation}=require("../icons/LinearBuildingsTowerObservation.cjs");
const styles={linear:LinearBuildingsTowerObservation};
function TowerObservation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TowerObservation=TowerObservation;
