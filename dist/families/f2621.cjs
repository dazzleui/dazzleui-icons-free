const {createElement}=require("react");
const {LinearEnergySignalStreamSlash}=require("../icons/LinearEnergySignalStreamSlash.cjs");
const styles={linear:LinearEnergySignalStreamSlash};
function SignalStreamSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SignalStreamSlash=SignalStreamSlash;
