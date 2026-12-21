const {createElement}=require("react");
const {LinearEnergyBatterySlash}=require("../icons/LinearEnergyBatterySlash.cjs");
const styles={linear:LinearEnergyBatterySlash};
function BatterySlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BatterySlash=BatterySlash;
