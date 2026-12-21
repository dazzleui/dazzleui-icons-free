const {createElement}=require("react");
const {LinearEnergyPowerOff}=require("../icons/LinearEnergyPowerOff.cjs");
const styles={linear:LinearEnergyPowerOff};
function PowerOff({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PowerOff=PowerOff;
