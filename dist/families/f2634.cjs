const {createElement}=require("react");
const {LinearEnergyWifi}=require("../icons/LinearEnergyWifi.cjs");
const styles={linear:LinearEnergyWifi};
function Wifi({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Wifi=Wifi;
