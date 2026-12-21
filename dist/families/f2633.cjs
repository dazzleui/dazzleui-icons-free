const {createElement}=require("react");
const {LinearEnergyWifiWeak}=require("../icons/LinearEnergyWifiWeak.cjs");
const styles={linear:LinearEnergyWifiWeak};
function WifiWeak({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.WifiWeak=WifiWeak;
