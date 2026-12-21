const {createElement}=require("react");
const {LinearBuildingsGarage}=require("../icons/LinearBuildingsGarage.cjs");
const styles={linear:LinearBuildingsGarage};
function Garage({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Garage=Garage;
