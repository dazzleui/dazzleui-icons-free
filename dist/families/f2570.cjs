const {createElement}=require("react");
const {LinearEnergyBatteryExclamation}=require("../icons/LinearEnergyBatteryExclamation.cjs");
const styles={linear:LinearEnergyBatteryExclamation};
function BatteryExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BatteryExclamation=BatteryExclamation;
