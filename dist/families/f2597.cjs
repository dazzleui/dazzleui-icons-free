const {createElement}=require("react");
const {LinearEnergyHeat}=require("../icons/LinearEnergyHeat.cjs");
const styles={linear:LinearEnergyHeat};
function Heat({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Heat=Heat;
