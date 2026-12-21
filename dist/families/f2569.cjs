const {createElement}=require("react");
const {LinearEnergyBatteryEmpty}=require("../icons/LinearEnergyBatteryEmpty.cjs");
const styles={linear:LinearEnergyBatteryEmpty};
function BatteryEmpty({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BatteryEmpty=BatteryEmpty;
