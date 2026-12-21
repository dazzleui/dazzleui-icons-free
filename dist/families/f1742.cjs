const {createElement}=require("react");
const {LinearAlertWifiExclamation}=require("../icons/LinearAlertWifiExclamation.cjs");
const styles={linear:LinearAlertWifiExclamation};
function WifiExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.WifiExclamation=WifiExclamation;
