const {createElement}=require("react");
const {LinearEnergyWifiGood}=require("../icons/LinearEnergyWifiGood.cjs");
const styles={linear:LinearEnergyWifiGood};
function WifiGood({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.WifiGood=WifiGood;
