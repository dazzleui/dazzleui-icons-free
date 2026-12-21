const {createElement}=require("react");
const {LinearEnergyPowerAlt}=require("../icons/LinearEnergyPowerAlt.cjs");
const styles={linear:LinearEnergyPowerAlt};
function PowerAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PowerAlt=PowerAlt;
