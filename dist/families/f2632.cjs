const {createElement}=require("react");
const {LinearEnergyWifiSlash}=require("../icons/LinearEnergyWifiSlash.cjs");
const styles={linear:LinearEnergyWifiSlash};
function WifiSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.WifiSlash=WifiSlash;
