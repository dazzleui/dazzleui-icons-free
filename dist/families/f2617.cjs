const {createElement}=require("react");
const {LinearEnergySignalFair}=require("../icons/LinearEnergySignalFair.cjs");
const styles={linear:LinearEnergySignalFair};
function SignalFair({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SignalFair=SignalFair;
