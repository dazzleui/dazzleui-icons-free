const {createElement}=require("react");
const {LinearEnergyRadiation}=require("../icons/LinearEnergyRadiation.cjs");
const styles={linear:LinearEnergyRadiation};
function Radiation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Radiation=Radiation;
